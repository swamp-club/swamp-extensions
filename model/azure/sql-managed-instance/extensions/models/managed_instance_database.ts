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

// Auto-generated extension model for @swamp/azure/sql-managed-instance/managed-instance-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Sql/managedInstances/databases.
 *
 * A managed database resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}",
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
      "2018-06-01-preview",
      "2017-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}",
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
      "2018-06-01-preview",
      "2017-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}",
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
      "2018-06-01-preview",
      "2017-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}",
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
      "2018-06-01-preview",
      "2017-03-01-preview",
    ],
  },
  "list:listByInstance": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases",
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
      "2018-06-01-preview",
      "2017-03-01-preview",
    ],
  },
  "listByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/columns",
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
  "cancelMove": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/cancelMove",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "destinationManagedDatabaseId",
        "wire": "destinationManagedDatabaseId",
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
      "2021-11-01",
    ],
  },
  "completeMove": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/completeMove",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "destinationManagedDatabaseId",
        "wire": "destinationManagedDatabaseId",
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
      "2021-11-01",
    ],
  },
  "completeRestore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/completeRestore",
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
  "reevaluateInaccessibleDatabaseState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/reevaluateInaccessibleDatabaseState",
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
    ],
  },
  "startMove": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/startMove",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "destinationManagedDatabaseId",
        "wire": "destinationManagedDatabaseId",
      },
      {
        "arg": "operationMode",
        "wire": "operationMode",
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
      "2021-11-01",
    ],
  },
  "managedDatabaseSecurityEventsListByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/securityEvents",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
  "listCurrentByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/currentSensitivityLabels",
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
      "2018-06-01-preview",
    ],
  },
  "managedDatabaseSensitivityLabelsUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/currentSensitivityLabels",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/recommendedSensitivityLabels",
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
      "2018-06-01-preview",
    ],
  },
  "managedDatabaseRecommendedSensitivityLabelsUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/recommendedSensitivityLabels",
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
  "managedDatabaseSensitivityLabelsListByDatabase": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}/sensitivityLabels",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Sql",
    "resourceType": "managedInstances/databases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Sql/managedInstances/{managedInstanceName}/databases/{databaseName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "managedInstanceName": "managedInstanceName",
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
      "2018-06-01-preview",
      "2017-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-01-01",
        null,
      ],
      [
        "tags",
        "2021-11-01",
        null,
      ],
      [
        "location",
        "2021-11-01",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.collation",
        "2021-11-01",
        null,
      ],
      [
        "properties.restorePointInTime",
        "2021-11-01",
        null,
      ],
      [
        "properties.catalogCollation",
        "2021-11-01",
        null,
      ],
      [
        "properties.createMode",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageContainerUri",
        "2021-11-01",
        null,
      ],
      [
        "properties.sourceDatabaseId",
        "2021-11-01",
        null,
      ],
      [
        "properties.crossSubscriptionSourceDatabaseId",
        "2023-08-01",
        null,
      ],
      [
        "properties.restorableDroppedDatabaseId",
        "2021-11-01",
        null,
      ],
      [
        "properties.crossSubscriptionRestorableDroppedDatabaseId",
        "2023-08-01",
        null,
      ],
      [
        "properties.storageContainerIdentity",
        "2023-08-01",
        null,
      ],
      [
        "properties.storageContainerSasToken",
        "2021-11-01",
        null,
      ],
      [
        "properties.recoverableDatabaseId",
        "2021-11-01",
        null,
      ],
      [
        "properties.longTermRetentionBackupResourceId",
        "2021-11-01",
        null,
      ],
      [
        "properties.autoCompleteRestore",
        "2021-11-01",
        null,
      ],
      [
        "properties.lastBackupName",
        "2021-11-01",
        null,
      ],
      [
        "properties.crossSubscriptionTargetManagedInstanceId",
        "2023-08-01",
        null,
      ],
      [
        "properties.isLedgerOn",
        "2023-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ManagedDatabasePropertiesInput = z.object({
  "collation": z.string().describe(
    "Collation of the managed database. Set at create; cannot change.",
  ).nullish(),
  "restorePointInTime": z.string().describe(
    "Conditional. If createMode is PointInTimeRestore, this value is required. Specifies the point in time (ISO8601 format) of the source database that will be restored to create the new database. Set at create; cannot change.",
  ).nullish(),
  "catalogCollation": z.string().describe(
    "Collation of the metadata catalog. Known values: DATABASE_DEFAULT, SQL_Latin1_General_CP1_CI_AS. Set at create; cannot change.",
  ).nullish(),
  "createMode": z.string().describe(
    "Managed database create mode. PointInTimeRestore: Create a database by restoring a point in time backup. Specify sourceDatabaseId for an existing database or restorableDroppedDatabaseId for a dropped database, and specify restorePointInTime. The dropped database can be on an existing or dropped managed instance. RestoreExternalBackup: Create a database by restoring from external backup files. Collation, StorageContainerUri and StorageContainerSasToken must be specified. Recovery: Creates a database by restoring a geo-replicated backup. RecoverableDatabaseId must be specified as the recoverable database resource ID to restore. RestoreLongTermRetentionBackup: Create a database by restoring from a long term retention backup (longTermRetentionBackupResourceId required). Known values: Default, RestoreExternalBackup, PointInTimeRestore, Recovery, RestoreLongTermRetentionBackup. Set at create; cannot change.",
  ).nullish(),
  "storageContainerUri": z.string().describe(
    "Conditional. If createMode is RestoreExternalBackup, this value is required. Specifies the uri of the storage container where backups for this restore are stored. Set at create; cannot change.",
  ).nullish(),
  "sourceDatabaseId": z.string().describe(
    "The resource identifier of the source database associated with create operation of this database. Set at create; cannot change.",
  ).nullish(),
  "crossSubscriptionSourceDatabaseId": z.string().describe(
    "The resource identifier of the cross-subscription source database associated with create operation of this database. Set at create; cannot change.",
  ).nullish(),
  "restorableDroppedDatabaseId": z.string().describe(
    "The restorable dropped database resource id to restore when creating this database. This may identify a database on a dropped managed instance. Set at create; cannot change.",
  ).nullish(),
  "crossSubscriptionRestorableDroppedDatabaseId": z.string().describe(
    "The restorable cross-subscription dropped database resource id to restore when creating this database. Set at create; cannot change.",
  ).nullish(),
  "storageContainerIdentity": z.string().describe(
    "Conditional. If createMode is RestoreExternalBackup, this value is used. Specifies the identity used for storage container authentication. Can be 'SharedAccessSignature' or 'ManagedIdentity'; if not specified 'SharedAccessSignature' is assumed. Set at create; cannot change.",
  ).nullish(),
  "storageContainerSasToken": z.string().meta({ sensitive: true }).describe(
    "Conditional. If createMode is RestoreExternalBackup and storageContainerIdentity is not ManagedIdentity, this value is required. Specifies the storage container sas token. Set at create; cannot change.",
  ).nullish(),
  "recoverableDatabaseId": z.string().describe(
    "The resource identifier of the recoverable database associated with create operation of this database. Set at create; cannot change.",
  ).nullish(),
  "longTermRetentionBackupResourceId": z.string().describe(
    "The name of the Long Term Retention backup to be used for restore of this managed database. Set at create; cannot change.",
  ).nullish(),
  "autoCompleteRestore": z.boolean().describe(
    "Whether to auto complete restore of this managed database. Set at create; cannot change.",
  ).nullish(),
  "lastBackupName": z.string().describe(
    "Last backup file name for restore of this managed database. Set at create; cannot change.",
  ).nullish(),
  "crossSubscriptionTargetManagedInstanceId": z.string().describe(
    "Target managed instance id used in cross-subscription restore. Set at create; cannot change.",
  ).nullish(),
  "isLedgerOn": z.boolean().describe(
    "Whether or not this database is a ledger database, which means all tables in the database are ledger tables. Note: the value of this property cannot be changed after the database has been created. Set at create; cannot change.",
  ).nullish(),
});

const ManagedDatabasePropertiesCreate: z.ZodType = z.object({
  "collation": z.string().nullish(),
  "restorePointInTime": z.string().nullish(),
  "catalogCollation": z.string().nullish(),
  "createMode": z.string().nullish(),
  "storageContainerUri": z.string().nullish(),
  "sourceDatabaseId": z.string().nullish(),
  "crossSubscriptionSourceDatabaseId": z.string().nullish(),
  "restorableDroppedDatabaseId": z.string().nullish(),
  "crossSubscriptionRestorableDroppedDatabaseId": z.string().nullish(),
  "storageContainerIdentity": z.string().nullish(),
  "storageContainerSasToken": z.string().nullish(),
  "recoverableDatabaseId": z.string().nullish(),
  "longTermRetentionBackupResourceId": z.string().nullish(),
  "autoCompleteRestore": z.boolean().nullish(),
  "lastBackupName": z.string().nullish(),
  "crossSubscriptionTargetManagedInstanceId": z.string().nullish(),
  "isLedgerOn": z.boolean().nullish(),
});

const ManagedDatabasePropertiesUpdate: z.ZodType = z.object({});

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

const ManagedDatabaseExtendedAccessibilityInfo = z.looseObject({
  "inaccessibilityReasonErrorCode": z.string().describe(
    "SQL Server error code connected to the inaccessibility root cause.",
  ).nullish(),
  "inaccessibilityReasonDescription": z.string().describe(
    "Root cause explanation and mitigation action.",
  ).nullish(),
  "inaccessibilityReasonKind": z.string().describe(
    "Root cause kind. Allowed values are “TransparentDataEncryption”, “DatabaseReplication”, and “Unknown”.",
  ).nullish(),
  "inaccessibilityReasonTdeKeyUri": z.string().describe(
    "For the root cause kind “TransparentDataEncryption”, the CMK URI.",
  ).nullish(),
});

const ManagedDatabaseProperties = z.looseObject({
  "collation": z.string().describe("Collation of the managed database.")
    .nullish(),
  "status": z.string().describe("Status of the database.").nullish(),
  "creationDate": z.string().describe("Creation date of the database.")
    .nullish(),
  "earliestRestorePoint": z.string().describe(
    "Earliest restore point in time for point in time restore.",
  ).nullish(),
  "restorePointInTime": z.string().describe(
    "Conditional. If createMode is PointInTimeRestore, this value is required. Specifies the point in time (ISO8601 format) of the source database that will be restored to create the new database.",
  ).nullish(),
  "defaultSecondaryLocation": z.string().describe("Geo paired region.")
    .nullish(),
  "catalogCollation": z.string().describe("Collation of the metadata catalog.")
    .nullish(),
  "createMode": z.string().describe(
    "Managed database create mode. PointInTimeRestore: Create a database by restoring a point in time backup. Specify sourceDatabaseId for an existing database or restorableDroppedDatabaseId for a dropped database, and specify restorePointInTime. The dropped database can be on an existing or dropped managed instance. RestoreExternalBackup: Create a database by restoring from external backup files. Collation, StorageContainerUri and StorageContainerSasToken must be specified. Recovery: Creates a database by restoring a geo-replicated backup. RecoverableDatabaseId must be specified as the recoverable database resource ID to restore. RestoreLongTermRetentionBackup: Create a database by restoring from a long term retention backup (longTermRetentionBackupResourceId required).",
  ).nullish(),
  "storageContainerUri": z.string().describe(
    "Conditional. If createMode is RestoreExternalBackup, this value is required. Specifies the uri of the storage container where backups for this restore are stored.",
  ).nullish(),
  "sourceDatabaseId": z.string().describe(
    "The resource identifier of the source database associated with create operation of this database.",
  ).nullish(),
  "crossSubscriptionSourceDatabaseId": z.string().describe(
    "The resource identifier of the cross-subscription source database associated with create operation of this database.",
  ).nullish(),
  "restorableDroppedDatabaseId": z.string().describe(
    "The restorable dropped database resource id to restore when creating this database. This may identify a database on a dropped managed instance.",
  ).nullish(),
  "crossSubscriptionRestorableDroppedDatabaseId": z.string().describe(
    "The restorable cross-subscription dropped database resource id to restore when creating this database.",
  ).nullish(),
  "storageContainerIdentity": z.string().describe(
    "Conditional. If createMode is RestoreExternalBackup, this value is used. Specifies the identity used for storage container authentication. Can be 'SharedAccessSignature' or 'ManagedIdentity'; if not specified 'SharedAccessSignature' is assumed.",
  ).nullish(),
  "storageContainerSasToken": z.string().meta({ sensitive: true }).describe(
    "Conditional. If createMode is RestoreExternalBackup and storageContainerIdentity is not ManagedIdentity, this value is required. Specifies the storage container sas token.",
  ).nullish(),
  "failoverGroupId": z.string().describe(
    "Instance Failover Group resource identifier that this managed database belongs to.",
  ).nullish(),
  "recoverableDatabaseId": z.string().describe(
    "The resource identifier of the recoverable database associated with create operation of this database.",
  ).nullish(),
  "longTermRetentionBackupResourceId": z.string().describe(
    "The name of the Long Term Retention backup to be used for restore of this managed database.",
  ).nullish(),
  "autoCompleteRestore": z.boolean().describe(
    "Whether to auto complete restore of this managed database.",
  ).nullish(),
  "lastBackupName": z.string().describe(
    "Last backup file name for restore of this managed database.",
  ).nullish(),
  "crossSubscriptionTargetManagedInstanceId": z.string().describe(
    "Target managed instance id used in cross-subscription restore.",
  ).nullish(),
  "isLedgerOn": z.boolean().describe(
    "Whether or not this database is a ledger database, which means all tables in the database are ledger tables. Note: the value of this property cannot be changed after the database has been created.",
  ).nullish(),
  "extendedAccessibilityInfo": ManagedDatabaseExtendedAccessibilityInfo
    .describe(
      "Additional observability and troubleshooting information for databases in ‘Inaccessible’ state.",
    ).nullish(),
});

const ManagedDatabase = z.looseObject({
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
  "properties": ManagedDatabaseProperties.describe("Resource properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ManagedDatabasePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ManagedDatabasePropertiesUpdate.nullish(),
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
  "managedInstanceName": z.string().describe(
    "Path parameter managedInstanceName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the managed-instance-database (path parameter databaseName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ManagedDatabasePropertiesInput.describe("Resource properties.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Sql/managedInstances/databases. Registered at `@swamp/azure/sql-managed-instance/managed-instance-database`. */
export const model = {
  type: "@swamp/azure/sql-managed-instance/managed-instance-database",
  version: "2027.01.01.1",
  upgrades: [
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
        "Microsoft.Sql/managedInstances/databases as last read from Azure",
      schema: ManagedDatabase,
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
      description:
        "A managed-instance-database found by list, named from its ARM ID",
      schema: ManagedDatabase,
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
        "Create the managed-instance-database, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a managed database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-instance-database is gone.",
      arguments: z.object({}),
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
      description: "Deletes a managed database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-instance-database resources; each is stored as an item named from its ARM ID. Operations: listByInstance.",
      arguments: z.object({
        listOperation: z.enum(["listByInstance"]).default("listByInstance")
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
    "listByDatabase": {
      description: "List managed database columns",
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
    "cancelMove": {
      description: "Cancels a managed database move operation.",
      arguments: z.object({
        "destinationManagedDatabaseId": z.string().describe(
          "The destination managed database ID",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cancelMove"],
          "cancelMove",
          args,
          true,
        ),
    },
    "completeMove": {
      description: "Completes a managed database move operation.",
      arguments: z.object({
        "destinationManagedDatabaseId": z.string().describe(
          "The destination managed database ID",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["completeMove"],
          "completeMove",
          args,
          true,
        ),
    },
    "completeRestore": {
      description: "Completes the restore operation on a managed database.",
      arguments: z.object({
        "lastBackupName": z.string().describe("The last backup name to apply")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["completeRestore"],
          "completeRestore",
          args,
          true,
        ),
    },
    "reevaluateInaccessibleDatabaseState": {
      description:
        "Reevaluates the inaccessibility state of a managed database.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reevaluateInaccessibleDatabaseState"],
          "reevaluateInaccessibleDatabaseState",
          args,
          true,
          "secretResult",
        ),
    },
    "startMove": {
      description: "Starts a managed database move operation.",
      arguments: z.object({
        "destinationManagedDatabaseId": z.string().describe(
          "The destination managed database ID",
        ).nullish(),
        "operationMode": z.string().describe(
          "The move operation mode. Known values: Move, Copy.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["startMove"], "startMove", args, true),
    },
    "managedDatabaseSecurityEventsListByDatabase": {
      description: "Gets a list of security events.",
      arguments: z.object({
        "$filter": z.string().describe(
          "An OData filter expression that filters elements in the collection.",
        ).optional(),
        "$skip": z.number().int().describe(
          "The number of elements in the collection to skip.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of elements to return from the collection.",
        ).optional(),
        "$skiptoken": z.string().describe(
          "An opaque token that identifies a starting point in the collection.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["managedDatabaseSecurityEventsListByDatabase"],
          "managedDatabaseSecurityEventsListByDatabase",
          args,
          false,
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
    "managedDatabaseSensitivityLabelsUpdate": {
      description:
        "Update sensitivity labels of a given database using an operations batch.",
      arguments: z.object({
        "operations": z.array(SensitivityLabelUpdateInput).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["managedDatabaseSensitivityLabelsUpdate"],
          "managedDatabaseSensitivityLabelsUpdate",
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
    "managedDatabaseRecommendedSensitivityLabelsUpdate": {
      description:
        "Update recommended sensitivity labels states of a given database using an operations batch.",
      arguments: z.object({
        "operations": z.array(RecommendedSensitivityLabelUpdateInput).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["managedDatabaseRecommendedSensitivityLabelsUpdate"],
          "managedDatabaseRecommendedSensitivityLabelsUpdate",
          args,
          true,
        ),
    },
    "managedDatabaseSensitivityLabelsListByDatabase": {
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
          OPS["managedDatabaseSensitivityLabelsListByDatabase"],
          "managedDatabaseSensitivityLabelsListByDatabase",
          args,
          false,
        ),
    },
  },
};
