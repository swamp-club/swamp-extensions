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

// Auto-generated extension model for @swamp/azure/machinelearningservices/workspace-compute
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.MachineLearningServices/workspaces/computes.
 *
 * Machine Learning compute object wrapped into ARM resource envelope.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}",
    "lro": true,
    "query": [
      {
        "arg": "underlyingResourceAction",
        "wire": "underlyingResourceAction",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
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
  "updateCustomServices": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}/customServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": false,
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
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-06-01-preview",
    ],
  },
  "listNodes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}/listNodes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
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
    ],
  },
  "listKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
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
  "updateDataMounts": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}/updateDataMounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": false,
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
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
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
      "2020-02-18-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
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
      "2020-02-18-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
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
      "2020-02-18-preview",
    ],
  },
  "updateIdleShutdownSetting": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}/updateIdleShutdownSetting",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "idleTimeBeforeShutdown",
        "wire": "idleTimeBeforeShutdown",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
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
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-02-01-preview",
      "2022-12-01-preview",
      "2022-10-01-preview",
      "2022-06-01-preview",
    ],
  },
  "getAllowedResizeSizes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}/getAllowedVmSizesForResize",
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
      "2024-01-01-preview",
      "2023-08-01-preview",
    ],
  },
  "resize": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}/resize",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetVMSize",
        "wire": "targetVMSize",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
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
      "2023-08-01-preview",
    ],
  },
  "updateSchedules": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}/updateSchedules",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "computeStartStop",
        "wire": "computeStartStop",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.MachineLearningServices",
    "resourceType": "workspaces/computes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.MachineLearningServices/workspaces/{workspaceName}/computes/{computeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "computeName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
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
        "properties.computeType",
        "2018-11-19",
        null,
      ],
      [
        "properties.computeLocation",
        "2018-11-19",
        null,
      ],
      [
        "properties.description",
        "2018-11-19",
        null,
      ],
      [
        "properties.resourceId",
        "2018-11-19",
        null,
      ],
      [
        "properties.disableLocalAuth",
        "2021-04-01",
        null,
      ],
      [
        "location",
        "2018-11-19",
        null,
      ],
      [
        "tags",
        "2018-11-19",
        null,
      ],
      [
        "sku",
        "2019-11-01",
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
    ],
  },
  read: OPS.get,
};

const SslConfigurationInput: z.ZodType = z.object({
  "status": z.string().describe(
    "Enable or disable ssl for scoring Known values: Disabled, Enabled, Auto.",
  ).nullish(),
  "cert": z.string().nullable().meta({ sensitive: true }).describe("Cert data")
    .nullish(),
  "key": z.string().nullable().meta({ sensitive: true }).describe("Key data")
    .nullish(),
  "cname": z.string().nullable().describe("CNAME of the cert").nullish(),
  "leafDomainLabel": z.string().nullable().describe(
    "Leaf domain label of public endpoint",
  ).nullish(),
  "overwriteExistingDomain": z.boolean().describe(
    "Indicates whether to overwrite existing domain label.",
  ).nullish(),
});

const AksNetworkingConfigurationInput: z.ZodType = z.object({
  "subnetId": z.string().describe(
    "Virtual network subnet resource ID the compute nodes belong to",
  ).nullish(),
  "serviceCidr": z.string().describe(
    "A CIDR notation IP range from which to assign service cluster IPs. It must not overlap with any Subnet IP ranges.",
  ).nullish(),
  "dnsServiceIP": z.string().describe(
    "An IP address assigned to the Kubernetes DNS service. It must be within the Kubernetes service address range specified in serviceCidr.",
  ).nullish(),
  "dockerBridgeCidr": z.string().describe(
    "A CIDR notation IP range assigned to the Docker bridge network. It must not overlap with any Subnet IP ranges or the Kubernetes service address range.",
  ).nullish(),
});

const InstanceTypeSchemaResourcesInput: z.ZodType = z.object({
  "requests": z.record(z.string(), z.string().nullable()).describe(
    "Resource requests for this instance type",
  ).nullish(),
  "limits": z.record(z.string(), z.string().nullable()).describe(
    "Resource limits for this instance type",
  ).nullish(),
});

const InstanceTypeSchemaInput: z.ZodType = z.object({
  "nodeSelector": z.record(z.string(), z.string().nullable().nullable())
    .nullable().describe("Node Selector").nullish(),
  "resources": InstanceTypeSchemaResourcesInput.describe(
    "Resource requests/limits for this instance type",
  ).nullish(),
});

const VirtualMachineImageInput: z.ZodType = z.object({
  "id": z.string().describe("Virtual Machine image path"),
});

const ScaleSettingsInput: z.ZodType = z.object({
  "maxNodeCount": z.number().int().describe("Max number of nodes to use"),
  "minNodeCount": z.number().int().describe("Min number of nodes to use")
    .nullish(),
  "nodeIdleTimeBeforeScaleDown": z.string().describe(
    "Node Idle Time before scaling down amlCompute. This string needs to be in the RFC Format.",
  ).nullish(),
});

const UserAccountCredentialsInput: z.ZodType = z.object({
  "adminUserName": z.string().describe(
    "Name of the administrator user account which can be used to SSH to nodes.",
  ),
  "adminUserSshPublicKey": z.string().meta({ sensitive: true }).describe(
    "SSH public key of the administrator user account.",
  ).nullish(),
  "adminUserPassword": z.string().meta({ sensitive: true }).describe(
    "Password of the administrator user account.",
  ).nullish(),
});

const ResourceIdInput: z.ZodType = z.object({
  "id": z.string().describe("The ID of the resource"),
});

const ComputeInstanceAutologgerSettingsInput: z.ZodType = z.object({
  "mlflowAutologger": z.string().describe(
    "Indicates whether mlflow autologger is enabled for notebooks. Known values: Enabled, Disabled.",
  ).nullish(),
});

const ComputeInstanceSshSettingsInput: z.ZodType = z.object({
  "sshPublicAccess": z.string().describe(
    "State of the public SSH port. Possible values are: Disabled - Indicates that the public ssh port is closed on this instance. Enabled - Indicates that the public ssh port is open and accessible according to the VNet/subnet policy if applicable. Known values: Enabled, Disabled.",
  ).nullish(),
  "adminPublicKey": z.string().describe(
    'Specifies the SSH rsa public key file as a string. Use "ssh-keygen -t rsa -b 2048" to generate your SSH key pairs.',
  ).nullish(),
});

const ImageInput: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "Type of the image. Possible values are: docker - For docker images. azureml - For AzureML Environment images (custom and curated) Known values: docker, azureml.",
  ).nullish(),
  "reference": z.string().describe(
    "Image reference URL if type is docker. Environment name if type is azureml",
  ).nullish(),
  "version": z.string().describe(
    "Version of image being used. If latest then skip this field",
  ).nullish(),
});

const EnvironmentVariableInput: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "Type of the Environment Variable. Possible values are: local - For local variable Known values: local.",
  ).nullish(),
  "value": z.string().describe("Value of the Environment variable").nullish(),
});

const DockerInput: z.ZodType = z.looseObject({
  "privileged": z.boolean().nullable().describe(
    "Indicate whether container shall run in privileged or non-privileged mode.",
  ).nullish(),
});

const EndpointInput: z.ZodType = z.object({
  "protocol": z.string().describe(
    "Protocol over which communication will happen over this endpoint Known values: tcp, udp, http.",
  ).nullish(),
  "name": z.string().describe("Name of the Endpoint").nullish(),
  "target": z.number().int().describe("Application port inside the container.")
    .nullish(),
  "published": z.number().int().nullable().describe(
    "Port over which the application is exposed from container.",
  ).nullish(),
  "hostIp": z.string().nullable().describe(
    "Host IP over which the application is exposed from the container",
  ).nullish(),
});

const BindOptionsInput: z.ZodType = z.object({
  "propagation": z.string().nullable().describe("Type of Bind Option")
    .nullish(),
  "createHostPath": z.boolean().nullable().describe(
    "Indicate whether to create host path.",
  ).nullish(),
  "selinux": z.string().nullable().describe("Mention the selinux options.")
    .nullish(),
});

const VolumeOptionsInput: z.ZodType = z.object({
  "nocopy": z.boolean().nullable().describe("Indicate whether volume is nocopy")
    .nullish(),
});

const TmpfsOptionsInput: z.ZodType = z.object({
  "size": z.number().int().describe("Mention the Tmpfs size").nullish(),
});

const VolumeDefinitionInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Type of Volume Definition. Possible Values: bind,volume,tmpfs,npipe Known values: bind, volume, tmpfs, npipe.",
  ).nullish(),
  "readOnly": z.boolean().nullable().describe(
    "Indicate whether to mount volume as readOnly. Default value for this is false.",
  ).nullish(),
  "source": z.string().describe(
    "Source of the mount. For bind mounts this is the host path.",
  ).nullish(),
  "target": z.string().describe(
    "Target of the mount. For bind mounts this is the path in the container.",
  ).nullish(),
  "consistency": z.string().nullable().describe("Consistency of the volume")
    .nullish(),
  "bind": BindOptionsInput.nullable().describe("Bind Options of the mount")
    .nullish(),
  "volume": VolumeOptionsInput.nullable().describe(
    "Volume Options of the mount",
  ).nullish(),
  "tmpfs": TmpfsOptionsInput.nullable().describe("tmpfs option of the mount")
    .nullish(),
});

const JupyterKernelConfigInput: z.ZodType = z.object({
  "argv": z.array(z.string()).describe("Argument to the the runtime").nullish(),
  "displayName": z.string().describe("Display name of the kernel").nullish(),
  "language": z.string().describe(
    "Language of the kernel [Example value: python]",
  ).nullish(),
});

const CustomServiceInput: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of the Custom Service").nullish(),
  "image": ImageInput.describe("Describes the Image Specifications").nullish(),
  "environmentVariables": z.record(
    z.string(),
    EnvironmentVariableInput.nullable(),
  ).describe("Environment Variable for the container").nullish(),
  "docker": DockerInput.nullable().describe(
    "Describes the docker settings for the image",
  ).nullish(),
  "endpoints": z.array(EndpointInput).describe(
    "Configuring the endpoints for the container",
  ).nullish(),
  "volumes": z.array(VolumeDefinitionInput).describe(
    "Configuring the volumes for the container",
  ).nullish(),
  "kernel": JupyterKernelConfigInput.describe(
    "Describes the jupyter kernel settings for the image if its a custom environment",
  ).nullish(),
});

const AssignedUserInput: z.ZodType = z.object({
  "objectId": z.string().describe("User’s AAD Object Id."),
  "tenantId": z.string().describe("User’s AAD Tenant Id."),
});

const PersonalComputeInstanceSettingsInput: z.ZodType = z.object({
  "assignedUser": AssignedUserInput.describe(
    "A user explicitly assigned to a personal compute instance.",
  ).nullish(),
});

const ScriptReferenceInput: z.ZodType = z.object({
  "scriptSource": z.string().describe(
    "The storage source of the script: inline, workspace.",
  ).nullish(),
  "scriptData": z.string().describe(
    "The location of scripts in the mounted volume.",
  ).nullish(),
  "scriptArguments": z.string().describe(
    "Optional command line arguments passed to the script to run.",
  ).nullish(),
  "timeout": z.string().describe(
    "Optional time period passed to timeout command.",
  ).nullish(),
});

const ScriptsToExecuteInput: z.ZodType = z.object({
  "startupScript": ScriptReferenceInput.describe(
    "Script that's run every time the machine starts.",
  ).nullish(),
  "creationScript": ScriptReferenceInput.describe(
    "Script that's run only once during provision of the compute.",
  ).nullish(),
});

const SetupScriptsInput: z.ZodType = z.object({
  "scripts": ScriptsToExecuteInput.describe("Customized setup scripts")
    .nullish(),
});

const ComputeRecurrenceScheduleInput: z.ZodType = z.object({
  "hours": z.array(z.number().int()).describe(
    "[Required] List of hours for the schedule.",
  ),
  "minutes": z.array(z.number().int()).describe(
    "[Required] List of minutes for the schedule.",
  ),
  "monthDays": z.array(z.number().int()).nullable().describe(
    "List of month days for the schedule",
  ).nullish(),
  "weekDays": z.array(z.string()).nullable().describe(
    "List of days for the schedule.",
  ).nullish(),
});

const RecurrenceInput: z.ZodType = z.object({
  "frequency": z.string().describe(
    "[Required] The frequency to trigger schedule. Known values: Minute, Hour, Day, Week, Month.",
  ).nullish(),
  "interval": z.number().int().describe(
    "[Required] Specifies schedule interval in conjunction with frequency",
  ).nullish(),
  "startTime": z.string().nullable().describe(
    "The start time in yyyy-MM-ddTHH:mm:ss format.",
  ).nullish(),
  "timeZone": z.string().describe(
    "Specifies time zone in which the schedule runs.\nTimeZone should follow Windows time zone format. Refer: https://docs.microsoft.com/en-us/windows-hardware/manufacture/desktop/default-time-zones?view=windows-11",
  ).nullish(),
  "schedule": ComputeRecurrenceScheduleInput.describe(
    "[Required] The recurrence schedule.",
  ).nullish(),
});

const CronInput: z.ZodType = z.object({
  "startTime": z.string().nullable().describe(
    "The start time in yyyy-MM-ddTHH:mm:ss format.",
  ).nullish(),
  "timeZone": z.string().describe(
    "Specifies time zone in which the schedule runs.\nTimeZone should follow Windows time zone format. Refer: https://docs.microsoft.com/en-us/windows-hardware/manufacture/desktop/default-time-zones?view=windows-11",
  ).nullish(),
  "expression": z.string().describe(
    "[Required] Specifies cron expression of schedule.\nThe expression should follow NCronTab format.",
  ).nullish(),
});

const ScheduleBaseInput: z.ZodType = z.object({
  "id": z.string().nullable().describe("A system assigned id for the schedule.")
    .nullish(),
  "provisioningStatus": z.string().describe(
    "The current deployment state of schedule. Known values: Completed, Provisioning, Failed.",
  ).nullish(),
  "status": z.string().describe(
    "Is the schedule enabled or disabled? Known values: Enabled, Disabled.",
  ).nullish(),
});

const ComputeStartStopScheduleInput: z.ZodType = z.object({
  "status": z.string().describe(
    "Is the schedule enabled or disabled? Known values: Enabled, Disabled.",
  ).nullish(),
  "action": z.string().describe(
    "[Required] The compute power action. Known values: Start, Stop.",
  ).nullish(),
  "triggerType": z.string().describe(
    "[Required] The schedule trigger type. Known values: Recurrence, Cron.",
  ).nullish(),
  "recurrence": RecurrenceInput.describe(
    "Required if triggerType is Recurrence.",
  ).nullish(),
  "cron": CronInput.describe("Required if triggerType is Cron.").nullish(),
  "schedule": ScheduleBaseInput.describe("[Deprecated] Not used any more.")
    .nullish(),
});

const ComputeSchedulesInput: z.ZodType = z.object({
  "computeStartStop": z.array(ComputeStartStopScheduleInput).describe(
    "The list of compute start stop schedules to be applied.",
  ).nullish(),
});

const VirtualMachineSshCredentialsInput: z.ZodType = z.object({
  "username": z.string().describe("Username of admin account").nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password of admin account",
  ).nullish(),
  "publicKeyData": z.string().meta({ sensitive: true }).describe(
    "Public key data",
  ).nullish(),
  "privateKeyData": z.string().meta({ sensitive: true }).describe(
    "Private key data",
  ).nullish(),
});

const AutoScalePropertiesInput: z.ZodType = z.object({
  "minNodeCount": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
  "maxNodeCount": z.number().int().nullish(),
});

const AutoPausePropertiesInput: z.ZodType = z.object({
  "delayInMinutes": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
});

const SkuInput: z.ZodType = z.object({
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

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ManagedServiceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const SslConfigurationCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "cert": z.string().nullable().nullish(),
  "key": z.string().nullable().nullish(),
  "cname": z.string().nullable().nullish(),
  "leafDomainLabel": z.string().nullable().nullish(),
  "overwriteExistingDomain": z.boolean().nullish(),
});

const AksNetworkingConfigurationCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "serviceCidr": z.string().nullish(),
  "dnsServiceIP": z.string().nullish(),
  "dockerBridgeCidr": z.string().nullish(),
});

const AKSSchemaPropertiesCreate: z.ZodType = z.object({
  "clusterFqdn": z.string().nullable().nullish(),
  "agentCount": z.number().int().nullable().nullish(),
  "agentVmSize": z.string().nullable().nullish(),
  "clusterPurpose": z.string().nullish(),
  "sslConfiguration": SslConfigurationCreate.nullable().nullish(),
  "aksNetworkingConfiguration": AksNetworkingConfigurationCreate.nullable()
    .nullish(),
  "loadBalancerType": z.string().nullish(),
  "loadBalancerSubnet": z.string().nullable().nullish(),
});

const AKSCreate: z.ZodType = z.object({
  "computeType": z.literal("AKS"),
  "computeLocation": z.string().nullish(),
  "description": z.string().nullable().nullish(),
  "resourceId": z.string().nullable().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "properties": AKSSchemaPropertiesCreate.nullish(),
});

const InstanceTypeSchemaResourcesCreate: z.ZodType = z.object({
  "requests": z.record(z.string(), z.string().nullable()).nullish(),
  "limits": z.record(z.string(), z.string().nullable()).nullish(),
});

const InstanceTypeSchemaCreate: z.ZodType = z.object({
  "nodeSelector": z.record(z.string(), z.string().nullable().nullable())
    .nullable().nullish(),
  "resources": InstanceTypeSchemaResourcesCreate.nullish(),
});

const KubernetesPropertiesCreate: z.ZodType = z.object({
  "relayConnectionString": z.string().nullable().nullish(),
  "serviceBusConnectionString": z.string().nullable().nullish(),
  "extensionPrincipalId": z.string().nullable().nullish(),
  "extensionInstanceReleaseTrain": z.string().nullish(),
  "vcName": z.string().nullish(),
  "namespace": z.string().nullish(),
  "defaultInstanceType": z.string().nullish(),
  "instanceTypes": z.record(z.string(), InstanceTypeSchemaCreate.nullable())
    .nullish(),
});

const KubernetesCreate: z.ZodType = z.object({
  "computeType": z.literal("Kubernetes"),
  "computeLocation": z.string().nullish(),
  "description": z.string().nullable().nullish(),
  "resourceId": z.string().nullable().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "properties": KubernetesPropertiesCreate.nullish(),
});

const VirtualMachineImageCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ScaleSettingsCreate: z.ZodType = z.object({
  "maxNodeCount": z.number().int().nullish(),
  "minNodeCount": z.number().int().nullish(),
  "nodeIdleTimeBeforeScaleDown": z.string().nullish(),
});

const UserAccountCredentialsCreate: z.ZodType = z.object({
  "adminUserName": z.string().nullish(),
  "adminUserSshPublicKey": z.string().nullish(),
  "adminUserPassword": z.string().nullish(),
});

const ResourceIdCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AmlComputePropertiesCreate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "vmSize": z.string().nullish(),
  "vmPriority": z.string().nullish(),
  "virtualMachineImage": VirtualMachineImageCreate.nullable().nullish(),
  "isolatedNetwork": z.boolean().nullish(),
  "scaleSettings": ScaleSettingsCreate.nullish(),
  "userAccountCredentials": UserAccountCredentialsCreate.nullable().nullish(),
  "subnet": ResourceIdCreate.nullable().nullish(),
  "remoteLoginPortPublicAccess": z.string().nullish(),
  "enableNodePublicIp": z.boolean().nullable().nullish(),
  "propertyBag": z.unknown().nullable().nullish(),
});

const AmlComputeCreate: z.ZodType = z.object({
  "computeType": z.literal("AmlCompute"),
  "computeLocation": z.string().nullish(),
  "description": z.string().nullable().nullish(),
  "resourceId": z.string().nullable().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "properties": AmlComputePropertiesCreate.nullish(),
});

const ComputeInstanceAutologgerSettingsCreate: z.ZodType = z.object({
  "mlflowAutologger": z.string().nullish(),
});

const ComputeInstanceSshSettingsCreate: z.ZodType = z.object({
  "sshPublicAccess": z.string().nullish(),
  "adminPublicKey": z.string().nullish(),
});

const ImageCreate: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
  "reference": z.string().nullish(),
  "version": z.string().nullish(),
});

const EnvironmentVariableCreate: z.ZodType = z.looseObject({
  "type": z.string().nullish(),
  "value": z.string().nullish(),
});

const DockerCreate: z.ZodType = z.looseObject({
  "privileged": z.boolean().nullable().nullish(),
});

const EndpointCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "name": z.string().nullish(),
  "target": z.number().int().nullish(),
  "published": z.number().int().nullable().nullish(),
  "hostIp": z.string().nullable().nullish(),
});

const BindOptionsCreate: z.ZodType = z.object({
  "propagation": z.string().nullable().nullish(),
  "createHostPath": z.boolean().nullable().nullish(),
  "selinux": z.string().nullable().nullish(),
});

const VolumeOptionsCreate: z.ZodType = z.object({
  "nocopy": z.boolean().nullable().nullish(),
});

const TmpfsOptionsCreate: z.ZodType = z.object({
  "size": z.number().int().nullish(),
});

const VolumeDefinitionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "readOnly": z.boolean().nullable().nullish(),
  "source": z.string().nullish(),
  "target": z.string().nullish(),
  "consistency": z.string().nullable().nullish(),
  "bind": BindOptionsCreate.nullable().nullish(),
  "volume": VolumeOptionsCreate.nullable().nullish(),
  "tmpfs": TmpfsOptionsCreate.nullable().nullish(),
});

const JupyterKernelConfigCreate: z.ZodType = z.object({
  "argv": z.array(z.string()).nullish(),
  "displayName": z.string().nullish(),
  "language": z.string().nullish(),
});

const CustomServiceCreate: z.ZodType = z.looseObject({
  "name": z.string().nullish(),
  "image": ImageCreate.nullish(),
  "environmentVariables": z.record(
    z.string(),
    EnvironmentVariableCreate.nullable(),
  ).nullish(),
  "docker": DockerCreate.nullable().nullish(),
  "endpoints": z.array(EndpointCreate).nullish(),
  "volumes": z.array(VolumeDefinitionCreate).nullish(),
  "kernel": JupyterKernelConfigCreate.nullish(),
});

const AssignedUserCreate: z.ZodType = z.object({
  "objectId": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const PersonalComputeInstanceSettingsCreate: z.ZodType = z.object({
  "assignedUser": AssignedUserCreate.nullish(),
});

const ScriptReferenceCreate: z.ZodType = z.object({
  "scriptSource": z.string().nullish(),
  "scriptData": z.string().nullish(),
  "scriptArguments": z.string().nullish(),
  "timeout": z.string().nullish(),
});

const ScriptsToExecuteCreate: z.ZodType = z.object({
  "startupScript": ScriptReferenceCreate.nullish(),
  "creationScript": ScriptReferenceCreate.nullish(),
});

const SetupScriptsCreate: z.ZodType = z.object({
  "scripts": ScriptsToExecuteCreate.nullish(),
});

const ComputeRecurrenceScheduleCreate: z.ZodType = z.object({
  "hours": z.array(z.number().int()).nullish(),
  "minutes": z.array(z.number().int()).nullish(),
  "monthDays": z.array(z.number().int()).nullable().nullish(),
  "weekDays": z.array(z.string()).nullable().nullish(),
});

const RecurrenceCreate: z.ZodType = z.object({
  "frequency": z.string().nullish(),
  "interval": z.number().int().nullish(),
  "startTime": z.string().nullable().nullish(),
  "timeZone": z.string().nullish(),
  "schedule": ComputeRecurrenceScheduleCreate.nullish(),
});

const CronCreate: z.ZodType = z.object({
  "startTime": z.string().nullable().nullish(),
  "timeZone": z.string().nullish(),
  "expression": z.string().nullish(),
});

const ScheduleBaseCreate: z.ZodType = z.object({
  "id": z.string().nullable().nullish(),
  "provisioningStatus": z.string().nullish(),
  "status": z.string().nullish(),
});

const ComputeStartStopScheduleCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "action": z.string().nullish(),
  "triggerType": z.string().nullish(),
  "recurrence": RecurrenceCreate.nullish(),
  "cron": CronCreate.nullish(),
  "schedule": ScheduleBaseCreate.nullish(),
});

const ComputeSchedulesCreate: z.ZodType = z.object({
  "computeStartStop": z.array(ComputeStartStopScheduleCreate).nullish(),
});

const ComputeInstancePropertiesCreate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "subnet": ResourceIdCreate.nullable().nullish(),
  "applicationSharingPolicy": z.string().nullish(),
  "autologgerSettings": ComputeInstanceAutologgerSettingsCreate.nullable()
    .nullish(),
  "sshSettings": ComputeInstanceSshSettingsCreate.nullable().nullish(),
  "customServices": z.array(CustomServiceCreate).nullable().nullish(),
  "computeInstanceAuthorizationType": z.string().nullable().nullish(),
  "enableOSPatching": z.boolean().nullable().nullish(),
  "enableRootAccess": z.boolean().nullable().nullish(),
  "enableSSO": z.boolean().nullable().nullish(),
  "releaseQuotaOnStop": z.boolean().nullable().nullish(),
  "personalComputeInstanceSettings": PersonalComputeInstanceSettingsCreate
    .nullable().nullish(),
  "setupScripts": SetupScriptsCreate.nullable().nullish(),
  "schedules": ComputeSchedulesCreate.nullable().nullish(),
  "idleTimeBeforeShutdown": z.string().nullish(),
  "enableNodePublicIp": z.boolean().nullable().nullish(),
});

const ComputeInstanceCreate: z.ZodType = z.object({
  "computeType": z.literal("ComputeInstance"),
  "computeLocation": z.string().nullish(),
  "description": z.string().nullable().nullish(),
  "resourceId": z.string().nullable().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "properties": ComputeInstancePropertiesCreate.nullish(),
});

const VirtualMachineSshCredentialsCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "publicKeyData": z.string().nullish(),
  "privateKeyData": z.string().nullish(),
});

const VirtualMachineSchemaPropertiesCreate: z.ZodType = z.object({
  "virtualMachineSize": z.string().nullish(),
  "sshPort": z.number().int().nullish(),
  "notebookServerPort": z.number().int().nullish(),
  "address": z.string().nullish(),
  "administratorAccount": VirtualMachineSshCredentialsCreate.nullish(),
  "isNotebookInstanceCompute": z.boolean().nullish(),
});

const VirtualMachineCreate: z.ZodType = z.object({
  "computeType": z.literal("VirtualMachine"),
  "computeLocation": z.string().nullish(),
  "description": z.string().nullable().nullish(),
  "resourceId": z.string().nullable().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "properties": VirtualMachineSchemaPropertiesCreate.nullish(),
});

const HDInsightPropertiesCreate: z.ZodType = z.object({
  "sshPort": z.number().int().nullish(),
  "address": z.string().nullish(),
  "administratorAccount": VirtualMachineSshCredentialsCreate.nullish(),
});

const HDInsightCreate: z.ZodType = z.object({
  "computeType": z.literal("HDInsight"),
  "computeLocation": z.string().nullish(),
  "description": z.string().nullable().nullish(),
  "resourceId": z.string().nullable().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "properties": HDInsightPropertiesCreate.nullish(),
});

const DataFactoryCreate: z.ZodType = z.object({
  "computeType": z.literal("DataFactory"),
  "computeLocation": z.string().nullish(),
  "description": z.string().nullable().nullish(),
  "resourceId": z.string().nullable().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
});

const DatabricksPropertiesCreate: z.ZodType = z.object({
  "databricksAccessToken": z.string().nullish(),
  "workspaceUrl": z.string().nullish(),
});

const DatabricksCreate: z.ZodType = z.object({
  "computeType": z.literal("Databricks"),
  "computeLocation": z.string().nullish(),
  "description": z.string().nullable().nullish(),
  "resourceId": z.string().nullable().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "properties": DatabricksPropertiesCreate.nullish(),
});

const DataLakeAnalyticsSchemaPropertiesCreate: z.ZodType = z.object({
  "dataLakeStoreAccountName": z.string().nullish(),
});

const DataLakeAnalyticsCreate: z.ZodType = z.object({
  "computeType": z.literal("DataLakeAnalytics"),
  "computeLocation": z.string().nullish(),
  "description": z.string().nullable().nullish(),
  "resourceId": z.string().nullable().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "properties": DataLakeAnalyticsSchemaPropertiesCreate.nullish(),
});

const AutoScalePropertiesCreate: z.ZodType = z.object({
  "minNodeCount": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
  "maxNodeCount": z.number().int().nullish(),
});

const AutoPausePropertiesCreate: z.ZodType = z.object({
  "delayInMinutes": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
});

const SynapseSparkPropertiesCreate: z.ZodType = z.object({
  "autoScaleProperties": AutoScalePropertiesCreate.nullish(),
  "autoPauseProperties": AutoPausePropertiesCreate.nullish(),
  "sparkVersion": z.string().nullish(),
  "nodeCount": z.number().int().nullish(),
  "nodeSize": z.string().nullish(),
  "nodeSizeFamily": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
  "workspaceName": z.string().nullish(),
  "poolName": z.string().nullish(),
});

const SynapseSparkCreate: z.ZodType = z.object({
  "computeType": z.literal("SynapseSpark"),
  "computeLocation": z.string().nullish(),
  "description": z.string().nullable().nullish(),
  "resourceId": z.string().nullable().nullish(),
  "disableLocalAuth": z.boolean().nullish(),
  "properties": SynapseSparkPropertiesCreate.nullish(),
});

const ComputeCreate: z.ZodType = z.union([
  AKSCreate,
  KubernetesCreate,
  AmlComputeCreate,
  ComputeInstanceCreate,
  VirtualMachineCreate,
  HDInsightCreate,
  DataFactoryCreate,
  DatabricksCreate,
  DataLakeAnalyticsCreate,
  SynapseSparkCreate,
  z.object({
    "computeType": z.string().nullish(),
    "computeLocation": z.string().nullish(),
    "description": z.string().nullable().nullish(),
    "resourceId": z.string().nullable().nullish(),
    "disableLocalAuth": z.boolean().nullish(),
  }),
]);

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const ScaleSettingsUpdate: z.ZodType = z.object({
  "maxNodeCount": z.number().int().nullish(),
  "minNodeCount": z.number().int().nullish(),
  "nodeIdleTimeBeforeScaleDown": z.string().nullish(),
});

const ScaleSettingsInformationUpdate: z.ZodType = z.object({
  "scaleSettings": ScaleSettingsUpdate.nullish(),
});

const ClusterUpdatePropertiesUpdate: z.ZodType = z.object({
  "properties": ScaleSettingsInformationUpdate.nullish(),
});

const ComputeInstanceDataMountInput: z.ZodType = z.object({
  "source": z.string().describe("Source of the ComputeInstance data mount.")
    .nullish(),
  "sourceType": z.string().describe(
    "Data source type. Known values: Dataset, Datastore, URI.",
  ).nullish(),
  "mountName": z.string().describe("name of the ComputeInstance data mount.")
    .nullish(),
  "mountAction": z.string().describe(
    "Mount Action. Known values: Mount, Unmount.",
  ).nullish(),
  "mountMode": z.string().describe(
    "Mount Mode. Known values: ReadOnly, ReadWrite.",
  ).nullish(),
  "createdBy": z.string().describe("who this data mount created by.").nullish(),
  "mountPath": z.string().describe("Path of this data mount.").nullish(),
  "mountState": z.string().describe(
    "Mount state. Known values: MountRequested, Mounted, MountFailed, UnmountRequested, UnmountFailed, Unmounted.",
  ).nullish(),
  "mountedOn": z.string().describe("The time when the disk mounted.").nullish(),
  "error": z.string().describe("Error of this data mount.").nullish(),
});

const RecurrenceScheduleInput: z.ZodType = z.object({
  "minutes": z.array(z.number().int()).describe("The minutes.").nullish(),
  "hours": z.array(z.number().int()).describe("The hours.").nullish(),
  "weekDays": z.array(
    z.enum([
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ]),
  ).describe("The days of the week.").nullish(),
});

const RecurrenceInput2: z.ZodType = z.object({
  "frequency": z.string().describe(
    "The recurrence frequency. Known values: NotSpecified, Second, Minute, Hour, Day, Week, Month, Year.",
  ).nullish(),
  "interval": z.number().int().describe("The interval.").nullish(),
  "startTime": z.string().describe("The start time.").nullish(),
  "timeZone": z.string().describe("The time zone.").nullish(),
  "schedule": RecurrenceScheduleInput.describe("The recurrence schedule")
    .nullish(),
});

const CronInput2: z.ZodType = z.object({
  "startTime": z.string().describe("The start time.").nullish(),
  "timeZone": z.string().describe("The time zone.").nullish(),
  "expression": z.string().describe("The cron expression.").nullish(),
});

const ComputeStartStopScheduleInput2: z.ZodType = z.object({
  "status": z.string().describe(
    "The schedule status. Known values: Enabled, Disabled.",
  ).nullish(),
  "triggerType": z.string().describe(
    "The schedule trigger type. Known values: Recurrence, Cron.",
  ).nullish(),
  "action": z.string().describe(
    "The compute power action. Known values: Start, Stop.",
  ).nullish(),
  "recurrence": RecurrenceInput2.describe(
    "The workflow trigger recurrence for ComputeStartStop schedule type.",
  ).nullish(),
  "cron": CronInput2.describe(
    "The workflow trigger cron for ComputeStartStop schedule type.",
  ).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const ErrorResponse: z.ZodType = z.looseObject({
  "error": ErrorDetail.describe("The error object.").nullish(),
});

const Compute: z.ZodType = z.looseObject({
  "computeType": z.string().describe("The type of compute").nullish(),
  "computeLocation": z.string().describe("Location for the underlying compute")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provision state of the cluster. Valid values are Unknown, Updating, Provisioning, Succeeded, and Failed.",
  ).nullish(),
  "description": z.string().nullable().describe(
    "The description of the Machine Learning compute.",
  ).nullish(),
  "createdOn": z.string().describe("The time at which the compute was created.")
    .nullish(),
  "modifiedOn": z.string().describe(
    "The time at which the compute was last modified.",
  ).nullish(),
  "resourceId": z.string().nullable().describe(
    "ARM resource id of the underlying compute",
  ).nullish(),
  "provisioningErrors": z.array(ErrorResponse).nullable().describe(
    "Errors during provisioning",
  ).nullish(),
  "isAttachedCompute": z.boolean().describe(
    "Indicating whether the compute was provisioned by user and brought from outside if true, or machine learning service provisioned it if false.",
  ).nullish(),
  "disableLocalAuth": z.boolean().describe(
    "Opt-out of local authentication and ensure customers can use only MSI and AAD exclusively for authentication.",
  ).nullish(),
});

const Sku: z.ZodType = z.looseObject({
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

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity: z.ZodType = z.looseObject({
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

const ComputeResource: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Azure Machine Learning compute.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": Compute.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullable().describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": Sku.nullable().describe("The sku of the workspace.").nullish(),
  "identity": ManagedServiceIdentity.describe("The identity of the resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ComputeCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullable().nullish(),
  "sku": SkuCreate.nullable().nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ClusterUpdatePropertiesUpdate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-compute (path parameter computeName).",
  ).optional(),
  "properties": z.looseObject({
    "computeType": z.union([
      z.string(),
      z.literal("AKS"),
      z.literal("Kubernetes"),
      z.literal("AmlCompute"),
      z.literal("ComputeInstance"),
      z.literal("VirtualMachine"),
      z.literal("HDInsight"),
      z.literal("DataFactory"),
      z.literal("Databricks"),
      z.literal("DataLakeAnalytics"),
      z.literal("SynapseSpark"),
    ]).describe(
      "The type of compute Known values: AKS, Kubernetes, AmlCompute, ComputeInstance, DataFactory, VirtualMachine, HDInsight, Databricks, DataLakeAnalytics, SynapseSpark.",
    ).nullish(),
    "computeLocation": z.string().describe(
      "Location for the underlying compute Set at create; cannot change.",
    ).nullish(),
    "description": z.string().nullable().describe(
      "The description of the Machine Learning compute.",
    ).nullish(),
    "resourceId": z.string().nullable().describe(
      "ARM resource id of the underlying compute",
    ).nullish(),
    "disableLocalAuth": z.boolean().describe(
      "Opt-out of local authentication and ensure customers can use only MSI and AAD exclusively for authentication. Set at create; cannot change.",
    ).nullish(),
    "properties": z.object({
      "clusterFqdn": z.string().nullable().describe(
        "Cluster full qualified domain name",
      ).nullish(),
      "agentCount": z.number().int().nullable().describe("Number of agents")
        .nullish(),
      "agentVmSize": z.string().nullable().describe(
        "Agent virtual machine size",
      ).nullish(),
      "clusterPurpose": z.string().describe(
        "Intended usage of the cluster Known values: FastProd, DenseProd, DevTest.",
      ).nullish(),
      "sslConfiguration": SslConfigurationInput.nullable().describe(
        "SSL configuration",
      ).nullish(),
      "aksNetworkingConfiguration": AksNetworkingConfigurationInput.nullable()
        .describe("AKS networking configuration for vnet").nullish(),
      "loadBalancerType": z.string().describe(
        "Load Balancer Type Known values: PublicIp, InternalLoadBalancer.",
      ).nullish(),
      "loadBalancerSubnet": z.string().nullable().describe(
        "Load Balancer Subnet",
      ).nullish(),
      "relayConnectionString": z.string().nullable().meta({ sensitive: true })
        .describe("Relay connection string.").nullish(),
      "serviceBusConnectionString": z.string().nullable().meta({
        sensitive: true,
      }).describe("ServiceBus connection string.").nullish(),
      "extensionPrincipalId": z.string().nullable().describe(
        "Extension principal-id.",
      ).nullish(),
      "extensionInstanceReleaseTrain": z.string().describe(
        "Extension instance release train.",
      ).nullish(),
      "vcName": z.string().describe("VC name.").nullish(),
      "namespace": z.string().describe("Compute namespace").nullish(),
      "defaultInstanceType": z.string().describe("Default instance type")
        .nullish(),
      "instanceTypes": z.record(z.string(), InstanceTypeSchemaInput.nullable())
        .describe("Instance Type Schema").nullish(),
      "osType": z.string().describe(
        "Compute OS Type Known values: Linux, Windows.",
      ).nullish(),
      "vmSize": z.string().describe("Virtual Machine Size").nullish(),
      "vmPriority": z.string().describe(
        "Virtual Machine priority Known values: Dedicated, LowPriority.",
      ).nullish(),
      "virtualMachineImage": VirtualMachineImageInput.nullable().describe(
        "Virtual Machine image for AML Compute - windows only",
      ).nullish(),
      "isolatedNetwork": z.boolean().describe("Network is isolated or not")
        .nullish(),
      "scaleSettings": ScaleSettingsInput.describe(
        "Scale settings for AML Compute",
      ).nullish(),
      "userAccountCredentials": UserAccountCredentialsInput.nullable().describe(
        "Credentials for an administrator user account that will be created on each compute node.",
      ).nullish(),
      "subnet": ResourceIdInput.nullable().describe(
        "Virtual network subnet resource ID the compute nodes belong to.",
      ).nullish(),
      "remoteLoginPortPublicAccess": z.string().describe(
        "State of the public SSH port. Possible values are: Disabled - Indicates that the public ssh port is closed on all nodes of the cluster. Enabled - Indicates that the public ssh port is open on all nodes of the cluster. NotSpecified - Indicates that the public ssh port is closed on all nodes of the cluster if VNet is defined, else is open all public nodes. It can be default only during cluster creation time, after creation it will be either enabled or disabled. Known values: Enabled, Disabled, NotSpecified.",
      ).nullish(),
      "enableNodePublicIp": z.boolean().nullable().describe(
        "Enable or disable node public IP address provisioning. Possible values are: Possible values are: true - Indicates that the compute nodes will have public IPs provisioned. false - Indicates that the compute nodes will have a private endpoint and no public IPs.",
      ).nullish(),
      "propertyBag": z.unknown().nullable().describe(
        "A property bag containing additional properties.",
      ).nullish(),
      "applicationSharingPolicy": z.string().describe(
        "Policy for sharing applications on this compute instance among users of parent workspace. If Personal, only the creator can access applications on this compute instance. When Shared, any workspace user can access applications on this instance depending on his/her assigned role. Known values: Personal, Shared.",
      ).nullish(),
      "autologgerSettings": ComputeInstanceAutologgerSettingsInput.nullable()
        .describe("Specifies settings for autologger.").nullish(),
      "sshSettings": ComputeInstanceSshSettingsInput.nullable().describe(
        "Specifies policy and settings for SSH access.",
      ).nullish(),
      "customServices": z.array(CustomServiceInput).nullable().describe(
        "List of Custom Services added to the compute.",
      ).nullish(),
      "computeInstanceAuthorizationType": z.string().nullable().describe(
        "The Compute Instance Authorization type. Available values are personal (default).",
      ).nullish(),
      "enableOSPatching": z.boolean().nullable().describe(
        "Enable Auto OS Patching. Possible values are: true, false.",
      ).nullish(),
      "enableRootAccess": z.boolean().nullable().describe(
        "Enable root access. Possible values are: true, false.",
      ).nullish(),
      "enableSSO": z.boolean().nullable().describe(
        "Enable SSO (single sign on). Possible values are: true, false.",
      ).nullish(),
      "releaseQuotaOnStop": z.boolean().nullable().describe(
        "Release quota if compute instance stopped. Possible values are: true - release quota if compute instance stopped. false - don't release quota when compute instance stopped.",
      ).nullish(),
      "personalComputeInstanceSettings": PersonalComputeInstanceSettingsInput
        .nullable().describe("Settings for a personal compute instance.")
        .nullish(),
      "setupScripts": SetupScriptsInput.nullable().describe(
        "Details of customized scripts to execute for setting up the cluster.",
      ).nullish(),
      "schedules": ComputeSchedulesInput.nullable().describe(
        "The list of schedules to be applied on the computes.",
      ).nullish(),
      "idleTimeBeforeShutdown": z.string().describe(
        "Stops compute instance after user defined period of inactivity. Time is defined in ISO8601 format. Minimum is 15 min, maximum is 3 days.",
      ).nullish(),
      "virtualMachineSize": z.string().describe("Virtual Machine size")
        .nullish(),
      "sshPort": z.number().int().describe("Port open for ssh connections.")
        .nullish(),
      "notebookServerPort": z.number().int().describe(
        "Notebook server port open for ssh connections.",
      ).nullish(),
      "address": z.string().describe(
        "Public IP address of the virtual machine.",
      ).nullish(),
      "administratorAccount": VirtualMachineSshCredentialsInput.describe(
        "Admin credentials for virtual machine",
      ).nullish(),
      "isNotebookInstanceCompute": z.boolean().describe(
        "Indicates whether this compute will be used for running notebooks.",
      ).nullish(),
      "databricksAccessToken": z.string().meta({ sensitive: true }).describe(
        "Databricks access token",
      ).nullish(),
      "workspaceUrl": z.string().describe("Workspace Url").nullish(),
      "dataLakeStoreAccountName": z.string().describe(
        "DataLake Store Account Name",
      ).nullish(),
      "autoScaleProperties": AutoScalePropertiesInput.describe(
        "Auto scale properties.",
      ).nullish(),
      "autoPauseProperties": AutoPausePropertiesInput.describe(
        "Auto pause properties.",
      ).nullish(),
      "sparkVersion": z.string().describe("Spark version.").nullish(),
      "nodeCount": z.number().int().describe(
        "The number of compute nodes currently assigned to the compute.",
      ).nullish(),
      "nodeSize": z.string().describe("Node size.").nullish(),
      "nodeSizeFamily": z.string().describe("Node size family.").nullish(),
      "subscriptionId": z.string().describe("Azure subscription identifier.")
        .nullish(),
      "resourceGroup": z.string().describe(
        "Name of the resource group in which workspace is located.",
      ).nullish(),
      "workspaceName": z.string().describe(
        "Name of Azure Machine Learning workspace.",
      ).nullish(),
      "poolName": z.string().describe("Pool name.").nullish(),
    }).describe("AKS properties").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullable().describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": SkuInput.nullable().describe("The sku of the workspace.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The identity of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.MachineLearningServices/workspaces/computes. Registered at `@swamp/azure/machinelearningservices/workspace-compute`. */
export const model = {
  type: "@swamp/azure/machinelearningservices/workspace-compute",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, workspaceName, name, properties, location, tags, sku, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: updateSchedules",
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
      toVersion: "2026.12.22.1",
      description: "API versions added: 2026-11-01",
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
        "Microsoft.MachineLearningServices/workspaces/computes as last read from Azure",
      schema: ComputeResource,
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
      description: "A workspace-compute found by list, named from its ARM ID",
      schema: ComputeResource,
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
        "Create the workspace-compute, or converge it to the definition (PUT is idempotent).",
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
        "Gets compute definition by its name. Any secrets (storage keys, service credentials, etc) are not returned - use 'keys' nested resource to get them.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-compute is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates properties of a compute. This call will overwrite a compute if it exists. This is a nonrecoverable operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes specified Machine Learning compute.",
      arguments: z.object({
        "underlyingResourceAction": z.string().describe(
          "Delete the underlying compute if 'Delete', or detach the underlying compute from workspace if 'Detach'. Known values: Delete, Detach.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-compute resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$skip": z.string().describe("Continuation token for pagination.")
          .optional(),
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
    "updateCustomServices": {
      description:
        "Updates the custom services list. The list of custom services provided shall be overwritten.",
      arguments: z.object({
        "body": z.array(CustomServiceInput).describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateCustomServices"],
          "updateCustomServices",
          args,
          true,
        ),
    },
    "listNodes": {
      description:
        "Get the details (e.g IP address, port etc) of all the compute nodes in the compute.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listNodes"],
          "listNodes",
          args,
          false,
        ),
    },
    "listKeys": {
      description:
        "Gets secrets related to Machine Learning compute (storage keys, service credentials, etc).",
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
    "updateDataMounts": {
      description: "Update Data Mounts of a Machine Learning compute.",
      arguments: z.object({
        "body": z.array(ComputeInstanceDataMountInput).describe("Request body")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateDataMounts"],
          "updateDataMounts",
          args,
          true,
        ),
    },
    "start": {
      description: "Posts a start action to a compute instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Posts a stop action to a compute instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "restart": {
      description: "Posts a restart action to a compute instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "updateIdleShutdownSetting": {
      description: "Updates the idle shutdown setting of a compute instance.",
      arguments: z.object({
        "idleTimeBeforeShutdown": z.string().describe(
          "Time is defined in ISO8601 format. Minimum is 15 min, maximum is 3 days.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateIdleShutdownSetting"],
          "updateIdleShutdownSetting",
          args,
          true,
        ),
    },
    "getAllowedResizeSizes": {
      description: "Returns supported virtual machine sizes for resize.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAllowedResizeSizes"],
          "getAllowedResizeSizes",
          args,
          false,
        ),
    },
    "resize": {
      description: "Updates the size of a Compute Instance.",
      arguments: z.object({
        "targetVMSize": z.string().describe(
          "The name of the virtual machine size.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resize"], "resize", args, true),
    },
    "updateSchedules": {
      description: "Updates schedules of a compute instance",
      arguments: z.object({
        "computeStartStop": z.array(ComputeStartStopScheduleInput2).describe(
          "The list of compute start stop schedules to be applied.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateSchedules"],
          "updateSchedules",
          args,
          true,
        ),
    },
  },
};
