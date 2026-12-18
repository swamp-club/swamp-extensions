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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces.
 *
 * An object that represents a machine learning workspace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-05-15-preview",
      "2020-05-01-preview",
      "2020-04-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2020-02-18-preview",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2019-05-01",
      "2018-11-19",
      "2018-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-05-15-preview",
      "2020-05-01-preview",
      "2020-04-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2020-02-18-preview",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2019-05-01",
      "2018-11-19",
      "2018-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-05-15-preview",
      "2020-05-01-preview",
      "2020-04-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2020-02-18-preview",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2019-05-01",
      "2018-11-19",
      "2018-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}",
    "lro": true,
    "query": [
      {
        "arg": "forceToPurge",
        "wire": "forceToPurge",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-05-15-preview",
      "2020-05-01-preview",
      "2020-04-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2020-02-18-preview",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2019-05-01",
      "2018-11-19",
      "2018-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces",
    "lro": false,
    "query": [
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "aiCapabilities",
        "wire": "aiCapabilities",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-05-15-preview",
      "2020-05-01-preview",
      "2020-04-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2020-02-18-preview",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2019-05-01",
      "2018-11-19",
      "2018-03-01-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.MachineLearningServices/workspaces",
    "lro": false,
    "query": [
      {
        "arg": "kindArg",
        "wire": "kind",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "aiCapabilities",
        "wire": "aiCapabilities",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-05-15-preview",
      "2020-05-01-preview",
      "2020-04-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2020-02-18-preview",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2019-05-01",
      "2018-11-19",
      "2018-03-01-preview",
    ],
  },
  "workspacesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/features",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-05-15-preview",
      "2020-05-01-preview",
      "2020-04-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2020-02-18-preview",
      "2020-01-01",
      "2019-11-01",
    ],
  },
  "diagnose": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/diagnose",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-05-15-preview",
      "2020-05-01-preview",
      "2020-04-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2020-02-18-preview",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2019-05-01",
      "2018-11-19",
      "2018-03-01-preview",
    ],
  },
  "listNotebookAccessToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/listNotebookAccessToken",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
    ],
  },
  "listNotebookKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/listNotebookKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
    ],
  },
  "listStorageAccountKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/listStorageAccountKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
    ],
  },
  "listOutboundNetworkDependenciesEndpoints": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/outboundNetworkDependenciesEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
    ],
  },
  "prepareNotebook": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/prepareNotebook",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
    ],
  },
  "resyncKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/resyncKeys",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-05-15-preview",
      "2020-05-01-preview",
      "2020-04-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2020-02-18-preview",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2019-05-01",
      "2018-11-19",
      "2018-03-01-preview",
    ],
  },
  "getAllModels": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/listConnectionModels",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
    ],
  },
  "getInWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/deployments",
    "lro": false,
    "query": [
      {
        "arg": "endpointType",
        "wire": "endpointType",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-07-15-preview",
      "2026-05-15-preview",
      "2026-03-15-preview",
      "2026-01-15-preview",
      "2025-10-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-01-01-preview",
    ],
  },
  "privateLinkResourcesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-05-15-preview",
      "2020-05-01-preview",
      "2020-04-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2020-02-18-preview",
      "2020-01-01",
    ],
  },
  "provisionManagedNetwork": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/provisionManagedNetwork",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "includeSpark",
        "wire": "includeSpark",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2026-09-15-preview",
      "2026-09-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2025-12-01",
      "2025-10-01-preview",
      "2025-09-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-04-01-preview",
      "2025-04-01",
      "2025-01-01-preview",
      "2024-10-01-preview",
      "2024-10-01",
      "2024-07-01-preview",
      "2024-04-01-preview",
      "2024-04-01",
      "2024-01-01-preview",
      "2023-10-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-10-01",
      "2022-06-01-preview",
      "2022-05-01",
      "2022-02-01-preview",
      "2022-01-01-preview",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01-preview",
      "2021-01-01",
      "2020-09-01-preview",
      "2020-08-01",
      "2020-06-01",
      "2020-05-15-preview",
      "2020-05-01-preview",
      "2020-04-01-preview",
      "2020-04-01",
      "2020-03-01",
      "2020-02-18-preview",
      "2020-01-01",
      "2019-11-01",
      "2019-06-01",
      "2019-05-01",
      "2018-11-19",
      "2018-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-12-01",
        null,
      ],
      [
        "properties",
        "2018-11-19",
        null,
      ],
      [
        "properties.allowPublicAccessWhenBehindVnet",
        "2020-03-01",
        null,
      ],
      [
        "properties.allowRoleAssignmentOnRG",
        "2026-03-01",
        null,
      ],
      [
        "properties.applicationInsights",
        "2018-11-19",
        null,
      ],
      [
        "properties.associatedWorkspaces",
        "2024-04-01",
        null,
      ],
      [
        "properties.containerRegistries",
        "2026-03-01",
        null,
      ],
      [
        "properties.containerRegistry",
        "2018-11-19",
        null,
      ],
      [
        "properties.description",
        "2018-11-19",
        null,
      ],
      [
        "properties.discoveryUrl",
        "2018-11-19",
        null,
      ],
      [
        "properties.enableDataIsolation",
        "2024-04-01",
        null,
      ],
      [
        "properties.enableServiceSideCMKEncryption",
        "2025-06-01",
        null,
      ],
      [
        "properties.enableSimplifiedCmk",
        "2026-03-01",
        null,
      ],
      [
        "properties.enableSoftwareBillOfMaterials",
        "2026-03-01",
        null,
      ],
      [
        "properties.encryption",
        "2020-01-01",
        null,
      ],
      [
        "properties.encryption.cosmosDbResourceId",
        "2025-12-01",
        null,
      ],
      [
        "properties.encryption.identity",
        "2021-01-01",
        null,
      ],
      [
        "properties.encryption.identity.userAssignedIdentity",
        "2021-01-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties",
        "2020-01-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.identityClientId",
        "2020-01-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyIdentifier",
        "2020-01-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyVaultArmId",
        "2020-01-01",
        null,
      ],
      [
        "properties.encryption.searchAccountResourceId",
        "2025-12-01",
        null,
      ],
      [
        "properties.encryption.status",
        "2020-01-01",
        null,
      ],
      [
        "properties.encryption.storageAccountResourceId",
        "2025-12-01",
        null,
      ],
      [
        "properties.existingWorkspaces",
        "2026-03-01",
        null,
      ],
      [
        "properties.featureStoreSettings",
        "2023-10-01",
        null,
      ],
      [
        "properties.featureStoreSettings.computeRuntime",
        "2023-10-01",
        null,
      ],
      [
        "properties.featureStoreSettings.computeRuntime.sparkRuntimeVersion",
        "2023-10-01",
        null,
      ],
      [
        "properties.featureStoreSettings.offlineStoreConnectionName",
        "2023-10-01",
        null,
      ],
      [
        "properties.featureStoreSettings.onlineStoreConnectionName",
        "2023-10-01",
        null,
      ],
      [
        "properties.friendlyName",
        "2018-11-19",
        null,
      ],
      [
        "properties.hbiWorkspace",
        "2020-01-01",
        null,
      ],
      [
        "properties.hubResourceId",
        "2024-04-01",
        null,
      ],
      [
        "properties.imageBuildCompute",
        "2020-03-01",
        null,
      ],
      [
        "properties.ipAllowlist",
        "2026-03-01",
        null,
      ],
      [
        "properties.keyVault",
        "2018-11-19",
        null,
      ],
      [
        "properties.keyVaults",
        "2026-03-01",
        null,
      ],
      [
        "properties.managedNetwork",
        "2023-10-01",
        null,
      ],
      [
        "properties.managedNetwork.enableNetworkMonitor",
        "2025-09-01",
        null,
      ],
      [
        "properties.managedNetwork.isolationMode",
        "2023-10-01",
        null,
      ],
      [
        "properties.managedNetwork.outboundRules",
        "2023-10-01",
        null,
      ],
      [
        "properties.managedNetwork.status",
        "2023-10-01",
        null,
      ],
      [
        "properties.managedNetwork.status.sparkReady",
        "2023-10-01",
        null,
      ],
      [
        "properties.managedNetwork.status.status",
        "2023-10-01",
        null,
      ],
      [
        "properties.managedNetwork.firewallSku",
        "2024-10-01",
        null,
      ],
      [
        "properties.managedNetwork.managedNetworkKind",
        "2025-04-01",
        null,
      ],
      [
        "properties.networkAcls",
        "2026-03-01",
        null,
      ],
      [
        "properties.networkAcls.defaultAction",
        "2025-12-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules",
        "2025-12-01",
        null,
      ],
      [
        "properties.networkAcls.ipRules[].value",
        "2025-12-01",
        null,
      ],
      [
        "properties.primaryUserAssignedIdentity",
        "2021-01-01",
        null,
      ],
      [
        "properties.provisionNetworkNow",
        "2025-06-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-07-01",
        null,
      ],
      [
        "properties.serverlessComputeSettings",
        "2023-10-01",
        null,
      ],
      [
        "properties.serverlessComputeSettings.serverlessComputeCustomSubnet",
        "2023-10-01",
        null,
      ],
      [
        "properties.serverlessComputeSettings.serverlessComputeNoPublicIP",
        "2023-10-01",
        null,
      ],
      [
        "properties.serviceManagedResourcesSettings",
        "2021-01-01",
        null,
      ],
      [
        "properties.serviceManagedResourcesSettings.cosmosDb",
        "2021-01-01",
        null,
      ],
      [
        "properties.serviceManagedResourcesSettings.cosmosDb.collectionsThroughput",
        "2021-01-01",
        null,
      ],
      [
        "properties.sharedPrivateLinkResources",
        "2020-03-01",
        null,
      ],
      [
        "properties.sharedPrivateLinkResources[].name",
        "2020-03-01",
        null,
      ],
      [
        "properties.sharedPrivateLinkResources[].properties",
        "2020-03-01",
        null,
      ],
      [
        "properties.sharedPrivateLinkResources[].properties.groupId",
        "2020-03-01",
        null,
      ],
      [
        "properties.sharedPrivateLinkResources[].properties.privateLinkResourceId",
        "2020-03-01",
        null,
      ],
      [
        "properties.sharedPrivateLinkResources[].properties.requestMessage",
        "2020-03-01",
        null,
      ],
      [
        "properties.sharedPrivateLinkResources[].properties.status",
        "2020-03-01",
        null,
      ],
      [
        "properties.softDeleteRetentionInDays",
        "2026-03-01",
        null,
      ],
      [
        "properties.storageAccount",
        "2018-11-19",
        null,
      ],
      [
        "properties.storageAccounts",
        "2026-03-01",
        null,
      ],
      [
        "properties.systemDatastoresAuthMode",
        "2025-06-01",
        null,
      ],
      [
        "properties.v1LegacyMode",
        "2022-05-01",
        null,
      ],
      [
        "properties.workspaceHubConfig",
        "2024-04-01",
        null,
      ],
      [
        "properties.workspaceHubConfig.additionalWorkspaceStorageAccounts",
        "2024-04-01",
        null,
      ],
      [
        "properties.workspaceHubConfig.defaultWorkspaceResourceGroup",
        "2024-04-01",
        null,
      ],
      [
        "identity",
        "2018-11-19",
        null,
      ],
      [
        "identity.type",
        "2018-11-19",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2020-04-01",
        null,
      ],
      [
        "kind",
        "2023-10-01",
        null,
      ],
      [
        "location",
        "2018-11-19",
        null,
      ],
      [
        "sku",
        "2019-11-01",
        null,
      ],
      [
        "sku.name",
        "2019-11-01",
        null,
      ],
      [
        "sku.tier",
        "2019-11-01",
        null,
      ],
      [
        "sku.size",
        "2022-05-01",
        null,
      ],
      [
        "sku.family",
        "2022-05-01",
        null,
      ],
      [
        "sku.capacity",
        "2022-05-01",
        null,
      ],
      [
        "tags",
        "2018-11-19",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentityForCmkInput = z.object({
  "userAssignedIdentity": z.string().describe(
    "UserAssignedIdentity to be used to fetch the encryption key from keyVault",
  ).nullish(),
});

const KeyVaultPropertiesInput = z.object({
  "identityClientId": z.string().describe(
    "Currently, we support only SystemAssigned MSI.\nWe need this when we support UserAssignedIdentities",
  ).nullish(),
  "keyIdentifier": z.string().describe(
    "KeyVault key identifier to encrypt the data",
  ),
  "keyVaultArmId": z.string().describe(
    "KeyVault Arm Id that contains the data encryption key",
  ),
});

const EncryptionPropertyInput = z.object({
  "cosmosDbResourceId": z.string().describe(
    "The byok cosmosdb account that customer brings to store customer's data\nwith encryption",
  ).nullish(),
  "identity": IdentityForCmkInput.describe(
    "Identity to be used with the keyVault",
  ).nullish(),
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "KeyVault details to do the encryption",
  ),
  "searchAccountResourceId": z.string().describe(
    "The byok search account that customer brings to store customer's data\nwith encryption",
  ).nullish(),
  "status": z.string().describe(
    "Indicates whether or not the encryption is enabled for the workspace. Known values: Enabled, Disabled.",
  ),
  "storageAccountResourceId": z.string().describe(
    "The byok storage account that customer brings to store customer's data\nwith encryption",
  ).nullish(),
});

const ComputeRuntimeDtoInput = z.object({
  "sparkRuntimeVersion": z.string().nullish(),
});

const FeatureStoreSettingsInput = z.object({
  "computeRuntime": ComputeRuntimeDtoInput.nullish(),
  "offlineStoreConnectionName": z.string().nullish(),
  "onlineStoreConnectionName": z.string().nullish(),
});

const OutboundRuleInput = z.looseObject({
  "category": z.string().describe(
    "Category of a managed network Outbound Rule of a machine learning workspace. Known values: Required, Recommended, UserDefined, Dependency.",
  ).nullish(),
  "status": z.string().describe(
    "Type of a managed network Outbound Rule of a machine learning workspace. Known values: Inactive, Active, Provisioning, Deleting, Failed.",
  ).nullish(),
  "type": z.string().describe(
    "Type of a managed network Outbound Rule of a machine learning workspace. Known values: FQDN, PrivateEndpoint, ServiceTag.",
  ),
});

const ManagedNetworkProvisionStatusInput = z.object({
  "sparkReady": z.boolean().nullish(),
  "status": z.string().describe(
    "Status for the managed network of a machine learning workspace. Known values: Inactive, Active.",
  ).nullish(),
});

const ManagedNetworkSettingsInput = z.object({
  "enableNetworkMonitor": z.boolean().describe(
    "A flag to indicate if monitoring needs to be enabled for the managed network.",
  ).nullish(),
  "isolationMode": z.string().describe(
    "Isolation mode for the managed network of a machine learning workspace. Known values: Disabled, AllowInternetOutbound, AllowOnlyApprovedOutbound.",
  ).nullish(),
  "outboundRules": z.record(z.string(), OutboundRuleInput.nullable()).nullable()
    .describe("Dictionary of <OutboundRule>").nullish(),
  "status": ManagedNetworkProvisionStatusInput.describe(
    "Status of the Provisioning for the managed network of a machine learning workspace.",
  ).nullish(),
  "firewallSku": z.string().describe(
    "Firewall Sku used for FQDN Rules Known values: Standard, Basic.",
  ).nullish(),
  "managedNetworkKind": z.string().describe(
    "The Kind of the managed network. Users can switch from V1 to V2 for granular access controls, but cannot switch back to V1 once V2 is enabled. Known values: V1, V2.",
  ).nullish(),
});

const IPRuleInput = z.object({
  "value": z.string().describe(
    "An IPv4 address range in CIDR notation, such as '124.56.78.91' (simple IP address) or '124.56.78.0/24' (all addresses that start with 124.56.78). Value could be 'Allow' or  'Deny'.",
  ).nullish(),
});

const NetworkAclsInput = z.object({
  "defaultAction": z.string().describe(
    "The default action when no rule from ipRules and from virtualNetworkRules match. This is only used after the bypass property has been evaluated. Known values: Deny, Allow.",
  ).nullish(),
  "ipRules": z.array(IPRuleInput).describe(
    "Rules governing the accessibility of a resource from a specific ip address or ip range.",
  ).nullish(),
});

const ServerlessComputeSettingsInput = z.object({
  "serverlessComputeCustomSubnet": z.string().describe(
    "The resource ID of an existing virtual network subnet in which serverless compute nodes should be deployed",
  ).nullish(),
  "serverlessComputeNoPublicIP": z.boolean().describe(
    "The flag to signal if serverless compute nodes deployed in custom vNet would have no public IP addresses for a workspace with private endpoint",
  ).nullish(),
});

const CosmosDbSettingsInput = z.object({
  "collectionsThroughput": z.number().int().nullish(),
});

const ServiceManagedResourcesSettingsInput = z.object({
  "cosmosDb": CosmosDbSettingsInput.nullish(),
});

const SharedPrivateLinkResourcePropertyInput = z.object({
  "groupId": z.string().describe("group id of the private link").nullish(),
  "privateLinkResourceId": z.string().describe(
    "the resource id that private link links to",
  ).nullish(),
  "requestMessage": z.string().describe("Request message").nullish(),
  "status": z.string().describe(
    "Connection status of the service consumer with the service provider\\r\\nPossible state transitions\\r\\nPending -> Approved (Service provider approves the connection request)\\r\\nPending -> Rejected (Service provider rejects the connection request)\\r\\nPending -> Disconnected (Service provider deletes the connection)\\r\\nApproved -> Rejected (Service provider rejects the approved connection)\\r\\nApproved -> Disconnected (Service provider deletes the connection)\\r\\nRejected -> Pending (Service consumer re-initiates the connection request that was rejected)\\r\\nRejected -> Disconnected (Service provider deletes the connection) Known values: Approved, Pending, Rejected, Disconnected, Timeout.",
  ).nullish(),
});

const SharedPrivateLinkResourceInput = z.object({
  "name": z.string().describe("Unique name of the private link").nullish(),
  "properties": SharedPrivateLinkResourcePropertyInput.describe(
    "Properties of a shared private link resource.",
  ).nullish(),
});

const WorkspaceHubConfigInput = z.object({
  "additionalWorkspaceStorageAccounts": z.array(z.string()).nullish(),
  "defaultWorkspaceResourceGroup": z.string().nullish(),
});

const WorkspacePropertiesInput = z.object({
  "allowPublicAccessWhenBehindVnet": z.boolean().describe(
    "The flag to indicate whether to allow public access when behind VNet.",
  ).nullish(),
  "allowRoleAssignmentOnRG": z.boolean().describe(
    "The flag to indicate whether we will do role assignment for the workspace MSI on resource group level.",
  ).nullish(),
  "applicationInsights": z.string().describe(
    "ARM id of the application insights associated with this workspace.",
  ).nullish(),
  "associatedWorkspaces": z.array(z.string()).nullish(),
  "containerRegistries": z.array(z.string()).nullish(),
  "containerRegistry": z.string().describe(
    "ARM id of the container registry associated with this workspace.",
  ).nullish(),
  "description": z.string().describe("The description of this workspace.")
    .nullish(),
  "discoveryUrl": z.string().describe(
    "Url for the discovery service to identify regional endpoints for machine learning experimentation services",
  ).nullish(),
  "enableDataIsolation": z.boolean().nullish(),
  "enableServiceSideCMKEncryption": z.boolean().nullish(),
  "enableSimplifiedCmk": z.boolean().describe(
    "Flag to tell if simplified CMK should be enabled for this workspace.",
  ).nullish(),
  "enableSoftwareBillOfMaterials": z.boolean().describe(
    "Flag to tell if SoftwareBillOfMaterials should be enabled for this workspace.",
  ).nullish(),
  "encryption": EncryptionPropertyInput.nullish(),
  "existingWorkspaces": z.array(z.string()).nullish(),
  "featureStoreSettings": FeatureStoreSettingsInput.describe(
    "Settings for feature store type workspace.",
  ).nullish(),
  "friendlyName": z.string().describe(
    "The friendly name for this workspace. This name in mutable",
  ).nullish(),
  "hbiWorkspace": z.boolean().describe(
    "The flag to signal HBI data in the workspace and reduce diagnostic data collected by the service",
  ).nullish(),
  "hubResourceId": z.string().nullish(),
  "imageBuildCompute": z.string().describe("The compute name for image build")
    .nullish(),
  "ipAllowlist": z.array(z.string()).describe(
    "The list of IPv4  addresses that are allowed to access the workspace.",
  ).nullish(),
  "keyVault": z.string().describe(
    "ARM id of the key vault associated with this workspace. This cannot be changed once the workspace has been created",
  ).nullish(),
  "keyVaults": z.array(z.string()).nullish(),
  "managedNetwork": ManagedNetworkSettingsInput.nullish(),
  "networkAcls": NetworkAclsInput.describe(
    "A set of rules governing the network accessibility of the workspace.",
  ).nullish(),
  "primaryUserAssignedIdentity": z.string().describe(
    "The user assigned identity resource id that represents the workspace identity.",
  ).nullish(),
  "provisionNetworkNow": z.boolean().describe(
    "Set to trigger the provisioning of the managed VNet with the default Options when creating a Workspace with the managed VNet enabled, or else it does nothing.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether requests from Public Network are allowed. Known values: Enabled, Disabled.",
  ).nullish(),
  "serverlessComputeSettings": ServerlessComputeSettingsInput.describe(
    "Settings for serverless compute in a workspace",
  ).nullish(),
  "serviceManagedResourcesSettings": ServiceManagedResourcesSettingsInput
    .describe("The service managed resource settings.").nullish(),
  "sharedPrivateLinkResources": z.array(SharedPrivateLinkResourceInput)
    .describe("The list of shared private link resources in this workspace.")
    .nullish(),
  "softDeleteRetentionInDays": z.number().int().describe(
    "Retention time in days after workspace get soft deleted.",
  ).nullish(),
  "storageAccount": z.string().describe(
    "ARM id of the storage account associated with this workspace. This cannot be changed once the workspace has been created",
  ).nullish(),
  "storageAccounts": z.array(z.string()).nullish(),
  "systemDatastoresAuthMode": z.string().describe(
    "The auth mode used for accessing the system datastores of the workspace. Known values: AccessKey, Identity, UserDelegationSAS.",
  ).nullish(),
  "v1LegacyMode": z.boolean().describe(
    "Enabling v1_legacy_mode may prevent you from using features provided by the v2 API.",
  ).nullish(),
  "workspaceHubConfig": WorkspaceHubConfigInput.describe(
    "WorkspaceHub's configuration object.",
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

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const IdentityForCmkCreate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "identityClientId": z.string().nullish(),
  "keyIdentifier": z.string().nullish(),
  "keyVaultArmId": z.string().nullish(),
});

const EncryptionPropertyCreate: z.ZodType = z.object({
  "cosmosDbResourceId": z.string().nullish(),
  "identity": IdentityForCmkCreate.nullish(),
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
  "searchAccountResourceId": z.string().nullish(),
  "status": z.string().nullish(),
  "storageAccountResourceId": z.string().nullish(),
});

const ComputeRuntimeDtoCreate: z.ZodType = z.object({
  "sparkRuntimeVersion": z.string().nullish(),
});

const FeatureStoreSettingsCreate: z.ZodType = z.object({
  "computeRuntime": ComputeRuntimeDtoCreate.nullish(),
  "offlineStoreConnectionName": z.string().nullish(),
  "onlineStoreConnectionName": z.string().nullish(),
});

const FqdnOutboundRuleCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("FQDN"),
  "destination": z.string().nullish(),
});

const PrivateEndpointDestinationCreate: z.ZodType = z.object({
  "serviceResourceId": z.string().nullish(),
  "sparkEnabled": z.boolean().nullish(),
  "sparkStatus": z.string().nullish(),
  "subresourceTarget": z.string().nullish(),
});

const PrivateEndpointOutboundRuleCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("PrivateEndpoint"),
  "destination": PrivateEndpointDestinationCreate.nullish(),
  "fqdns": z.array(z.string()).nullish(),
});

const ServiceTagDestinationCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "addressPrefixes": z.array(z.string()).nullish(),
  "portRanges": z.string().nullish(),
  "protocol": z.string().nullish(),
  "serviceTag": z.string().nullish(),
});

const ServiceTagOutboundRuleCreate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("ServiceTag"),
  "destination": ServiceTagDestinationCreate.nullish(),
});

const OutboundRuleCreate: z.ZodType = z.union([
  FqdnOutboundRuleCreate,
  PrivateEndpointOutboundRuleCreate,
  ServiceTagOutboundRuleCreate,
  z.object({
    "category": z.string().nullish(),
    "status": z.string().nullish(),
    "type": z.string().nullish(),
  }),
]);

const ManagedNetworkProvisionStatusCreate: z.ZodType = z.object({
  "sparkReady": z.boolean().nullish(),
  "status": z.string().nullish(),
});

const ManagedNetworkSettingsCreate: z.ZodType = z.object({
  "enableNetworkMonitor": z.boolean().nullish(),
  "isolationMode": z.string().nullish(),
  "outboundRules": z.record(z.string(), OutboundRuleCreate.nullable())
    .nullable().nullish(),
  "status": ManagedNetworkProvisionStatusCreate.nullish(),
  "firewallSku": z.string().nullish(),
  "managedNetworkKind": z.string().nullish(),
});

const IPRuleCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const NetworkAclsCreate: z.ZodType = z.object({
  "defaultAction": z.string().nullish(),
  "ipRules": z.array(IPRuleCreate).nullish(),
});

const ServerlessComputeSettingsCreate: z.ZodType = z.object({
  "serverlessComputeCustomSubnet": z.string().nullish(),
  "serverlessComputeNoPublicIP": z.boolean().nullish(),
});

const CosmosDbSettingsCreate: z.ZodType = z.object({
  "collectionsThroughput": z.number().int().nullish(),
});

const ServiceManagedResourcesSettingsCreate: z.ZodType = z.object({
  "cosmosDb": CosmosDbSettingsCreate.nullish(),
});

const SharedPrivateLinkResourcePropertyCreate: z.ZodType = z.object({
  "groupId": z.string().nullish(),
  "privateLinkResourceId": z.string().nullish(),
  "requestMessage": z.string().nullish(),
  "status": z.string().nullish(),
});

const SharedPrivateLinkResourceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": SharedPrivateLinkResourcePropertyCreate.nullish(),
});

const WorkspaceHubConfigCreate: z.ZodType = z.object({
  "additionalWorkspaceStorageAccounts": z.array(z.string()).nullish(),
  "defaultWorkspaceResourceGroup": z.string().nullish(),
});

const WorkspacePropertiesCreate: z.ZodType = z.object({
  "allowPublicAccessWhenBehindVnet": z.boolean().nullish(),
  "allowRoleAssignmentOnRG": z.boolean().nullish(),
  "applicationInsights": z.string().nullish(),
  "associatedWorkspaces": z.array(z.string()).nullish(),
  "containerRegistries": z.array(z.string()).nullish(),
  "containerRegistry": z.string().nullish(),
  "description": z.string().nullish(),
  "discoveryUrl": z.string().nullish(),
  "enableDataIsolation": z.boolean().nullish(),
  "enableServiceSideCMKEncryption": z.boolean().nullish(),
  "enableSimplifiedCmk": z.boolean().nullish(),
  "enableSoftwareBillOfMaterials": z.boolean().nullish(),
  "encryption": EncryptionPropertyCreate.nullish(),
  "existingWorkspaces": z.array(z.string()).nullish(),
  "featureStoreSettings": FeatureStoreSettingsCreate.nullish(),
  "friendlyName": z.string().nullish(),
  "hbiWorkspace": z.boolean().nullish(),
  "hubResourceId": z.string().nullish(),
  "imageBuildCompute": z.string().nullish(),
  "ipAllowlist": z.array(z.string()).nullish(),
  "keyVault": z.string().nullish(),
  "keyVaults": z.array(z.string()).nullish(),
  "managedNetwork": ManagedNetworkSettingsCreate.nullish(),
  "networkAcls": NetworkAclsCreate.nullish(),
  "primaryUserAssignedIdentity": z.string().nullish(),
  "provisionNetworkNow": z.boolean().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "serverlessComputeSettings": ServerlessComputeSettingsCreate.nullish(),
  "serviceManagedResourcesSettings": ServiceManagedResourcesSettingsCreate
    .nullish(),
  "sharedPrivateLinkResources": z.array(SharedPrivateLinkResourceCreate)
    .nullish(),
  "softDeleteRetentionInDays": z.number().int().nullish(),
  "storageAccount": z.string().nullish(),
  "storageAccounts": z.array(z.string()).nullish(),
  "systemDatastoresAuthMode": z.string().nullish(),
  "v1LegacyMode": z.boolean().nullish(),
  "workspaceHubConfig": WorkspaceHubConfigCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const EncryptionKeyVaultUpdatePropertiesUpdate: z.ZodType = z.object({
  "keyIdentifier": z.string().nullish(),
});

const EncryptionUpdatePropertiesUpdate: z.ZodType = z.object({
  "keyVaultProperties": EncryptionKeyVaultUpdatePropertiesUpdate.nullish(),
});

const ComputeRuntimeDtoUpdate: z.ZodType = z.object({
  "sparkRuntimeVersion": z.string().nullish(),
});

const FeatureStoreSettingsUpdate: z.ZodType = z.object({
  "computeRuntime": ComputeRuntimeDtoUpdate.nullish(),
  "offlineStoreConnectionName": z.string().nullish(),
  "onlineStoreConnectionName": z.string().nullish(),
});

const FqdnOutboundRuleUpdate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("FQDN"),
  "destination": z.string().nullish(),
});

const PrivateEndpointDestinationUpdate: z.ZodType = z.object({
  "serviceResourceId": z.string().nullish(),
  "sparkEnabled": z.boolean().nullish(),
  "sparkStatus": z.string().nullish(),
  "subresourceTarget": z.string().nullish(),
});

const PrivateEndpointOutboundRuleUpdate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("PrivateEndpoint"),
  "destination": PrivateEndpointDestinationUpdate.nullish(),
  "fqdns": z.array(z.string()).nullish(),
});

const ServiceTagDestinationUpdate: z.ZodType = z.object({
  "action": z.string().nullish(),
  "addressPrefixes": z.array(z.string()).nullish(),
  "portRanges": z.string().nullish(),
  "protocol": z.string().nullish(),
  "serviceTag": z.string().nullish(),
});

const ServiceTagOutboundRuleUpdate: z.ZodType = z.object({
  "category": z.string().nullish(),
  "status": z.string().nullish(),
  "type": z.literal("ServiceTag"),
  "destination": ServiceTagDestinationUpdate.nullish(),
});

const OutboundRuleUpdate: z.ZodType = z.union([
  FqdnOutboundRuleUpdate,
  PrivateEndpointOutboundRuleUpdate,
  ServiceTagOutboundRuleUpdate,
  z.object({
    "category": z.string().nullish(),
    "status": z.string().nullish(),
    "type": z.string().nullish(),
  }),
]);

const ManagedNetworkProvisionStatusUpdate: z.ZodType = z.object({
  "sparkReady": z.boolean().nullish(),
  "status": z.string().nullish(),
});

const ManagedNetworkSettingsUpdate: z.ZodType = z.object({
  "enableNetworkMonitor": z.boolean().nullish(),
  "isolationMode": z.string().nullish(),
  "outboundRules": z.record(z.string(), OutboundRuleUpdate.nullable())
    .nullable().nullish(),
  "status": ManagedNetworkProvisionStatusUpdate.nullish(),
  "firewallSku": z.string().nullish(),
  "managedNetworkKind": z.string().nullish(),
});

const IPRuleUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const NetworkAclsUpdate: z.ZodType = z.object({
  "defaultAction": z.string().nullish(),
  "ipRules": z.array(IPRuleUpdate).nullish(),
});

const ServerlessComputeSettingsUpdate: z.ZodType = z.object({
  "serverlessComputeCustomSubnet": z.string().nullish(),
  "serverlessComputeNoPublicIP": z.boolean().nullish(),
});

const CosmosDbSettingsUpdate: z.ZodType = z.object({
  "collectionsThroughput": z.number().int().nullish(),
});

const ServiceManagedResourcesSettingsUpdate: z.ZodType = z.object({
  "cosmosDb": CosmosDbSettingsUpdate.nullish(),
});

const WorkspacePropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "allowRoleAssignmentOnRG": z.boolean().nullish(),
  "applicationInsights": z.string().nullish(),
  "containerRegistry": z.string().nullish(),
  "description": z.string().nullish(),
  "enableDataIsolation": z.boolean().nullish(),
  "enableSoftwareBillOfMaterials": z.boolean().nullish(),
  "encryption": EncryptionUpdatePropertiesUpdate.nullish(),
  "featureStoreSettings": FeatureStoreSettingsUpdate.nullish(),
  "friendlyName": z.string().nullish(),
  "imageBuildCompute": z.string().nullish(),
  "ipAllowlist": z.array(z.string()).nullish(),
  "managedNetwork": ManagedNetworkSettingsUpdate.nullish(),
  "networkAcls": NetworkAclsUpdate.nullish(),
  "primaryUserAssignedIdentity": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "serverlessComputeSettings": ServerlessComputeSettingsUpdate.nullish(),
  "serviceManagedResourcesSettings": ServiceManagedResourcesSettingsUpdate
    .nullish(),
  "softDeleteRetentionInDays": z.number().int().nullish(),
  "systemDatastoresAuthMode": z.string().nullish(),
  "v1LegacyMode": z.boolean().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const DiagnoseRequestPropertiesInput = z.object({
  "applicationInsights": z.record(z.string(), z.unknown().nullable()).describe(
    "Setting for diagnosing dependent application insights",
  ).nullish(),
  "containerRegistry": z.record(z.string(), z.unknown().nullable()).describe(
    "Setting for diagnosing dependent container registry",
  ).nullish(),
  "dnsResolution": z.record(z.string(), z.unknown().nullable()).describe(
    "Setting for diagnosing dns resolution",
  ).nullish(),
  "keyVault": z.record(z.string(), z.unknown().nullable()).describe(
    "Setting for diagnosing dependent key vault",
  ).nullish(),
  "nsg": z.record(z.string(), z.unknown().nullable()).describe(
    "Setting for diagnosing network security group",
  ).nullish(),
  "others": z.record(z.string(), z.unknown().nullable()).describe(
    "Setting for diagnosing unclassified category of problems",
  ).nullish(),
  "requiredResourceProviders": z.record(z.string(), z.unknown().nullable())
    .describe(
      "Setting for diagnosing the presence of required resource providers in the workspace.",
    ).nullish(),
  "resourceLock": z.record(z.string(), z.unknown().nullable()).describe(
    "Setting for diagnosing resource lock",
  ).nullish(),
  "storageAccount": z.record(z.string(), z.unknown().nullable()).describe(
    "Setting for diagnosing dependent storage account",
  ).nullish(),
  "udr": z.record(z.string(), z.unknown().nullable()).describe(
    "Setting for diagnosing user defined routing",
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

const IdentityForCmk = z.looseObject({
  "userAssignedIdentity": z.string().describe(
    "UserAssignedIdentity to be used to fetch the encryption key from keyVault",
  ).nullish(),
});

const KeyVaultProperties = z.looseObject({
  "identityClientId": z.string().describe(
    "Currently, we support only SystemAssigned MSI.\nWe need this when we support UserAssignedIdentities",
  ).nullish(),
  "keyIdentifier": z.string().describe(
    "KeyVault key identifier to encrypt the data",
  ).nullish(),
  "keyVaultArmId": z.string().describe(
    "KeyVault Arm Id that contains the data encryption key",
  ).nullish(),
});

const EncryptionProperty = z.looseObject({
  "cosmosDbResourceId": z.string().describe(
    "The byok cosmosdb account that customer brings to store customer's data\nwith encryption",
  ).nullish(),
  "identity": IdentityForCmk.describe("Identity to be used with the keyVault")
    .nullish(),
  "keyVaultProperties": KeyVaultProperties.describe(
    "KeyVault details to do the encryption",
  ).nullish(),
  "searchAccountResourceId": z.string().describe(
    "The byok search account that customer brings to store customer's data\nwith encryption",
  ).nullish(),
  "status": z.string().describe(
    "Indicates whether or not the encryption is enabled for the workspace.",
  ).nullish(),
  "storageAccountResourceId": z.string().describe(
    "The byok storage account that customer brings to store customer's data\nwith encryption",
  ).nullish(),
});

const ComputeRuntimeDto = z.looseObject({
  "sparkRuntimeVersion": z.string().nullish(),
});

const FeatureStoreSettings = z.looseObject({
  "computeRuntime": ComputeRuntimeDto.nullish(),
  "offlineStoreConnectionName": z.string().nullish(),
  "onlineStoreConnectionName": z.string().nullish(),
});

const OutboundRule = z.looseObject({
  "category": z.string().describe(
    "Category of a managed network Outbound Rule of a machine learning workspace.",
  ).nullish(),
  "status": z.string().describe(
    "Type of a managed network Outbound Rule of a machine learning workspace.",
  ).nullish(),
  "type": z.string().describe(
    "Type of a managed network Outbound Rule of a machine learning workspace.",
  ).nullish(),
  "errorInformation": z.string().describe(
    "Error information about an outbound rule of a machine learning workspace if RuleStatus is failed.",
  ).nullish(),
  "parentRuleNames": z.array(z.string()).nullish(),
});

const ManagedNetworkProvisionStatus = z.looseObject({
  "sparkReady": z.boolean().nullish(),
  "status": z.string().describe(
    "Status for the managed network of a machine learning workspace.",
  ).nullish(),
});

const ManagedNetworkSettings = z.looseObject({
  "enableNetworkMonitor": z.boolean().describe(
    "A flag to indicate if monitoring needs to be enabled for the managed network.",
  ).nullish(),
  "isolationMode": z.string().describe(
    "Isolation mode for the managed network of a machine learning workspace.",
  ).nullish(),
  "networkId": z.string().nullish(),
  "outboundRules": z.record(z.string(), OutboundRule.nullable()).nullable()
    .describe("Dictionary of <OutboundRule>").nullish(),
  "status": ManagedNetworkProvisionStatus.describe(
    "Status of the Provisioning for the managed network of a machine learning workspace.",
  ).nullish(),
  "firewallSku": z.string().describe("Firewall Sku used for FQDN Rules")
    .nullish(),
  "managedNetworkKind": z.string().describe(
    "The Kind of the managed network. Users can switch from V1 to V2 for granular access controls, but cannot switch back to V1 once V2 is enabled.",
  ).nullish(),
  "firewallPublicIpAddress": z.string().nullable().describe(
    "Public IP address assigned to the Azure Firewall.",
  ).nullish(),
});

const IPRule = z.looseObject({
  "value": z.string().describe(
    "An IPv4 address range in CIDR notation, such as '124.56.78.91' (simple IP address) or '124.56.78.0/24' (all addresses that start with 124.56.78). Value could be 'Allow' or  'Deny'.",
  ).nullish(),
});

const NetworkAcls = z.looseObject({
  "defaultAction": z.string().describe(
    "The default action when no rule from ipRules and from virtualNetworkRules match. This is only used after the bypass property has been evaluated.",
  ).nullish(),
  "ipRules": z.array(IPRule).describe(
    "Rules governing the accessibility of a resource from a specific ip address or ip range.",
  ).nullish(),
});

const NotebookPreparationError = z.looseObject({
  "errorMessage": z.string().nullish(),
  "statusCode": z.number().int().nullish(),
});

const NotebookResourceInfo = z.looseObject({
  "fqdn": z.string().nullish(),
  "isPrivateLinkEnabled": z.boolean().nullish(),
  "notebookPreparationError": NotebookPreparationError.describe(
    "The error that occurs when preparing notebook.",
  ).nullish(),
  "resourceId": z.string().describe(
    "the data plane resourceId that used to initialize notebook component",
  ).nullish(),
});

const WorkspacePrivateEndpointResource = z.looseObject({
  "id": z.string().describe(
    "e.g. /subscriptions/{networkSubscriptionId}/resourceGroups/{rgName}/providers/Microsoft.Network/privateEndpoints/{privateEndpointName}",
  ).nullish(),
  "subnetArmId": z.string().describe(
    "The subnetId that the private endpoint is connected to.",
  ).nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "actionsRequired": z.string().describe(
    'Some RP chose "None". Other RPs use this for region expansion.',
  ).nullish(),
  "description": z.string().describe(
    "User-defined message that, per NRP doc, may be used for approval-related message.",
  ).nullish(),
  "status": z.string().describe(
    "Connection status of the service consumer with the service provider\\r\\nPossible state transitions\\r\\nPending -> Approved (Service provider approves the connection request)\\r\\nPending -> Rejected (Service provider rejects the connection request)\\r\\nPending -> Disconnected (Service provider deletes the connection)\\r\\nApproved -> Rejected (Service provider rejects the approved connection)\\r\\nApproved -> Disconnected (Service provider deletes the connection)\\r\\nRejected -> Pending (Service consumer re-initiates the connection request that was rejected)\\r\\nRejected -> Disconnected (Service provider deletes the connection)",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": WorkspacePrivateEndpointResource.nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("The connection state.").nullish(),
  "provisioningState": z.string().describe("The current provisioning state.")
    .nullish(),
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

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("NRP Private Endpoint Connection Name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Private endpoint connection properties.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "sku": Sku.describe(
    "Optional. This field is required to be implemented by the RP because AML is supporting more than one tier",
  ).nullish(),
  "location": z.string().describe("*Same as workspace location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const ServerlessComputeSettings = z.looseObject({
  "serverlessComputeCustomSubnet": z.string().describe(
    "The resource ID of an existing virtual network subnet in which serverless compute nodes should be deployed",
  ).nullish(),
  "serverlessComputeNoPublicIP": z.boolean().describe(
    "The flag to signal if serverless compute nodes deployed in custom vNet would have no public IP addresses for a workspace with private endpoint",
  ).nullish(),
});

const CosmosDbSettings = z.looseObject({
  "collectionsThroughput": z.number().int().nullish(),
});

const ServiceManagedResourcesSettings = z.looseObject({
  "cosmosDb": CosmosDbSettings.nullish(),
});

const SharedPrivateLinkResourceProperty = z.looseObject({
  "groupId": z.string().describe("group id of the private link").nullish(),
  "privateLinkResourceId": z.string().describe(
    "the resource id that private link links to",
  ).nullish(),
  "requestMessage": z.string().describe("Request message").nullish(),
  "status": z.string().describe(
    "Connection status of the service consumer with the service provider\\r\\nPossible state transitions\\r\\nPending -> Approved (Service provider approves the connection request)\\r\\nPending -> Rejected (Service provider rejects the connection request)\\r\\nPending -> Disconnected (Service provider deletes the connection)\\r\\nApproved -> Rejected (Service provider rejects the approved connection)\\r\\nApproved -> Disconnected (Service provider deletes the connection)\\r\\nRejected -> Pending (Service consumer re-initiates the connection request that was rejected)\\r\\nRejected -> Disconnected (Service provider deletes the connection)",
  ).nullish(),
});

const SharedPrivateLinkResource = z.looseObject({
  "name": z.string().describe("Unique name of the private link").nullish(),
  "properties": SharedPrivateLinkResourceProperty.describe(
    "Properties of a shared private link resource.",
  ).nullish(),
});

const WorkspaceHubConfig = z.looseObject({
  "additionalWorkspaceStorageAccounts": z.array(z.string()).nullish(),
  "defaultWorkspaceResourceGroup": z.string().nullish(),
});

const WorkspaceProperties = z.looseObject({
  "agentsEndpointUri": z.string().describe(
    "The URI of agents endpoint associated with this workspace.",
  ).nullish(),
  "allowPublicAccessWhenBehindVnet": z.boolean().describe(
    "The flag to indicate whether to allow public access when behind VNet.",
  ).nullish(),
  "allowRoleAssignmentOnRG": z.boolean().describe(
    "The flag to indicate whether we will do role assignment for the workspace MSI on resource group level.",
  ).nullish(),
  "applicationInsights": z.string().describe(
    "ARM id of the application insights associated with this workspace.",
  ).nullish(),
  "associatedWorkspaces": z.array(z.string()).nullish(),
  "containerRegistries": z.array(z.string()).nullish(),
  "containerRegistry": z.string().describe(
    "ARM id of the container registry associated with this workspace.",
  ).nullish(),
  "description": z.string().describe("The description of this workspace.")
    .nullish(),
  "discoveryUrl": z.string().describe(
    "Url for the discovery service to identify regional endpoints for machine learning experimentation services",
  ).nullish(),
  "enableDataIsolation": z.boolean().nullish(),
  "enableServiceSideCMKEncryption": z.boolean().nullish(),
  "enableSimplifiedCmk": z.boolean().describe(
    "Flag to tell if simplified CMK should be enabled for this workspace.",
  ).nullish(),
  "enableSoftwareBillOfMaterials": z.boolean().describe(
    "Flag to tell if SoftwareBillOfMaterials should be enabled for this workspace.",
  ).nullish(),
  "encryption": EncryptionProperty.nullish(),
  "existingWorkspaces": z.array(z.string()).nullish(),
  "featureStoreSettings": FeatureStoreSettings.describe(
    "Settings for feature store type workspace.",
  ).nullish(),
  "friendlyName": z.string().describe(
    "The friendly name for this workspace. This name in mutable",
  ).nullish(),
  "hbiWorkspace": z.boolean().describe(
    "The flag to signal HBI data in the workspace and reduce diagnostic data collected by the service",
  ).nullish(),
  "hubResourceId": z.string().nullish(),
  "imageBuildCompute": z.string().describe("The compute name for image build")
    .nullish(),
  "ipAllowlist": z.array(z.string()).describe(
    "The list of IPv4  addresses that are allowed to access the workspace.",
  ).nullish(),
  "keyVault": z.string().describe(
    "ARM id of the key vault associated with this workspace. This cannot be changed once the workspace has been created",
  ).nullish(),
  "keyVaults": z.array(z.string()).nullish(),
  "managedNetwork": ManagedNetworkSettings.nullish(),
  "mlFlowTrackingUri": z.string().describe(
    "The URI associated with this workspace that machine learning flow must point at to set up tracking.",
  ).nullish(),
  "networkAcls": NetworkAcls.describe(
    "A set of rules governing the network accessibility of the workspace.",
  ).nullish(),
  "notebookInfo": NotebookResourceInfo.describe(
    "The notebook info of Azure ML workspace.",
  ).nullish(),
  "primaryUserAssignedIdentity": z.string().describe(
    "The user assigned identity resource id that represents the workspace identity.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of private endpoint connections in the workspace.",
  ).nullish(),
  "privateLinkCount": z.number().int().describe(
    "Count of private connections in the workspace",
  ).nullish(),
  "provisionNetworkNow": z.boolean().describe(
    "Set to trigger the provisioning of the managed VNet with the default Options when creating a Workspace with the managed VNet enabled, or else it does nothing.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current deployment state of workspace resource. The provisioningState is to indicate states for resource provisioning.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether requests from Public Network are allowed.",
  ).nullish(),
  "serverlessComputeSettings": ServerlessComputeSettings.describe(
    "Settings for serverless compute in a workspace",
  ).nullish(),
  "serviceManagedResourcesSettings": ServiceManagedResourcesSettings.describe(
    "The service managed resource settings.",
  ).nullish(),
  "serviceProvisionedResourceGroup": z.string().describe(
    "The name of the managed resource group created by workspace RP in customer subscription if the workspace is CMK workspace",
  ).nullish(),
  "sharedPrivateLinkResources": z.array(SharedPrivateLinkResource).describe(
    "The list of shared private link resources in this workspace.",
  ).nullish(),
  "softDeleteRetentionInDays": z.number().int().describe(
    "Retention time in days after workspace get soft deleted.",
  ).nullish(),
  "storageAccount": z.string().describe(
    "ARM id of the storage account associated with this workspace. This cannot be changed once the workspace has been created",
  ).nullish(),
  "storageAccounts": z.array(z.string()).nullish(),
  "storageHnsEnabled": z.boolean().describe(
    "If the storage associated with the workspace has hierarchical namespace(HNS) enabled.",
  ).nullish(),
  "systemDatastoresAuthMode": z.string().describe(
    "The auth mode used for accessing the system datastores of the workspace.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id associated with this workspace.",
  ).nullish(),
  "v1LegacyMode": z.boolean().describe(
    "Enabling v1_legacy_mode may prevent you from using features provided by the v2 API.",
  ).nullish(),
  "workspaceHubConfig": WorkspaceHubConfig.describe(
    "WorkspaceHub's configuration object.",
  ).nullish(),
  "workspaceId": z.string().describe(
    "The immutable id associated with this workspace.",
  ).nullish(),
});

const Workspace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Azure Machine Learning Workspace Name")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": WorkspaceProperties.describe(
    "Additional attributes of the entity.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "kind": z.string().nullish(),
  "location": z.string().nullish(),
  "sku": Sku.describe(
    "Optional. This field is required to be implemented by the RP because AML is supporting more than one tier",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": WorkspacePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
  "location": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": WorkspacePropertiesUpdateParametersUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the workspace (path parameter workspaceName).",
  ).optional(),
  "properties": z.object({
    "allowPublicAccessWhenBehindVnet": z.boolean().describe(
      "The flag to indicate whether to allow public access when behind VNet.",
    ).nullish(),
    "allowRoleAssignmentOnRG": z.boolean().describe(
      "The flag to indicate whether we will do role assignment for the workspace MSI on resource group level.",
    ).nullish(),
    "applicationInsights": z.string().describe(
      "ARM id of the application insights associated with this workspace.",
    ).nullish(),
    "associatedWorkspaces": z.array(z.string()).nullish(),
    "containerRegistries": z.array(z.string()).nullish(),
    "containerRegistry": z.string().describe(
      "ARM id of the container registry associated with this workspace.",
    ).nullish(),
    "description": z.string().describe("The description of this workspace.")
      .nullish(),
    "discoveryUrl": z.string().describe(
      "Url for the discovery service to identify regional endpoints for machine learning experimentation services",
    ).nullish(),
    "enableDataIsolation": z.boolean().nullish(),
    "enableServiceSideCMKEncryption": z.boolean().nullish(),
    "enableSimplifiedCmk": z.boolean().describe(
      "Flag to tell if simplified CMK should be enabled for this workspace.",
    ).nullish(),
    "enableSoftwareBillOfMaterials": z.boolean().describe(
      "Flag to tell if SoftwareBillOfMaterials should be enabled for this workspace.",
    ).nullish(),
    "encryption": z.object({
      "cosmosDbResourceId": z.string().describe(
        "The byok cosmosdb account that customer brings to store customer's data\nwith encryption",
      ).nullish(),
      "identity": IdentityForCmkInput.describe(
        "Identity to be used with the keyVault",
      ).nullish(),
      "keyVaultProperties": z.object({
        "identityClientId": z.string().describe(
          "Currently, we support only SystemAssigned MSI.\nWe need this when we support UserAssignedIdentities",
        ).nullish(),
        "keyIdentifier": z.string().describe(
          "KeyVault key identifier to encrypt the data",
        ).nullish(),
        "keyVaultArmId": z.string().describe(
          "KeyVault Arm Id that contains the data encryption key",
        ).nullish(),
      }).describe("KeyVault details to do the encryption").nullish(),
      "searchAccountResourceId": z.string().describe(
        "The byok search account that customer brings to store customer's data\nwith encryption",
      ).nullish(),
      "status": z.string().describe(
        "Indicates whether or not the encryption is enabled for the workspace. Known values: Enabled, Disabled.",
      ).nullish(),
      "storageAccountResourceId": z.string().describe(
        "The byok storage account that customer brings to store customer's data\nwith encryption",
      ).nullish(),
    }).nullish(),
    "existingWorkspaces": z.array(z.string()).nullish(),
    "featureStoreSettings": FeatureStoreSettingsInput.describe(
      "Settings for feature store type workspace.",
    ).nullish(),
    "friendlyName": z.string().describe(
      "The friendly name for this workspace. This name in mutable",
    ).nullish(),
    "hbiWorkspace": z.boolean().describe(
      "The flag to signal HBI data in the workspace and reduce diagnostic data collected by the service",
    ).nullish(),
    "hubResourceId": z.string().nullish(),
    "imageBuildCompute": z.string().describe("The compute name for image build")
      .nullish(),
    "ipAllowlist": z.array(z.string()).describe(
      "The list of IPv4  addresses that are allowed to access the workspace.",
    ).nullish(),
    "keyVault": z.string().describe(
      "ARM id of the key vault associated with this workspace. This cannot be changed once the workspace has been created",
    ).nullish(),
    "keyVaults": z.array(z.string()).nullish(),
    "managedNetwork": ManagedNetworkSettingsInput.nullish(),
    "networkAcls": NetworkAclsInput.describe(
      "A set of rules governing the network accessibility of the workspace.",
    ).nullish(),
    "primaryUserAssignedIdentity": z.string().describe(
      "The user assigned identity resource id that represents the workspace identity.",
    ).nullish(),
    "provisionNetworkNow": z.boolean().describe(
      "Set to trigger the provisioning of the managed VNet with the default Options when creating a Workspace with the managed VNet enabled, or else it does nothing.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Whether requests from Public Network are allowed. Known values: Enabled, Disabled.",
    ).nullish(),
    "serverlessComputeSettings": ServerlessComputeSettingsInput.describe(
      "Settings for serverless compute in a workspace",
    ).nullish(),
    "serviceManagedResourcesSettings": ServiceManagedResourcesSettingsInput
      .describe("The service managed resource settings.").nullish(),
    "sharedPrivateLinkResources": z.array(SharedPrivateLinkResourceInput)
      .describe("The list of shared private link resources in this workspace.")
      .nullish(),
    "softDeleteRetentionInDays": z.number().int().describe(
      "Retention time in days after workspace get soft deleted.",
    ).nullish(),
    "storageAccount": z.string().describe(
      "ARM id of the storage account associated with this workspace. This cannot be changed once the workspace has been created",
    ).nullish(),
    "storageAccounts": z.array(z.string()).nullish(),
    "systemDatastoresAuthMode": z.string().describe(
      "The auth mode used for accessing the system datastores of the workspace. Known values: AccessKey, Identity, UserDelegationSAS.",
    ).nullish(),
    "v1LegacyMode": z.boolean().describe(
      "Enabling v1_legacy_mode may prevent you from using features provided by the v2 API.",
    ).nullish(),
    "workspaceHubConfig": WorkspaceHubConfigInput.describe(
      "WorkspaceHub's configuration object.",
    ).nullish(),
  }).describe("Additional attributes of the entity.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "kind": z.string().nullish(),
  "location": z.string().nullish(),
  "sku": SkuInput.describe(
    "Optional. This field is required to be implemented by the RP because AML is supporting more than one tier",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces. Registered at `@swamp/azure/machinelearningservices/workspace`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.MachineLearningServices/workspaces as last read from Azure",
      schema: Workspace,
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
      description: "A workspace found by list, named from its ARM ID",
      schema: Workspace,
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
        "Create the workspace, or converge it to the definition (PUT is idempotent).",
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
        "Gets the properties of the specified machine learning workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a machine learning workspace with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a machine learning workspace.",
      arguments: z.object({
        "forceToPurge": z.boolean().describe(
          "Flag to indicate delete is a purge request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "kindArg": z.string().describe("Kind of workspace.").optional(),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
        "aiCapabilities": z.string().optional(),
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
    "workspacesList": {
      description: "Lists all enabled features for a workspace",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["workspacesList"],
          "workspacesList",
          args,
          false,
        ),
    },
    "diagnose": {
      description: "Diagnose workspace setup issue.",
      arguments: z.object({
        "value": DiagnoseRequestPropertiesInput.nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["diagnose"], "diagnose", args, true),
    },
    "listKeys": {
      description:
        "Lists all the keys associated with this workspace. This includes keys for the storage account, app insights and password for container registry.",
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
    "listNotebookAccessToken": {
      description: "Get Azure Machine Learning Workspace notebook access token",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listNotebookAccessToken"],
          "listNotebookAccessToken",
          args,
          false,
          "secretResult",
        ),
    },
    "listNotebookKeys": {
      description: "Lists keys of Azure Machine Learning Workspaces notebook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listNotebookKeys"],
          "listNotebookKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "listStorageAccountKeys": {
      description:
        "Lists keys of Azure Machine Learning Workspace's storage account.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listStorageAccountKeys"],
          "listStorageAccountKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "listOutboundNetworkDependenciesEndpoints": {
      description:
        "Called by Client (Portal, CLI, etc) to get a list of all external outbound dependencies (FQDNs) programmatically.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listOutboundNetworkDependenciesEndpoints"],
          "listOutboundNetworkDependenciesEndpoints",
          args,
          false,
        ),
    },
    "prepareNotebook": {
      description:
        "Prepare Azure Machine Learning Workspace's notebook resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["prepareNotebook"],
          "prepareNotebook",
          args,
          true,
        ),
    },
    "resyncKeys": {
      description:
        "Resync all the keys associated with this workspace.This includes keys for the storage account, app insights and password for container registry",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resyncKeys"],
          "resyncKeys",
          args,
          true,
        ),
    },
    "getAllModels": {
      description:
        "Get models under the Azure ML workspace for all Azure OpenAI connections that the user can deploy.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAllModels"],
          "getAllModels",
          args,
          false,
        ),
    },
    "getInWorkspace": {
      description: "Get all the deployments under the workspace scope.",
      arguments: z.object({
        "endpointType": z.string().describe(
          "Endpoint type filter Known values: Azure.OpenAI, Azure.Speech, Azure.ContentSafety, Azure.Llama, managedOnlineEndpoint, serverlessEndpoint.",
        ).optional(),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getInWorkspace"],
          "getInWorkspace",
          args,
          false,
        ),
    },
    "privateLinkResourcesList": {
      description:
        'Called by Client (Portal, CLI, etc) to get available "private link resources" for the workspace.',
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["privateLinkResourcesList"],
          "privateLinkResourcesList",
          args,
          false,
        ),
    },
    "provisionManagedNetwork": {
      description:
        "Provisions the managed network of a machine learning workspace.",
      arguments: z.object({
        "includeSpark": z.boolean().nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["provisionManagedNetwork"],
          "provisionManagedNetwork",
          args,
          true,
        ),
    },
  },
};
