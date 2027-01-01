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

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters.
 *
 * Managed cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
      "2017-08-31",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
      {
        "arg": "if-none-match",
        "wire": "if-none-match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
      "2017-08-31",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}",
    "lro": true,
    "query": [
      {
        "arg": "ignore-pod-disruption-budget",
        "wire": "ignore-pod-disruption-budget",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
      "2017-08-31",
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
      "2017-08-31",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerService/managedClusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
      "2017-08-31",
    ],
  },
  "getAccessProfile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/accessProfiles/{roleName}/listCredential",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
      "2017-08-31",
    ],
    "pathArgs": {
      "roleName": "roleName",
    },
  },
  "listClusterAdminCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/listClusterAdminCredential",
    "lro": false,
    "query": [
      {
        "arg": "server-fqdn",
        "wire": "server-fqdn",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
    ],
  },
  "listClusterUserCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/listClusterUserCredential",
    "lro": false,
    "query": [
      {
        "arg": "server-fqdn",
        "wire": "server-fqdn",
      },
      {
        "arg": "format",
        "wire": "format",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
    ],
  },
  "listClusterMonitoringUserCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/listClusterMonitoringUserCredential",
    "lro": false,
    "query": [
      {
        "arg": "server-fqdn",
        "wire": "server-fqdn",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
    ],
  },
  "resetServicePrincipalProfile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/resetServicePrincipalProfile",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "clientId",
        "wire": "clientId",
      },
      {
        "arg": "secret",
        "wire": "secret",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
    ],
  },
  "resetAADProfile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/resetAADProfile",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "managed",
        "wire": "managed",
      },
      {
        "arg": "enableAzureRBAC",
        "wire": "enableAzureRBAC",
      },
      {
        "arg": "adminGroupObjectIDs",
        "wire": "adminGroupObjectIDs",
      },
      {
        "arg": "clientAppID",
        "wire": "clientAppID",
      },
      {
        "arg": "serverAppID",
        "wire": "serverAppID",
      },
      {
        "arg": "serverAppSecret",
        "wire": "serverAppSecret",
      },
      {
        "arg": "tenantID",
        "wire": "tenantID",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
    ],
  },
  "rotateClusterCertificates": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/rotateClusterCertificates",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
    ],
  },
  "abortLatestOperation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/abort",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
    ],
  },
  "rotateServiceAccountSigningKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/rotateServiceAccountSigningKeys",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-06-02-preview",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-03-02-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
    ],
  },
  "runCommand": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/runCommand",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "command",
        "wire": "command",
      },
      {
        "arg": "context",
        "wire": "context",
      },
      {
        "arg": "clusterToken",
        "wire": "clusterToken",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
    ],
  },
  "getCommandResult": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/commandResults/{commandId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
    ],
    "pathArgs": {
      "commandId": "commandId",
    },
  },
  "listOutboundNetworkDependenciesEndpoints": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/outboundNetworkDependenciesEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
    ],
  },
  "rebalanceLoadBalancers": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/rebalanceLoadBalancers",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "loadBalancerNames",
        "wire": "loadBalancerNames",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
    ],
  },
  "getAvailableAgentPoolVersions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/availableAgentPoolVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
    ],
  },
  "privateLinkResourcesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/resolvePrivateLinkServiceId",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "groupId",
        "wire": "groupId",
      },
      {
        "arg": "requiredMembers",
        "wire": "requiredMembers",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
    ],
  },
  "operationStatusResultList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/operations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-01-02-preview",
      "2023-11-02-preview",
      "2023-10-02-preview",
    ],
  },
  "operationStatusResultGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
      "2026-04-02-preview",
      "2026-03-02-preview",
      "2026-02-02-preview",
      "2026-01-02-preview",
      "2025-10-02-preview",
      "2025-09-02-preview",
      "2025-08-02-preview",
      "2025-07-02-preview",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-04-02-preview",
      "2025-03-02-preview",
      "2025-02-02-preview",
      "2025-01-02-preview",
      "2024-10-02-preview",
      "2024-09-02-preview",
      "2024-07-02-preview",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-01-02-preview",
      "2023-11-02-preview",
      "2023-10-02-preview",
    ],
    "pathArgs": {
      "operationId": "operationId",
    },
  },
  "generate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/generateUpgradeInsights",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "upgradeType",
        "wire": "upgradeType",
      },
      {
        "arg": "targetKubernetesVersion",
        "wire": "targetKubernetesVersion",
      },
      {
        "arg": "agentPoolName",
        "wire": "agentPoolName",
      },
      {
        "arg": "targetNodeImageVersion",
        "wire": "targetNodeImageVersion",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-02-preview",
      "2026-09-02-preview",
      "2026-08-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2026-10-02-preview",
      "2026-10-01",
      "2026-09-02-preview",
      "2026-09-01",
      "2026-08-02-preview",
      "2026-08-01",
      "2026-07-02-preview",
      "2026-07-01",
      "2026-06-02-preview",
      "2026-06-01",
      "2026-05-02-preview",
      "2026-05-01",
      "2026-04-02-preview",
      "2026-04-01",
      "2026-03-02-preview",
      "2026-03-01",
      "2026-02-02-preview",
      "2026-02-01",
      "2026-01-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-10-01",
      "2025-09-02-preview",
      "2025-09-01",
      "2025-08-02-preview",
      "2025-08-01",
      "2025-07-02-preview",
      "2025-07-01",
      "2025-06-02-preview",
      "2025-05-02-preview",
      "2025-05-01",
      "2025-04-02-preview",
      "2025-04-01",
      "2025-03-02-preview",
      "2025-03-01",
      "2025-02-02-preview",
      "2025-02-01",
      "2025-01-02-preview",
      "2025-01-01",
      "2024-10-02-preview",
      "2024-10-01",
      "2024-09-02-preview",
      "2024-09-01",
      "2024-08-01",
      "2024-07-02-preview",
      "2024-07-01",
      "2024-06-02-preview",
      "2024-05-02-preview",
      "2024-05-01",
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-02-01",
      "2024-01-02-preview",
      "2024-01-01",
      "2023-11-02-preview",
      "2023-11-01",
      "2023-10-02-preview",
      "2023-10-01",
      "2023-09-02-preview",
      "2023-09-01",
      "2023-08-02-preview",
      "2023-08-01",
      "2023-07-02-preview",
      "2023-07-01",
      "2023-06-02-preview",
      "2023-06-01",
      "2023-05-02-preview",
      "2023-05-01",
      "2023-04-02-preview",
      "2023-04-01",
      "2023-03-02-preview",
      "2023-03-01",
      "2023-02-02-preview",
      "2023-02-01",
      "2023-01-02-preview",
      "2023-01-01",
      "2022-11-02-preview",
      "2022-11-01",
      "2022-10-02-preview",
      "2022-09-02-preview",
      "2022-09-01",
      "2022-08-03-preview",
      "2022-08-02-preview",
      "2022-07-02-preview",
      "2022-07-01",
      "2022-06-02-preview",
      "2022-06-01",
      "2022-05-02-preview",
      "2022-04-02-preview",
      "2022-04-01",
      "2022-03-02-preview",
      "2022-03-01",
      "2022-02-02-preview",
      "2022-02-01",
      "2022-01-02-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-09-01",
      "2021-08-01",
      "2021-07-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-07-01",
      "2020-06-01",
      "2020-04-01",
      "2020-03-01",
      "2020-02-01",
      "2020-01-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-08-01-preview",
      "2018-03-31",
      "2017-08-31",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-01",
        null,
      ],
      [
        "properties.creationData",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.creationData.sourceResourceId",
        "2025-10-01",
        null,
      ],
      [
        "properties.fqdnSubdomain",
        "2021-02-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].osDiskType",
        "2020-09-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletDiskType",
        "2020-12-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].workloadRuntime",
        "2021-08-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].messageOfTheDay",
        "2024-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].podSubnetID",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].podIPAllocationMode",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].maxPods",
        "2018-03-31",
        null,
      ],
      [
        "properties.agentPoolProfiles[].osSKU",
        "2021-03-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].maxCount",
        "2019-02-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].minCount",
        "2019-02-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].enableAutoScaling",
        "2019-02-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].scaleDownMode",
        "2021-07-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].type",
        "2019-02-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].mode",
        "2020-03-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].orchestratorVersion",
        "2019-02-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].nodeImageVersion",
        "2020-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeStrategy",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].enableOSDiskFullCaching",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettings",
        "2020-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettings.maxSurge",
        "2020-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettings.maxUnavailable",
        "2025-03-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettings.maxBlockedNodes",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettings.drainTimeoutInMinutes",
        "2023-06-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettings.nodeSoakDurationInMinutes",
        "2023-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettings.undrainableNodeBehavior",
        "2025-03-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettings.upgradeGateSettings",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettings.upgradeGateSettings.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettingsBlueGreen",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettingsBlueGreen.drainBatchSize",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettingsBlueGreen.drainTimeoutInMinutes",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettingsBlueGreen.batchSoakDurationInMinutes",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].upgradeSettingsBlueGreen.finalSoakDurationInMinutes",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].powerState",
        "2021-09-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].powerState.code",
        "2021-09-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].availabilityZones",
        "2019-02-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].enableNodePublicIP",
        "2019-06-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].nodePublicIPPrefixID",
        "2021-02-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].scaleSetPriority",
        "2019-06-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].scaleSetEvictionPolicy",
        "2019-06-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].spotMaxPrice",
        "2020-02-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].tags",
        "2019-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].nodeLabels",
        "2019-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].nodeTaints",
        "2019-06-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].nodeInitializationTaints",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].proximityPlacementGroupID",
        "2020-06-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.cpuManagerPolicy",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.cpuCfsQuota",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.cpuCfsQuotaPeriod",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.imageGcHighThreshold",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.imageGcLowThreshold",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.topologyManagerPolicy",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.allowedUnsafeSysctls",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.failSwapOn",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.containerLogMaxSizeMB",
        "2020-12-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.containerLogMaxFiles",
        "2020-12-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.podMaxPids",
        "2020-12-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.seccompDefault",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.kubeReserved",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.kubeReserved.cpuMillicores",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.kubeReserved.memoryMB",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.hardEvictionThreshold",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.hardEvictionThreshold.memoryAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.hardEvictionThreshold.nodeFsAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.hardEvictionThreshold.nodeFsInodesFree",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.softEvictionThreshold",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.softEvictionThreshold.memoryAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.softEvictionThreshold.nodeFsAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.softEvictionThreshold.nodeFsInodesFree",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.softEvictionGracePeriod",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.softEvictionGracePeriod.memoryAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.softEvictionGracePeriod.nodeFsAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.softEvictionGracePeriod.nodeFsInodesFree",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].kubeletConfig.evictionMaxPodGracePeriodInSeconds",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netCoreSomaxconn",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netCoreNetdevMaxBacklog",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netCoreRmemDefault",
        "2020-12-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netCoreRmemMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netCoreWmemDefault",
        "2020-12-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netCoreWmemMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netCoreOptmemMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netIpv4TcpMaxSynBacklog",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netIpv4TcpMaxTwBuckets",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netIpv4TcpFinTimeout",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netIpv4TcpKeepaliveTime",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netIpv4TcpKeepaliveProbes",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netIpv4TcpkeepaliveIntvl",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netIpv4TcpTwReuse",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netIpv4IpLocalPortRange",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netIpv4NeighDefaultGcThresh1",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netIpv4NeighDefaultGcThresh2",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netIpv4NeighDefaultGcThresh3",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netNetfilterNfConntrackMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.netNetfilterNfConntrackBuckets",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.fsInotifyMaxUserWatches",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.fsFileMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.fsAioMaxNr",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.fsNrOpen",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.kernelThreadsMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.vmMaxMapCount",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.vmSwappiness",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.sysctls.vmVfsCachePressure",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.transparentHugePageEnabled",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.transparentHugePageDefrag",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].linuxOSConfig.swapFileSizeMB",
        "2020-11-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].enableEncryptionAtHost",
        "2020-12-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].enableUltraSSD",
        "2021-05-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].enableFIPS",
        "2021-03-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gpuInstanceProfile",
        "2021-03-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].creationData",
        "2021-08-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].creationData.sourceResourceId",
        "2021-08-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].capacityReservationGroupID",
        "2023-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].hostGroupID",
        "2022-06-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile",
        "2023-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.nodePublicIPTags",
        "2023-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.nodePublicIPTags[].ipTagType",
        "2023-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.nodePublicIPTags[].tag",
        "2023-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.nodePublicIPPrefixIDs",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.allowedHostPorts",
        "2023-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.allowedHostPorts[].portStart",
        "2023-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.allowedHostPorts[].portEnd",
        "2023-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.allowedHostPorts[].protocol",
        "2023-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.applicationSecurityGroups",
        "2023-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.secondaryNetworkInterfaces",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.secondaryNetworkInterfaces[].type",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.secondaryNetworkInterfaces[].vnetSubnetId",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.secondaryNetworkInterfaces[].enableAcceleratedNetworking",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfigurations",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfigurations[].publicIPAddressVersion",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfigurations[].ipTags",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfigurations[].ipTags[].ipTagType",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfigurations[].ipTags[].tag",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfigurations[].publicIPPrefixID",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.dranet",
        "2026-06-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].networkProfile.dranet.mode",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].windowsProfile",
        "2024-02-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].windowsProfile.disableOutboundNat",
        "2024-02-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].securityProfile",
        "2024-07-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].securityProfile.enableVTPM",
        "2024-07-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].securityProfile.enableSecureBoot",
        "2024-07-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].securityProfile.sshAccess",
        "2025-08-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gpuProfile",
        "2025-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gpuProfile.driver",
        "2025-01-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gpuProfile.driverType",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gpuProfile.nvidia",
        "2026-08-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gpuProfile.nvidia.managementMode",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gpuProfile.nvidia.driverMode",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gpuProfile.nvidia.migStrategy",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gpuProfile.nvidia.migProfiles",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gatewayProfile",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].gatewayProfile.publicIPPrefixSize",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].artifactStreamingProfile",
        "2026-03-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].artifactStreamingProfile.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachinesProfile",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachinesProfile.scale",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachinesProfile.scale.manual",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachinesProfile.scale.manual[].size",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachinesProfile.scale.manual[].count",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachinesProfile.scale.autoscale",
        "2026-05-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachinesProfile.scale.autoscale[].size",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachinesProfile.scale.autoscale[].minCount",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachinesProfile.scale.autoscale[].maxCount",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachineNodesStatus",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachineNodesStatus[].size",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].virtualMachineNodesStatus[].count",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].status",
        "2025-04-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].localDNSProfile",
        "2025-09-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].localDNSProfile.mode",
        "2025-09-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].localDNSProfile.vnetDNSOverrides",
        "2025-09-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].localDNSProfile.kubeDNSOverrides",
        "2025-09-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].preparedImageSpecificationProfile",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].preparedImageSpecificationProfile.preparedImageSpecificationId",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].flexNodesProfile",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentPoolProfiles[].flexNodesProfile.disconnectTolerance",
        "2025-10-01",
        null,
      ],
      [
        "properties.agentPoolProfiles[].flexNodesProfile.disconnectTolerance.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.windowsProfile",
        "2019-04-01",
        null,
      ],
      [
        "properties.windowsProfile.adminUsername",
        "2019-04-01",
        null,
      ],
      [
        "properties.windowsProfile.adminPassword",
        "2019-04-01",
        null,
      ],
      [
        "properties.windowsProfile.licenseType",
        "2020-07-01",
        null,
      ],
      [
        "properties.windowsProfile.enableCSIProxy",
        "2021-03-01",
        null,
      ],
      [
        "properties.windowsProfile.gmsaProfile",
        "2021-09-01",
        null,
      ],
      [
        "properties.windowsProfile.gmsaProfile.enabled",
        "2021-09-01",
        null,
      ],
      [
        "properties.windowsProfile.gmsaProfile.dnsServer",
        "2021-09-01",
        null,
      ],
      [
        "properties.windowsProfile.gmsaProfile.rootDomainName",
        "2021-09-01",
        null,
      ],
      [
        "properties.addonProfiles",
        "2018-03-31",
        null,
      ],
      [
        "properties.podIdentityProfile",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.enabled",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.allowNetworkPluginKubenet",
        "2021-02-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentities",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentities[].name",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentities[].namespace",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentities[].bindingSelector",
        "2021-03-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentities[].identity",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentities[].identity.resourceId",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentities[].identity.clientId",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentities[].identity.objectId",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentityExceptions",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentityExceptions[].name",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentityExceptions[].namespace",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIdentityProfile.userAssignedIdentityExceptions[].podLabels",
        "2020-11-01",
        null,
      ],
      [
        "properties.oidcIssuerProfile",
        "2022-09-01",
        null,
      ],
      [
        "properties.oidcIssuerProfile.enabled",
        "2022-09-01",
        null,
      ],
      [
        "properties.nodeResourceGroup",
        "2019-04-01",
        null,
      ],
      [
        "properties.nodeResourceGroupProfile",
        "2024-09-01",
        null,
      ],
      [
        "properties.nodeResourceGroupProfile.restrictionLevel",
        "2024-09-01",
        null,
      ],
      [
        "properties.enableRBAC",
        "2018-03-31",
        null,
      ],
      [
        "properties.supportPlan",
        "2023-03-01",
        null,
      ],
      [
        "properties.enableFIPS",
        "2026-07-01",
        null,
      ],
      [
        "properties.enableNodeHardening",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.enableNamespaceResources",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.networkProfile",
        "2018-03-31",
        null,
      ],
      [
        "properties.networkProfile.networkPlugin",
        "2018-03-31",
        null,
      ],
      [
        "properties.networkProfile.networkPluginMode",
        "2023-02-01",
        null,
      ],
      [
        "properties.networkProfile.networkPolicy",
        "2018-03-31",
        null,
      ],
      [
        "properties.networkProfile.networkMode",
        "2020-02-01",
        null,
      ],
      [
        "properties.networkProfile.networkDataplane",
        "2023-02-01",
        null,
      ],
      [
        "properties.networkProfile.advancedNetworking",
        "2024-09-01",
        null,
      ],
      [
        "properties.networkProfile.advancedNetworking.enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.networkProfile.advancedNetworking.observability",
        "2024-09-01",
        null,
      ],
      [
        "properties.networkProfile.advancedNetworking.observability.enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.networkProfile.advancedNetworking.security",
        "2024-09-01",
        null,
      ],
      [
        "properties.networkProfile.advancedNetworking.security.enabled",
        "2024-09-01",
        null,
      ],
      [
        "properties.networkProfile.advancedNetworking.security.advancedNetworkPolicies",
        "2025-08-01",
        null,
      ],
      [
        "properties.networkProfile.advancedNetworking.security.transitEncryption",
        "2026-01-01",
        null,
      ],
      [
        "properties.networkProfile.advancedNetworking.security.transitEncryption.type",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.advancedNetworking.performance",
        "2026-01-01",
        null,
      ],
      [
        "properties.networkProfile.advancedNetworking.performance.accelerationMode",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.podCidr",
        "2018-03-31",
        null,
      ],
      [
        "properties.networkProfile.serviceCidr",
        "2018-03-31",
        null,
      ],
      [
        "properties.networkProfile.dnsServiceIP",
        "2018-03-31",
        null,
      ],
      [
        "properties.networkProfile.outboundType",
        "2019-11-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerSku",
        "2019-04-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile",
        "2019-08-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.managedOutboundIPs",
        "2019-08-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.managedOutboundIPs.count",
        "2019-08-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.managedOutboundIPs.countIPv6",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.outboundIPPrefixes",
        "2019-08-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.outboundIPPrefixes.publicIPPrefixes",
        "2019-08-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.outboundIPPrefixes.publicIPPrefixes[].id",
        "2019-08-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.outboundIPs",
        "2019-08-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.outboundIPs.publicIPs",
        "2019-08-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.outboundIPs.publicIPs[].id",
        "2019-08-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.allocatedOutboundPorts",
        "2019-11-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.idleTimeoutInMinutes",
        "2019-11-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.enableMultipleStandardLoadBalancers",
        "2021-08-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.backendPoolType",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.loadBalancerProfile.clusterServiceLoadBalancerHealthProbeMode",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.bastion",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.bastion.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.bastion.sku",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.bastion.scaleUnits",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.bastion.publicIpAddressId",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.cloudShell",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.cloudShell.mode",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.cloudShell.network",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.cloudShell.network.subnetId",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.cloudShell.network.relayNamespaceId",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.cloudShell.storage",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.cloudShell.storage.mode",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.cloudShell.storage.storageAccountId",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.clusterAPIConnectivityProfile.cloudShell.storage.fileShareName",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.natGatewayProfile",
        "2021-07-01",
        null,
      ],
      [
        "properties.networkProfile.natGatewayProfile.sku",
        "2026-06-01",
        null,
      ],
      [
        "properties.networkProfile.natGatewayProfile.managedOutboundIPProfile",
        "2021-07-01",
        null,
      ],
      [
        "properties.networkProfile.natGatewayProfile.managedOutboundIPProfile.count",
        "2021-07-01",
        null,
      ],
      [
        "properties.networkProfile.natGatewayProfile.managedOutboundIPProfile.countIPv6",
        "2026-06-01",
        null,
      ],
      [
        "properties.networkProfile.natGatewayProfile.outboundIPPrefixes",
        "2026-06-01",
        null,
      ],
      [
        "properties.networkProfile.natGatewayProfile.outboundIPPrefixes.publicIPPrefixes",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.natGatewayProfile.outboundIPs",
        "2026-06-01",
        null,
      ],
      [
        "properties.networkProfile.natGatewayProfile.outboundIPs.publicIPs",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.natGatewayProfile.idleTimeoutInMinutes",
        "2021-07-01",
        null,
      ],
      [
        "properties.networkProfile.natGatewayId",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.networkProfile.staticEgressGatewayProfile",
        "2025-04-01",
        null,
      ],
      [
        "properties.networkProfile.staticEgressGatewayProfile.enabled",
        "2025-04-01",
        null,
      ],
      [
        "properties.networkProfile.podCidrs",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkProfile.serviceCidrs",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkProfile.ipFamilies",
        "2021-10-01",
        null,
      ],
      [
        "properties.networkProfile.podLinkLocalAccess",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.networkProfile.kubeProxyConfig",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.networkProfile.kubeProxyConfig.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.kubeProxyConfig.mode",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.kubeProxyConfig.ipvsConfig",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.kubeProxyConfig.ipvsConfig.scheduler",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.kubeProxyConfig.ipvsConfig.tcpTimeoutSeconds",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.kubeProxyConfig.ipvsConfig.tcpFinTimeoutSeconds",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.kubeProxyConfig.ipvsConfig.udpTimeoutSeconds",
        "2025-10-01",
        null,
      ],
      [
        "properties.aadProfile",
        "2018-03-31",
        null,
      ],
      [
        "properties.aadProfile.managed",
        "2020-03-01",
        null,
      ],
      [
        "properties.aadProfile.enableAzureRBAC",
        "2020-06-01",
        null,
      ],
      [
        "properties.aadProfile.adminGroupObjectIDs",
        "2020-03-01",
        null,
      ],
      [
        "properties.aadProfile.clientAppID",
        "2018-03-31",
        null,
      ],
      [
        "properties.aadProfile.serverAppID",
        "2018-03-31",
        null,
      ],
      [
        "properties.aadProfile.serverAppSecret",
        "2018-03-31",
        null,
      ],
      [
        "properties.aadProfile.tenantID",
        "2018-03-31",
        null,
      ],
      [
        "properties.autoUpgradeProfile",
        "2020-11-01",
        null,
      ],
      [
        "properties.autoUpgradeProfile.upgradeChannel",
        "2020-11-01",
        null,
      ],
      [
        "properties.autoUpgradeProfile.nodeOSUpgradeChannel",
        "2023-06-01",
        null,
      ],
      [
        "properties.upgradeSettings",
        "2023-07-01",
        null,
      ],
      [
        "properties.upgradeSettings.overrideSettings",
        "2023-07-01",
        null,
      ],
      [
        "properties.upgradeSettings.overrideSettings.forceUpgrade",
        "2023-07-01",
        null,
      ],
      [
        "properties.upgradeSettings.overrideSettings.until",
        "2023-07-01",
        null,
      ],
      [
        "properties.upgradeSettings.upgradeGateSettings",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.upgradeSettings.upgradeGateSettings.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.autoScalerProfile",
        "2020-02-01",
        null,
      ],
      [
        "properties.autoScalerProfile.balance-similar-node-groups",
        "2020-03-01",
        null,
      ],
      [
        "properties.autoScalerProfile.daemonset-eviction-for-empty-nodes",
        "2024-05-01",
        null,
      ],
      [
        "properties.autoScalerProfile.daemonset-eviction-for-occupied-nodes",
        "2024-05-01",
        null,
      ],
      [
        "properties.autoScalerProfile.ignore-daemonsets-utilization",
        "2024-05-01",
        null,
      ],
      [
        "properties.autoScalerProfile.expander",
        "2020-09-01",
        null,
      ],
      [
        "properties.autoScalerProfile.max-empty-bulk-delete",
        "2020-09-01",
        null,
      ],
      [
        "properties.autoScalerProfile.max-graceful-termination-sec",
        "2020-02-01",
        null,
      ],
      [
        "properties.autoScalerProfile.max-node-provision-time",
        "2020-12-01",
        null,
      ],
      [
        "properties.autoScalerProfile.max-total-unready-percentage",
        "2020-09-01",
        null,
      ],
      [
        "properties.autoScalerProfile.new-pod-scale-up-delay",
        "2020-09-01",
        null,
      ],
      [
        "properties.autoScalerProfile.ok-total-unready-count",
        "2020-09-01",
        null,
      ],
      [
        "properties.autoScalerProfile.scan-interval",
        "2020-02-01",
        null,
      ],
      [
        "properties.autoScalerProfile.scale-down-delay-after-add",
        "2020-02-01",
        null,
      ],
      [
        "properties.autoScalerProfile.scale-down-delay-after-delete",
        "2020-02-01",
        null,
      ],
      [
        "properties.autoScalerProfile.scale-down-delay-after-failure",
        "2020-02-01",
        null,
      ],
      [
        "properties.autoScalerProfile.scale-down-unneeded-time",
        "2020-02-01",
        null,
      ],
      [
        "properties.autoScalerProfile.scale-down-unready-time",
        "2020-02-01",
        null,
      ],
      [
        "properties.autoScalerProfile.scale-down-utilization-threshold",
        "2020-02-01",
        null,
      ],
      [
        "properties.autoScalerProfile.skip-nodes-with-local-storage",
        "2020-09-01",
        null,
      ],
      [
        "properties.autoScalerProfile.skip-nodes-with-system-pods",
        "2020-09-01",
        null,
      ],
      [
        "properties.apiServerAccessProfile",
        "2019-08-01",
        null,
      ],
      [
        "properties.apiServerAccessProfile.authorizedIPRanges",
        "2019-08-01",
        null,
      ],
      [
        "properties.apiServerAccessProfile.enablePrivateCluster",
        "2019-08-01",
        null,
      ],
      [
        "properties.apiServerAccessProfile.privateDNSZone",
        "2020-11-01",
        null,
      ],
      [
        "properties.apiServerAccessProfile.enablePrivateClusterPublicFQDN",
        "2021-05-01",
        null,
      ],
      [
        "properties.apiServerAccessProfile.disableRunCommand",
        "2021-08-01",
        null,
      ],
      [
        "properties.apiServerAccessProfile.enableVnetIntegration",
        "2025-03-01",
        null,
      ],
      [
        "properties.apiServerAccessProfile.subnetId",
        "2025-03-01",
        null,
      ],
      [
        "properties.diskEncryptionSetID",
        "2020-01-01",
        null,
      ],
      [
        "properties.identityProfile",
        "2019-11-01",
        null,
      ],
      [
        "properties.privateLinkResources",
        "2021-03-01",
        null,
      ],
      [
        "properties.privateLinkResources[].id",
        "2021-03-01",
        null,
      ],
      [
        "properties.privateLinkResources[].name",
        "2021-03-01",
        null,
      ],
      [
        "properties.privateLinkResources[].type",
        "2021-03-01",
        null,
      ],
      [
        "properties.privateLinkResources[].groupId",
        "2021-03-01",
        null,
      ],
      [
        "properties.privateLinkResources[].requiredMembers",
        "2021-03-01",
        null,
      ],
      [
        "properties.disableLocalAccounts",
        "2021-03-01",
        null,
      ],
      [
        "properties.httpProxyConfig",
        "2021-03-01",
        null,
      ],
      [
        "properties.httpProxyConfig.httpProxy",
        "2021-03-01",
        null,
      ],
      [
        "properties.httpProxyConfig.httpsProxy",
        "2021-03-01",
        null,
      ],
      [
        "properties.httpProxyConfig.noProxy",
        "2021-03-01",
        null,
      ],
      [
        "properties.httpProxyConfig.trustedCa",
        "2021-03-01",
        null,
      ],
      [
        "properties.httpProxyConfig.enabled",
        "2026-01-01",
        null,
      ],
      [
        "properties.securityProfile",
        "2021-07-01",
        null,
      ],
      [
        "properties.securityProfile.defender",
        "2022-06-01",
        null,
      ],
      [
        "properties.securityProfile.defender.logAnalyticsWorkspaceResourceId",
        "2022-06-01",
        null,
      ],
      [
        "properties.securityProfile.defender.securityMonitoring",
        "2022-06-01",
        null,
      ],
      [
        "properties.securityProfile.defender.securityMonitoring.enabled",
        "2022-06-01",
        null,
      ],
      [
        "properties.securityProfile.defender.securityGating",
        "2026-05-01",
        null,
      ],
      [
        "properties.securityProfile.defender.securityGating.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.securityProfile.defender.securityGating.identities",
        "2025-10-01",
        null,
      ],
      [
        "properties.securityProfile.defender.securityGating.identities[].azureContainerRegistry",
        "2025-10-01",
        null,
      ],
      [
        "properties.securityProfile.defender.securityGating.identities[].identity",
        "2025-10-01",
        null,
      ],
      [
        "properties.securityProfile.defender.securityGating.identities[].identity.resourceId",
        "2025-10-01",
        null,
      ],
      [
        "properties.securityProfile.defender.securityGating.identities[].identity.clientId",
        "2025-10-01",
        null,
      ],
      [
        "properties.securityProfile.defender.securityGating.identities[].identity.objectId",
        "2025-10-01",
        null,
      ],
      [
        "properties.securityProfile.defender.securityGating.allowSecretAccess",
        "2025-10-01",
        null,
      ],
      [
        "properties.securityProfile.azureKeyVaultKms",
        "2022-06-01",
        null,
      ],
      [
        "properties.securityProfile.azureKeyVaultKms.enabled",
        "2022-06-01",
        null,
      ],
      [
        "properties.securityProfile.azureKeyVaultKms.keyId",
        "2022-06-01",
        null,
      ],
      [
        "properties.securityProfile.azureKeyVaultKms.keyVaultNetworkAccess",
        "2022-06-01",
        null,
      ],
      [
        "properties.securityProfile.azureKeyVaultKms.keyVaultResourceId",
        "2022-06-01",
        null,
      ],
      [
        "properties.securityProfile.kubernetesResourceObjectEncryptionProfile",
        "2026-07-01",
        null,
      ],
      [
        "properties.securityProfile.kubernetesResourceObjectEncryptionProfile.infrastructureEncryption",
        "2026-07-01",
        null,
      ],
      [
        "properties.securityProfile.workloadIdentity",
        "2023-02-01",
        null,
      ],
      [
        "properties.securityProfile.workloadIdentity.enabled",
        "2023-02-01",
        null,
      ],
      [
        "properties.securityProfile.imageCleaner",
        "2023-02-01",
        null,
      ],
      [
        "properties.securityProfile.imageCleaner.enabled",
        "2023-02-01",
        null,
      ],
      [
        "properties.securityProfile.imageCleaner.intervalHours",
        "2023-02-01",
        null,
      ],
      [
        "properties.securityProfile.imageIntegrity",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.securityProfile.imageIntegrity.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.securityProfile.nodeRestriction",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.securityProfile.nodeRestriction.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.securityProfile.customCATrustCertificates",
        "2025-01-01",
        null,
      ],
      [
        "properties.securityProfile.serviceAccountImagePullProfile",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.securityProfile.serviceAccountImagePullProfile.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.securityProfile.serviceAccountImagePullProfile.defaultManagedIdentityId",
        "2025-10-01",
        null,
      ],
      [
        "properties.storageProfile",
        "2022-04-01",
        null,
      ],
      [
        "properties.storageProfile.diskCSIDriver",
        "2022-04-01",
        null,
      ],
      [
        "properties.storageProfile.diskCSIDriver.enabled",
        "2022-04-01",
        null,
      ],
      [
        "properties.storageProfile.diskCSIDriver.quickAttachDetach",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.storageProfile.diskCSIDriver.quickAttachDetach.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.storageProfile.fileCSIDriver",
        "2022-04-01",
        null,
      ],
      [
        "properties.storageProfile.fileCSIDriver.enabled",
        "2022-04-01",
        null,
      ],
      [
        "properties.storageProfile.snapshotController",
        "2022-04-01",
        null,
      ],
      [
        "properties.storageProfile.snapshotController.enabled",
        "2022-04-01",
        null,
      ],
      [
        "properties.storageProfile.blobCSIDriver",
        "2022-09-01",
        null,
      ],
      [
        "properties.storageProfile.blobCSIDriver.enabled",
        "2022-09-01",
        null,
      ],
      [
        "properties.ingressProfile",
        "2024-01-01",
        null,
      ],
      [
        "properties.ingressProfile.webAppRouting",
        "2024-01-01",
        null,
      ],
      [
        "properties.ingressProfile.webAppRouting.enabled",
        "2024-01-01",
        null,
      ],
      [
        "properties.ingressProfile.webAppRouting.gatewayAPIImplementations",
        "2026-02-01",
        null,
      ],
      [
        "properties.ingressProfile.webAppRouting.gatewayAPIImplementations.appRoutingIstio",
        "2025-10-01",
        null,
      ],
      [
        "properties.ingressProfile.webAppRouting.gatewayAPIImplementations.appRoutingIstio.mode",
        "2025-10-01",
        null,
      ],
      [
        "properties.ingressProfile.webAppRouting.dnsZoneResourceIds",
        "2024-01-01",
        null,
      ],
      [
        "properties.ingressProfile.webAppRouting.nginx",
        "2025-02-01",
        null,
      ],
      [
        "properties.ingressProfile.webAppRouting.nginx.defaultIngressControllerType",
        "2025-02-01",
        null,
      ],
      [
        "properties.ingressProfile.webAppRouting.defaultDomain",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.ingressProfile.webAppRouting.defaultDomain.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.ingressProfile.gatewayAPI",
        "2026-02-01",
        null,
      ],
      [
        "properties.ingressProfile.gatewayAPI.installation",
        "2025-10-01",
        null,
      ],
      [
        "properties.ingressProfile.applicationLoadBalancer",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.ingressProfile.applicationLoadBalancer.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-08-01",
        null,
      ],
      [
        "properties.workloadAutoScalerProfile",
        "2022-11-01",
        null,
      ],
      [
        "properties.workloadAutoScalerProfile.keda",
        "2022-11-01",
        null,
      ],
      [
        "properties.workloadAutoScalerProfile.keda.enabled",
        "2022-11-01",
        null,
      ],
      [
        "properties.workloadAutoScalerProfile.verticalPodAutoscaler",
        "2023-06-01",
        null,
      ],
      [
        "properties.workloadAutoScalerProfile.verticalPodAutoscaler.enabled",
        "2023-06-01",
        null,
      ],
      [
        "properties.workloadAutoScalerProfile.verticalPodAutoscaler.addonAutoscaling",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.azureMonitorProfile",
        "2023-01-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.metrics",
        "2023-01-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.metrics.enabled",
        "2023-01-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.metrics.kubeStateMetrics",
        "2023-01-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.metrics.kubeStateMetrics.metricLabelsAllowlist",
        "2023-01-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.metrics.kubeStateMetrics.metricAnnotationsAllowList",
        "2023-01-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.metrics.controlPlane",
        "2026-04-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.metrics.controlPlane.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.containerInsights",
        "2026-06-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.containerInsights.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.containerInsights.logAnalyticsWorkspaceResourceId",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.containerInsights.syslogPort",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.containerInsights.disablePrometheusMetricsScraping",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.containerInsights.containerNetworkLogs",
        "2026-06-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.appMonitoring",
        "2026-02-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.appMonitoring.autoInstrumentation",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.appMonitoring.autoInstrumentation.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.appMonitoring.openTelemetryMetrics",
        "2026-06-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.appMonitoring.openTelemetryMetrics.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.appMonitoring.openTelemetryMetrics.httpPort",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.appMonitoring.openTelemetryMetrics.grpcPort",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.appMonitoring.openTelemetryLogsAndTraces",
        "2026-06-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.appMonitoring.openTelemetryLogsAndTraces.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.appMonitoring.openTelemetryLogsAndTraces.httpPort",
        "2025-10-01",
        null,
      ],
      [
        "properties.azureMonitorProfile.appMonitoring.openTelemetryLogsAndTraces.grpcPort",
        "2025-10-01",
        null,
      ],
      [
        "properties.serviceMeshProfile",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.mode",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.components",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.components.ingressGateways",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.components.ingressGateways[].mode",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.components.ingressGateways[].enabled",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.components.egressGateways",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.components.egressGateways[].enabled",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.components.egressGateways[].name",
        "2025-09-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.components.egressGateways[].namespace",
        "2025-09-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.components.egressGateways[].gatewayConfigurationName",
        "2025-09-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.components.proxyRedirectionMechanism",
        "2026-01-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.certificateAuthority",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.certificateAuthority.plugin",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.certificateAuthority.plugin.keyVaultId",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.certificateAuthority.plugin.certObjectName",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.certificateAuthority.plugin.keyObjectName",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.certificateAuthority.plugin.rootCertObjectName",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.certificateAuthority.plugin.certChainObjectName",
        "2023-08-01",
        null,
      ],
      [
        "properties.serviceMeshProfile.istio.revisions",
        "2023-08-01",
        null,
      ],
      [
        "properties.metricsProfile",
        "2024-02-01",
        null,
      ],
      [
        "properties.metricsProfile.costAnalysis",
        "2024-02-01",
        null,
      ],
      [
        "properties.metricsProfile.costAnalysis.enabled",
        "2024-02-01",
        null,
      ],
      [
        "properties.nodeProvisioningProfile",
        "2025-05-01",
        null,
      ],
      [
        "properties.nodeProvisioningProfile.mode",
        "2025-05-01",
        null,
      ],
      [
        "properties.nodeProvisioningProfile.defaultNodePools",
        "2025-05-01",
        null,
      ],
      [
        "properties.bootstrapProfile",
        "2025-01-01",
        null,
      ],
      [
        "properties.bootstrapProfile.artifactSource",
        "2025-01-01",
        null,
      ],
      [
        "properties.bootstrapProfile.containerRegistryId",
        "2025-01-01",
        null,
      ],
      [
        "properties.aiToolchainOperatorProfile",
        "2025-05-01",
        null,
      ],
      [
        "properties.aiToolchainOperatorProfile.enabled",
        "2025-05-01",
        null,
      ],
      [
        "properties.agentSandboxProfile",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.agentSandboxProfile.enabled",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.podSnapshotProfile",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.podSnapshotProfile.enabled",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.schedulerProfile",
        "2026-05-01",
        null,
      ],
      [
        "properties.schedulerProfile.upstream",
        "2025-10-01",
        null,
      ],
      [
        "properties.schedulerProfile.upstream.schedulerConfigMode",
        "2025-10-01",
        null,
      ],
      [
        "properties.hostedSystemProfile",
        "2026-02-01",
        null,
      ],
      [
        "properties.hostedSystemProfile.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.hostedSystemProfile.systemNodeSubnetID",
        "2025-10-01",
        null,
      ],
      [
        "properties.hostedSystemProfile.nodeSubnetID",
        "2025-10-01",
        null,
      ],
      [
        "properties.healthMonitorProfile",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.healthMonitorProfile.enableContinuousControlPlaneAndAddonMonitor",
        "2025-10-01",
        null,
      ],
      [
        "properties.healthMonitorProfile.enableOnDemandMonitor",
        "2025-10-01",
        null,
      ],
      [
        "properties.controlPlaneScalingProfile",
        "2026-10-01",
        null,
      ],
      [
        "properties.controlPlaneScalingProfile.scalingSize",
        "2025-10-01",
        null,
      ],
      [
        "properties.nodeDisruptionProfile",
        "2026-10-02-preview",
        null,
      ],
      [
        "properties.nodeDisruptionProfile.nodeDisruptionPolicy",
        "2025-10-01",
        null,
      ],
      [
        "properties.status",
        "2025-04-01",
        null,
      ],
      [
        "sku",
        "2020-03-01",
        null,
      ],
      [
        "sku.name",
        "2020-03-01",
        null,
      ],
      [
        "sku.tier",
        "2020-03-01",
        null,
      ],
      [
        "extendedLocation",
        "2021-03-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2021-03-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2021-03-01",
        null,
      ],
      [
        "identity",
        "2019-04-01",
        null,
      ],
      [
        "identity.type",
        "2019-04-01",
        null,
      ],
      [
        "identity.delegatedResources",
        "2023-06-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2020-06-01",
        null,
      ],
      [
        "kind",
        "2025-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CreationDataInput: z.ZodType = z.object({
  "sourceResourceId": z.string().describe(
    "This is the ARM ID of the source object to be used to create the target object.",
  ).nullish(),
});

const UpgradeGateSettingsInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether upgrade gating is enabled. Defaults to `false` when unset, except on a newly created agent pool in a cluster where upgrade gating is enabled, which defaults to `true`. When `true`, upgrade-gated health checks are enabled for upgrades in the corresponding scope. Setting this to `true` at the cluster scope enables gating for the entire cluster, including all agent pool upgrades. When the cluster scope is unset or `false`, an agent pool can opt in independently by setting this to `true`. When the cluster scope is `true`, an agent pool cannot set this to `false`. Force upgrade (`overrideSettings.forceUpgrade`) overrides the gate: while the override window is active, the upgrade skips health signal validation and proceeds.",
  ).nullish(),
});

const AgentPoolUpgradeSettingsInput: z.ZodType = z.object({
  "maxSurge": z.string().describe(
    "The maximum number or percentage of nodes that are surged during upgrade. This can either be set to an integer (e.g. '5') or a percentage (e.g. '50%'). If a percentage is specified, it is the percentage of the total agent pool size at the time of the upgrade. For percentages, fractional nodes are rounded up. If not specified, the default is 10%. For more information, including best practices, see: https://learn.microsoft.com/en-us/azure/aks/upgrade-cluster",
  ).nullish(),
  "maxUnavailable": z.string().describe(
    "The maximum number or percentage of nodes that can be simultaneously unavailable during upgrade. This can either be set to an integer (e.g. '1') or a percentage (e.g. '5%'). If a percentage is specified, it is the percentage of the total agent pool size at the time of the upgrade. For percentages, fractional nodes are rounded up. If not specified, the default is 0. For more information, including best practices, see: https://learn.microsoft.com/en-us/azure/aks/upgrade-cluster",
  ).nullish(),
  "maxBlockedNodes": z.string().describe(
    "The maximum number or percentage of extra nodes that are allowed to be blocked in the agent pool during an upgrade when undrainable node behavior is Cordon. This can either be set to an integer (e.g. '5') or a percentage (e.g. '50%'). If a percentage is specified, it is the percentage of the total agent pool size at the time of the upgrade. For percentages, fractional nodes are rounded up. If not specified, the default is maxSurge. This must always be greater than or equal to maxSurge. For more information, including best practices, see: https://learn.microsoft.com/en-us/azure/aks/upgrade-cluster",
  ).nullish(),
  "drainTimeoutInMinutes": z.number().int().describe(
    "The drain timeout for a node. The amount of time (in minutes) to wait on eviction of pods and graceful termination per node. This eviction wait time honors waiting on pod disruption budgets. If this time is exceeded, the upgrade fails. If not specified, the default is 30 minutes.",
  ).nullish(),
  "nodeSoakDurationInMinutes": z.number().int().describe(
    "The soak duration for a node. The amount of time (in minutes) to wait after draining a node and before reimaging it and moving on to next node. If not specified, the default is 0 minutes.",
  ).nullish(),
  "undrainableNodeBehavior": z.string().describe(
    "Defines the behavior for undrainable nodes during upgrade. The most common cause of undrainable nodes is Pod Disruption Budgets (PDBs), but other issues, such as pod termination grace period is exceeding the remaining per-node drain timeout or pod is still being in a running state, can also cause undrainable nodes. Known values: Cordon, Schedule.",
  ).nullish(),
  "upgradeGateSettings": UpgradeGateSettingsInput.describe(
    "Settings for upgrade gating on upgrades of this agent pool. Health signals are `HealthSignal` custom resources published by monitoring components running in the cluster. When the cluster-level `enabled` is unset or `false`, this agent pool can opt in independently. When the cluster-level `enabled` is `true`, gating is inherited and setting this agent pool's `enabled` to `false` is rejected; an omitted value on a newly created agent pool is defaulted to `true`.",
  ).nullish(),
});

const AgentPoolBlueGreenUpgradeSettingsInput: z.ZodType = z.object({
  "drainBatchSize": z.string().describe(
    "The number or percentage of nodes to drain in batch during blue-green upgrade. Must be a non-zero number. This can either be set to an integer (e.g. '5') or a percentage (e.g. '50%'). If a percentage is specified, it is the percentage of the total number of blue nodes of the initial upgrade operation. For percentages, fractional nodes are rounded up. If not specified, the default is 10%. For more information, including best practices, see: https://learn.microsoft.com/en-us/azure/aks/upgrade-cluster",
  ).nullish(),
  "drainTimeoutInMinutes": z.number().int().describe(
    "The drain timeout for a node, i.e., the amount of time (in minutes) to wait on eviction of pods and graceful termination per node. This eviction wait time honors waiting on pod disruption budgets. If this time is exceeded, the upgrade fails. If not specified, the default is 30 minutes.",
  ).nullish(),
  "batchSoakDurationInMinutes": z.number().int().describe(
    "The soak duration after draining a batch of nodes, i.e., the amount of time (in minutes) to wait after draining a batch of nodes before moving on the next batch. If not specified, the default is 15 minutes.",
  ).nullish(),
  "finalSoakDurationInMinutes": z.number().int().describe(
    "The soak duration for a node pool, i.e., the amount of time (in minutes) to wait after all old nodes are drained before we remove the old nodes. If not specified, the default is 60 minutes. Only applicable for blue-green upgrade strategy.",
  ).nullish(),
});

const PowerStateInput: z.ZodType = z.object({
  "code": z.string().describe(
    "Tells whether the cluster is Running or Stopped Known values: Running, Stopped.",
  ).nullish(),
});

const KubeReservedInput: z.ZodType = z.object({
  "cpuMillicores": z.number().int().describe(
    "The amount of CPU reserved for Kubernetes system daemons, in millicores. Must be greater than or equal to 140. For example, a value of 200 means 200m (0.2 CPU cores).",
  ).nullish(),
  "memoryMB": z.number().int().describe(
    "The amount of memory reserved for Kubernetes system daemons, in MiB. Must be greater than or equal to 750.",
  ).nullish(),
});

const HardEvictionThresholdInput: z.ZodType = z.object({
  "memoryAvailable": z.string().describe(
    "The threshold for available memory below which pod eviction is triggered. Accepts absolute values (e.g. '500Mi') or percentage values (e.g. '5%'). Absolute values must be greater than or equal to 100Mi. Percentage values must be greater than or equal to 2%.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The threshold for available node filesystem space below which pod eviction is triggered. Accepts absolute values (e.g. '1Gi') or percentage values (e.g. '10%'). Must be greater than or equal to the system default of 10%.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The threshold for available inodes on the node filesystem below which pod eviction is triggered. Accepts absolute inode counts (e.g. '100000') or percentage values (e.g. '5%'). Percentage values must be greater than or equal to the system default of 5%.",
  ).nullish(),
});

const SoftEvictionThresholdInput: z.ZodType = z.object({
  "memoryAvailable": z.string().describe(
    "The threshold for available memory below which soft pod eviction is triggered. Accepts absolute values (e.g. '500Mi') or percentage values (e.g. '5%'). Absolute minimum is 100Mi; percentage minimum is 2%. Default uses a capacity-based step ladder: 500Mi for nodes with <=8GiB, 750Mi for 16GiB, and 1024Mi (1Gi) for >=32GiB. Must also be greater than the effective hardEvictionThreshold.memoryAvailable.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The threshold for available node filesystem space below which soft pod eviction is triggered. Accepts absolute values (e.g. '1Gi') or percentage values (e.g. '10%'). Default is '12%'. Must be greater than or equal to 10% and greater than the effective hardEvictionThreshold.nodeFsAvailable.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The threshold for available inodes on the node filesystem below which soft pod eviction is triggered. Accepts absolute inode counts (e.g. '100000') or percentage values (e.g. '5%'). Default is '7%'. Percentage values must be greater than or equal to 5% and greater than the effective hardEvictionThreshold.nodeFsInodesFree.",
  ).nullish(),
});

const SoftEvictionGracePeriodInput: z.ZodType = z.object({
  "memoryAvailable": z.string().describe(
    "The grace period for the memoryAvailable soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '30s'.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The grace period for the nodeFsAvailable soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '2m'.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The grace period for the nodeFsInodesFree soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '2m'.",
  ).nullish(),
});

const KubeletConfigInput: z.ZodType = z.object({
  "cpuManagerPolicy": z.string().describe(
    "The CPU Manager policy to use. The default is 'none'. See [Kubernetes CPU management policies](https://kubernetes.io/docs/tasks/administer-cluster/cpu-management-policies/#cpu-management-policies) for more information. Allowed values are 'none' and 'static'.",
  ).nullish(),
  "cpuCfsQuota": z.boolean().describe(
    "If CPU CFS quota enforcement is enabled for containers that specify CPU limits. The default is true.",
  ).nullish(),
  "cpuCfsQuotaPeriod": z.string().describe(
    "The CPU CFS quota period value. The default is '100ms.' Valid values are a sequence of decimal numbers with an optional fraction and a unit suffix. For example: '300ms', '2h45m'. Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'.",
  ).nullish(),
  "imageGcHighThreshold": z.number().int().describe(
    "The percent of disk usage after which image garbage collection is always run. To disable image garbage collection, set to 100. The default is 85%",
  ).nullish(),
  "imageGcLowThreshold": z.number().int().describe(
    "The percent of disk usage before which image garbage collection is never run. This cannot be set higher than imageGcHighThreshold. The default is 80%",
  ).nullish(),
  "topologyManagerPolicy": z.string().describe(
    "The Topology Manager policy to use. For more information see [Kubernetes Topology Manager](https://kubernetes.io/docs/tasks/administer-cluster/topology-manager). The default is 'none'. Allowed values are 'none', 'best-effort', 'restricted', and 'single-numa-node'.",
  ).nullish(),
  "allowedUnsafeSysctls": z.array(z.string()).describe(
    "Allowed list of unsafe sysctls or unsafe sysctl patterns (ending in `*`).",
  ).nullish(),
  "failSwapOn": z.boolean().describe(
    "If set to true it will make the Kubelet fail to start if swap is enabled on the node.",
  ).nullish(),
  "containerLogMaxSizeMB": z.number().int().describe(
    "The maximum size (e.g. 10Mi) of container log file before it is rotated.",
  ).nullish(),
  "containerLogMaxFiles": z.number().int().describe(
    "The maximum number of container log files that can be present for a container. The number must be ≥ 2.",
  ).nullish(),
  "podMaxPids": z.number().int().describe(
    "The maximum number of processes per pod.",
  ).nullish(),
  "seccompDefault": z.string().describe(
    "Specifies the default seccomp profile applied to all workloads. If not specified, 'Unconfined' will be used by default. Known values: Unconfined, RuntimeDefault.",
  ).nullish(),
  "kubeReserved": KubeReservedInput.describe(
    "Kube-reserved values for kubelet. When a value is not set, the system-computed default based on VM size is used. See [AKS node resource reservations](https://aka.ms/aks/nodereservations) for details on computed defaults. Only applicable for Linux nodepools.",
  ).nullish(),
  "hardEvictionThreshold": HardEvictionThresholdInput.describe(
    "Hard eviction thresholds for kubelet. When a threshold is not set, the system default is used. See [AKS node resource reservations](https://aka.ms/aks/nodereservations) for details on computed defaults. Only applicable for Linux nodepools.",
  ).nullish(),
  "softEvictionThreshold": SoftEvictionThresholdInput.describe(
    "Soft eviction thresholds for kubelet. When crossed, pods are evicted after the paired softEvictionGracePeriod. System defaults apply when the cluster's `enableNodeHardening` property is true; otherwise no soft eviction is configured. For each signal (memoryAvailable, nodeFsAvailable, nodeFsInodesFree), the entries in softEvictionThreshold and softEvictionGracePeriod must be in the same state: both omitted (default), both non-empty (override), or both empty strings (opt that signal out). Only applicable for Linux nodepools. See https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/#soft-eviction-thresholds.",
  ).nullish(),
  "softEvictionGracePeriod": SoftEvictionGracePeriodInput.describe(
    "Grace periods for soft eviction signals — how long a threshold must be held before pod eviction. Same defaulting and pairing rules as softEvictionThreshold. Values are Go-style duration strings (e.g. '1m30s'); supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Only applicable for Linux nodepools.",
  ).nullish(),
  "evictionMaxPodGracePeriodInSeconds": z.number().int().describe(
    "Maximum grace period, in seconds, for pods to terminate during a soft eviction; caps the pod's terminationGracePeriodSeconds. Default is 60, applied when the cluster's `enableNodeHardening` property is true. Only applicable for Linux nodepools.",
  ).nullish(),
});

const SysctlConfigInput: z.ZodType = z.object({
  "netCoreSomaxconn": z.number().int().describe(
    "Sysctl setting net.core.somaxconn.",
  ).nullish(),
  "netCoreNetdevMaxBacklog": z.number().int().describe(
    "Sysctl setting net.core.netdev_max_backlog.",
  ).nullish(),
  "netCoreRmemDefault": z.number().int().describe(
    "Sysctl setting net.core.rmem_default.",
  ).nullish(),
  "netCoreRmemMax": z.number().int().describe(
    "Sysctl setting net.core.rmem_max.",
  ).nullish(),
  "netCoreWmemDefault": z.number().int().describe(
    "Sysctl setting net.core.wmem_default.",
  ).nullish(),
  "netCoreWmemMax": z.number().int().describe(
    "Sysctl setting net.core.wmem_max.",
  ).nullish(),
  "netCoreOptmemMax": z.number().int().describe(
    "Sysctl setting net.core.optmem_max.",
  ).nullish(),
  "netIpv4TcpMaxSynBacklog": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_max_syn_backlog.",
  ).nullish(),
  "netIpv4TcpMaxTwBuckets": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_max_tw_buckets.",
  ).nullish(),
  "netIpv4TcpFinTimeout": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_fin_timeout.",
  ).nullish(),
  "netIpv4TcpKeepaliveTime": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_time.",
  ).nullish(),
  "netIpv4TcpKeepaliveProbes": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_probes.",
  ).nullish(),
  "netIpv4TcpkeepaliveIntvl": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_intvl.",
  ).nullish(),
  "netIpv4TcpTwReuse": z.boolean().describe(
    "Sysctl setting net.ipv4.tcp_tw_reuse.",
  ).nullish(),
  "netIpv4IpLocalPortRange": z.string().describe(
    "Sysctl setting net.ipv4.ip_local_port_range.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh1": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh1.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh2": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh2.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh3": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh3.",
  ).nullish(),
  "netNetfilterNfConntrackMax": z.number().int().describe(
    "Sysctl setting net.netfilter.nf_conntrack_max.",
  ).nullish(),
  "netNetfilterNfConntrackBuckets": z.number().int().describe(
    "Sysctl setting net.netfilter.nf_conntrack_buckets.",
  ).nullish(),
  "fsInotifyMaxUserWatches": z.number().int().describe(
    "Sysctl setting fs.inotify.max_user_watches.",
  ).nullish(),
  "fsFileMax": z.number().int().describe("Sysctl setting fs.file-max.")
    .nullish(),
  "fsAioMaxNr": z.number().int().describe("Sysctl setting fs.aio-max-nr.")
    .nullish(),
  "fsNrOpen": z.number().int().describe("Sysctl setting fs.nr_open.").nullish(),
  "kernelThreadsMax": z.number().int().describe(
    "Sysctl setting kernel.threads-max.",
  ).nullish(),
  "vmMaxMapCount": z.number().int().describe("Sysctl setting vm.max_map_count.")
    .nullish(),
  "vmSwappiness": z.number().int().describe("Sysctl setting vm.swappiness.")
    .nullish(),
  "vmVfsCachePressure": z.number().int().describe(
    "Sysctl setting vm.vfs_cache_pressure.",
  ).nullish(),
});

const LinuxOSConfigInput: z.ZodType = z.object({
  "sysctls": SysctlConfigInput.describe(
    "Sysctl settings for Linux agent nodes.",
  ).nullish(),
  "transparentHugePageEnabled": z.string().describe(
    "Whether transparent hugepages are enabled. Valid values are 'always', 'madvise', and 'never'. The default is 'always'. For more information see [Transparent Hugepages](https://www.kernel.org/doc/html/latest/admin-guide/mm/transhuge.html#admin-guide-transhuge).",
  ).nullish(),
  "transparentHugePageDefrag": z.string().describe(
    "Whether the kernel should make aggressive use of memory compaction to make more hugepages available. Valid values are 'always', 'defer', 'defer+madvise', 'madvise' and 'never'. The default is 'madvise'. For more information see [Transparent Hugepages](https://www.kernel.org/doc/html/latest/admin-guide/mm/transhuge.html#admin-guide-transhuge).",
  ).nullish(),
  "swapFileSizeMB": z.number().int().describe(
    "The size in MB of a swap file that will be created on each node.",
  ).nullish(),
});

const IPTagInput: z.ZodType = z.object({
  "ipTagType": z.string().describe(
    "The IP tag type. Example: RoutingPreference.",
  ).nullish(),
  "tag": z.string().describe(
    "The value of the IP tag associated with the public IP. Example: Internet.",
  ).nullish(),
});

const PortRangeInput: z.ZodType = z.object({
  "portStart": z.number().int().describe(
    "The minimum port that is included in the range. It should be ranged from 1 to 65535, and be less than or equal to portEnd.",
  ).nullish(),
  "portEnd": z.number().int().describe(
    "The maximum port that is included in the range. It should be ranged from 1 to 65535, and be greater than or equal to portStart.",
  ).nullish(),
  "protocol": z.string().describe(
    "The network protocol of the port. Known values: TCP, UDP.",
  ).nullish(),
});

const AgentPoolNICPublicIPAddressConfigurationInput: z.ZodType = z.object({
  "publicIPAddressVersion": z.string().describe(
    "Address family of this public IP configuration. IPv4 is required on the NIC; an additional IPv6 configuration requires a dual-stack cluster and secondary subnet. Each family may appear at most once. Known values: IPv4, IPv6. Set at create; cannot change.",
  ),
  "ipTags": z.array(IPTagInput).describe(
    "IP tags supported for the address family of this public IP configuration. Each tag's `ipTagType` must be `FirstPartyUsage`, `NetworkDomain`, or `RoutingPreference`. RoutingPreference=Internet is supported only for IPv4. No configuration on the same NIC may use a public IP prefix when tags are specified.",
  ).nullish(),
  "publicIPPrefixID": z.string().describe(
    "The resource ID of a public IP prefix with the same address family as this configuration. An IPv6 prefix requires an IPv4 prefix on the same NIC. No configuration on that NIC may use IP tags when a prefix is specified.",
  ).nullish(),
});

const AgentPoolNetworkInterfaceInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Type of NIC to be provisioned on the VM. Known values: Standard, Dynamic.",
  ).nullish(),
  "vnetSubnetId": z.string().describe(
    'The resource ID of the subnet which will be attached to the secondary network interface. Required when `type` is `Standard`; must be an empty string (`""`) or omitted when `type` is `Dynamic`.',
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Whether accelerated networking is enabled on this secondary NIC. If omitted, this defaults to true only when the agent pool VM SKU supports accelerated networking. Validation will fail if it is enabled on an unsupported SKU or NIC configuration.",
  ).nullish(),
  "publicIPAddressConfigurations": z.array(
    AgentPoolNICPublicIPAddressConfigurationInput,
  ).describe(
    "Public IP configurations for a Standard secondary NIC on a VirtualMachineScaleSets pool. Specify IPv4 alone, or IPv4 and IPv6 in either order. IPv6 requires a dual-stack cluster and secondary subnet. AKS Automatic and node auto-provisioning are unsupported. Configurations are immutable after creation. If omitted on creation, no public IP is provisioned. Older APIs expose IPv4 only; unchanged GET/PUT round trips preserve the full stored configuration. For more information, see https://aka.ms/aks/multi-nic",
  ).nullish(),
});

const DRANETProfileInput: z.ZodType = z.object({
  "mode": z.string().describe(
    "The DRANET mode for the agent pool. Known values: Unmanaged, Managed.",
  ).nullish(),
});

const AgentPoolNetworkProfileInput: z.ZodType = z.object({
  "nodePublicIPTags": z.array(IPTagInput).describe(
    "IPTags of instance-level public IPs.",
  ).nullish(),
  "nodePublicIPPrefixIDs": z.array(z.string()).describe(
    "The resource IDs of public IP prefixes for node public IPs. At most one IPv4 and one IPv6 prefix may be specified. Order does not matter; the RP determines IP version from the referenced resource's publicIPAddressVersion. Requires enableNodePublicIP to be true on the agent pool. Mutually exclusive with the top-level nodePublicIPPrefixID property. Immutable after node pool creation. To change prefixes, delete and recreate the node pool. For more information, see https://aka.ms/aks/ipv6-ilpip",
  ).nullish(),
  "allowedHostPorts": z.array(PortRangeInput).describe(
    "The port ranges that are allowed to access. The specified ranges are allowed to overlap.",
  ).nullish(),
  "applicationSecurityGroups": z.array(z.string()).describe(
    "The IDs of the application security groups which agent pool will associate when created.",
  ).nullish(),
  "secondaryNetworkInterfaces": z.array(AgentPoolNetworkInterfaceInput)
    .describe(
      "Secondary network interface configurations for each VM in the agent pool. Each entry is a template: one physical NIC per entry is provisioned on every VM instance. These interfaces are created at agent pool creation time and are immutable. The length of the list must be less than the NIC capacity minus 1 for the VM size of the agent pool (AKS manages the primary NIC). For example, a Standard_D8a_v4 VM supports up to 4 NICs, so the maximum number of secondary interfaces allowed is 3. For mixed-SKU VM pools the effective capacity is the minimum across all SKUs: count(secondaryNetworkInterfaces) + 1 <= min(maxNICs). For more information, see https://aka.ms/aks/multi-nic Set at create; cannot change.",
    ).nullish(),
  "dranet": DRANETProfileInput.describe("DRANET settings of an agent pool.")
    .nullish(),
});

const AgentPoolWindowsProfileInput: z.ZodType = z.object({
  "disableOutboundNat": z.boolean().describe(
    "Whether to disable OutboundNAT in windows nodes. The default value is false. Outbound NAT can only be disabled if the cluster outboundType is NAT Gateway and the Windows agent pool does not have node public IP enabled.",
  ).nullish(),
});

const AgentPoolSecurityProfileInput: z.ZodType = z.object({
  "enableVTPM": z.boolean().describe(
    "vTPM is a Trusted Launch feature for configuring a dedicated secure vault for keys and measurements held locally on the node. For more details, see aka.ms/aks/trustedlaunch. If not specified, the default is false.",
  ).nullish(),
  "enableSecureBoot": z.boolean().describe(
    "Secure Boot is a feature of Trusted Launch which ensures that only signed operating systems and drivers can boot. For more details, see aka.ms/aks/trustedlaunch.  If not specified, the default is false.",
  ).nullish(),
  "sshAccess": z.string().describe(
    "SSH access method of an agent pool. Known values: LocalUser, Disabled, EntraId.",
  ).nullish(),
});

const NvidiaGPUProfileInput: z.ZodType = z.object({
  "managementMode": z.string().describe(
    "The Managed GPU experience installs additional components, such as the Data Center GPU Manager (DCGM) metrics for monitoring, on top of the GPU driver for you. For more details of what is installed, check out aka.ms/aks/managed-gpu. Known values: Unmanaged, Managed.",
  ).nullish(),
  "driverMode": z.string().describe(
    "NVIDIA GPU resource allocation mode. DevicePlugin installs the NVIDIA\nKubernetes device plugin. DRA installs the NVIDIA DRA driver. Known values: DevicePlugin, DRA.",
  ).nullish(),
  "migStrategy": z.string().describe(
    "Sets the MIG (Multi-Instance GPU) strategy that will be used for managed MIG support. For more information about the different strategies, visit aka.ms/aks/managed-gpu. When not specified, the default is None. Known values: None, Single, Mixed.",
  ).nullish(),
  "migProfiles": z.array(z.string()).describe(
    "The ordered list of MIG (Multi-Instance GPU) partition profiles to assign to each supported NVIDIA GPU. When `migStrategy` is `Single`, exactly one profile must be specified. When `migStrategy` is `Mixed`, one or more profiles may be specified and the combination is validated against the supported MIG geometry for the agent pool's GPU VM size. The same value may appear more than once to request multiple partitions of that size. This field is mutually exclusive with the top-level `gpuInstanceProfile` property. For more information, see https://aka.ms/aks/managed-gpu.",
  ).nullish(),
});

const GPUProfileInput: z.ZodType = z.object({
  "driver": z.string().describe(
    "Whether to install GPU drivers. When it's not specified, default is Install. Known values: Install, None.",
  ).nullish(),
  "driverType": z.string().describe(
    "Specify the type of GPU driver to install when creating Windows agent pools. If not provided, AKS selects the driver based on system compatibility. This cannot be changed once the AgentPool has been created. This cannot be set on Linux AgentPools. For Linux AgentPools, the driver is selected based on system compatibility. Known values: GRID, CUDA.",
  ).nullish(),
  "nvidia": NvidiaGPUProfileInput.describe("NVIDIA-specific GPU settings.")
    .nullish(),
});

const AgentPoolGatewayProfileInput: z.ZodType = z.object({
  "publicIPPrefixSize": z.number().int().describe(
    "The Gateway agent pool associates one public IPPrefix for each static egress gateway to provide public egress. The size of Public IPPrefix should be selected by the user. Each node in the agent pool is assigned with one IP from the IPPrefix. The IPPrefix size thus serves as a cap on the size of the Gateway agent pool. Due to Azure public IPPrefix size limitation, the valid value range is [28, 31] (/31 = 2 nodes/IPs, /30 = 4 nodes/IPs, /29 = 8 nodes/IPs, /28 = 16 nodes/IPs). The default value is 31.",
  ).nullish(),
});

const AgentPoolArtifactStreamingProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Artifact streaming speeds up the cold-start of containers on a node through on-demand image loading. To use this feature, container images must also enable artifact streaming on ACR. If not specified, the default is false.",
  ).nullish(),
});

const ManualScaleProfileInput: z.ZodType = z.object({
  "size": z.string().describe(
    "VM size that AKS will use when creating and scaling e.g. 'Standard_E4s_v3', 'Standard_E16s_v3' or 'Standard_D16s_v5'.",
  ).nullish(),
  "count": z.number().int().describe("Number of nodes.").nullish(),
});

const AutoScaleProfileInput: z.ZodType = z.object({
  "size": z.string().describe(
    "VM size that AKS will use when creating and scaling e.g. 'Standard_E4s_v3', 'Standard_E16s_v3' or 'Standard_D16s_v5'.",
  ).nullish(),
  "minCount": z.number().int().describe(
    "The minimum number of nodes of the specified sizes.",
  ).nullish(),
  "maxCount": z.number().int().describe(
    "The maximum number of nodes of the specified sizes.",
  ).nullish(),
});

const ScaleProfileInput: z.ZodType = z.object({
  "manual": z.array(ManualScaleProfileInput).describe(
    "Specifications on how to scale the VirtualMachines agent pool to a fixed size.",
  ).nullish(),
  "autoscale": z.array(AutoScaleProfileInput).describe(
    "Specifications on how to auto-scale the VirtualMachines agent pool within a predefined size range.\nEach profile targets a specific VM SKU and is evaluated independently.\nScaling decisions across profiles are governed by the cluster autoscaler expander,\nconfigurable via `ManagedCluster.properties.autoScalerProfile.expander`.",
  ).nullish(),
});

const VirtualMachinesProfileInput: z.ZodType = z.object({
  "scale": ScaleProfileInput.describe(
    "Specifications on how to scale a VirtualMachines agent pool.",
  ).nullish(),
});

const VirtualMachineNodesInput: z.ZodType = z.object({
  "size": z.string().describe(
    "The VM size of the agents used to host this group of nodes.",
  ).nullish(),
  "count": z.number().int().describe("Number of nodes.").nullish(),
});

const AgentPoolStatusInput: z.ZodType = z.object({});

const LocalDNSOverrideInput: z.ZodType = z.object({
  "queryLogging": z.string().describe(
    "Log level for DNS queries in localDNS. Known values: Error, Log.",
  ).nullish(),
  "protocol": z.string().describe(
    "Enforce TCP or prefer UDP protocol for connections from localDNS to upstream DNS server. Known values: PreferUDP, ForceTCP.",
  ).nullish(),
  "forwardDestination": z.string().describe(
    "Destination server for DNS queries to be forwarded from localDNS. Known values: ClusterCoreDNS, VnetDNS.",
  ).nullish(),
  "forwardPolicy": z.string().describe(
    "Forward policy for selecting upstream DNS server. See [forward plugin](https://coredns.io/plugins/forward) for more information. Known values: Sequential, RoundRobin, Random.",
  ).nullish(),
  "maxConcurrent": z.number().int().describe(
    "Maximum number of concurrent queries. See [forward plugin](https://coredns.io/plugins/forward) for more information.",
  ).nullish(),
  "cacheDurationInSeconds": z.number().int().describe(
    "Cache max TTL in seconds. See [cache plugin](https://coredns.io/plugins/cache) for more information.",
  ).nullish(),
  "serveStaleDurationInSeconds": z.number().int().describe(
    "Serve stale duration in seconds. See [cache plugin](https://coredns.io/plugins/cache) for more information.",
  ).nullish(),
  "serveStale": z.string().describe(
    "Policy for serving stale data. See [cache plugin](https://coredns.io/plugins/cache) for more information. Known values: Verify, Immediate, Disable.",
  ).nullish(),
});

const LocalDNSProfileInput: z.ZodType = z.object({
  "mode": z.string().describe(
    "Mode of enablement for localDNS. Known values: Preferred, Required, Disabled.",
  ).nullish(),
  "vnetDNSOverrides": z.record(z.string(), LocalDNSOverrideInput.nullable())
    .describe(
      "VnetDNS overrides apply to DNS traffic from pods with dnsPolicy:default or kubelet (referred to as VnetDNS traffic).",
    ).nullish(),
  "kubeDNSOverrides": z.record(z.string(), LocalDNSOverrideInput.nullable())
    .describe(
      "KubeDNS overrides apply to DNS traffic from pods with dnsPolicy:ClusterFirst (referred to as KubeDNS traffic).",
    ).nullish(),
});

const PreparedImageSpecificationProfileInput: z.ZodType = z.object({
  "preparedImageSpecificationId": z.string().describe(
    "The resource ID of the prepared image specification resource to use. This can include a version. Omitting the version will use the latest version of the prepared image specification.",
  ).nullish(),
});

const DisconnectToleranceProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether nodes keep running their local workloads when disconnected from the API server. The default is true for FlexNode agent pools. Turn it off to keep standard Kubernetes behavior, where pods on an unreachable node are evicted and rescheduled on other nodes.",
  ).nullish(),
});

const AgentPoolFlexNodesProfileInput: z.ZodType = z.object({
  "disconnectTolerance": DisconnectToleranceProfileInput.describe(
    "Disconnect-tolerance settings.",
  ).nullish(),
});

const ManagedClusterAgentPoolProfileInput: z.ZodType = z.object({
  "count": z.number().int().describe(
    "Number of agents (VMs) to host docker containers. Allowed values must be in the range of 0 to 1000 (inclusive) for user pools and in the range of 1 to 1000 (inclusive) for system pools. The default value is 1.",
  ).nullish(),
  "vmSize": z.string().describe(
    "The size of the agent pool VMs. VM size availability varies by region. If a node contains insufficient compute resources (memory, cpu, etc) pods might fail to run correctly. For more details on restricted VM sizes, see: https://docs.microsoft.com/azure/aks/quotas-skus-regions",
  ).nullish(),
  "osDiskSizeGB": z.number().int().describe(
    "OS Disk Size in GB to be used to specify the disk size for every machine in the master/agent pool. If you specify 0, it will apply the default osDisk size according to the vmSize specified.",
  ).nullish(),
  "osDiskType": z.string().describe(
    "The OS disk type to be used for machines in the agent pool. The default is 'Ephemeral' if the VM supports it and has a cache disk larger than the requested OSDiskSizeGB. Otherwise, defaults to 'Managed'. May not be changed after creation. For more information see [Ephemeral OS](https://docs.microsoft.com/azure/aks/cluster-configuration#ephemeral-os). Known values: Managed, Ephemeral.",
  ).nullish(),
  "kubeletDiskType": z.string().describe(
    "Determines the placement of emptyDir volumes, container runtime data root, and Kubelet ephemeral storage. Known values: OS, Temporary.",
  ).nullish(),
  "workloadRuntime": z.string().describe(
    "Determines the type of workload a node can run. Known values: OCIContainer, WasmWasi, KataMshvVmIsolation, KataVmIsolation.",
  ).nullish(),
  "messageOfTheDay": z.string().describe(
    "Message of the day for Linux nodes, base64-encoded. A base64-encoded string which will be written to /etc/motd after decoding. This allows customization of the message of the day for Linux nodes. It must not be specified for Windows nodes. It must be a static string (i.e., will be printed raw and not be executed as a script).",
  ).nullish(),
  "vnetSubnetID": z.string().describe(
    "The ID of the subnet which agent pool nodes and optionally pods will join on startup. If this is not specified, a VNET and subnet will be generated and used. If no podSubnetID is specified, this applies to nodes and pods, otherwise it applies to just nodes. This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
  ).nullish(),
  "podSubnetID": z.string().describe(
    "The ID of the subnet which pods will join when launched. If omitted, pod IPs are statically assigned on the node subnet (see vnetSubnetID for more details). This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
  ).nullish(),
  "podIPAllocationMode": z.string().describe(
    "Pod IP Allocation Mode. The IP allocation mode for pods in the agent pool. Must be used with podSubnetId. The default is 'DynamicIndividual'. Known values: DynamicIndividual, StaticBlock.",
  ).nullish(),
  "maxPods": z.number().int().describe(
    "The maximum number of pods that can run on a node.",
  ).nullish(),
  "osType": z.string().describe(
    "The operating system type. The default is Linux. Known values: Linux, Windows.",
  ).nullish(),
  "osSKU": z.string().describe(
    "Specifies the OS SKU used by the agent pool. The default is Ubuntu if OSType is Linux. The default is Windows2019 when Kubernetes <= 1.24 or Windows2022 when Kubernetes >= 1.25 if OSType is Windows. Known values: Ubuntu, AzureLinux, AzureLinux3, Mariner, Flatcar, CBLMariner, Windows2019, Windows2022, Ubuntu2204, Windows2025, WindowsAnnual, Ubuntu2404, AzureContainerLinux, Ubuntu2604.",
  ).nullish(),
  "maxCount": z.number().int().describe(
    "The maximum number of nodes for auto-scaling",
  ).nullish(),
  "minCount": z.number().int().describe(
    "The minimum number of nodes for auto-scaling",
  ).nullish(),
  "enableAutoScaling": z.boolean().describe("Whether to enable auto-scaler")
    .nullish(),
  "scaleDownMode": z.string().describe(
    "The scale down mode to use when scaling the Agent Pool. This also effects the cluster autoscaler behavior. If not specified, it defaults to Delete. Known values: Delete, Deallocate.",
  ).nullish(),
  "type": z.string().describe(
    "The type of Agent Pool. Known values: VirtualMachineScaleSets, AvailabilitySet, VirtualMachines, FlexNodes.",
  ).nullish(),
  "mode": z.string().describe(
    "The mode of an agent pool. A cluster must have at least one 'System' Agent Pool at all times. For additional information on agent pool restrictions and best practices, see: https://docs.microsoft.com/azure/aks/use-system-pools Known values: System, User, Gateway, ManagedSystem, Machines.",
  ).nullish(),
  "orchestratorVersion": z.string().describe(
    "The version of Kubernetes specified by the user. Both patch version <major.minor.patch> (e.g. 1.20.13) and <major.minor> (e.g. 1.20) are supported. When <major.minor> is specified, the latest supported GA patch version is chosen automatically. Updating the cluster with the same <major.minor> once it has been created (e.g. 1.14.x -> 1.14) will not trigger an upgrade, even if a newer patch version is available. As a best practice, you should upgrade all node pools in an AKS cluster to the same Kubernetes version. The node pool version must have the same major version as the control plane. The node pool minor version must be within two minor versions of the control plane version. The node pool version cannot be greater than the control plane version. For more information see [upgrading a node pool](https://docs.microsoft.com/azure/aks/use-multiple-node-pools#upgrade-a-node-pool).",
  ).nullish(),
  "nodeImageVersion": z.string().describe(
    "The version of the node image. Setting this value triggers an agentPool rollback.\nOnly values from `recentlyUsedVersions` are allowed.",
  ).nullish(),
  "upgradeStrategy": z.string().describe(
    "Defines the upgrade strategy for the agent pool. The default is Rolling. Known values: Rolling, BlueGreen.",
  ).nullish(),
  "enableOSDiskFullCaching": z.boolean().describe(
    "Whether to enable the full-cache ephemeral OS disk feature. When this feature is enabled, the entire operating system will be locally cached on the ephemeral OS disk, preventing E17 events caused by network failures.",
  ).nullish(),
  "upgradeSettings": AgentPoolUpgradeSettingsInput.describe(
    "Settings for upgrading the agentpool",
  ).nullish(),
  "upgradeSettingsBlueGreen": AgentPoolBlueGreenUpgradeSettingsInput.describe(
    "Settings for Blue-Green upgrade on the agentpool. Applies when upgrade strategy is set to BlueGreen.",
  ).nullish(),
  "powerState": PowerStateInput.describe(
    "Whether the Agent Pool is running or stopped. When an Agent Pool is first created it is initially Running. The Agent Pool can be stopped by setting this field to Stopped. A stopped Agent Pool stops all of its VMs and does not accrue billing charges. An Agent Pool can only be stopped if it is Running and provisioning state is Succeeded",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "The list of Availability zones to use for nodes. This can only be specified if the AgentPoolType property is 'VirtualMachineScaleSets'.",
  ).nullish(),
  "enableNodePublicIP": z.boolean().describe(
    "Whether each node is allocated its own public IP. Some scenarios may require nodes in a node pool to receive their own dedicated public IP addresses. A common scenario is for gaming workloads, where a console needs to make a direct connection to a cloud virtual machine to minimize hops. For more information see [assigning a public IP per node](https://docs.microsoft.com/azure/aks/use-multiple-node-pools#assign-a-public-ip-per-node-for-your-node-pools). The default is false.",
  ).nullish(),
  "nodePublicIPPrefixID": z.string().describe(
    "The public IP prefix ID which VM nodes should use IPs from. This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/publicIPPrefixes/{publicIPPrefixName}",
  ).nullish(),
  "scaleSetPriority": z.string().describe(
    "The Virtual Machine Scale Set priority. Known values: Spot, Regular.",
  ).nullish(),
  "scaleSetEvictionPolicy": z.string().describe(
    "The Virtual Machine Scale Set eviction policy. The eviction policy specifies what to do with the VM when it is evicted. The default is Delete. For more information about eviction see [spot VMs](https://docs.microsoft.com/azure/virtual-machines/spot-vms) Known values: Delete, Deallocate.",
  ).nullish(),
  "spotMaxPrice": z.number().describe(
    "The max price (in US Dollars) you are willing to pay for spot instances. Possible values are any decimal value greater than zero or -1 which indicates default price to be up-to on-demand. Possible values are any decimal value greater than zero or -1 which indicates the willingness to pay any on-demand price. For more details on spot pricing, see [spot VMs pricing](https://docs.microsoft.com/azure/virtual-machines/spot-vms#pricing)",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags to be persisted on the agent pool virtual machine scale set.",
  ).nullish(),
  "nodeLabels": z.record(z.string(), z.string().nullable()).describe(
    "The node labels to be persisted across all nodes in agent pool.",
  ).nullish(),
  "nodeTaints": z.array(z.string()).describe(
    "The taints added to new nodes during node pool create and scale. For example, key=value:NoSchedule.",
  ).nullish(),
  "nodeInitializationTaints": z.array(z.string()).describe(
    "Taints added on the nodes during creation that will not be reconciled by AKS. These taints will not be reconciled by AKS and can be removed with a kubectl call. This field can be modified after node pool is created, but nodes will not be recreated with new taints until another operation that requires recreation (e.g. node image upgrade) happens. These taints allow for required configuration to run before the node is ready to accept workloads, for example 'key1=value1:NoSchedule' that then can be removed with `kubectl taint nodes node1 key1=value1:NoSchedule-`",
  ).nullish(),
  "proximityPlacementGroupID": z.string().describe(
    "The ID for Proximity Placement Group.",
  ).nullish(),
  "kubeletConfig": KubeletConfigInput.describe(
    "The Kubelet configuration on the agent pool nodes.",
  ).nullish(),
  "linuxOSConfig": LinuxOSConfigInput.describe(
    "The OS configuration of Linux agent nodes.",
  ).nullish(),
  "enableEncryptionAtHost": z.boolean().describe(
    "Whether to enable host based OS and data drive encryption. This is only supported on certain VM sizes and in certain Azure regions. For more information, see: https://docs.microsoft.com/azure/aks/enable-host-encryption",
  ).nullish(),
  "enableUltraSSD": z.boolean().describe("Whether to enable UltraSSD")
    .nullish(),
  "enableFIPS": z.boolean().describe(
    "Whether to use a FIPS-enabled OS. See [Add a FIPS-enabled node pool](https://docs.microsoft.com/azure/aks/use-multiple-node-pools#add-a-fips-enabled-node-pool-preview) for more details.",
  ).nullish(),
  "gpuInstanceProfile": z.string().describe(
    "GPUInstanceProfile to be used to specify GPU MIG instance profile for supported GPU VM SKU. Known values: MIG1g, MIG2g, MIG3g, MIG4g, MIG7g.",
  ).nullish(),
  "creationData": CreationDataInput.describe(
    "CreationData to be used to specify the source Snapshot ID if the node pool will be created/upgraded using a snapshot.",
  ).nullish(),
  "capacityReservationGroupID": z.string().describe(
    "The fully qualified resource ID of the Capacity Reservation Group to provide virtual machines from a reserved group of Virtual Machines. This is of the form: '/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/capacityreservationgroups/{capacityReservationGroupName}' Customers use it to create an agentpool with a specified CRG. For more information see [Capacity Reservation](https://learn.microsoft.com/en-us/azure/virtual-machines/capacity-reservation-overview)",
  ).nullish(),
  "hostGroupID": z.string().describe(
    "The fully qualified resource ID of the Dedicated Host Group to provision virtual machines from, used only in creation scenario and not allowed to changed once set. This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/hostGroups/{hostGroupName}. For more information see [Azure dedicated hosts](https://docs.microsoft.com/azure/virtual-machines/dedicated-hosts).",
  ).nullish(),
  "networkProfile": AgentPoolNetworkProfileInput.describe(
    "Network-related settings of an agent pool.",
  ).nullish(),
  "windowsProfile": AgentPoolWindowsProfileInput.describe(
    "The Windows agent pool's specific profile.",
  ).nullish(),
  "securityProfile": AgentPoolSecurityProfileInput.describe(
    "The security settings of an agent pool.",
  ).nullish(),
  "gpuProfile": GPUProfileInput.describe("GPU settings for the Agent Pool.")
    .nullish(),
  "gatewayProfile": AgentPoolGatewayProfileInput.describe(
    "Profile specific to a managed agent pool in Gateway mode. This field cannot be set if agent pool mode is not Gateway.",
  ).nullish(),
  "artifactStreamingProfile": AgentPoolArtifactStreamingProfileInput.describe(
    "Configuration for using artifact streaming on AKS.",
  ).nullish(),
  "virtualMachinesProfile": VirtualMachinesProfileInput.describe(
    "Specifications on VirtualMachines agent pool.",
  ).nullish(),
  "virtualMachineNodesStatus": z.array(VirtualMachineNodesInput).describe(
    "The status of nodes in a VirtualMachines agent pool.",
  ).nullish(),
  "status": AgentPoolStatusInput.describe(
    "Contains read-only information about the Agent Pool.",
  ).nullish(),
  "localDNSProfile": LocalDNSProfileInput.describe(
    "Configures the per-node local DNS, with VnetDNS and KubeDNS overrides. LocalDNS helps improve performance and reliability of DNS resolution in an AKS cluster. For more details see aka.ms/aks/localdns.",
  ).nullish(),
  "preparedImageSpecificationProfile": PreparedImageSpecificationProfileInput
    .describe(
      "Settings to determine the prepared image specification used to provision nodes in a pool.",
    ).nullish(),
  "flexNodesProfile": AgentPoolFlexNodesProfileInput.describe(
    "FlexNode-only settings. Only valid when the pool type is FlexNodes.",
  ).nullish(),
  "name": z.string().describe(
    "Unique name of the agent pool profile in the context of the subscription and resource group. Windows agent pool names must be 6 characters or less.",
  ),
});

const ContainerServiceSshPublicKeyInput: z.ZodType = z.object({
  "keyData": z.string().describe(
    "Certificate public key used to authenticate with VMs through SSH. The certificate must be in PEM format with or without headers.",
  ),
});

const ContainerServiceSshConfigurationInput: z.ZodType = z.object({
  "publicKeys": z.array(ContainerServiceSshPublicKeyInput).describe(
    "The list of SSH public keys used to authenticate with Linux-based VMs. A maximum of 1 key may be specified.",
  ),
});

const ContainerServiceLinuxProfileInput: z.ZodType = z.object({
  "adminUsername": z.string().describe(
    "The administrator username to use for Linux VMs.",
  ),
  "ssh": ContainerServiceSshConfigurationInput.describe(
    "The SSH configuration for Linux-based VMs running on Azure.",
  ),
});

const WindowsGmsaProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable Windows gMSA. Specifies whether to enable Windows gMSA in the managed cluster.",
  ).nullish(),
  "dnsServer": z.string().describe(
    "Specifies the DNS server for Windows gMSA. <br><br> Set it to empty if you have configured the DNS server in the vnet which is used to create the managed cluster.",
  ).nullish(),
  "rootDomainName": z.string().describe(
    "Specifies the root domain name for Windows gMSA. <br><br> Set it to empty if you have configured the DNS server in the vnet which is used to create the managed cluster.",
  ).nullish(),
});

const ManagedClusterWindowsProfileInput: z.ZodType = z.object({
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> **Restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length:** 1 character <br><br> **Max-length:** 20 characters',
  ),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length:** 8 characters <br><br> **Max-length:** 123 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!"',
  ).nullish(),
  "licenseType": z.string().describe(
    "The license type to use for Windows VMs. See [Azure Hybrid User Benefits](https://azure.microsoft.com/pricing/hybrid-benefit/faq/) for more details. Known values: None, Windows_Server.",
  ).nullish(),
  "enableCSIProxy": z.boolean().describe(
    "Whether to enable CSI proxy. For more details on CSI proxy, see the [CSI proxy GitHub repo](https://github.com/kubernetes-csi/csi-proxy).",
  ).nullish(),
  "gmsaProfile": WindowsGmsaProfileInput.describe(
    "The Windows gMSA Profile in the Managed Cluster.",
  ).nullish(),
});

const ManagedClusterServicePrincipalProfileInput: z.ZodType = z.object({
  "clientId": z.string().describe("The ID for the service principal."),
  "secret": z.string().meta({ sensitive: true }).describe(
    "The secret password associated with the service principal in plain text.",
  ).nullish(),
});

const ManagedClusterAddonProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe("Whether the add-on is enabled or not."),
  "config": z.record(z.string(), z.string().nullable()).describe(
    "Key-value pairs for configuring an add-on.",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({
  "resourceId": z.string().describe(
    "The resource ID of the user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The client ID of the user assigned identity.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object ID of the user assigned identity.",
  ).nullish(),
});

const ManagedClusterPodIdentityInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the pod identity."),
  "namespace": z.string().describe("The namespace of the pod identity."),
  "bindingSelector": z.string().describe(
    "The binding selector to use for the AzureIdentityBinding resource.",
  ).nullish(),
  "identity": UserAssignedIdentityInput.describe(
    "The user assigned identity details.",
  ),
});

const ManagedClusterPodIdentityExceptionInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the pod identity exception."),
  "namespace": z.string().describe(
    "The namespace of the pod identity exception.",
  ),
  "podLabels": z.record(z.string(), z.string().nullable()).describe(
    "The pod labels to match.",
  ),
});

const ManagedClusterPodIdentityProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe("Whether the pod identity addon is enabled.")
    .nullish(),
  "allowNetworkPluginKubenet": z.boolean().describe(
    "Whether pod identity is allowed to run on clusters with Kubenet networking. Running in Kubenet is disabled by default due to the security related nature of AAD Pod Identity and the risks of IP spoofing. See [using Kubenet network plugin with AAD Pod Identity](https://docs.microsoft.com/azure/aks/use-azure-ad-pod-identity#using-kubenet-network-plugin-with-azure-active-directory-pod-managed-identities) for more information.",
  ).nullish(),
  "userAssignedIdentities": z.array(ManagedClusterPodIdentityInput).describe(
    "The pod identities to use in the cluster.",
  ).nullish(),
  "userAssignedIdentityExceptions": z.array(
    ManagedClusterPodIdentityExceptionInput,
  ).describe("The pod identity exceptions to allow.").nullish(),
});

const ManagedClusterOIDCIssuerProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe("Whether the OIDC issuer is enabled.")
    .nullish(),
});

const ManagedClusterNodeResourceGroupProfileInput: z.ZodType = z.object({
  "restrictionLevel": z.string().describe(
    "The restriction level applied to the cluster's node resource group. If not specified, the default is 'Unrestricted' Known values: Unrestricted, ReadOnly.",
  ).nullish(),
});

const AdvancedNetworkingObservabilityInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Indicates the enablement of Advanced Networking observability functionalities on clusters.",
  ).nullish(),
});

const AdvancedNetworkingSecurityTransitEncryptionInput: z.ZodType = z.object({
  "type": z.string().describe(
    "Configures pod-to-pod encryption. This can be enabled only on Cilium-based clusters. If not specified, the default value is None. Known values: WireGuard, mTLS, None.",
  ).nullish(),
});

const AdvancedNetworkingSecurityInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "This feature allows user to configure network policy based on DNS (FQDN) names. It can be enabled only on cilium based clusters. If not specified, the default is false.",
  ).nullish(),
  "advancedNetworkPolicies": z.string().describe(
    "Enable advanced network policies. This allows users to configure Layer 7 network policies (FQDN, HTTP, Kafka). Policies themselves must be configured via the Cilium Network Policy resources, see https://docs.cilium.io/en/latest/security/policy/index.html. This can be enabled only on cilium-based clusters. If not specified, the default value is FQDN if security.enabled is set to true. Known values: L7, FQDN, None.",
  ).nullish(),
  "transitEncryption": AdvancedNetworkingSecurityTransitEncryptionInput
    .describe(
      "Encryption configuration for Cilium-based clusters. Once enabled all traffic between Cilium managed pods will be encrypted when it leaves the node boundary.",
    ).nullish(),
});

const AdvancedNetworkingPerformanceInput: z.ZodType = z.object({
  "accelerationMode": z.string().describe(
    "Enable advanced network acceleration options. This allows users to configure acceleration using BPF host routing. This can be enabled only with Cilium dataplane. If not specified, the default value is None (no acceleration). The acceleration mode can be changed on a pre-existing cluster. See https://aka.ms/acnsperformance for a detailed explanation Known values: BpfVeth, None.",
  ).nullish(),
});

const AdvancedNetworkingInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Indicates the enablement of Advanced Networking functionalities of observability and security on AKS clusters. When this is set to true, all observability and security features will be set to enabled unless explicitly disabled. If not specified, the default is false.",
  ).nullish(),
  "observability": AdvancedNetworkingObservabilityInput.describe(
    "Observability profile to enable advanced network metrics and flow logs with historical contexts.",
  ).nullish(),
  "security": AdvancedNetworkingSecurityInput.describe(
    "Security profile to enable security features on cilium based cluster.",
  ).nullish(),
  "performance": AdvancedNetworkingPerformanceInput.describe(
    "Profile to enable performance-enhancing features on clusters that use Azure CNI powered by Cilium.",
  ).nullish(),
});

const ManagedClusterLoadBalancerProfileManagedOutboundIPsInput: z.ZodType = z
  .object({
    "count": z.number().int().describe(
      "The desired number of IPv4 outbound IPs created/managed by Azure for the cluster load balancer. Allowed values must be in the range of 1 to 100 (inclusive). The default value is 1.",
    ).nullish(),
    "countIPv6": z.number().int().describe(
      "The desired number of IPv6 outbound IPs created/managed by Azure for the cluster load balancer. Allowed values must be in the range of 1 to 100 (inclusive). The default value is 0 for single-stack and 1 for dual-stack.",
    ).nullish(),
  });

const ResourceReferenceInput: z.ZodType = z.object({
  "id": z.string().describe("The fully qualified Azure resource id.").nullish(),
});

const ManagedClusterLoadBalancerProfileOutboundIPPrefixesInput: z.ZodType = z
  .object({
    "publicIPPrefixes": z.array(ResourceReferenceInput).describe(
      "A list of public IP prefix resources.",
    ).nullish(),
  });

const ManagedClusterLoadBalancerProfileOutboundIPsInput: z.ZodType = z.object({
  "publicIPs": z.array(ResourceReferenceInput).describe(
    "A list of public IP resources.",
  ).nullish(),
});

const ManagedClusterLoadBalancerProfileInput: z.ZodType = z.object({
  "managedOutboundIPs": ManagedClusterLoadBalancerProfileManagedOutboundIPsInput
    .describe("Desired managed outbound IPs for the cluster load balancer.")
    .nullish(),
  "outboundIPPrefixes": ManagedClusterLoadBalancerProfileOutboundIPPrefixesInput
    .describe(
      "Desired outbound IP Prefix resources for the cluster load balancer.",
    ).nullish(),
  "outboundIPs": ManagedClusterLoadBalancerProfileOutboundIPsInput.describe(
    "Desired outbound IP resources for the cluster load balancer.",
  ).nullish(),
  "allocatedOutboundPorts": z.number().int().describe(
    "The desired number of allocated SNAT ports per VM. Allowed values are in the range of 0 to 64000 (inclusive). The default value is 0 which results in Azure dynamically allocating ports.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "Desired outbound flow idle timeout in minutes. Allowed values are in the range of 4 to 120 (inclusive). The default value is 30 minutes.",
  ).nullish(),
  "enableMultipleStandardLoadBalancers": z.boolean().describe(
    "Enable multiple standard load balancers per AKS cluster or not.",
  ).nullish(),
  "backendPoolType": z.string().describe(
    "The type of the managed inbound Load Balancer BackendPool. Known values: NodeIPConfiguration, NodeIP, PodIP.",
  ).nullish(),
  "clusterServiceLoadBalancerHealthProbeMode": z.string().describe(
    "The health probing behavior for External Traffic Policy Cluster services. Known values: ServiceNodePort, Shared.",
  ).nullish(),
});

const BastionProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether managed bastion is enabled.",
  ).nullish(),
  "sku": z.string().describe(
    "The SKU of the managed bastion.\n\nOnly Standard and Premium SKUs are supported.\nSKU downgrading is not allowed. To downgrade SKU, please disable then re-enable the managed bastion with new SKU.\n\nSee https://aka.ms/aks/BastionSKUs for more details. Known values: Standard, Premium.",
  ).nullish(),
  "scaleUnits": z.number().int().describe(
    "The scale units of the managed bastion. Default value is 2.",
  ).nullish(),
  "publicIpAddressId": z.string().describe(
    "The resource ID of the public IP address associated with the managed bastion.\n\nWhen provided during creation, the managed bastion will reference this existing public IP address instead of creating a new one.\nThe referenced public IP address must be in the same subscription and region as the managed cluster.\n\nWhen not provided during creation, AKS will automatically create a new public IP address.\n\nThis field cannot be updated. To change IP address after creation, please disable and re-enable the managed bastion with the new public IP address. Set at create; cannot change.",
  ).nullish(),
});

const CloudShellNetworkProfileInput: z.ZodType = z.object({
  "subnetId": z.string().describe(
    "Dedicated IPv4 subnet used by Cloud Shell containers. For Custom networking, this subnet must be\ndelegated to Microsoft.ContainerInstance/containerGroups and be /24 or larger. Grant the cluster identity\nNetwork Contributor on the containing virtual network and grant the Azure Container Instance service principal\nNetwork Contributor on this subnet or its containing virtual network. Required when Cloud Shell mode is Custom.",
  ).nullish(),
  "relayNamespaceId": z.string().describe(
    "Azure Relay namespace used by Cloud Shell. For Custom networking, this existing namespace is required\nwith subnetId. Grant the cluster identity Reader and the Azure Container Instance service principal Contributor\non the namespace. Required when Cloud Shell mode is Custom.",
  ).nullish(),
});

const CloudShellStorageProfileInput: z.ZodType = z.object({
  "mode": z.string().describe(
    "Whether persistent storage is disabled, managed by AKS, or provided by the user. Defaults to Disabled when\nomitted during initial Cloud Shell enablement. On update, omission preserves the existing mode. Known values: Disabled, Managed, Custom.",
  ).nullish(),
  "storageAccountId": z.string().describe(
    "Storage account used for Cloud Shell files. For Custom storage, grant the cluster identity\nStorage File Data SMB Share Contributor on this existing storage account. Required when mode is Custom.",
  ).nullish(),
  "fileShareName": z.string().describe(
    "File share used for Cloud Shell files. Required when mode is Custom.",
  ).nullish(),
});

const CloudShellProfileInput: z.ZodType = z.object({
  "mode": z.string().describe(
    "Whether Cloud Shell connectivity is disabled, uses AKS-managed network resources, or uses user-provided\nnetwork resources. Defaults to Disabled when omitted during create. On update, omission preserves the existing\nmode. Setting this property to Disabled removes AKS-created resources and connectivity artifacts. For Custom\nmode, AKS unregisters the user-provided resources but does not delete them. Known values: Disabled, Managed, Custom.",
  ).nullish(),
  "network": CloudShellNetworkProfileInput.describe(
    "Network resources used by Cloud Shell. When configuring Custom networking, users must provide\nboth subnetId and relayNamespaceId. When updating an existing Custom configuration, either resource ID can be\nchanged independently; omitted fields preserve their existing values. In Custom mode, AKS returns the user-provided\nvalues. In Managed mode, AKS populates the effective values. Users may omit Managed values or resubmit values\nreturned by GET unchanged; different values are rejected. This property must be omitted when mode is Disabled.\nSee https://aka.ms/aks/CloudShellConnect for Custom networking requirements.",
  ).nullish(),
  "storage": CloudShellStorageProfileInput.describe(
    "Storage resources used for Cloud Shell file persistence. When configuring Custom storage, users\nmust provide both storageAccountId and fileShareName. When updating an existing Custom configuration, either\nproperty can be changed independently; omitted fields preserve their existing values. In Custom mode, AKS returns\nthe user-provided values. In Managed mode, AKS populates the effective values. Users may omit Managed values or\nresubmit values returned by GET unchanged; different values are rejected. Both properties must be omitted when\nmode is Disabled. See https://aka.ms/aks/CloudShellConnect for Custom storage requirements.",
  ).nullish(),
});

const ClusterAPIConnectivityProfileInput: z.ZodType = z.object({
  "bastion": BastionProfileInput.describe(
    "Azure Bastion connectivity settings.\nSee https://aka.ms/aks/BastionConnect for more details.",
  ).nullish(),
  "cloudShell": CloudShellProfileInput.describe(
    "Cloud Shell connectivity settings.\nFor more information, see https://aka.ms/aks/CloudShellConnect.",
  ).nullish(),
});

const ManagedClusterManagedOutboundIPProfileInput: z.ZodType = z.object({
  "count": z.number().int().describe(
    "The desired number of outbound IPs created/managed by Azure. Allowed values must be in the range of 1 to 16 (inclusive). The default value is 1.",
  ).nullish(),
  "countIPv6": z.number().int().describe(
    "The desired number of IPv6 outbound IPs created/managed by Azure. Allowed values must be in the range of 1 to 16 (inclusive).",
  ).nullish(),
});

const ManagedClusterNATGatewayProfileInput: z.ZodType = z.object({
  "sku": z.string().describe(
    "The SKU of the managed cluster NAT Gateway. Defaults to 'StandardV2' where available in the region, otherwise 'Standard'. Known values: Standard, StandardV2.",
  ).nullish(),
  "managedOutboundIPProfile": ManagedClusterManagedOutboundIPProfileInput
    .describe(
      "Profile of the managed outbound IP resources of the cluster NAT gateway.",
    ).nullish(),
  "outboundIPPrefixes": z.object({
    "publicIPPrefixes": z.array(z.string()).describe(
      "A list of public IP prefix resources.",
    ).nullish(),
  }).describe(
    "Desired outbound IP Prefix resources for the managed NAT Gateway. Only compatible with NAT Gateway V2.",
  ).nullish(),
  "outboundIPs": z.object({
    "publicIPs": z.array(z.string()).describe("A list of public IP resources.")
      .nullish(),
  }).describe("Desired outbound IP resources for the managed NAT Gateway.")
    .nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "Desired outbound flow idle timeout in minutes. Allowed values are in the range of 4 to 120 (inclusive). The default value is 4 minutes.",
  ).nullish(),
});

const ManagedClusterStaticEgressGatewayProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Enable Static Egress Gateway addon. Indicates if Static Egress Gateway addon is enabled or not.",
  ).nullish(),
});

const ContainerServiceNetworkProfileKubeProxyConfigIpvsConfigInput: z.ZodType =
  z.object({
    "scheduler": z.string().describe(
      "IPVS scheduler, for more information please see http://www.linuxvirtualserver.org/docs/scheduling.html. Known values: RoundRobin, LeastConnection.",
    ).nullish(),
    "tcpTimeoutSeconds": z.number().int().describe(
      "The timeout value used for idle IPVS TCP sessions in seconds. Must be a positive integer value.",
    ).nullish(),
    "tcpFinTimeoutSeconds": z.number().int().describe(
      "The timeout value used for IPVS TCP sessions after receiving a FIN in seconds. Must be a positive integer value.",
    ).nullish(),
    "udpTimeoutSeconds": z.number().int().describe(
      "The timeout value used for IPVS UDP packets in seconds. Must be a positive integer value.",
    ).nullish(),
  });

const ContainerServiceNetworkProfileKubeProxyConfigInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable on kube-proxy on the cluster (if no 'kubeProxyConfig' exists, kube-proxy is enabled in AKS by default without these customizations).",
  ).nullish(),
  "mode": z.string().describe(
    "Specify which proxy mode to use ('IPTABLES', 'IPVS' or 'NFTABLES') Known values: IPTABLES, IPVS, NFTABLES.",
  ).nullish(),
  "ipvsConfig": ContainerServiceNetworkProfileKubeProxyConfigIpvsConfigInput
    .describe(
      "Holds configuration customizations for IPVS. May only be specified if 'mode' is set to 'IPVS'.",
    ).nullish(),
});

const ContainerServiceNetworkProfileInput: z.ZodType = z.object({
  "networkPlugin": z.string().describe(
    "Network plugin used for building the Kubernetes network. Known values: azure, kubenet, none.",
  ).nullish(),
  "networkPluginMode": z.string().describe(
    "The mode the network plugin should use. Known values: overlay.",
  ).nullish(),
  "networkPolicy": z.string().describe(
    "Network policy used for building the Kubernetes network. Known values: none, calico, azure, cilium.",
  ).nullish(),
  "networkMode": z.string().describe(
    "The network mode Azure CNI is configured with. This cannot be specified if networkPlugin is anything other than 'azure'. Known values: transparent, bridge.",
  ).nullish(),
  "networkDataplane": z.string().describe(
    "Network dataplane used in the Kubernetes cluster. Known values: azure, cilium.",
  ).nullish(),
  "advancedNetworking": AdvancedNetworkingInput.describe(
    "Advanced Networking profile for enabling observability and security feature suite on a cluster. For more information see aka.ms/aksadvancednetworking.",
  ).nullish(),
  "podCidr": z.string().describe(
    "A CIDR notation IP range from which to assign pod IPs when kubenet is used.",
  ).nullish(),
  "serviceCidr": z.string().describe(
    "A CIDR notation IP range from which to assign service cluster IPs. It must not overlap with any Subnet IP ranges.",
  ).nullish(),
  "dnsServiceIP": z.string().describe(
    "An IP address assigned to the Kubernetes DNS service. It must be within the Kubernetes service address range specified in serviceCidr.",
  ).nullish(),
  "outboundType": z.string().describe(
    "The outbound (egress) routing method. This can only be set at cluster creation time and cannot be changed later. For more information see [egress outbound type](https://docs.microsoft.com/azure/aks/egress-outboundtype). Known values: loadBalancer, userDefinedRouting, managedNATGateway, userAssignedNATGateway, none.",
  ).nullish(),
  "loadBalancerSku": z.string().describe(
    "The load balancer sku for the managed cluster. The default is 'standard'. See [Azure Load Balancer SKUs](https://docs.microsoft.com/azure/load-balancer/skus) for more information about the differences between load balancer SKUs. Known values: service, standard, basic.",
  ).nullish(),
  "loadBalancerProfile": ManagedClusterLoadBalancerProfileInput.describe(
    "Profile of the cluster load balancer.",
  ).nullish(),
  "clusterAPIConnectivityProfile": ClusterAPIConnectivityProfileInput.describe(
    "Configuration for accessing the managed cluster API through Bastion or Cloud Shell.",
  ).nullish(),
  "natGatewayProfile": ManagedClusterNATGatewayProfileInput.describe(
    "Profile of the cluster NAT gateway.",
  ).nullish(),
  "natGatewayId": z.string().describe(
    "The Azure resource ID of the NAT gateway to use for egress at cluster startup when outboundType is 'userAssignedNATGateway' using StandardV2 Public IP, backend pool type is podIP, and load balancer type is service SKU. This is of the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/natGateways/{natGatewayName}'. When using managed NATGateway this field is auto populated. For more information, see https://aka.ms/aks/container-native-slb Set at create; cannot change.",
  ).nullish(),
  "staticEgressGatewayProfile": ManagedClusterStaticEgressGatewayProfileInput
    .describe(
      "The profile for Static Egress Gateway addon. For more details about Static Egress Gateway, see https://aka.ms/aks/static-egress-gateway.",
    ).nullish(),
  "podCidrs": z.array(z.string()).describe(
    "The CIDR notation IP ranges from which to assign pod IPs. One IPv4 CIDR is expected for single-stack networking. Two CIDRs, one for each IP family (IPv4/IPv6), is expected for dual-stack networking.",
  ).nullish(),
  "serviceCidrs": z.array(z.string()).describe(
    "The CIDR notation IP ranges from which to assign service cluster IPs. One IPv4 CIDR is expected for single-stack networking. Two CIDRs, one for each IP family (IPv4/IPv6), is expected for dual-stack networking. They must not overlap with any Subnet IP ranges.",
  ).nullish(),
  "ipFamilies": z.array(z.string()).describe(
    "The IP families used to specify IP versions available to the cluster. IP families are used to determine single-stack or dual-stack clusters. For single-stack, the expected value is IPv4. For dual-stack, the expected values are IPv4 and IPv6.",
  ).nullish(),
  "podLinkLocalAccess": z.string().describe(
    "Defines access to special link local addresses (Azure Instance Metadata Service, aka IMDS) for pods with hostNetwork=false. if not specified, the default is 'IMDS'. Known values: IMDS, None.",
  ).nullish(),
  "kubeProxyConfig": ContainerServiceNetworkProfileKubeProxyConfigInput
    .describe(
      "Holds configuration customizations for kube-proxy. Any values not defined will use the kube-proxy defaulting behavior. See https://v<version>.docs.kubernetes.io/docs/reference/command-line-tools-reference/kube-proxy/ where <version> is represented by a <major version>-<minor version> string. Kubernetes version 1.23 would be '1-23'.",
    ).nullish(),
});

const ManagedClusterAADProfileInput: z.ZodType = z.object({
  "managed": z.boolean().describe("Whether to enable managed AAD.").nullish(),
  "enableAzureRBAC": z.boolean().describe(
    "Whether to enable Azure RBAC for Kubernetes authorization.",
  ).nullish(),
  "adminGroupObjectIDs": z.array(z.string()).describe(
    "The list of AAD group object IDs that will have admin role of the cluster.",
  ).nullish(),
  "clientAppID": z.string().describe(
    "(DEPRECATED) The client AAD application ID. Learn more at https://aka.ms/aks/aad-legacy.",
  ).nullish(),
  "serverAppID": z.string().describe(
    "(DEPRECATED) The server AAD application ID. Learn more at https://aka.ms/aks/aad-legacy.",
  ).nullish(),
  "serverAppSecret": z.string().meta({ sensitive: true }).describe(
    "(DEPRECATED) The server AAD application secret. Learn more at https://aka.ms/aks/aad-legacy.",
  ).nullish(),
  "tenantID": z.string().describe(
    "The AAD tenant ID to use for authentication. If not specified, will use the tenant of the deployment subscription.",
  ).nullish(),
});

const ManagedClusterAutoUpgradeProfileInput: z.ZodType = z.object({
  "upgradeChannel": z.string().describe(
    "The upgrade channel for auto upgrade. The default is 'none'. For more information see [setting the AKS cluster auto-upgrade channel](https://docs.microsoft.com/azure/aks/upgrade-cluster#set-auto-upgrade-channel). Known values: rapid, stable, patch, node-image, none.",
  ).nullish(),
  "nodeOSUpgradeChannel": z.string().describe(
    "Node OS Upgrade Channel. Manner in which the OS on your nodes is updated. The default is NodeImage. Known values: None, Unmanaged, NodeImage, SecurityPatch.",
  ).nullish(),
});

const UpgradeOverrideSettingsInput: z.ZodType = z.object({
  "forceUpgrade": z.boolean().describe(
    "Whether to force upgrade the cluster. Note that this option instructs upgrade operation to bypass upgrade protections such as checking for deprecated API usage. Enable this option only with caution.",
  ).nullish(),
  "until": z.string().describe(
    "Until when the overrides are effective. Note that this only matches the start time of an upgrade, and the effectiveness won't change once an upgrade starts even if the `until` expires as upgrade proceeds. This field is not set by default. It must be set for the overrides to take effect.",
  ).nullish(),
});

const ClusterUpgradeSettingsInput: z.ZodType = z.object({
  "overrideSettings": UpgradeOverrideSettingsInput.describe(
    "Settings for overrides.",
  ).nullish(),
  "upgradeGateSettings": UpgradeGateSettingsInput.describe(
    "Settings for upgrade gating on upgrades in this managed cluster. Health signals are `HealthSignal` custom resources published by monitoring components running in the cluster. Setting `enabled` to `true` here is a cluster-wide opt-in that applies to all agent pool upgrades in this cluster; an agent pool cannot opt out of it.",
  ).nullish(),
});

const ManagedClusterPropertiesAutoScalerProfileInput: z.ZodType = z.object({
  "balance-similar-node-groups": z.string().describe(
    "Detects similar node pools and balances the number of nodes between them. Valid values are 'true' and 'false'",
  ).nullish(),
  "daemonset-eviction-for-empty-nodes": z.boolean().describe(
    "DaemonSet pods will be gracefully terminated from empty nodes. If set to true, all daemonset pods on empty nodes will be evicted before deletion of the node. If the daemonset pod cannot be evicted another node will be chosen for scaling. If set to false, the node will be deleted without ensuring that daemonset pods are deleted or evicted.",
  ).nullish(),
  "daemonset-eviction-for-occupied-nodes": z.boolean().describe(
    "DaemonSet pods will be gracefully terminated from non-empty nodes. If set to true, all daemonset pods on occupied nodes will be evicted before deletion of the node. If the daemonset pod cannot be evicted another node will be chosen for scaling. If set to false, the node will be deleted without ensuring that daemonset pods are deleted or evicted.",
  ).nullish(),
  "ignore-daemonsets-utilization": z.boolean().describe(
    "Should CA ignore DaemonSet pods when calculating resource utilization for scaling down. If set to true, the resources used by daemonset will be taken into account when making scaling down decisions.",
  ).nullish(),
  "expander": z.string().describe(
    "The expander to use when scaling up. If not specified, the default is 'random'. See [expanders](https://github.com/kubernetes/autoscaler/blob/master/cluster-autoscaler/FAQ.md#what-are-expanders) for more information. Known values: least-waste, most-pods, priority, random.",
  ).nullish(),
  "max-empty-bulk-delete": z.string().describe(
    "The maximum number of empty nodes that can be deleted at the same time. This must be a positive integer. The default is 10.",
  ).nullish(),
  "max-graceful-termination-sec": z.string().describe(
    "The maximum number of seconds the cluster autoscaler waits for pod termination when trying to scale down a node. The default is 600.",
  ).nullish(),
  "max-node-provision-time": z.string().describe(
    "The maximum time the autoscaler waits for a node to be provisioned. The default is '15m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "max-total-unready-percentage": z.string().describe(
    "The maximum percentage of unready nodes in the cluster. After this percentage is exceeded, cluster autoscaler halts operations. The default is 45. The maximum is 100 and the minimum is 0.",
  ).nullish(),
  "new-pod-scale-up-delay": z.string().describe(
    "Ignore unscheduled pods before they're a certain age. For scenarios like burst/batch scale where you don't want CA to act before the kubernetes scheduler could schedule all the pods, you can tell CA to ignore unscheduled pods before they're a certain age. The default is '0s'. Values must be an integer followed by a unit ('s' for seconds, 'm' for minutes, 'h' for hours, etc).",
  ).nullish(),
  "ok-total-unready-count": z.string().describe(
    "The number of allowed unready nodes, irrespective of max-total-unready-percentage. This must be an integer. The default is 3.",
  ).nullish(),
  "scan-interval": z.string().describe(
    "How often cluster is reevaluated for scale up or down. The default is '10'. Values must be an integer number of seconds.",
  ).nullish(),
  "scale-down-delay-after-add": z.string().describe(
    "How long after scale up that scale down evaluation resumes. The default is '10m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scale-down-delay-after-delete": z.string().describe(
    "How long after node deletion that scale down evaluation resumes. The default is the scan-interval. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scale-down-delay-after-failure": z.string().describe(
    "How long after scale down failure that scale down evaluation resumes. The default is '3m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scale-down-unneeded-time": z.string().describe(
    "How long a node should be unneeded before it is eligible for scale down. The default is '10m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scale-down-unready-time": z.string().describe(
    "How long an unready node should be unneeded before it is eligible for scale down. The default is '20m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scale-down-utilization-threshold": z.string().describe(
    "Node utilization level, defined as sum of requested resources divided by capacity, below which a node can be considered for scale down. The default is '0.5'.",
  ).nullish(),
  "skip-nodes-with-local-storage": z.string().describe(
    "If cluster autoscaler will skip deleting nodes with pods with local storage, for example, EmptyDir or HostPath. The default is true.",
  ).nullish(),
  "skip-nodes-with-system-pods": z.string().describe(
    "If cluster autoscaler will skip deleting nodes with pods from kube-system (except for DaemonSet or mirror pods). The default is true.",
  ).nullish(),
});

const ManagedClusterAPIServerAccessProfileInput: z.ZodType = z.object({
  "authorizedIPRanges": z.array(z.string()).describe(
    "The IP ranges authorized to access the Kubernetes API server. IP ranges are specified in CIDR format, e.g. 137.117.106.88/29. This feature is not compatible with clusters that use Public IP Per Node, or clusters that are using a Basic Load Balancer. For more information see [API server authorized IP ranges](https://docs.microsoft.com/azure/aks/api-server-authorized-ip-ranges).",
  ).nullish(),
  "enablePrivateCluster": z.boolean().describe(
    "Whether to create the cluster as a private cluster or not. For more details, see [Creating a private AKS cluster](https://docs.microsoft.com/azure/aks/private-clusters).",
  ).nullish(),
  "privateDNSZone": z.string().describe(
    "The private DNS zone mode for the cluster. The default is System. For more details see [configure private DNS zone](https://docs.microsoft.com/azure/aks/private-clusters#configure-private-dns-zone). Allowed values are 'system' and 'none'.",
  ).nullish(),
  "enablePrivateClusterPublicFQDN": z.boolean().describe(
    "Whether to create additional public FQDN for private cluster or not.",
  ).nullish(),
  "disableRunCommand": z.boolean().describe(
    "Whether to disable run command for the cluster or not.",
  ).nullish(),
  "enableVnetIntegration": z.boolean().describe(
    "Whether to enable apiserver vnet integration for the cluster or not. See aka.ms/AksVnetIntegration for more details.",
  ).nullish(),
  "subnetId": z.string().describe(
    "The subnet to be used when apiserver vnet integration is enabled. It is required when creating a new cluster with BYO Vnet, or when updating an existing cluster to enable apiserver vnet integration.",
  ).nullish(),
});

const PrivateLinkResourceInput: z.ZodType = z.object({
  "id": z.string().describe("The ID of the private link resource.").nullish(),
  "name": z.string().describe(
    "The name of the private link resource. See [naming rules](https://aka.ms/search-naming-rules) for more details.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "groupId": z.string().describe("The group ID of the resource.").nullish(),
  "requiredMembers": z.array(z.string()).describe(
    "The RequiredMembers of the resource",
  ).nullish(),
});

const ManagedClusterHTTPProxyConfigInput: z.ZodType = z.object({
  "httpProxy": z.string().describe("The HTTP proxy server endpoint to use.")
    .nullish(),
  "httpsProxy": z.string().describe("The HTTPS proxy server endpoint to use.")
    .nullish(),
  "noProxy": z.array(z.string()).describe(
    "The endpoints that should not go through proxy.",
  ).nullish(),
  "trustedCa": z.string().describe(
    "Alternative CA cert to use for connecting to proxy servers.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Whether to enable HTTP proxy. If disabled, the specified proxy configuration will be not be set on pods and nodes. If not specified, the default is true.",
  ).nullish(),
});

const ManagedClusterSecurityProfileDefenderSecurityMonitoringInput: z.ZodType =
  z.object({
    "enabled": z.boolean().describe(
      "Whether to enable Defender threat detection",
    ).nullish(),
  });

const ManagedClusterSecurityProfileDefenderSecurityGatingIdentityInput:
  z.ZodType = z.object({
    "azureContainerRegistry": z.string().describe(
      "The container registry for which the identity will be used; the identity specified here should have a federated identity credential attached to it.",
    ).nullish(),
    "identity": UserAssignedIdentityInput.describe(
      "The identity object used to access the registry",
    ).nullish(),
  });

const ManagedClusterSecurityProfileDefenderSecurityGatingInput: z.ZodType = z
  .object({
    "enabled": z.boolean().describe(
      "Whether to enable Defender security gating. When enabled, the gating feature scans container images and audits or blocks deployment of images that do not meet security standards according to configured security rules. For more information, see https://aka.ms/KubernetesDefenderAuditRule.",
    ).nullish(),
    "identities": z.array(
      ManagedClusterSecurityProfileDefenderSecurityGatingIdentityInput,
    ).describe(
      "List of identities that the admission controller uses to pull security artifacts from registries. These are the same identities used by the cluster to pull container images. For more information on configuring this identity, see https://learn.microsoft.com/en-us/azure/defender-for-cloud/gated-deployment-infrastructure-as-code.",
    ).nullish(),
    "allowSecretAccess": z.boolean().describe(
      "In use only while registry access is granted by secret rather than managed identity. Sets whether to grant the Defender gating agent access to cluster secrets for pulling images from registries. If secret access is denied and the registry requires pull secrets, the add-on will not perform image validation. Default value is false.",
    ).nullish(),
  });

const ManagedClusterSecurityProfileDefenderInput: z.ZodType = z.object({
  "logAnalyticsWorkspaceResourceId": z.string().describe(
    "Resource ID of the Log Analytics workspace to be associated with Microsoft Defender. When Microsoft Defender is enabled, this field is required and must be a valid workspace resource ID. When Microsoft Defender is disabled, leave the field empty.",
  ).nullish(),
  "securityMonitoring":
    ManagedClusterSecurityProfileDefenderSecurityMonitoringInput.describe(
      "Microsoft Defender threat detection for Cloud settings for the security profile.",
    ).nullish(),
  "securityGating": ManagedClusterSecurityProfileDefenderSecurityGatingInput
    .describe(
      "Microsoft Defender settings for security gating. This validates container images eligibility for deployment based on Defender for Containers security findings. Using Admission Controller, it either audits or prevents deployment of images that do not meet security standards. For more information, see https://aka.ms/KubernetesDefenderAuditRule.",
    ).nullish(),
});

const AzureKeyVaultKmsInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable Azure Key Vault key management service. The default is false.",
  ).nullish(),
  "keyId": z.string().describe(
    "The identifier of the Azure Key Vault key. For more information, see [Azure Key Vault key identifiers](https://docs.microsoft.com/en-us/azure/key-vault/general/about-keys-secrets-certificates#vault-name-and-object-name). This property is required when Azure Key Vault key management service is enabled and must be omitted when the service is disabled. Starting with API versions 2026-07-01 and 2026-07-02-preview, a versioned key identifier uses the legacy KMS experience, while an unversioned key identifier uses the new KMS experience. For more information, see [KMS data encryption concepts](https://learn.microsoft.com/en-us/azure/aks/kms-data-encryption-concepts).",
  ).nullish(),
  "keyVaultNetworkAccess": z.string().describe(
    "Network access of the key vault. Network access of key vault. The possible values are `Public` and `Private`. `Public` means the key vault allows public access from all networks. `Private` means the key vault disables public access and enables private link. The default value is `Public`. Known values: Public, Private.",
  ).nullish(),
  "keyVaultResourceId": z.string().describe(
    "Resource ID of key vault. When keyVaultNetworkAccess is `Private`, this field is required and must be a valid resource ID. When keyVaultNetworkAccess is `Public`, leave the field empty.",
  ).nullish(),
});

const KubernetesResourceObjectEncryptionProfileInput: z.ZodType = z.object({
  "infrastructureEncryption": z.string().describe(
    "Whether to enable encryption at rest of Kubernetes resource objects using service-managed keys. More information on this can be found under https://aka.ms/aks/kubernetesResourceObjectEncryption. Known values: Enabled.",
  ).nullish(),
});

const ManagedClusterSecurityProfileWorkloadIdentityInput: z.ZodType = z.object({
  "enabled": z.boolean().describe("Whether to enable workload identity.")
    .nullish(),
});

const ManagedClusterSecurityProfileImageCleanerInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable Image Cleaner on AKS cluster.",
  ).nullish(),
  "intervalHours": z.number().int().describe(
    "Image Cleaner scanning interval in hours.",
  ).nullish(),
});

const ManagedClusterSecurityProfileImageIntegrityInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable image integrity. The default value is false.",
  ).nullish(),
});

const ManagedClusterSecurityProfileNodeRestrictionInput: z.ZodType = z.object({
  "enabled": z.boolean().describe("Whether to enable Node Restriction")
    .nullish(),
});

const ServiceAccountImagePullProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether service account based image pull is enabled, for which identity bindings are required for the managed identity to be used for authentication. For more information, refer to https://aka.ms/aks/identity-binding-docs.",
  ).nullish(),
  "defaultManagedIdentityId": z.string().describe(
    "Optional. The default managed identity resource ID used for image pulls at the cluster level. When configured, this identity is used if a Pod’s service account does not explicitly specify an identity for pulling images. If not configured and no identity is specified at service account level, image will be pulled via anonymous authentication.",
  ).nullish(),
});

const ManagedClusterSecurityProfileInput: z.ZodType = z.object({
  "defender": ManagedClusterSecurityProfileDefenderInput.describe(
    "Microsoft Defender settings for the security profile.",
  ).nullish(),
  "azureKeyVaultKms": AzureKeyVaultKmsInput.describe(
    "Azure Key Vault [key management service](https://kubernetes.io/docs/tasks/administer-cluster/kms-provider/) settings for the security profile.",
  ).nullish(),
  "kubernetesResourceObjectEncryptionProfile":
    KubernetesResourceObjectEncryptionProfileInput.describe(
      "Encryption at rest of Kubernetes resource objects. More information on this can be found under https://aka.ms/aks/kubernetesResourceObjectEncryption",
    ).nullish(),
  "workloadIdentity": ManagedClusterSecurityProfileWorkloadIdentityInput
    .describe(
      "Workload identity settings for the security profile. Workload identity enables Kubernetes applications to access Azure cloud resources securely with Azure AD. See https://aka.ms/aks/wi for more details.",
    ).nullish(),
  "imageCleaner": ManagedClusterSecurityProfileImageCleanerInput.describe(
    "Image Cleaner settings for the security profile.",
  ).nullish(),
  "imageIntegrity": ManagedClusterSecurityProfileImageIntegrityInput.describe(
    "Image integrity is a feature that works with Azure Policy to verify image integrity by signature. This will not have any effect unless Azure Policy is applied to enforce image signatures. See https://aka.ms/aks/image-integrity for how to use this feature via policy.",
  ).nullish(),
  "nodeRestriction": ManagedClusterSecurityProfileNodeRestrictionInput.describe(
    "[Node Restriction](https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/#noderestriction) settings for the security profile.",
  ).nullish(),
  "customCATrustCertificates": z.array(z.string()).describe(
    "A list of up to 10 base64 encoded CAs that will be added to the trust store on all nodes in the cluster. For more information see [Custom CA Trust Certificates](https://learn.microsoft.com/en-us/azure/aks/custom-certificate-authority).",
  ).nullish(),
  "serviceAccountImagePullProfile": ServiceAccountImagePullProfileInput
    .describe("Defines service account based image pull settings.").nullish(),
});

const ManagedClusterStorageProfileDiskCSIDriverQuickAttachDetachInput:
  z.ZodType = z.object({
    "enabled": z.boolean().describe(
      "Whether to enable Quick Attach Detach for the AzureDisk CSI driver. The default value is false.",
    ).nullish(),
  });

const ManagedClusterStorageProfileDiskCSIDriverInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable AzureDisk CSI Driver. The default value is true.",
  ).nullish(),
  "quickAttachDetach":
    ManagedClusterStorageProfileDiskCSIDriverQuickAttachDetachInput.describe(
      "Quick Attach Detach settings for the AzureDisk CSI driver. Quick Attach Detach enables faster, higher-scale Azure Disk attach and detach operations for stateful AKS workloads by bypassing ARM/CRP control-plane bottlenecks. For more information, see https://aka.ms/aks/qad.",
    ).nullish(),
});

const ManagedClusterStorageProfileFileCSIDriverInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable AzureFile CSI Driver. The default value is true.",
  ).nullish(),
});

const ManagedClusterStorageProfileSnapshotControllerInput: z.ZodType = z.object(
  {
    "enabled": z.boolean().describe(
      "Whether to enable Snapshot Controller. The default value is true.",
    ).nullish(),
  },
);

const ManagedClusterStorageProfileBlobCSIDriverInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable AzureBlob CSI Driver. The default value is false.",
  ).nullish(),
});

const ManagedClusterStorageProfileInput: z.ZodType = z.object({
  "diskCSIDriver": ManagedClusterStorageProfileDiskCSIDriverInput.describe(
    "AzureDisk CSI Driver settings for the storage profile.",
  ).nullish(),
  "fileCSIDriver": ManagedClusterStorageProfileFileCSIDriverInput.describe(
    "AzureFile CSI Driver settings for the storage profile.",
  ).nullish(),
  "snapshotController": ManagedClusterStorageProfileSnapshotControllerInput
    .describe("Snapshot Controller settings for the storage profile.")
    .nullish(),
  "blobCSIDriver": ManagedClusterStorageProfileBlobCSIDriverInput.describe(
    "AzureBlob CSI Driver settings for the storage profile.",
  ).nullish(),
});

const ManagedClusterAppRoutingIstioInput: z.ZodType = z.object({
  "mode": z.string().describe(
    "Whether to enable Istio as a Gateway API implementation for managed ingress with App Routing. Known values: Enabled, Disabled.",
  ).nullish(),
});

const ManagedClusterWebAppRoutingGatewayAPIImplementationsInput: z.ZodType = z
  .object({
    "appRoutingIstio": ManagedClusterAppRoutingIstioInput.describe(
      "Configuration for using a sidecar-less Istio control plane for managed ingress via the Gateway API with App Routing. See https://aka.ms/gateway-on-istio for information on using Istio for ingress via the Gateway API.",
    ).nullish(),
  });

const ManagedClusterIngressProfileNginxInput: z.ZodType = z.object({
  "defaultIngressControllerType": z.string().describe(
    "Ingress type for the default NginxIngressController custom resource Known values: AnnotationControlled, External, Internal, None.",
  ).nullish(),
});

const ManagedClusterIngressDefaultDomainProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe("Whether to enable Default Domain.")
    .nullish(),
});

const ManagedClusterIngressProfileWebAppRoutingInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable the Application Routing add-on.",
  ).nullish(),
  "gatewayAPIImplementations":
    ManagedClusterWebAppRoutingGatewayAPIImplementationsInput.describe(
      "Configurations for Gateway API providers to be used for managed ingress with App Routing. See https://aka.ms/k8s-gateway-api for more information on the Gateway API.",
    ).nullish(),
  "dnsZoneResourceIds": z.array(z.string()).describe(
    "Resource IDs of the DNS zones to be associated with the Application Routing add-on. Used only when Application Routing add-on is enabled. Public and private DNS zones can be in different resource groups, but all public DNS zones must be in the same resource group and all private DNS zones must be in the same resource group.",
  ).nullish(),
  "nginx": ManagedClusterIngressProfileNginxInput.describe(
    "Configuration for the default NginxIngressController. See more at https://learn.microsoft.com/en-us/azure/aks/app-routing-nginx-configuration#the-default-nginx-ingress-controller.",
  ).nullish(),
  "defaultDomain": ManagedClusterIngressDefaultDomainProfileInput.describe(
    "Configuration for the Default Domain. This is a unique, autogenerated domain that comes with a signed TLS Certificate allowing for secure HTTPS. See [the Default Domain documentation](https://aka.ms/aks/defaultdomain) for more instructions.",
  ).nullish(),
});

const ManagedClusterIngressProfileGatewayConfigurationInput: z.ZodType = z
  .object({
    "installation": z.string().describe(
      "Configuration for the managed Gateway API installation. If not specified, the default is 'Disabled'. See https://aka.ms/k8s-gateway-api for more details. Known values: Disabled, Standard.",
    ).nullish(),
  });

const ManagedClusterIngressProfileApplicationLoadBalancerInput: z.ZodType = z
  .object({
    "enabled": z.boolean().describe(
      "Whether to enable Application Load Balancer.",
    ).nullish(),
  });

const ManagedClusterIngressProfileInput: z.ZodType = z.object({
  "webAppRouting": ManagedClusterIngressProfileWebAppRoutingInput.describe(
    "App Routing settings for the ingress profile. You can find an overview and onboarding guide for this feature at https://learn.microsoft.com/en-us/azure/aks/app-routing?tabs=default%2Cdeploy-app-default.",
  ).nullish(),
  "gatewayAPI": ManagedClusterIngressProfileGatewayConfigurationInput.describe(
    "Settings for the managed Gateway API installation",
  ).nullish(),
  "applicationLoadBalancer":
    ManagedClusterIngressProfileApplicationLoadBalancerInput.describe(
      "Settings for the managed Application Load Balancer installation",
    ).nullish(),
});

const ManagedClusterWorkloadAutoScalerProfileKedaInput: z.ZodType = z.object({
  "enabled": z.boolean().describe("Whether to enable KEDA."),
});

const ManagedClusterWorkloadAutoScalerProfileVerticalPodAutoscalerInput:
  z.ZodType = z.object({
    "enabled": z.boolean().describe(
      "Whether to enable VPA. Default value is false.",
    ),
    "addonAutoscaling": z.string().describe(
      "Whether VPA add-on is enabled and configured to scale AKS-managed add-ons. Known values: Enabled, Disabled.",
    ).nullish(),
  });

const ManagedClusterWorkloadAutoScalerProfileInput: z.ZodType = z.object({
  "keda": ManagedClusterWorkloadAutoScalerProfileKedaInput.describe(
    "KEDA (Kubernetes Event-driven Autoscaling) settings for the workload auto-scaler profile.",
  ).nullish(),
  "verticalPodAutoscaler":
    ManagedClusterWorkloadAutoScalerProfileVerticalPodAutoscalerInput.describe(
      "VPA (Vertical Pod Autoscaler) settings for the workload auto-scaler profile.",
    ).nullish(),
});

const ManagedClusterAzureMonitorProfileKubeStateMetricsInput: z.ZodType = z
  .object({
    "metricLabelsAllowlist": z.string().describe(
      "Comma-separated list of additional Kubernetes label keys that will be used in the resource's labels metric (Example: 'namespaces=[k8s-label-1,k8s-label-n,...],pods=[app],...'). By default the metric contains only resource name and namespace labels.",
    ).nullish(),
    "metricAnnotationsAllowList": z.string().describe(
      "Comma-separated list of Kubernetes annotation keys that will be used in the resource's labels metric (Example: 'namespaces=[kubernetes.io/team,...],pods=[kubernetes.io/team],...'). By default the metric contains only resource name and namespace labels.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileMetricsControlPlaneInput: z.ZodType = z
  .object({
    "enabled": z.boolean().describe(
      "Whether to enable or disable collection of control plane metrics by the Azure Managed Prometheus addon. Defaults to disabled. See aka.ms/aks/controlplane-metrics for details.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileMetricsInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable or disable the Azure Managed Prometheus addon for Prometheus monitoring. See aka.ms/AzureManagedPrometheus-aks-enable for details on enabling and disabling.",
  ),
  "kubeStateMetrics": ManagedClusterAzureMonitorProfileKubeStateMetricsInput
    .describe(
      "Kube State Metrics profile for the Azure Managed Prometheus addon. These optional settings are for the kube-state-metrics pod that is deployed with the addon. See aka.ms/AzureManagedPrometheus-optional-parameters for details.",
    ).nullish(),
  "controlPlane": ManagedClusterAzureMonitorProfileMetricsControlPlaneInput
    .describe(
      "Control plane metrics collection profile for the Azure Managed Prometheus addon. Configures collection of operational runtime metrics from managed control plane components (kube-apiserver, etcd, etc). See aka.ms/aks/controlplane-metrics for an overview.",
    ).nullish(),
});

const ManagedClusterAzureMonitorProfileContainerInsightsInput: z.ZodType = z
  .object({
    "enabled": z.boolean().describe(
      "Indicates if Azure Monitor Container Insights Logs Addon is enabled or not.",
    ).nullish(),
    "logAnalyticsWorkspaceResourceId": z.string().describe(
      "Fully Qualified ARM Resource Id of Azure Log Analytics Workspace for storing Azure Monitor Container Insights Logs.",
    ).nullish(),
    "syslogPort": z.number().int().describe(
      "The syslog host port. If not specified, the default port is 28330.",
    ).nullish(),
    "disablePrometheusMetricsScraping": z.boolean().describe(
      "Indicates whether prometheus metrics scraping is disabled or not. If not specified the default is false i.e. the prometheus scraping is enabled.",
    ).nullish(),
    "containerNetworkLogs": z.string().describe(
      "Configures container network logs ingestion with Azure Monitor. The log types ingested are controlled by the associated CRD; if unspecified, defaults to `Disabled`. See https://aka.ms/ContainerNetworkLogsDoc and https://aka.ms/acns/howtoenablecnl for details. Known values: Disabled, Enabled.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoringAutoInstrumentationInput:
  z.ZodType = z.object({
    "enabled": z.boolean().describe(
      "Indicates if Application Monitoring Auto-instrumentation is enabled or not.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryMetricsInput:
  z.ZodType = z.object({
    "enabled": z.boolean().describe(
      "Indicates if Application Monitoring OpenTelemetry Metrics is enabled or not.",
    ).nullish(),
    "httpPort": z.number().int().describe(
      "The host port for OpenTelemetry HTTP/PROTOBUF metrics. If not specified, the default port is 28333.",
    ).nullish(),
    "grpcPort": z.number().int().describe(
      "The host port for OpenTelemetry GRPC metrics. If not specified, the default port is 28334.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryLogsAndTracesInput:
  z.ZodType = z.object({
    "enabled": z.boolean().describe(
      "Indicates if Application Monitoring OpenTelemetry Logs and traces is enabled or not.",
    ).nullish(),
    "httpPort": z.number().int().describe(
      "The host port for OpenTelemetry HTTP/PROTOBUF logs and traces. If not specified, the default port is 28331.",
    ).nullish(),
    "grpcPort": z.number().int().describe(
      "The host port for OpenTelemetry GRPC logs and traces. If not specified, the default port is 28332.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoringInput: z.ZodType = z.object(
  {
    "autoInstrumentation":
      ManagedClusterAzureMonitorProfileAppMonitoringAutoInstrumentationInput
        .describe(
          "Application Monitoring auto-instrumentation for AKS. Deploys a webhook that auto-instruments workloads with Microsoft OpenTelemetry Distros to collect OpenTelemetry metrics, logs, and traces. See https://aka.ms/AKSAppMonitoringDocs and https://aka.ms/AzureMonitorApplicationMonitoring for an overview.",
        ).nullish(),
    "openTelemetryMetrics":
      ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryMetricsInput
        .describe(
          "Application Monitoring OpenTelemetry Metrics Profile for AKS. Collects OpenTelemetry metrics of the application using Azure Monitor OpenTelemetry based SDKs. See https://aka.ms/AKSAppMonitoringDocs and https://aka.ms/AzureMonitorApplicationMonitoring for an overview.",
        ).nullish(),
    "openTelemetryLogsAndTraces":
      ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryLogsAndTracesInput
        .describe(
          "Application Monitoring OpenTelemetry logs and traces profile for AKS. Collects OpenTelemetry logs and traces of the application using Azure Monitor OpenTelemetry based SDKs. See https://aka.ms/AKSAppMonitoringDocs and https://aka.ms/AzureMonitorApplicationMonitoring for an overview.",
        ).nullish(),
  },
);

const ManagedClusterAzureMonitorProfileInput: z.ZodType = z.object({
  "metrics": ManagedClusterAzureMonitorProfileMetricsInput.describe(
    "Metrics profile for the Azure Monitor managed service for Prometheus addon. Collect out-of-the-box Kubernetes infrastructure metrics to send to an Azure Monitor Workspace and configure additional scraping for custom targets. See aka.ms/AzureManagedPrometheus for an overview.",
  ).nullish(),
  "containerInsights": ManagedClusterAzureMonitorProfileContainerInsightsInput
    .describe(
      "Set this to enable and configure Azure Monitor Container Insights for the cluster, which collects Kubernetes events, inventory, and container stdout & stderr logs. See aka.ms/AzureMonitorContainerInsights for an overview.",
    ).nullish(),
  "appMonitoring": ManagedClusterAzureMonitorProfileAppMonitoringInput.describe(
    "Application Monitoring Profile for Kubernetes Application Container. Collects application logs, metrics and traces through auto-instrumentation of the application using Azure Monitor OpenTelemetry based SDKs. See aka.ms/AzureMonitorApplicationMonitoring for an overview.",
  ).nullish(),
});

const IstioIngressGatewayInput: z.ZodType = z.object({
  "mode": z.string().describe(
    "Mode of an ingress gateway. Known values: External, Internal.",
  ),
  "enabled": z.boolean().describe("Whether to enable the ingress gateway."),
});

const IstioEgressGatewayInput: z.ZodType = z.object({
  "enabled": z.boolean().describe("Whether to enable the egress gateway."),
  "name": z.string().describe("Name of the Istio add-on egress gateway."),
  "namespace": z.string().describe(
    "Namespace that the Istio add-on egress gateway should be deployed in. If unspecified, the default is aks-istio-egress.",
  ).nullish(),
  "gatewayConfigurationName": z.string().describe(
    "Name of the gateway configuration custom resource for the Istio add-on egress gateway. Must be specified when enabling the Istio egress gateway. Must be deployed in the same namespace that the Istio egress gateway will be deployed in.",
  ).nullish(),
});

const IstioComponentsInput: z.ZodType = z.object({
  "ingressGateways": z.array(IstioIngressGatewayInput).describe(
    "Istio ingress gateways.",
  ).nullish(),
  "egressGateways": z.array(IstioEgressGatewayInput).describe(
    "Istio egress gateways.",
  ).nullish(),
  "proxyRedirectionMechanism": z.string().describe(
    "Mode of traffic redirection. Known values: InitContainers, CNIChaining.",
  ).nullish(),
});

const IstioPluginCertificateAuthorityInput: z.ZodType = z.object({
  "keyVaultId": z.string().describe("The resource ID of the Key Vault.")
    .nullish(),
  "certObjectName": z.string().describe(
    "Intermediate certificate object name in Azure Key Vault.",
  ).nullish(),
  "keyObjectName": z.string().describe(
    "Intermediate certificate private key object name in Azure Key Vault.",
  ).nullish(),
  "rootCertObjectName": z.string().describe(
    "Root certificate object name in Azure Key Vault.",
  ).nullish(),
  "certChainObjectName": z.string().describe(
    "Certificate chain object name in Azure Key Vault.",
  ).nullish(),
});

const IstioCertificateAuthorityInput: z.ZodType = z.object({
  "plugin": IstioPluginCertificateAuthorityInput.describe(
    "Plugin certificates information for Service Mesh.",
  ).nullish(),
});

const IstioServiceMeshInput: z.ZodType = z.object({
  "components": IstioComponentsInput.describe("Istio components configuration.")
    .nullish(),
  "certificateAuthority": IstioCertificateAuthorityInput.describe(
    "Istio Service Mesh Certificate Authority (CA) configuration. For now, we only support plugin certificates as described here https://aka.ms/asm-plugin-ca",
  ).nullish(),
  "revisions": z.array(z.string()).describe(
    "The list of revisions of the Istio control plane. When an upgrade is not in progress, this holds one value. When canary upgrade is in progress, this can only hold two consecutive values. For more information, see: https://learn.microsoft.com/en-us/azure/aks/istio-upgrade",
  ).nullish(),
});

const ServiceMeshProfileInput: z.ZodType = z.object({
  "mode": z.string().describe(
    "Mode of the service mesh. Known values: Istio, Disabled.",
  ),
  "istio": IstioServiceMeshInput.describe("Istio service mesh configuration.")
    .nullish(),
});

const ManagedClusterCostAnalysisInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable cost analysis. The Managed Cluster sku.tier must be set to 'Standard' or 'Premium' to enable this feature. Enabling this will add Kubernetes Namespace and Deployment details to the Cost Analysis views in the Azure portal. If not specified, the default is false. For more information see aka.ms/aks/docs/cost-analysis.",
  ).nullish(),
});

const ManagedClusterMetricsProfileInput: z.ZodType = z.object({
  "costAnalysis": ManagedClusterCostAnalysisInput.describe(
    "The configuration for detailed per-Kubernetes resource cost analysis.",
  ).nullish(),
});

const ManagedClusterNodeProvisioningProfileInput: z.ZodType = z.object({
  "mode": z.string().describe(
    "The node provisioning mode. If not specified, the default is Manual. Known values: Manual, Auto.",
  ).nullish(),
  "defaultNodePools": z.string().describe(
    "The set of default Karpenter NodePools (CRDs) configured for node provisioning. This field has no effect unless mode is 'Auto'. Warning: Changing this from Auto to None on an existing cluster will cause the default Karpenter NodePools to be deleted, which will drain and delete the nodes associated with those pools. It is strongly recommended to not do this unless there are idle nodes ready to take the pods evicted by that action. If not specified, the default is Auto. For more information see aka.ms/aks/nap#node-pools. Known values: None, Auto.",
  ).nullish(),
});

const ManagedClusterBootstrapProfileInput: z.ZodType = z.object({
  "artifactSource": z.string().describe(
    "The artifact source. The source where the artifacts are downloaded from. Known values: Cache, Direct.",
  ).nullish(),
  "containerRegistryId": z.string().describe(
    "The resource Id of Azure Container Registry. The registry must have private network access, premium SKU and zone redundancy.",
  ).nullish(),
});

const ManagedClusterAIToolchainOperatorProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable AI toolchain operator to the cluster. Indicates if AI toolchain operator  enabled or not.",
  ).nullish(),
});

const ManagedClusterAgentSandboxProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether the Agent Sandbox core extension is enabled for the cluster. On cluster creation, the default is false.",
  ).nullish(),
});

const ManagedClusterPodSnapshotProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether the Pod Snapshot Restore core extension is enabled for the managed cluster.",
  ).nullish(),
});

const SchedulerInstanceProfileInput: z.ZodType = z.object({
  "schedulerConfigMode": z.string().describe(
    "The configuration mode to be used by the AKS-managed scheduler. Known values: Default, ManagedByCRD.",
  ).nullish(),
});

const SchedulerProfileInput: z.ZodType = z.object({
  "upstream": SchedulerInstanceProfileInput.describe(
    "Profile with settings related to upstream variant of kube-scheduler (https://github.com/kubernetes/kubernetes/tree/master/pkg/scheduler).",
  ).nullish(),
});

const ManagedClusterHostedSystemProfileInput: z.ZodType = z.object({
  "enabled": z.boolean().describe(
    "Whether to enable hosted system addons for the cluster.",
  ).nullish(),
  "systemNodeSubnetID": z.string().describe(
    "The ID of the subnet that will be joined by system nodes managed and hosted by AKS for running critical system addons. This ID must be provided together with `nodeSubnetID` and `apiserverAccessProfile.subnetId`, and all three subnet IDs must belong to the same VNet. If you don’t specify it, AKS will create a subnet in the managed resource group using a default /26 CIDR.",
  ).nullish(),
  "nodeSubnetID": z.string().describe(
    "The ID of the subnet that will be joined by worker nodes managed by node auto provisioner for running workload pods in your tenant. This must be provided together with `systemNodeSubnetID` and `apiserverAccessProfile.subnetId`, and all three subnet IDs must be in the same VNet. If you don’t specify it, AKS will create a subnet in the managed resource group using a default /16 CIDR.",
  ).nullish(),
});

const ManagedClusterHealthMonitorProfileInput: z.ZodType = z.object({
  "enableContinuousControlPlaneAndAddonMonitor": z.boolean().describe(
    "Whether to enable continuous control plane and addon monitor.",
  ).nullish(),
  "enableOnDemandMonitor": z.boolean().describe(
    "Whether to enable on-demand monitor.",
  ).nullish(),
});

const ManagedClusterControlPlaneScalingProfileInput: z.ZodType = z.object({
  "scalingSize": z.string().describe(
    "The scaling size of the control plane. Scaling sizes offer guaranteed capacity and predictable Kubernetes performance beyond standard tier defaults. Higher H sizes provide increased performance guarantees. See https://aka.ms/aks/hyperscale for performance metrics details for each size. Known values: H2, H4, H8, Disabled.",
  ),
});

const NodeDisruptionProfileInput: z.ZodType = z.object({
  "nodeDisruptionPolicy": z.string().describe(
    "The policy configuration for when to allow certain operations which require node re-image and trigger redeployment. For example, some operations, such as updating the .properties.ManagedClusterSecurityProfile.customCATrustCertificates field on an existing managed cluster, trigger rolling updates of the nodes. This setting allows control over when such updates are accepted. The default is 'Allow'. For a full list of covered operations see aka.ms/aks/nodedisruptionpolicy\". Known values: Allow, AllowDuringMaintenanceWindow, Block.",
  ).nullish(),
});

const ManagedClusterStatusInput: z.ZodType = z.object({});

const ManagedClusterPropertiesInput: z.ZodType = z.object({
  "creationData": CreationDataInput.describe(
    "CreationData to be used to specify the source Snapshot ID if the cluster will be created/upgraded using a snapshot.",
  ).nullish(),
  "kubernetesVersion": z.string().describe(
    "The version of Kubernetes specified by the user. Both patch version <major.minor.patch> (e.g. 1.20.13) and <major.minor> (e.g. 1.20) are supported. When <major.minor> is specified, the latest supported GA patch version is chosen automatically. Updating the cluster with the same <major.minor> once it has been created (e.g. 1.14.x -> 1.14) will not trigger an upgrade, even if a newer patch version is available. When you upgrade a supported AKS cluster, Kubernetes minor versions cannot be skipped. All upgrades must be performed sequentially by major version number. For example, upgrades between 1.14.x -> 1.15.x or 1.15.x -> 1.16.x are allowed, however 1.14.x -> 1.16.x is not allowed. See [upgrading an AKS cluster](https://docs.microsoft.com/azure/aks/upgrade-cluster) for more details.",
  ).nullish(),
  "dnsPrefix": z.string().describe(
    "The DNS prefix of the Managed Cluster. This cannot be updated once the Managed Cluster has been created.",
  ).nullish(),
  "fqdnSubdomain": z.string().describe(
    "The FQDN subdomain of the private cluster with custom private dns zone. This cannot be updated once the Managed Cluster has been created.",
  ).nullish(),
  "agentPoolProfiles": z.array(ManagedClusterAgentPoolProfileInput).describe(
    "The agent pool properties.",
  ).nullish(),
  "linuxProfile": ContainerServiceLinuxProfileInput.describe(
    "The profile for Linux VMs in the Managed Cluster.",
  ).nullish(),
  "windowsProfile": ManagedClusterWindowsProfileInput.describe(
    "The profile for Windows VMs in the Managed Cluster.",
  ).nullish(),
  "servicePrincipalProfile": ManagedClusterServicePrincipalProfileInput
    .describe(
      "Information about a service principal identity for the cluster to use for manipulating Azure APIs.",
    ).nullish(),
  "addonProfiles": z.record(
    z.string(),
    ManagedClusterAddonProfileInput.nullable(),
  ).describe("The profile of managed cluster add-on.").nullish(),
  "podIdentityProfile": ManagedClusterPodIdentityProfileInput.describe(
    "The pod identity profile of the Managed Cluster. See [use AAD pod identity](https://docs.microsoft.com/azure/aks/use-azure-ad-pod-identity) for more details on AAD pod identity integration.",
  ).nullish(),
  "oidcIssuerProfile": ManagedClusterOIDCIssuerProfileInput.describe(
    "The OIDC issuer profile of the Managed Cluster.",
  ).nullish(),
  "nodeResourceGroup": z.string().describe(
    "The name of the resource group containing agent pool nodes.",
  ).nullish(),
  "nodeResourceGroupProfile": ManagedClusterNodeResourceGroupProfileInput
    .describe("Profile of the node resource group configuration.").nullish(),
  "enableRBAC": z.boolean().describe(
    "Whether to enable Kubernetes Role-Based Access Control.",
  ).nullish(),
  "supportPlan": z.string().describe(
    "The support plan for the Managed Cluster. If unspecified, the default is 'KubernetesOfficial'. Known values: KubernetesOfficial, AKSLongTermSupport.",
  ).nullish(),
  "enableFIPS": z.boolean().describe(
    "Whether to enable FIPS mode at the cluster level. When enabled, this setting enforces FIPS compliance for all AKS-managed components, such as the node operating system, addons, and [managed containerized components](https://aka.ms/aks/components/docs). See [Enable cluster-wide FIPS](https://aka.ms/aks/fips) for more details. When this property is enabled, all node pools in the cluster must also be FIPS-enabled. Although this property is available in a stable API version, cluster-wide FIPS remains a preview feature. Write requests whose resulting cluster state has this property set to true require the `Microsoft.ContainerService/EnableFIPSPreview` subscription feature registration.",
  ).nullish(),
  "enableNodeHardening": z.boolean().describe(
    "Whether to enable node hardening at the cluster level. When enabled, AKS applies hardened defaults for soft eviction thresholds, kube-reserved, and system-reserved on all Linux node pools in the cluster. Per-node-pool kubeletConfig settings take precedence over hardening defaults. On agent pools running Kubernetes 1.37 or later, node hardening is enabled by default and cannot be disabled; setting this field to false has no effect on those pools.",
  ).nullish(),
  "enableNamespaceResources": z.boolean().describe(
    "Enable namespace as Azure resource. The default value is false. It can be enabled/disabled on creation and updating of the managed cluster. See [https://aka.ms/NamespaceARMResource](https://aka.ms/NamespaceARMResource) for more details on Namespace as a ARM Resource.",
  ).nullish(),
  "networkProfile": ContainerServiceNetworkProfileInput.describe(
    "The network configuration profile.",
  ).nullish(),
  "aadProfile": ManagedClusterAADProfileInput.describe(
    "The Azure Active Directory configuration.",
  ).nullish(),
  "autoUpgradeProfile": ManagedClusterAutoUpgradeProfileInput.describe(
    "The auto upgrade configuration.",
  ).nullish(),
  "upgradeSettings": ClusterUpgradeSettingsInput.describe(
    "Settings for upgrading a cluster.",
  ).nullish(),
  "autoScalerProfile": ManagedClusterPropertiesAutoScalerProfileInput.describe(
    "Parameters to be applied to the cluster-autoscaler when enabled",
  ).nullish(),
  "apiServerAccessProfile": ManagedClusterAPIServerAccessProfileInput.describe(
    "The access profile for managed cluster API server.",
  ).nullish(),
  "diskEncryptionSetID": z.string().describe(
    "The Resource ID of the disk encryption set to use for enabling encryption at rest. This is of the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/diskEncryptionSets/{encryptionSetName}'",
  ).nullish(),
  "identityProfile": z.record(z.string(), UserAssignedIdentityInput.nullable())
    .describe(
      'The user identity associated with the managed cluster. This identity will be used by the kubelet. Only one user assigned identity is allowed. The only accepted key is "kubeletidentity", with value of "resourceId": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}".',
    ).nullish(),
  "privateLinkResources": z.array(PrivateLinkResourceInput).describe(
    "Private link resources associated with the cluster.",
  ).nullish(),
  "disableLocalAccounts": z.boolean().describe(
    "If local accounts should be disabled on the Managed Cluster. If set to true, getting static credentials will be disabled for this cluster. This must only be used on Managed Clusters that are AAD enabled. For more details see [disable local accounts](https://docs.microsoft.com/azure/aks/managed-aad#disable-local-accounts-preview).",
  ).nullish(),
  "httpProxyConfig": ManagedClusterHTTPProxyConfigInput.describe(
    "Configurations for provisioning the cluster with HTTP proxy servers.",
  ).nullish(),
  "securityProfile": ManagedClusterSecurityProfileInput.describe(
    "Security profile for the managed cluster.",
  ).nullish(),
  "storageProfile": ManagedClusterStorageProfileInput.describe(
    "Storage profile for the managed cluster.",
  ).nullish(),
  "ingressProfile": ManagedClusterIngressProfileInput.describe(
    "Ingress profile for the managed cluster.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "PublicNetworkAccess of the managedCluster. Allow or deny public network access for AKS Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "workloadAutoScalerProfile": ManagedClusterWorkloadAutoScalerProfileInput
    .describe("Workload Auto-scaler profile for the managed cluster.")
    .nullish(),
  "azureMonitorProfile": ManagedClusterAzureMonitorProfileInput.describe(
    "Azure Monitor addon profiles for monitoring the managed cluster.",
  ).nullish(),
  "serviceMeshProfile": ServiceMeshProfileInput.describe(
    "Service mesh profile for a managed cluster.",
  ).nullish(),
  "metricsProfile": ManagedClusterMetricsProfileInput.describe(
    "Optional cluster metrics configuration.",
  ).nullish(),
  "nodeProvisioningProfile": ManagedClusterNodeProvisioningProfileInput
    .describe("Node provisioning settings that apply to the whole cluster.")
    .nullish(),
  "bootstrapProfile": ManagedClusterBootstrapProfileInput.describe(
    "Profile of the cluster bootstrap configuration.",
  ).nullish(),
  "aiToolchainOperatorProfile": ManagedClusterAIToolchainOperatorProfileInput
    .describe("AI toolchain operator settings that apply to the whole cluster.")
    .nullish(),
  "agentSandboxProfile": ManagedClusterAgentSandboxProfileInput.describe(
    "Agent Sandbox settings that apply to the whole cluster.",
  ).nullish(),
  "podSnapshotProfile": ManagedClusterPodSnapshotProfileInput.describe(
    "The Pod Snapshot Restore profile for the managed cluster.",
  ).nullish(),
  "schedulerProfile": SchedulerProfileInput.describe(
    "Profile with scheduler-related settings, like the configuration mode for each scheduler managed by AKS. See https://aka.ms/aks/scheduler-profile.",
  ).nullish(),
  "hostedSystemProfile": ManagedClusterHostedSystemProfileInput.describe(
    "Settings for hosted system addons. For more information, see https://aka.ms/aks/automatic/systemcomponents.",
  ).nullish(),
  "healthMonitorProfile": ManagedClusterHealthMonitorProfileInput.describe(
    "Health monitor profile for the managed cluster.",
  ).nullish(),
  "controlPlaneScalingProfile": ManagedClusterControlPlaneScalingProfileInput
    .describe(
      "Profile for providing scaled and performance guaranteed control plane capacity to deliver consistent performance under high workload. Requires Kubernetes version 1.33.0 or later.",
    ).nullish(),
  "nodeDisruptionProfile": NodeDisruptionProfileInput.describe(
    "Node disruption profile for a managed cluster.",
  ).nullish(),
  "status": ManagedClusterStatusInput.describe(
    "Contains read-only information about the Managed Cluster.",
  ).nullish(),
});

const ManagedClusterSKUInput: z.ZodType = z.object({
  "name": z.string().describe(
    "The name of a managed cluster SKU. Known values: Base, Automatic.",
  ).nullish(),
  "tier": z.string().describe(
    "The tier of a managed cluster SKU. If not specified, the default is 'Free'. See [AKS Pricing Tier](https://learn.microsoft.com/azure/aks/free-standard-pricing-tiers) for more details. Known values: Premium, Standard, Free.",
  ).nullish(),
});

const ExtendedLocationInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone.",
  ).nullish(),
});

const DelegatedResourceInput: z.ZodType = z.object({
  "resourceId": z.string().describe(
    "The ARM resource id of the delegated resource - internal use only.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the delegated resource - internal use only.",
  ).nullish(),
  "referralResource": z.string().describe(
    "The delegation id of the referral delegation (optional) - internal use only.",
  ).nullish(),
  "location": z.string().describe(
    "The source resource location - internal use only.",
  ).nullish(),
});

const ManagedServiceIdentityUserAssignedIdentitiesValueInput: z.ZodType = z
  .object({});

const ManagedClusterIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of identity used for the managed cluster. For more information see [use managed identities in AKS](https://docs.microsoft.com/azure/aks/use-managed-identity). Known values: SystemAssigned, UserAssigned, None.",
  ).nullish(),
  "delegatedResources": z.record(z.string(), DelegatedResourceInput.nullable())
    .describe(
      "The delegated identity resources assigned to this managed cluster. This can only be set by another Azure Resource Provider, and managed cluster only accept one delegated identity resource. Internal use only.",
    ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentitiesValueInput.nullable(),
  ).describe(
    "The user identity associated with the managed cluster. This identity will be used in control plane. Only one user assigned identity is allowed. The keys must be ARM resource IDs in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const CreationDataCreate: z.ZodType = z.object({
  "sourceResourceId": z.string().nullish(),
});

const UpgradeGateSettingsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const AgentPoolUpgradeSettingsCreate: z.ZodType = z.object({
  "maxSurge": z.string().nullish(),
  "maxUnavailable": z.string().nullish(),
  "maxBlockedNodes": z.string().nullish(),
  "drainTimeoutInMinutes": z.number().int().nullish(),
  "nodeSoakDurationInMinutes": z.number().int().nullish(),
  "undrainableNodeBehavior": z.string().nullish(),
  "upgradeGateSettings": UpgradeGateSettingsCreate.nullish(),
});

const AgentPoolBlueGreenUpgradeSettingsCreate: z.ZodType = z.object({
  "drainBatchSize": z.string().nullish(),
  "drainTimeoutInMinutes": z.number().int().nullish(),
  "batchSoakDurationInMinutes": z.number().int().nullish(),
  "finalSoakDurationInMinutes": z.number().int().nullish(),
});

const PowerStateCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
});

const KubeReservedCreate: z.ZodType = z.object({
  "cpuMillicores": z.number().int().nullish(),
  "memoryMB": z.number().int().nullish(),
});

const HardEvictionThresholdCreate: z.ZodType = z.object({
  "memoryAvailable": z.string().nullish(),
  "nodeFsAvailable": z.string().nullish(),
  "nodeFsInodesFree": z.string().nullish(),
});

const SoftEvictionThresholdCreate: z.ZodType = z.object({
  "memoryAvailable": z.string().nullish(),
  "nodeFsAvailable": z.string().nullish(),
  "nodeFsInodesFree": z.string().nullish(),
});

const SoftEvictionGracePeriodCreate: z.ZodType = z.object({
  "memoryAvailable": z.string().nullish(),
  "nodeFsAvailable": z.string().nullish(),
  "nodeFsInodesFree": z.string().nullish(),
});

const KubeletConfigCreate: z.ZodType = z.object({
  "cpuManagerPolicy": z.string().nullish(),
  "cpuCfsQuota": z.boolean().nullish(),
  "cpuCfsQuotaPeriod": z.string().nullish(),
  "imageGcHighThreshold": z.number().int().nullish(),
  "imageGcLowThreshold": z.number().int().nullish(),
  "topologyManagerPolicy": z.string().nullish(),
  "allowedUnsafeSysctls": z.array(z.string()).nullish(),
  "failSwapOn": z.boolean().nullish(),
  "containerLogMaxSizeMB": z.number().int().nullish(),
  "containerLogMaxFiles": z.number().int().nullish(),
  "podMaxPids": z.number().int().nullish(),
  "seccompDefault": z.string().nullish(),
  "kubeReserved": KubeReservedCreate.nullish(),
  "hardEvictionThreshold": HardEvictionThresholdCreate.nullish(),
  "softEvictionThreshold": SoftEvictionThresholdCreate.nullish(),
  "softEvictionGracePeriod": SoftEvictionGracePeriodCreate.nullish(),
  "evictionMaxPodGracePeriodInSeconds": z.number().int().nullish(),
});

const SysctlConfigCreate: z.ZodType = z.object({
  "netCoreSomaxconn": z.number().int().nullish(),
  "netCoreNetdevMaxBacklog": z.number().int().nullish(),
  "netCoreRmemDefault": z.number().int().nullish(),
  "netCoreRmemMax": z.number().int().nullish(),
  "netCoreWmemDefault": z.number().int().nullish(),
  "netCoreWmemMax": z.number().int().nullish(),
  "netCoreOptmemMax": z.number().int().nullish(),
  "netIpv4TcpMaxSynBacklog": z.number().int().nullish(),
  "netIpv4TcpMaxTwBuckets": z.number().int().nullish(),
  "netIpv4TcpFinTimeout": z.number().int().nullish(),
  "netIpv4TcpKeepaliveTime": z.number().int().nullish(),
  "netIpv4TcpKeepaliveProbes": z.number().int().nullish(),
  "netIpv4TcpkeepaliveIntvl": z.number().int().nullish(),
  "netIpv4TcpTwReuse": z.boolean().nullish(),
  "netIpv4IpLocalPortRange": z.string().nullish(),
  "netIpv4NeighDefaultGcThresh1": z.number().int().nullish(),
  "netIpv4NeighDefaultGcThresh2": z.number().int().nullish(),
  "netIpv4NeighDefaultGcThresh3": z.number().int().nullish(),
  "netNetfilterNfConntrackMax": z.number().int().nullish(),
  "netNetfilterNfConntrackBuckets": z.number().int().nullish(),
  "fsInotifyMaxUserWatches": z.number().int().nullish(),
  "fsFileMax": z.number().int().nullish(),
  "fsAioMaxNr": z.number().int().nullish(),
  "fsNrOpen": z.number().int().nullish(),
  "kernelThreadsMax": z.number().int().nullish(),
  "vmMaxMapCount": z.number().int().nullish(),
  "vmSwappiness": z.number().int().nullish(),
  "vmVfsCachePressure": z.number().int().nullish(),
});

const LinuxOSConfigCreate: z.ZodType = z.object({
  "sysctls": SysctlConfigCreate.nullish(),
  "transparentHugePageEnabled": z.string().nullish(),
  "transparentHugePageDefrag": z.string().nullish(),
  "swapFileSizeMB": z.number().int().nullish(),
});

const IPTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
});

const PortRangeCreate: z.ZodType = z.object({
  "portStart": z.number().int().nullish(),
  "portEnd": z.number().int().nullish(),
  "protocol": z.string().nullish(),
});

const AgentPoolNICPublicIPAddressConfigurationCreate: z.ZodType = z.object({
  "publicIPAddressVersion": z.string().nullish(),
  "ipTags": z.array(IPTagCreate).nullish(),
  "publicIPPrefixID": z.string().nullish(),
});

const AgentPoolNetworkInterfaceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "vnetSubnetId": z.string().nullish(),
  "enableAcceleratedNetworking": z.boolean().nullish(),
  "publicIPAddressConfigurations": z.array(
    AgentPoolNICPublicIPAddressConfigurationCreate,
  ).nullish(),
});

const DRANETProfileCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const AgentPoolNetworkProfileCreate: z.ZodType = z.object({
  "nodePublicIPTags": z.array(IPTagCreate).nullish(),
  "nodePublicIPPrefixIDs": z.array(z.string()).nullish(),
  "allowedHostPorts": z.array(PortRangeCreate).nullish(),
  "applicationSecurityGroups": z.array(z.string()).nullish(),
  "secondaryNetworkInterfaces": z.array(AgentPoolNetworkInterfaceCreate)
    .nullish(),
  "dranet": DRANETProfileCreate.nullish(),
});

const AgentPoolWindowsProfileCreate: z.ZodType = z.object({
  "disableOutboundNat": z.boolean().nullish(),
});

const AgentPoolSecurityProfileCreate: z.ZodType = z.object({
  "enableVTPM": z.boolean().nullish(),
  "enableSecureBoot": z.boolean().nullish(),
  "sshAccess": z.string().nullish(),
});

const NvidiaGPUProfileCreate: z.ZodType = z.object({
  "managementMode": z.string().nullish(),
  "driverMode": z.string().nullish(),
  "migStrategy": z.string().nullish(),
  "migProfiles": z.array(z.string()).nullish(),
});

const GPUProfileCreate: z.ZodType = z.object({
  "driver": z.string().nullish(),
  "driverType": z.string().nullish(),
  "nvidia": NvidiaGPUProfileCreate.nullish(),
});

const AgentPoolGatewayProfileCreate: z.ZodType = z.object({
  "publicIPPrefixSize": z.number().int().nullish(),
});

const AgentPoolArtifactStreamingProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManualScaleProfileCreate: z.ZodType = z.object({
  "size": z.string().nullish(),
  "count": z.number().int().nullish(),
});

const AutoScaleProfileCreate: z.ZodType = z.object({
  "size": z.string().nullish(),
  "minCount": z.number().int().nullish(),
  "maxCount": z.number().int().nullish(),
});

const ScaleProfileCreate: z.ZodType = z.object({
  "manual": z.array(ManualScaleProfileCreate).nullish(),
  "autoscale": z.array(AutoScaleProfileCreate).nullish(),
});

const VirtualMachinesProfileCreate: z.ZodType = z.object({
  "scale": ScaleProfileCreate.nullish(),
});

const VirtualMachineNodesCreate: z.ZodType = z.object({
  "size": z.string().nullish(),
  "count": z.number().int().nullish(),
});

const AgentPoolStatusCreate: z.ZodType = z.object({});

const LocalDNSOverrideCreate: z.ZodType = z.object({
  "queryLogging": z.string().nullish(),
  "protocol": z.string().nullish(),
  "forwardDestination": z.string().nullish(),
  "forwardPolicy": z.string().nullish(),
  "maxConcurrent": z.number().int().nullish(),
  "cacheDurationInSeconds": z.number().int().nullish(),
  "serveStaleDurationInSeconds": z.number().int().nullish(),
  "serveStale": z.string().nullish(),
});

const LocalDNSProfileCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "vnetDNSOverrides": z.record(z.string(), LocalDNSOverrideCreate.nullable())
    .nullish(),
  "kubeDNSOverrides": z.record(z.string(), LocalDNSOverrideCreate.nullable())
    .nullish(),
});

const PreparedImageSpecificationProfileCreate: z.ZodType = z.object({
  "preparedImageSpecificationId": z.string().nullish(),
});

const DisconnectToleranceProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const AgentPoolFlexNodesProfileCreate: z.ZodType = z.object({
  "disconnectTolerance": DisconnectToleranceProfileCreate.nullish(),
});

const ManagedClusterAgentPoolProfileCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "vmSize": z.string().nullish(),
  "osDiskSizeGB": z.number().int().nullish(),
  "osDiskType": z.string().nullish(),
  "kubeletDiskType": z.string().nullish(),
  "workloadRuntime": z.string().nullish(),
  "messageOfTheDay": z.string().nullish(),
  "vnetSubnetID": z.string().nullish(),
  "podSubnetID": z.string().nullish(),
  "podIPAllocationMode": z.string().nullish(),
  "maxPods": z.number().int().nullish(),
  "osType": z.string().nullish(),
  "osSKU": z.string().nullish(),
  "maxCount": z.number().int().nullish(),
  "minCount": z.number().int().nullish(),
  "enableAutoScaling": z.boolean().nullish(),
  "scaleDownMode": z.string().nullish(),
  "type": z.string().nullish(),
  "mode": z.string().nullish(),
  "orchestratorVersion": z.string().nullish(),
  "nodeImageVersion": z.string().nullish(),
  "upgradeStrategy": z.string().nullish(),
  "enableOSDiskFullCaching": z.boolean().nullish(),
  "upgradeSettings": AgentPoolUpgradeSettingsCreate.nullish(),
  "upgradeSettingsBlueGreen": AgentPoolBlueGreenUpgradeSettingsCreate.nullish(),
  "powerState": PowerStateCreate.nullish(),
  "availabilityZones": z.array(z.string()).nullish(),
  "enableNodePublicIP": z.boolean().nullish(),
  "nodePublicIPPrefixID": z.string().nullish(),
  "scaleSetPriority": z.string().nullish(),
  "scaleSetEvictionPolicy": z.string().nullish(),
  "spotMaxPrice": z.number().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "nodeLabels": z.record(z.string(), z.string().nullable()).nullish(),
  "nodeTaints": z.array(z.string()).nullish(),
  "nodeInitializationTaints": z.array(z.string()).nullish(),
  "proximityPlacementGroupID": z.string().nullish(),
  "kubeletConfig": KubeletConfigCreate.nullish(),
  "linuxOSConfig": LinuxOSConfigCreate.nullish(),
  "enableEncryptionAtHost": z.boolean().nullish(),
  "enableUltraSSD": z.boolean().nullish(),
  "enableFIPS": z.boolean().nullish(),
  "gpuInstanceProfile": z.string().nullish(),
  "creationData": CreationDataCreate.nullish(),
  "capacityReservationGroupID": z.string().nullish(),
  "hostGroupID": z.string().nullish(),
  "networkProfile": AgentPoolNetworkProfileCreate.nullish(),
  "windowsProfile": AgentPoolWindowsProfileCreate.nullish(),
  "securityProfile": AgentPoolSecurityProfileCreate.nullish(),
  "gpuProfile": GPUProfileCreate.nullish(),
  "gatewayProfile": AgentPoolGatewayProfileCreate.nullish(),
  "artifactStreamingProfile": AgentPoolArtifactStreamingProfileCreate.nullish(),
  "virtualMachinesProfile": VirtualMachinesProfileCreate.nullish(),
  "virtualMachineNodesStatus": z.array(VirtualMachineNodesCreate).nullish(),
  "status": AgentPoolStatusCreate.nullish(),
  "localDNSProfile": LocalDNSProfileCreate.nullish(),
  "preparedImageSpecificationProfile": PreparedImageSpecificationProfileCreate
    .nullish(),
  "flexNodesProfile": AgentPoolFlexNodesProfileCreate.nullish(),
  "name": z.string().nullish(),
});

const ContainerServiceSshPublicKeyCreate: z.ZodType = z.object({
  "keyData": z.string().nullish(),
});

const ContainerServiceSshConfigurationCreate: z.ZodType = z.object({
  "publicKeys": z.array(ContainerServiceSshPublicKeyCreate).nullish(),
});

const ContainerServiceLinuxProfileCreate: z.ZodType = z.object({
  "adminUsername": z.string().nullish(),
  "ssh": ContainerServiceSshConfigurationCreate.nullish(),
});

const WindowsGmsaProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "dnsServer": z.string().nullish(),
  "rootDomainName": z.string().nullish(),
});

const ManagedClusterWindowsProfileCreate: z.ZodType = z.object({
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "licenseType": z.string().nullish(),
  "enableCSIProxy": z.boolean().nullish(),
  "gmsaProfile": WindowsGmsaProfileCreate.nullish(),
});

const ManagedClusterServicePrincipalProfileCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "secret": z.string().nullish(),
});

const ManagedClusterAddonProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "config": z.record(z.string(), z.string().nullable()).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "clientId": z.string().nullish(),
  "objectId": z.string().nullish(),
});

const ManagedClusterPodIdentityCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "namespace": z.string().nullish(),
  "bindingSelector": z.string().nullish(),
  "identity": UserAssignedIdentityCreate.nullish(),
});

const ManagedClusterPodIdentityExceptionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "namespace": z.string().nullish(),
  "podLabels": z.record(z.string(), z.string().nullable()).nullish(),
});

const ManagedClusterPodIdentityProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "allowNetworkPluginKubenet": z.boolean().nullish(),
  "userAssignedIdentities": z.array(ManagedClusterPodIdentityCreate).nullish(),
  "userAssignedIdentityExceptions": z.array(
    ManagedClusterPodIdentityExceptionCreate,
  ).nullish(),
});

const ManagedClusterOIDCIssuerProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManagedClusterNodeResourceGroupProfileCreate: z.ZodType = z.object({
  "restrictionLevel": z.string().nullish(),
});

const AdvancedNetworkingObservabilityCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const AdvancedNetworkingSecurityTransitEncryptionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const AdvancedNetworkingSecurityCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "advancedNetworkPolicies": z.string().nullish(),
  "transitEncryption": AdvancedNetworkingSecurityTransitEncryptionCreate
    .nullish(),
});

const AdvancedNetworkingPerformanceCreate: z.ZodType = z.object({
  "accelerationMode": z.string().nullish(),
});

const AdvancedNetworkingCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "observability": AdvancedNetworkingObservabilityCreate.nullish(),
  "security": AdvancedNetworkingSecurityCreate.nullish(),
  "performance": AdvancedNetworkingPerformanceCreate.nullish(),
});

const ManagedClusterLoadBalancerProfileManagedOutboundIPsCreate: z.ZodType = z
  .object({
    "count": z.number().int().nullish(),
    "countIPv6": z.number().int().nullish(),
  });

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ManagedClusterLoadBalancerProfileOutboundIPPrefixesCreate: z.ZodType = z
  .object({
    "publicIPPrefixes": z.array(ResourceReferenceCreate).nullish(),
  });

const ManagedClusterLoadBalancerProfileOutboundIPsCreate: z.ZodType = z.object({
  "publicIPs": z.array(ResourceReferenceCreate).nullish(),
});

const ManagedClusterLoadBalancerProfileCreate: z.ZodType = z.object({
  "managedOutboundIPs":
    ManagedClusterLoadBalancerProfileManagedOutboundIPsCreate.nullish(),
  "outboundIPPrefixes":
    ManagedClusterLoadBalancerProfileOutboundIPPrefixesCreate.nullish(),
  "outboundIPs": ManagedClusterLoadBalancerProfileOutboundIPsCreate.nullish(),
  "allocatedOutboundPorts": z.number().int().nullish(),
  "idleTimeoutInMinutes": z.number().int().nullish(),
  "enableMultipleStandardLoadBalancers": z.boolean().nullish(),
  "backendPoolType": z.string().nullish(),
  "clusterServiceLoadBalancerHealthProbeMode": z.string().nullish(),
});

const BastionProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "sku": z.string().nullish(),
  "scaleUnits": z.number().int().nullish(),
  "publicIpAddressId": z.string().nullish(),
});

const CloudShellNetworkProfileCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "relayNamespaceId": z.string().nullish(),
});

const CloudShellStorageProfileCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "storageAccountId": z.string().nullish(),
  "fileShareName": z.string().nullish(),
});

const CloudShellProfileCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "network": CloudShellNetworkProfileCreate.nullish(),
  "storage": CloudShellStorageProfileCreate.nullish(),
});

const ClusterAPIConnectivityProfileCreate: z.ZodType = z.object({
  "bastion": BastionProfileCreate.nullish(),
  "cloudShell": CloudShellProfileCreate.nullish(),
});

const ManagedClusterManagedOutboundIPProfileCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "countIPv6": z.number().int().nullish(),
});

const ManagedClusterNATGatewayProfileCreate: z.ZodType = z.object({
  "sku": z.string().nullish(),
  "managedOutboundIPProfile": ManagedClusterManagedOutboundIPProfileCreate
    .nullish(),
  "outboundIPPrefixes": z.object({
    "publicIPPrefixes": z.array(z.string()).nullish(),
  }).nullish(),
  "outboundIPs": z.object({
    "publicIPs": z.array(z.string()).nullish(),
  }).nullish(),
  "idleTimeoutInMinutes": z.number().int().nullish(),
});

const ManagedClusterStaticEgressGatewayProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ContainerServiceNetworkProfileKubeProxyConfigIpvsConfigCreate: z.ZodType =
  z.object({
    "scheduler": z.string().nullish(),
    "tcpTimeoutSeconds": z.number().int().nullish(),
    "tcpFinTimeoutSeconds": z.number().int().nullish(),
    "udpTimeoutSeconds": z.number().int().nullish(),
  });

const ContainerServiceNetworkProfileKubeProxyConfigCreate: z.ZodType = z.object(
  {
    "enabled": z.boolean().nullish(),
    "mode": z.string().nullish(),
    "ipvsConfig": ContainerServiceNetworkProfileKubeProxyConfigIpvsConfigCreate
      .nullish(),
  },
);

const ContainerServiceNetworkProfileCreate: z.ZodType = z.object({
  "networkPlugin": z.string().nullish(),
  "networkPluginMode": z.string().nullish(),
  "networkPolicy": z.string().nullish(),
  "networkMode": z.string().nullish(),
  "networkDataplane": z.string().nullish(),
  "advancedNetworking": AdvancedNetworkingCreate.nullish(),
  "podCidr": z.string().nullish(),
  "serviceCidr": z.string().nullish(),
  "dnsServiceIP": z.string().nullish(),
  "outboundType": z.string().nullish(),
  "loadBalancerSku": z.string().nullish(),
  "loadBalancerProfile": ManagedClusterLoadBalancerProfileCreate.nullish(),
  "clusterAPIConnectivityProfile": ClusterAPIConnectivityProfileCreate
    .nullish(),
  "natGatewayProfile": ManagedClusterNATGatewayProfileCreate.nullish(),
  "natGatewayId": z.string().nullish(),
  "staticEgressGatewayProfile": ManagedClusterStaticEgressGatewayProfileCreate
    .nullish(),
  "podCidrs": z.array(z.string()).nullish(),
  "serviceCidrs": z.array(z.string()).nullish(),
  "ipFamilies": z.array(z.string()).nullish(),
  "podLinkLocalAccess": z.string().nullish(),
  "kubeProxyConfig": ContainerServiceNetworkProfileKubeProxyConfigCreate
    .nullish(),
});

const ManagedClusterAADProfileCreate: z.ZodType = z.object({
  "managed": z.boolean().nullish(),
  "enableAzureRBAC": z.boolean().nullish(),
  "adminGroupObjectIDs": z.array(z.string()).nullish(),
  "clientAppID": z.string().nullish(),
  "serverAppID": z.string().nullish(),
  "serverAppSecret": z.string().nullish(),
  "tenantID": z.string().nullish(),
});

const ManagedClusterAutoUpgradeProfileCreate: z.ZodType = z.object({
  "upgradeChannel": z.string().nullish(),
  "nodeOSUpgradeChannel": z.string().nullish(),
});

const UpgradeOverrideSettingsCreate: z.ZodType = z.object({
  "forceUpgrade": z.boolean().nullish(),
  "until": z.string().nullish(),
});

const ClusterUpgradeSettingsCreate: z.ZodType = z.object({
  "overrideSettings": UpgradeOverrideSettingsCreate.nullish(),
  "upgradeGateSettings": UpgradeGateSettingsCreate.nullish(),
});

const ManagedClusterPropertiesAutoScalerProfileCreate: z.ZodType = z.object({
  "balance-similar-node-groups": z.string().nullish(),
  "daemonset-eviction-for-empty-nodes": z.boolean().nullish(),
  "daemonset-eviction-for-occupied-nodes": z.boolean().nullish(),
  "ignore-daemonsets-utilization": z.boolean().nullish(),
  "expander": z.string().nullish(),
  "max-empty-bulk-delete": z.string().nullish(),
  "max-graceful-termination-sec": z.string().nullish(),
  "max-node-provision-time": z.string().nullish(),
  "max-total-unready-percentage": z.string().nullish(),
  "new-pod-scale-up-delay": z.string().nullish(),
  "ok-total-unready-count": z.string().nullish(),
  "scan-interval": z.string().nullish(),
  "scale-down-delay-after-add": z.string().nullish(),
  "scale-down-delay-after-delete": z.string().nullish(),
  "scale-down-delay-after-failure": z.string().nullish(),
  "scale-down-unneeded-time": z.string().nullish(),
  "scale-down-unready-time": z.string().nullish(),
  "scale-down-utilization-threshold": z.string().nullish(),
  "skip-nodes-with-local-storage": z.string().nullish(),
  "skip-nodes-with-system-pods": z.string().nullish(),
});

const ManagedClusterAPIServerAccessProfileCreate: z.ZodType = z.object({
  "authorizedIPRanges": z.array(z.string()).nullish(),
  "enablePrivateCluster": z.boolean().nullish(),
  "privateDNSZone": z.string().nullish(),
  "enablePrivateClusterPublicFQDN": z.boolean().nullish(),
  "disableRunCommand": z.boolean().nullish(),
  "enableVnetIntegration": z.boolean().nullish(),
  "subnetId": z.string().nullish(),
});

const PrivateLinkResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "groupId": z.string().nullish(),
  "requiredMembers": z.array(z.string()).nullish(),
});

const ManagedClusterHTTPProxyConfigCreate: z.ZodType = z.object({
  "httpProxy": z.string().nullish(),
  "httpsProxy": z.string().nullish(),
  "noProxy": z.array(z.string()).nullish(),
  "trustedCa": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const ManagedClusterSecurityProfileDefenderSecurityMonitoringCreate: z.ZodType =
  z.object({
    "enabled": z.boolean().nullish(),
  });

const ManagedClusterSecurityProfileDefenderSecurityGatingIdentityCreate:
  z.ZodType = z.object({
    "azureContainerRegistry": z.string().nullish(),
    "identity": UserAssignedIdentityCreate.nullish(),
  });

const ManagedClusterSecurityProfileDefenderSecurityGatingCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "identities": z.array(
      ManagedClusterSecurityProfileDefenderSecurityGatingIdentityCreate,
    ).nullish(),
    "allowSecretAccess": z.boolean().nullish(),
  });

const ManagedClusterSecurityProfileDefenderCreate: z.ZodType = z.object({
  "logAnalyticsWorkspaceResourceId": z.string().nullish(),
  "securityMonitoring":
    ManagedClusterSecurityProfileDefenderSecurityMonitoringCreate.nullish(),
  "securityGating": ManagedClusterSecurityProfileDefenderSecurityGatingCreate
    .nullish(),
});

const AzureKeyVaultKmsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "keyId": z.string().nullish(),
  "keyVaultNetworkAccess": z.string().nullish(),
  "keyVaultResourceId": z.string().nullish(),
});

const KubernetesResourceObjectEncryptionProfileCreate: z.ZodType = z.object({
  "infrastructureEncryption": z.string().nullish(),
});

const ManagedClusterSecurityProfileWorkloadIdentityCreate: z.ZodType = z.object(
  {
    "enabled": z.boolean().nullish(),
  },
);

const ManagedClusterSecurityProfileImageCleanerCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "intervalHours": z.number().int().nullish(),
});

const ManagedClusterSecurityProfileImageIntegrityCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManagedClusterSecurityProfileNodeRestrictionCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ServiceAccountImagePullProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "defaultManagedIdentityId": z.string().nullish(),
});

const ManagedClusterSecurityProfileCreate: z.ZodType = z.object({
  "defender": ManagedClusterSecurityProfileDefenderCreate.nullish(),
  "azureKeyVaultKms": AzureKeyVaultKmsCreate.nullish(),
  "kubernetesResourceObjectEncryptionProfile":
    KubernetesResourceObjectEncryptionProfileCreate.nullish(),
  "workloadIdentity": ManagedClusterSecurityProfileWorkloadIdentityCreate
    .nullish(),
  "imageCleaner": ManagedClusterSecurityProfileImageCleanerCreate.nullish(),
  "imageIntegrity": ManagedClusterSecurityProfileImageIntegrityCreate.nullish(),
  "nodeRestriction": ManagedClusterSecurityProfileNodeRestrictionCreate
    .nullish(),
  "customCATrustCertificates": z.array(z.string()).nullish(),
  "serviceAccountImagePullProfile": ServiceAccountImagePullProfileCreate
    .nullish(),
});

const ManagedClusterStorageProfileDiskCSIDriverQuickAttachDetachCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
  });

const ManagedClusterStorageProfileDiskCSIDriverCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "quickAttachDetach":
    ManagedClusterStorageProfileDiskCSIDriverQuickAttachDetachCreate.nullish(),
});

const ManagedClusterStorageProfileFileCSIDriverCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManagedClusterStorageProfileSnapshotControllerCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
  });

const ManagedClusterStorageProfileBlobCSIDriverCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManagedClusterStorageProfileCreate: z.ZodType = z.object({
  "diskCSIDriver": ManagedClusterStorageProfileDiskCSIDriverCreate.nullish(),
  "fileCSIDriver": ManagedClusterStorageProfileFileCSIDriverCreate.nullish(),
  "snapshotController": ManagedClusterStorageProfileSnapshotControllerCreate
    .nullish(),
  "blobCSIDriver": ManagedClusterStorageProfileBlobCSIDriverCreate.nullish(),
});

const ManagedClusterAppRoutingIstioCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const ManagedClusterWebAppRoutingGatewayAPIImplementationsCreate: z.ZodType = z
  .object({
    "appRoutingIstio": ManagedClusterAppRoutingIstioCreate.nullish(),
  });

const ManagedClusterIngressProfileNginxCreate: z.ZodType = z.object({
  "defaultIngressControllerType": z.string().nullish(),
});

const ManagedClusterIngressDefaultDomainProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManagedClusterIngressProfileWebAppRoutingCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "gatewayAPIImplementations":
    ManagedClusterWebAppRoutingGatewayAPIImplementationsCreate.nullish(),
  "dnsZoneResourceIds": z.array(z.string()).nullish(),
  "nginx": ManagedClusterIngressProfileNginxCreate.nullish(),
  "defaultDomain": ManagedClusterIngressDefaultDomainProfileCreate.nullish(),
});

const ManagedClusterIngressProfileGatewayConfigurationCreate: z.ZodType = z
  .object({
    "installation": z.string().nullish(),
  });

const ManagedClusterIngressProfileApplicationLoadBalancerCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
  });

const ManagedClusterIngressProfileCreate: z.ZodType = z.object({
  "webAppRouting": ManagedClusterIngressProfileWebAppRoutingCreate.nullish(),
  "gatewayAPI": ManagedClusterIngressProfileGatewayConfigurationCreate
    .nullish(),
  "applicationLoadBalancer":
    ManagedClusterIngressProfileApplicationLoadBalancerCreate.nullish(),
});

const ManagedClusterWorkloadAutoScalerProfileKedaCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManagedClusterWorkloadAutoScalerProfileVerticalPodAutoscalerCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "addonAutoscaling": z.string().nullish(),
  });

const ManagedClusterWorkloadAutoScalerProfileCreate: z.ZodType = z.object({
  "keda": ManagedClusterWorkloadAutoScalerProfileKedaCreate.nullish(),
  "verticalPodAutoscaler":
    ManagedClusterWorkloadAutoScalerProfileVerticalPodAutoscalerCreate
      .nullish(),
});

const ManagedClusterAzureMonitorProfileKubeStateMetricsCreate: z.ZodType = z
  .object({
    "metricLabelsAllowlist": z.string().nullish(),
    "metricAnnotationsAllowList": z.string().nullish(),
  });

const ManagedClusterAzureMonitorProfileMetricsControlPlaneCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
  });

const ManagedClusterAzureMonitorProfileMetricsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "kubeStateMetrics": ManagedClusterAzureMonitorProfileKubeStateMetricsCreate
    .nullish(),
  "controlPlane": ManagedClusterAzureMonitorProfileMetricsControlPlaneCreate
    .nullish(),
});

const ManagedClusterAzureMonitorProfileContainerInsightsCreate: z.ZodType = z
  .object({
    "enabled": z.boolean().nullish(),
    "logAnalyticsWorkspaceResourceId": z.string().nullish(),
    "syslogPort": z.number().int().nullish(),
    "disablePrometheusMetricsScraping": z.boolean().nullish(),
    "containerNetworkLogs": z.string().nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoringAutoInstrumentationCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryMetricsCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "httpPort": z.number().int().nullish(),
    "grpcPort": z.number().int().nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryLogsAndTracesCreate:
  z.ZodType = z.object({
    "enabled": z.boolean().nullish(),
    "httpPort": z.number().int().nullish(),
    "grpcPort": z.number().int().nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoringCreate: z.ZodType = z
  .object({
    "autoInstrumentation":
      ManagedClusterAzureMonitorProfileAppMonitoringAutoInstrumentationCreate
        .nullish(),
    "openTelemetryMetrics":
      ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryMetricsCreate
        .nullish(),
    "openTelemetryLogsAndTraces":
      ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryLogsAndTracesCreate
        .nullish(),
  });

const ManagedClusterAzureMonitorProfileCreate: z.ZodType = z.object({
  "metrics": ManagedClusterAzureMonitorProfileMetricsCreate.nullish(),
  "containerInsights": ManagedClusterAzureMonitorProfileContainerInsightsCreate
    .nullish(),
  "appMonitoring": ManagedClusterAzureMonitorProfileAppMonitoringCreate
    .nullish(),
});

const IstioIngressGatewayCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const IstioEgressGatewayCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "name": z.string().nullish(),
  "namespace": z.string().nullish(),
  "gatewayConfigurationName": z.string().nullish(),
});

const IstioComponentsCreate: z.ZodType = z.object({
  "ingressGateways": z.array(IstioIngressGatewayCreate).nullish(),
  "egressGateways": z.array(IstioEgressGatewayCreate).nullish(),
  "proxyRedirectionMechanism": z.string().nullish(),
});

const IstioPluginCertificateAuthorityCreate: z.ZodType = z.object({
  "keyVaultId": z.string().nullish(),
  "certObjectName": z.string().nullish(),
  "keyObjectName": z.string().nullish(),
  "rootCertObjectName": z.string().nullish(),
  "certChainObjectName": z.string().nullish(),
});

const IstioCertificateAuthorityCreate: z.ZodType = z.object({
  "plugin": IstioPluginCertificateAuthorityCreate.nullish(),
});

const IstioServiceMeshCreate: z.ZodType = z.object({
  "components": IstioComponentsCreate.nullish(),
  "certificateAuthority": IstioCertificateAuthorityCreate.nullish(),
  "revisions": z.array(z.string()).nullish(),
});

const ServiceMeshProfileCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "istio": IstioServiceMeshCreate.nullish(),
});

const ManagedClusterCostAnalysisCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManagedClusterMetricsProfileCreate: z.ZodType = z.object({
  "costAnalysis": ManagedClusterCostAnalysisCreate.nullish(),
});

const ManagedClusterNodeProvisioningProfileCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "defaultNodePools": z.string().nullish(),
});

const ManagedClusterBootstrapProfileCreate: z.ZodType = z.object({
  "artifactSource": z.string().nullish(),
  "containerRegistryId": z.string().nullish(),
});

const ManagedClusterAIToolchainOperatorProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManagedClusterAgentSandboxProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ManagedClusterPodSnapshotProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const SchedulerInstanceProfileCreate: z.ZodType = z.object({
  "schedulerConfigMode": z.string().nullish(),
});

const SchedulerProfileCreate: z.ZodType = z.object({
  "upstream": SchedulerInstanceProfileCreate.nullish(),
});

const ManagedClusterHostedSystemProfileCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "systemNodeSubnetID": z.string().nullish(),
  "nodeSubnetID": z.string().nullish(),
});

const ManagedClusterHealthMonitorProfileCreate: z.ZodType = z.object({
  "enableContinuousControlPlaneAndAddonMonitor": z.boolean().nullish(),
  "enableOnDemandMonitor": z.boolean().nullish(),
});

const ManagedClusterControlPlaneScalingProfileCreate: z.ZodType = z.object({
  "scalingSize": z.string().nullish(),
});

const NodeDisruptionProfileCreate: z.ZodType = z.object({
  "nodeDisruptionPolicy": z.string().nullish(),
});

const ManagedClusterStatusCreate: z.ZodType = z.object({});

const ManagedClusterPropertiesCreate: z.ZodType = z.object({
  "creationData": CreationDataCreate.nullish(),
  "kubernetesVersion": z.string().nullish(),
  "dnsPrefix": z.string().nullish(),
  "fqdnSubdomain": z.string().nullish(),
  "agentPoolProfiles": z.array(ManagedClusterAgentPoolProfileCreate).nullish(),
  "linuxProfile": ContainerServiceLinuxProfileCreate.nullish(),
  "windowsProfile": ManagedClusterWindowsProfileCreate.nullish(),
  "servicePrincipalProfile": ManagedClusterServicePrincipalProfileCreate
    .nullish(),
  "addonProfiles": z.record(
    z.string(),
    ManagedClusterAddonProfileCreate.nullable(),
  ).nullish(),
  "podIdentityProfile": ManagedClusterPodIdentityProfileCreate.nullish(),
  "oidcIssuerProfile": ManagedClusterOIDCIssuerProfileCreate.nullish(),
  "nodeResourceGroup": z.string().nullish(),
  "nodeResourceGroupProfile": ManagedClusterNodeResourceGroupProfileCreate
    .nullish(),
  "enableRBAC": z.boolean().nullish(),
  "supportPlan": z.string().nullish(),
  "enableFIPS": z.boolean().nullish(),
  "enableNodeHardening": z.boolean().nullish(),
  "enableNamespaceResources": z.boolean().nullish(),
  "networkProfile": ContainerServiceNetworkProfileCreate.nullish(),
  "aadProfile": ManagedClusterAADProfileCreate.nullish(),
  "autoUpgradeProfile": ManagedClusterAutoUpgradeProfileCreate.nullish(),
  "upgradeSettings": ClusterUpgradeSettingsCreate.nullish(),
  "autoScalerProfile": ManagedClusterPropertiesAutoScalerProfileCreate
    .nullish(),
  "apiServerAccessProfile": ManagedClusterAPIServerAccessProfileCreate
    .nullish(),
  "diskEncryptionSetID": z.string().nullish(),
  "identityProfile": z.record(z.string(), UserAssignedIdentityCreate.nullable())
    .nullish(),
  "privateLinkResources": z.array(PrivateLinkResourceCreate).nullish(),
  "disableLocalAccounts": z.boolean().nullish(),
  "httpProxyConfig": ManagedClusterHTTPProxyConfigCreate.nullish(),
  "securityProfile": ManagedClusterSecurityProfileCreate.nullish(),
  "storageProfile": ManagedClusterStorageProfileCreate.nullish(),
  "ingressProfile": ManagedClusterIngressProfileCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "workloadAutoScalerProfile": ManagedClusterWorkloadAutoScalerProfileCreate
    .nullish(),
  "azureMonitorProfile": ManagedClusterAzureMonitorProfileCreate.nullish(),
  "serviceMeshProfile": ServiceMeshProfileCreate.nullish(),
  "metricsProfile": ManagedClusterMetricsProfileCreate.nullish(),
  "nodeProvisioningProfile": ManagedClusterNodeProvisioningProfileCreate
    .nullish(),
  "bootstrapProfile": ManagedClusterBootstrapProfileCreate.nullish(),
  "aiToolchainOperatorProfile": ManagedClusterAIToolchainOperatorProfileCreate
    .nullish(),
  "agentSandboxProfile": ManagedClusterAgentSandboxProfileCreate.nullish(),
  "podSnapshotProfile": ManagedClusterPodSnapshotProfileCreate.nullish(),
  "schedulerProfile": SchedulerProfileCreate.nullish(),
  "hostedSystemProfile": ManagedClusterHostedSystemProfileCreate.nullish(),
  "healthMonitorProfile": ManagedClusterHealthMonitorProfileCreate.nullish(),
  "controlPlaneScalingProfile": ManagedClusterControlPlaneScalingProfileCreate
    .nullish(),
  "nodeDisruptionProfile": NodeDisruptionProfileCreate.nullish(),
  "status": ManagedClusterStatusCreate.nullish(),
});

const ManagedClusterSKUCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const DelegatedResourceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "tenantId": z.string().nullish(),
  "referralResource": z.string().nullish(),
  "location": z.string().nullish(),
});

const ManagedServiceIdentityUserAssignedIdentitiesValueCreate: z.ZodType = z
  .object({});

const ManagedClusterIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "delegatedResources": z.record(z.string(), DelegatedResourceCreate.nullable())
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentitiesValueCreate.nullable(),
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

const PowerState: z.ZodType = z.looseObject({
  "code": z.string().describe("Tells whether the cluster is Running or Stopped")
    .nullish(),
});

const CreationData: z.ZodType = z.looseObject({
  "sourceResourceId": z.string().describe(
    "This is the ARM ID of the source object to be used to create the target object.",
  ).nullish(),
});

const UpgradeGateSettings: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether upgrade gating is enabled. Defaults to `false` when unset, except on a newly created agent pool in a cluster where upgrade gating is enabled, which defaults to `true`. When `true`, upgrade-gated health checks are enabled for upgrades in the corresponding scope. Setting this to `true` at the cluster scope enables gating for the entire cluster, including all agent pool upgrades. When the cluster scope is unset or `false`, an agent pool can opt in independently by setting this to `true`. When the cluster scope is `true`, an agent pool cannot set this to `false`. Force upgrade (`overrideSettings.forceUpgrade`) overrides the gate: while the override window is active, the upgrade skips health signal validation and proceeds.",
  ).nullish(),
});

const AgentPoolUpgradeSettings: z.ZodType = z.looseObject({
  "maxSurge": z.string().describe(
    "The maximum number or percentage of nodes that are surged during upgrade. This can either be set to an integer (e.g. '5') or a percentage (e.g. '50%'). If a percentage is specified, it is the percentage of the total agent pool size at the time of the upgrade. For percentages, fractional nodes are rounded up. If not specified, the default is 10%. For more information, including best practices, see: https://learn.microsoft.com/en-us/azure/aks/upgrade-cluster",
  ).nullish(),
  "maxUnavailable": z.string().describe(
    "The maximum number or percentage of nodes that can be simultaneously unavailable during upgrade. This can either be set to an integer (e.g. '1') or a percentage (e.g. '5%'). If a percentage is specified, it is the percentage of the total agent pool size at the time of the upgrade. For percentages, fractional nodes are rounded up. If not specified, the default is 0. For more information, including best practices, see: https://learn.microsoft.com/en-us/azure/aks/upgrade-cluster",
  ).nullish(),
  "maxBlockedNodes": z.string().describe(
    "The maximum number or percentage of extra nodes that are allowed to be blocked in the agent pool during an upgrade when undrainable node behavior is Cordon. This can either be set to an integer (e.g. '5') or a percentage (e.g. '50%'). If a percentage is specified, it is the percentage of the total agent pool size at the time of the upgrade. For percentages, fractional nodes are rounded up. If not specified, the default is maxSurge. This must always be greater than or equal to maxSurge. For more information, including best practices, see: https://learn.microsoft.com/en-us/azure/aks/upgrade-cluster",
  ).nullish(),
  "drainTimeoutInMinutes": z.number().int().describe(
    "The drain timeout for a node. The amount of time (in minutes) to wait on eviction of pods and graceful termination per node. This eviction wait time honors waiting on pod disruption budgets. If this time is exceeded, the upgrade fails. If not specified, the default is 30 minutes.",
  ).nullish(),
  "nodeSoakDurationInMinutes": z.number().int().describe(
    "The soak duration for a node. The amount of time (in minutes) to wait after draining a node and before reimaging it and moving on to next node. If not specified, the default is 0 minutes.",
  ).nullish(),
  "undrainableNodeBehavior": z.string().describe(
    "Defines the behavior for undrainable nodes during upgrade. The most common cause of undrainable nodes is Pod Disruption Budgets (PDBs), but other issues, such as pod termination grace period is exceeding the remaining per-node drain timeout or pod is still being in a running state, can also cause undrainable nodes.",
  ).nullish(),
  "upgradeGateSettings": UpgradeGateSettings.describe(
    "Settings for upgrade gating on upgrades of this agent pool. Health signals are `HealthSignal` custom resources published by monitoring components running in the cluster. When the cluster-level `enabled` is unset or `false`, this agent pool can opt in independently. When the cluster-level `enabled` is `true`, gating is inherited and setting this agent pool's `enabled` to `false` is rejected; an omitted value on a newly created agent pool is defaulted to `true`.",
  ).nullish(),
});

const AgentPoolBlueGreenUpgradeSettings: z.ZodType = z.looseObject({
  "drainBatchSize": z.string().describe(
    "The number or percentage of nodes to drain in batch during blue-green upgrade. Must be a non-zero number. This can either be set to an integer (e.g. '5') or a percentage (e.g. '50%'). If a percentage is specified, it is the percentage of the total number of blue nodes of the initial upgrade operation. For percentages, fractional nodes are rounded up. If not specified, the default is 10%. For more information, including best practices, see: https://learn.microsoft.com/en-us/azure/aks/upgrade-cluster",
  ).nullish(),
  "drainTimeoutInMinutes": z.number().int().describe(
    "The drain timeout for a node, i.e., the amount of time (in minutes) to wait on eviction of pods and graceful termination per node. This eviction wait time honors waiting on pod disruption budgets. If this time is exceeded, the upgrade fails. If not specified, the default is 30 minutes.",
  ).nullish(),
  "batchSoakDurationInMinutes": z.number().int().describe(
    "The soak duration after draining a batch of nodes, i.e., the amount of time (in minutes) to wait after draining a batch of nodes before moving on the next batch. If not specified, the default is 15 minutes.",
  ).nullish(),
  "finalSoakDurationInMinutes": z.number().int().describe(
    "The soak duration for a node pool, i.e., the amount of time (in minutes) to wait after all old nodes are drained before we remove the old nodes. If not specified, the default is 60 minutes. Only applicable for blue-green upgrade strategy.",
  ).nullish(),
});

const KubeReserved: z.ZodType = z.looseObject({
  "cpuMillicores": z.number().int().describe(
    "The amount of CPU reserved for Kubernetes system daemons, in millicores. Must be greater than or equal to 140. For example, a value of 200 means 200m (0.2 CPU cores).",
  ).nullish(),
  "memoryMB": z.number().int().describe(
    "The amount of memory reserved for Kubernetes system daemons, in MiB. Must be greater than or equal to 750.",
  ).nullish(),
});

const HardEvictionThreshold: z.ZodType = z.looseObject({
  "memoryAvailable": z.string().describe(
    "The threshold for available memory below which pod eviction is triggered. Accepts absolute values (e.g. '500Mi') or percentage values (e.g. '5%'). Absolute values must be greater than or equal to 100Mi. Percentage values must be greater than or equal to 2%.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The threshold for available node filesystem space below which pod eviction is triggered. Accepts absolute values (e.g. '1Gi') or percentage values (e.g. '10%'). Must be greater than or equal to the system default of 10%.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The threshold for available inodes on the node filesystem below which pod eviction is triggered. Accepts absolute inode counts (e.g. '100000') or percentage values (e.g. '5%'). Percentage values must be greater than or equal to the system default of 5%.",
  ).nullish(),
});

const SoftEvictionThreshold: z.ZodType = z.looseObject({
  "memoryAvailable": z.string().describe(
    "The threshold for available memory below which soft pod eviction is triggered. Accepts absolute values (e.g. '500Mi') or percentage values (e.g. '5%'). Absolute minimum is 100Mi; percentage minimum is 2%. Default uses a capacity-based step ladder: 500Mi for nodes with <=8GiB, 750Mi for 16GiB, and 1024Mi (1Gi) for >=32GiB. Must also be greater than the effective hardEvictionThreshold.memoryAvailable.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The threshold for available node filesystem space below which soft pod eviction is triggered. Accepts absolute values (e.g. '1Gi') or percentage values (e.g. '10%'). Default is '12%'. Must be greater than or equal to 10% and greater than the effective hardEvictionThreshold.nodeFsAvailable.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The threshold for available inodes on the node filesystem below which soft pod eviction is triggered. Accepts absolute inode counts (e.g. '100000') or percentage values (e.g. '5%'). Default is '7%'. Percentage values must be greater than or equal to 5% and greater than the effective hardEvictionThreshold.nodeFsInodesFree.",
  ).nullish(),
});

const SoftEvictionGracePeriod: z.ZodType = z.looseObject({
  "memoryAvailable": z.string().describe(
    "The grace period for the memoryAvailable soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '30s'.",
  ).nullish(),
  "nodeFsAvailable": z.string().describe(
    "The grace period for the nodeFsAvailable soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '2m'.",
  ).nullish(),
  "nodeFsInodesFree": z.string().describe(
    "The grace period for the nodeFsInodesFree soft eviction signal, expressed as a Go-style duration string (e.g. '30s', '1m30s'). Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Must be greater than or equal to '30s'. Default is '2m'.",
  ).nullish(),
});

const KubeletConfig: z.ZodType = z.looseObject({
  "cpuManagerPolicy": z.string().describe(
    "The CPU Manager policy to use. The default is 'none'. See [Kubernetes CPU management policies](https://kubernetes.io/docs/tasks/administer-cluster/cpu-management-policies/#cpu-management-policies) for more information. Allowed values are 'none' and 'static'.",
  ).nullish(),
  "cpuCfsQuota": z.boolean().describe(
    "If CPU CFS quota enforcement is enabled for containers that specify CPU limits. The default is true.",
  ).nullish(),
  "cpuCfsQuotaPeriod": z.string().describe(
    "The CPU CFS quota period value. The default is '100ms.' Valid values are a sequence of decimal numbers with an optional fraction and a unit suffix. For example: '300ms', '2h45m'. Supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'.",
  ).nullish(),
  "imageGcHighThreshold": z.number().int().describe(
    "The percent of disk usage after which image garbage collection is always run. To disable image garbage collection, set to 100. The default is 85%",
  ).nullish(),
  "imageGcLowThreshold": z.number().int().describe(
    "The percent of disk usage before which image garbage collection is never run. This cannot be set higher than imageGcHighThreshold. The default is 80%",
  ).nullish(),
  "topologyManagerPolicy": z.string().describe(
    "The Topology Manager policy to use. For more information see [Kubernetes Topology Manager](https://kubernetes.io/docs/tasks/administer-cluster/topology-manager). The default is 'none'. Allowed values are 'none', 'best-effort', 'restricted', and 'single-numa-node'.",
  ).nullish(),
  "allowedUnsafeSysctls": z.array(z.string()).describe(
    "Allowed list of unsafe sysctls or unsafe sysctl patterns (ending in `*`).",
  ).nullish(),
  "failSwapOn": z.boolean().describe(
    "If set to true it will make the Kubelet fail to start if swap is enabled on the node.",
  ).nullish(),
  "containerLogMaxSizeMB": z.number().int().describe(
    "The maximum size (e.g. 10Mi) of container log file before it is rotated.",
  ).nullish(),
  "containerLogMaxFiles": z.number().int().describe(
    "The maximum number of container log files that can be present for a container. The number must be ≥ 2.",
  ).nullish(),
  "podMaxPids": z.number().int().describe(
    "The maximum number of processes per pod.",
  ).nullish(),
  "seccompDefault": z.string().describe(
    "Specifies the default seccomp profile applied to all workloads. If not specified, 'Unconfined' will be used by default.",
  ).nullish(),
  "kubeReserved": KubeReserved.describe(
    "Kube-reserved values for kubelet. When a value is not set, the system-computed default based on VM size is used. See [AKS node resource reservations](https://aka.ms/aks/nodereservations) for details on computed defaults. Only applicable for Linux nodepools.",
  ).nullish(),
  "hardEvictionThreshold": HardEvictionThreshold.describe(
    "Hard eviction thresholds for kubelet. When a threshold is not set, the system default is used. See [AKS node resource reservations](https://aka.ms/aks/nodereservations) for details on computed defaults. Only applicable for Linux nodepools.",
  ).nullish(),
  "softEvictionThreshold": SoftEvictionThreshold.describe(
    "Soft eviction thresholds for kubelet. When crossed, pods are evicted after the paired softEvictionGracePeriod. System defaults apply when the cluster's `enableNodeHardening` property is true; otherwise no soft eviction is configured. For each signal (memoryAvailable, nodeFsAvailable, nodeFsInodesFree), the entries in softEvictionThreshold and softEvictionGracePeriod must be in the same state: both omitted (default), both non-empty (override), or both empty strings (opt that signal out). Only applicable for Linux nodepools. See https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/#soft-eviction-thresholds.",
  ).nullish(),
  "softEvictionGracePeriod": SoftEvictionGracePeriod.describe(
    "Grace periods for soft eviction signals — how long a threshold must be held before pod eviction. Same defaulting and pairing rules as softEvictionThreshold. Values are Go-style duration strings (e.g. '1m30s'); supported units are 'ns', 'us', 'ms', 's', 'm', and 'h'. Only applicable for Linux nodepools.",
  ).nullish(),
  "evictionMaxPodGracePeriodInSeconds": z.number().int().describe(
    "Maximum grace period, in seconds, for pods to terminate during a soft eviction; caps the pod's terminationGracePeriodSeconds. Default is 60, applied when the cluster's `enableNodeHardening` property is true. Only applicable for Linux nodepools.",
  ).nullish(),
});

const SysctlConfig: z.ZodType = z.looseObject({
  "netCoreSomaxconn": z.number().int().describe(
    "Sysctl setting net.core.somaxconn.",
  ).nullish(),
  "netCoreNetdevMaxBacklog": z.number().int().describe(
    "Sysctl setting net.core.netdev_max_backlog.",
  ).nullish(),
  "netCoreRmemDefault": z.number().int().describe(
    "Sysctl setting net.core.rmem_default.",
  ).nullish(),
  "netCoreRmemMax": z.number().int().describe(
    "Sysctl setting net.core.rmem_max.",
  ).nullish(),
  "netCoreWmemDefault": z.number().int().describe(
    "Sysctl setting net.core.wmem_default.",
  ).nullish(),
  "netCoreWmemMax": z.number().int().describe(
    "Sysctl setting net.core.wmem_max.",
  ).nullish(),
  "netCoreOptmemMax": z.number().int().describe(
    "Sysctl setting net.core.optmem_max.",
  ).nullish(),
  "netIpv4TcpMaxSynBacklog": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_max_syn_backlog.",
  ).nullish(),
  "netIpv4TcpMaxTwBuckets": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_max_tw_buckets.",
  ).nullish(),
  "netIpv4TcpFinTimeout": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_fin_timeout.",
  ).nullish(),
  "netIpv4TcpKeepaliveTime": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_time.",
  ).nullish(),
  "netIpv4TcpKeepaliveProbes": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_probes.",
  ).nullish(),
  "netIpv4TcpkeepaliveIntvl": z.number().int().describe(
    "Sysctl setting net.ipv4.tcp_keepalive_intvl.",
  ).nullish(),
  "netIpv4TcpTwReuse": z.boolean().describe(
    "Sysctl setting net.ipv4.tcp_tw_reuse.",
  ).nullish(),
  "netIpv4IpLocalPortRange": z.string().describe(
    "Sysctl setting net.ipv4.ip_local_port_range.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh1": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh1.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh2": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh2.",
  ).nullish(),
  "netIpv4NeighDefaultGcThresh3": z.number().int().describe(
    "Sysctl setting net.ipv4.neigh.default.gc_thresh3.",
  ).nullish(),
  "netNetfilterNfConntrackMax": z.number().int().describe(
    "Sysctl setting net.netfilter.nf_conntrack_max.",
  ).nullish(),
  "netNetfilterNfConntrackBuckets": z.number().int().describe(
    "Sysctl setting net.netfilter.nf_conntrack_buckets.",
  ).nullish(),
  "fsInotifyMaxUserWatches": z.number().int().describe(
    "Sysctl setting fs.inotify.max_user_watches.",
  ).nullish(),
  "fsFileMax": z.number().int().describe("Sysctl setting fs.file-max.")
    .nullish(),
  "fsAioMaxNr": z.number().int().describe("Sysctl setting fs.aio-max-nr.")
    .nullish(),
  "fsNrOpen": z.number().int().describe("Sysctl setting fs.nr_open.").nullish(),
  "kernelThreadsMax": z.number().int().describe(
    "Sysctl setting kernel.threads-max.",
  ).nullish(),
  "vmMaxMapCount": z.number().int().describe("Sysctl setting vm.max_map_count.")
    .nullish(),
  "vmSwappiness": z.number().int().describe("Sysctl setting vm.swappiness.")
    .nullish(),
  "vmVfsCachePressure": z.number().int().describe(
    "Sysctl setting vm.vfs_cache_pressure.",
  ).nullish(),
});

const LinuxOSConfig: z.ZodType = z.looseObject({
  "sysctls": SysctlConfig.describe("Sysctl settings for Linux agent nodes.")
    .nullish(),
  "transparentHugePageEnabled": z.string().describe(
    "Whether transparent hugepages are enabled. Valid values are 'always', 'madvise', and 'never'. The default is 'always'. For more information see [Transparent Hugepages](https://www.kernel.org/doc/html/latest/admin-guide/mm/transhuge.html#admin-guide-transhuge).",
  ).nullish(),
  "transparentHugePageDefrag": z.string().describe(
    "Whether the kernel should make aggressive use of memory compaction to make more hugepages available. Valid values are 'always', 'defer', 'defer+madvise', 'madvise' and 'never'. The default is 'madvise'. For more information see [Transparent Hugepages](https://www.kernel.org/doc/html/latest/admin-guide/mm/transhuge.html#admin-guide-transhuge).",
  ).nullish(),
  "swapFileSizeMB": z.number().int().describe(
    "The size in MB of a swap file that will be created on each node.",
  ).nullish(),
});

const IPTag: z.ZodType = z.looseObject({
  "ipTagType": z.string().describe(
    "The IP tag type. Example: RoutingPreference.",
  ).nullish(),
  "tag": z.string().describe(
    "The value of the IP tag associated with the public IP. Example: Internet.",
  ).nullish(),
});

const PortRange: z.ZodType = z.looseObject({
  "portStart": z.number().int().describe(
    "The minimum port that is included in the range. It should be ranged from 1 to 65535, and be less than or equal to portEnd.",
  ).nullish(),
  "portEnd": z.number().int().describe(
    "The maximum port that is included in the range. It should be ranged from 1 to 65535, and be greater than or equal to portStart.",
  ).nullish(),
  "protocol": z.string().describe("The network protocol of the port.")
    .nullish(),
});

const AgentPoolNICPublicIPAddressConfiguration: z.ZodType = z.looseObject({
  "publicIPAddressVersion": z.string().describe(
    "Address family of this public IP configuration. IPv4 is required on the NIC; an additional IPv6 configuration requires a dual-stack cluster and secondary subnet. Each family may appear at most once.",
  ).nullish(),
  "ipTags": z.array(IPTag).describe(
    "IP tags supported for the address family of this public IP configuration. Each tag's `ipTagType` must be `FirstPartyUsage`, `NetworkDomain`, or `RoutingPreference`. RoutingPreference=Internet is supported only for IPv4. No configuration on the same NIC may use a public IP prefix when tags are specified.",
  ).nullish(),
  "publicIPPrefixID": z.string().describe(
    "The resource ID of a public IP prefix with the same address family as this configuration. An IPv6 prefix requires an IPv4 prefix on the same NIC. No configuration on that NIC may use IP tags when a prefix is specified.",
  ).nullish(),
});

const AgentPoolNetworkInterface: z.ZodType = z.looseObject({
  "type": z.string().describe("Type of NIC to be provisioned on the VM.")
    .nullish(),
  "vnetSubnetId": z.string().describe(
    'The resource ID of the subnet which will be attached to the secondary network interface. Required when `type` is `Standard`; must be an empty string (`""`) or omitted when `type` is `Dynamic`.',
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Whether accelerated networking is enabled on this secondary NIC. If omitted, this defaults to true only when the agent pool VM SKU supports accelerated networking. Validation will fail if it is enabled on an unsupported SKU or NIC configuration.",
  ).nullish(),
  "publicIPAddressConfigurations": z.array(
    AgentPoolNICPublicIPAddressConfiguration,
  ).describe(
    "Public IP configurations for a Standard secondary NIC on a VirtualMachineScaleSets pool. Specify IPv4 alone, or IPv4 and IPv6 in either order. IPv6 requires a dual-stack cluster and secondary subnet. AKS Automatic and node auto-provisioning are unsupported. Configurations are immutable after creation. If omitted on creation, no public IP is provisioned. Older APIs expose IPv4 only; unchanged GET/PUT round trips preserve the full stored configuration. For more information, see https://aka.ms/aks/multi-nic",
  ).nullish(),
});

const DRANETProfile: z.ZodType = z.looseObject({
  "mode": z.string().describe("The DRANET mode for the agent pool.").nullish(),
});

const AgentPoolNetworkProfile: z.ZodType = z.looseObject({
  "nodePublicIPTags": z.array(IPTag).describe(
    "IPTags of instance-level public IPs.",
  ).nullish(),
  "nodePublicIPPrefixIDs": z.array(z.string()).describe(
    "The resource IDs of public IP prefixes for node public IPs. At most one IPv4 and one IPv6 prefix may be specified. Order does not matter; the RP determines IP version from the referenced resource's publicIPAddressVersion. Requires enableNodePublicIP to be true on the agent pool. Mutually exclusive with the top-level nodePublicIPPrefixID property. Immutable after node pool creation. To change prefixes, delete and recreate the node pool. For more information, see https://aka.ms/aks/ipv6-ilpip",
  ).nullish(),
  "allowedHostPorts": z.array(PortRange).describe(
    "The port ranges that are allowed to access. The specified ranges are allowed to overlap.",
  ).nullish(),
  "applicationSecurityGroups": z.array(z.string()).describe(
    "The IDs of the application security groups which agent pool will associate when created.",
  ).nullish(),
  "secondaryNetworkInterfaces": z.array(AgentPoolNetworkInterface).describe(
    "Secondary network interface configurations for each VM in the agent pool. Each entry is a template: one physical NIC per entry is provisioned on every VM instance. These interfaces are created at agent pool creation time and are immutable. The length of the list must be less than the NIC capacity minus 1 for the VM size of the agent pool (AKS manages the primary NIC). For example, a Standard_D8a_v4 VM supports up to 4 NICs, so the maximum number of secondary interfaces allowed is 3. For mixed-SKU VM pools the effective capacity is the minimum across all SKUs: count(secondaryNetworkInterfaces) + 1 <= min(maxNICs). For more information, see https://aka.ms/aks/multi-nic",
  ).nullish(),
  "dranet": DRANETProfile.describe("DRANET settings of an agent pool.")
    .nullish(),
});

const AgentPoolWindowsProfile: z.ZodType = z.looseObject({
  "disableOutboundNat": z.boolean().describe(
    "Whether to disable OutboundNAT in windows nodes. The default value is false. Outbound NAT can only be disabled if the cluster outboundType is NAT Gateway and the Windows agent pool does not have node public IP enabled.",
  ).nullish(),
});

const AgentPoolSecurityProfile: z.ZodType = z.looseObject({
  "enableVTPM": z.boolean().describe(
    "vTPM is a Trusted Launch feature for configuring a dedicated secure vault for keys and measurements held locally on the node. For more details, see aka.ms/aks/trustedlaunch. If not specified, the default is false.",
  ).nullish(),
  "enableSecureBoot": z.boolean().describe(
    "Secure Boot is a feature of Trusted Launch which ensures that only signed operating systems and drivers can boot. For more details, see aka.ms/aks/trustedlaunch.  If not specified, the default is false.",
  ).nullish(),
  "sshAccess": z.string().describe("SSH access method of an agent pool.")
    .nullish(),
});

const NvidiaGPUProfile: z.ZodType = z.looseObject({
  "managementMode": z.string().describe(
    "The Managed GPU experience installs additional components, such as the Data Center GPU Manager (DCGM) metrics for monitoring, on top of the GPU driver for you. For more details of what is installed, check out aka.ms/aks/managed-gpu.",
  ).nullish(),
  "driverMode": z.string().describe(
    "NVIDIA GPU resource allocation mode. DevicePlugin installs the NVIDIA\nKubernetes device plugin. DRA installs the NVIDIA DRA driver.",
  ).nullish(),
  "migStrategy": z.string().describe(
    "Sets the MIG (Multi-Instance GPU) strategy that will be used for managed MIG support. For more information about the different strategies, visit aka.ms/aks/managed-gpu. When not specified, the default is None.",
  ).nullish(),
  "migProfiles": z.array(z.string()).describe(
    "The ordered list of MIG (Multi-Instance GPU) partition profiles to assign to each supported NVIDIA GPU. When `migStrategy` is `Single`, exactly one profile must be specified. When `migStrategy` is `Mixed`, one or more profiles may be specified and the combination is validated against the supported MIG geometry for the agent pool's GPU VM size. The same value may appear more than once to request multiple partitions of that size. This field is mutually exclusive with the top-level `gpuInstanceProfile` property. For more information, see https://aka.ms/aks/managed-gpu.",
  ).nullish(),
});

const GPUProfile: z.ZodType = z.looseObject({
  "driver": z.string().describe(
    "Whether to install GPU drivers. When it's not specified, default is Install.",
  ).nullish(),
  "driverType": z.string().describe(
    "Specify the type of GPU driver to install when creating Windows agent pools. If not provided, AKS selects the driver based on system compatibility. This cannot be changed once the AgentPool has been created. This cannot be set on Linux AgentPools. For Linux AgentPools, the driver is selected based on system compatibility.",
  ).nullish(),
  "nvidia": NvidiaGPUProfile.describe("NVIDIA-specific GPU settings.")
    .nullish(),
});

const AgentPoolGatewayProfile: z.ZodType = z.looseObject({
  "publicIPPrefixSize": z.number().int().describe(
    "The Gateway agent pool associates one public IPPrefix for each static egress gateway to provide public egress. The size of Public IPPrefix should be selected by the user. Each node in the agent pool is assigned with one IP from the IPPrefix. The IPPrefix size thus serves as a cap on the size of the Gateway agent pool. Due to Azure public IPPrefix size limitation, the valid value range is [28, 31] (/31 = 2 nodes/IPs, /30 = 4 nodes/IPs, /29 = 8 nodes/IPs, /28 = 16 nodes/IPs). The default value is 31.",
  ).nullish(),
});

const AgentPoolArtifactStreamingProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Artifact streaming speeds up the cold-start of containers on a node through on-demand image loading. To use this feature, container images must also enable artifact streaming on ACR. If not specified, the default is false.",
  ).nullish(),
});

const ManualScaleProfile: z.ZodType = z.looseObject({
  "size": z.string().describe(
    "VM size that AKS will use when creating and scaling e.g. 'Standard_E4s_v3', 'Standard_E16s_v3' or 'Standard_D16s_v5'.",
  ).nullish(),
  "count": z.number().int().describe("Number of nodes.").nullish(),
});

const AutoScaleProfile: z.ZodType = z.looseObject({
  "size": z.string().describe(
    "VM size that AKS will use when creating and scaling e.g. 'Standard_E4s_v3', 'Standard_E16s_v3' or 'Standard_D16s_v5'.",
  ).nullish(),
  "minCount": z.number().int().describe(
    "The minimum number of nodes of the specified sizes.",
  ).nullish(),
  "maxCount": z.number().int().describe(
    "The maximum number of nodes of the specified sizes.",
  ).nullish(),
});

const ScaleProfile: z.ZodType = z.looseObject({
  "manual": z.array(ManualScaleProfile).describe(
    "Specifications on how to scale the VirtualMachines agent pool to a fixed size.",
  ).nullish(),
  "autoscale": z.array(AutoScaleProfile).describe(
    "Specifications on how to auto-scale the VirtualMachines agent pool within a predefined size range.\nEach profile targets a specific VM SKU and is evaluated independently.\nScaling decisions across profiles are governed by the cluster autoscaler expander,\nconfigurable via `ManagedCluster.properties.autoScalerProfile.expander`.",
  ).nullish(),
});

const VirtualMachinesProfile: z.ZodType = z.looseObject({
  "scale": ScaleProfile.describe(
    "Specifications on how to scale a VirtualMachines agent pool.",
  ).nullish(),
});

const VirtualMachineNodes: z.ZodType = z.looseObject({
  "size": z.string().describe(
    "The VM size of the agents used to host this group of nodes.",
  ).nullish(),
  "count": z.number().int().describe("Number of nodes.").nullish(),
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

const AgentPoolStatus: z.ZodType = z.looseObject({
  "provisioningError": ErrorDetail.describe(
    "The error detail information of the agent pool. Preserves the detailed info of failure. If there was no error, this field is omitted.",
  ).nullish(),
});

const LocalDNSOverride: z.ZodType = z.looseObject({
  "queryLogging": z.string().describe("Log level for DNS queries in localDNS.")
    .nullish(),
  "protocol": z.string().describe(
    "Enforce TCP or prefer UDP protocol for connections from localDNS to upstream DNS server.",
  ).nullish(),
  "forwardDestination": z.string().describe(
    "Destination server for DNS queries to be forwarded from localDNS.",
  ).nullish(),
  "forwardPolicy": z.string().describe(
    "Forward policy for selecting upstream DNS server. See [forward plugin](https://coredns.io/plugins/forward) for more information.",
  ).nullish(),
  "maxConcurrent": z.number().int().describe(
    "Maximum number of concurrent queries. See [forward plugin](https://coredns.io/plugins/forward) for more information.",
  ).nullish(),
  "cacheDurationInSeconds": z.number().int().describe(
    "Cache max TTL in seconds. See [cache plugin](https://coredns.io/plugins/cache) for more information.",
  ).nullish(),
  "serveStaleDurationInSeconds": z.number().int().describe(
    "Serve stale duration in seconds. See [cache plugin](https://coredns.io/plugins/cache) for more information.",
  ).nullish(),
  "serveStale": z.string().describe(
    "Policy for serving stale data. See [cache plugin](https://coredns.io/plugins/cache) for more information.",
  ).nullish(),
});

const LocalDNSProfile: z.ZodType = z.looseObject({
  "mode": z.string().describe("Mode of enablement for localDNS.").nullish(),
  "state": z.string().describe("System-generated state of localDNS.").nullish(),
  "vnetDNSOverrides": z.record(z.string(), LocalDNSOverride.nullable())
    .describe(
      "VnetDNS overrides apply to DNS traffic from pods with dnsPolicy:default or kubelet (referred to as VnetDNS traffic).",
    ).nullish(),
  "kubeDNSOverrides": z.record(z.string(), LocalDNSOverride.nullable())
    .describe(
      "KubeDNS overrides apply to DNS traffic from pods with dnsPolicy:ClusterFirst (referred to as KubeDNS traffic).",
    ).nullish(),
});

const PreparedImageSpecificationProfile: z.ZodType = z.looseObject({
  "preparedImageSpecificationId": z.string().describe(
    "The resource ID of the prepared image specification resource to use. This can include a version. Omitting the version will use the latest version of the prepared image specification.",
  ).nullish(),
});

const DisconnectToleranceProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether nodes keep running their local workloads when disconnected from the API server. The default is true for FlexNode agent pools. Turn it off to keep standard Kubernetes behavior, where pods on an unreachable node are evicted and rescheduled on other nodes.",
  ).nullish(),
});

const AgentPoolFlexNodesProfile: z.ZodType = z.looseObject({
  "disconnectTolerance": DisconnectToleranceProfile.describe(
    "Disconnect-tolerance settings.",
  ).nullish(),
});

const ManagedClusterAgentPoolProfile: z.ZodType = z.looseObject({
  "eTag": z.string().describe(
    "Unique read-only string used to implement optimistic concurrency. The eTag value will change when the resource is updated. Specify an if-match or if-none-match header with the eTag value for a subsequent request to enable optimistic concurrency per the normal eTag convention.",
  ).nullish(),
  "count": z.number().int().describe(
    "Number of agents (VMs) to host docker containers. Allowed values must be in the range of 0 to 1000 (inclusive) for user pools and in the range of 1 to 1000 (inclusive) for system pools. The default value is 1.",
  ).nullish(),
  "vmSize": z.string().describe(
    "The size of the agent pool VMs. VM size availability varies by region. If a node contains insufficient compute resources (memory, cpu, etc) pods might fail to run correctly. For more details on restricted VM sizes, see: https://docs.microsoft.com/azure/aks/quotas-skus-regions",
  ).nullish(),
  "osDiskSizeGB": z.number().int().describe(
    "OS Disk Size in GB to be used to specify the disk size for every machine in the master/agent pool. If you specify 0, it will apply the default osDisk size according to the vmSize specified.",
  ).nullish(),
  "osDiskType": z.string().describe(
    "The OS disk type to be used for machines in the agent pool. The default is 'Ephemeral' if the VM supports it and has a cache disk larger than the requested OSDiskSizeGB. Otherwise, defaults to 'Managed'. May not be changed after creation. For more information see [Ephemeral OS](https://docs.microsoft.com/azure/aks/cluster-configuration#ephemeral-os).",
  ).nullish(),
  "kubeletDiskType": z.string().describe(
    "Determines the placement of emptyDir volumes, container runtime data root, and Kubelet ephemeral storage.",
  ).nullish(),
  "workloadRuntime": z.string().describe(
    "Determines the type of workload a node can run.",
  ).nullish(),
  "messageOfTheDay": z.string().describe(
    "Message of the day for Linux nodes, base64-encoded. A base64-encoded string which will be written to /etc/motd after decoding. This allows customization of the message of the day for Linux nodes. It must not be specified for Windows nodes. It must be a static string (i.e., will be printed raw and not be executed as a script).",
  ).nullish(),
  "vnetSubnetID": z.string().describe(
    "The ID of the subnet which agent pool nodes and optionally pods will join on startup. If this is not specified, a VNET and subnet will be generated and used. If no podSubnetID is specified, this applies to nodes and pods, otherwise it applies to just nodes. This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
  ).nullish(),
  "podSubnetID": z.string().describe(
    "The ID of the subnet which pods will join when launched. If omitted, pod IPs are statically assigned on the node subnet (see vnetSubnetID for more details). This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}",
  ).nullish(),
  "podIPAllocationMode": z.string().describe(
    "Pod IP Allocation Mode. The IP allocation mode for pods in the agent pool. Must be used with podSubnetId. The default is 'DynamicIndividual'.",
  ).nullish(),
  "maxPods": z.number().int().describe(
    "The maximum number of pods that can run on a node.",
  ).nullish(),
  "osType": z.string().describe(
    "The operating system type. The default is Linux.",
  ).nullish(),
  "osSKU": z.string().describe(
    "Specifies the OS SKU used by the agent pool. The default is Ubuntu if OSType is Linux. The default is Windows2019 when Kubernetes <= 1.24 or Windows2022 when Kubernetes >= 1.25 if OSType is Windows.",
  ).nullish(),
  "maxCount": z.number().int().describe(
    "The maximum number of nodes for auto-scaling",
  ).nullish(),
  "minCount": z.number().int().describe(
    "The minimum number of nodes for auto-scaling",
  ).nullish(),
  "enableAutoScaling": z.boolean().describe("Whether to enable auto-scaler")
    .nullish(),
  "scaleDownMode": z.string().describe(
    "The scale down mode to use when scaling the Agent Pool. This also effects the cluster autoscaler behavior. If not specified, it defaults to Delete.",
  ).nullish(),
  "type": z.string().describe("The type of Agent Pool.").nullish(),
  "mode": z.string().describe(
    "The mode of an agent pool. A cluster must have at least one 'System' Agent Pool at all times. For additional information on agent pool restrictions and best practices, see: https://docs.microsoft.com/azure/aks/use-system-pools",
  ).nullish(),
  "orchestratorVersion": z.string().describe(
    "The version of Kubernetes specified by the user. Both patch version <major.minor.patch> (e.g. 1.20.13) and <major.minor> (e.g. 1.20) are supported. When <major.minor> is specified, the latest supported GA patch version is chosen automatically. Updating the cluster with the same <major.minor> once it has been created (e.g. 1.14.x -> 1.14) will not trigger an upgrade, even if a newer patch version is available. As a best practice, you should upgrade all node pools in an AKS cluster to the same Kubernetes version. The node pool version must have the same major version as the control plane. The node pool minor version must be within two minor versions of the control plane version. The node pool version cannot be greater than the control plane version. For more information see [upgrading a node pool](https://docs.microsoft.com/azure/aks/use-multiple-node-pools#upgrade-a-node-pool).",
  ).nullish(),
  "currentOrchestratorVersion": z.string().describe(
    "The version of Kubernetes the Agent Pool is running. If orchestratorVersion is a fully specified version <major.minor.patch>, this field will be exactly equal to it. If orchestratorVersion is <major.minor>, this field will contain the full <major.minor.patch> version being used.",
  ).nullish(),
  "nodeImageVersion": z.string().describe(
    "The version of the node image. Setting this value triggers an agentPool rollback.\nOnly values from `recentlyUsedVersions` are allowed.",
  ).nullish(),
  "upgradeStrategy": z.string().describe(
    "Defines the upgrade strategy for the agent pool. The default is Rolling.",
  ).nullish(),
  "enableOSDiskFullCaching": z.boolean().describe(
    "Whether to enable the full-cache ephemeral OS disk feature. When this feature is enabled, the entire operating system will be locally cached on the ephemeral OS disk, preventing E17 events caused by network failures.",
  ).nullish(),
  "upgradeSettings": AgentPoolUpgradeSettings.describe(
    "Settings for upgrading the agentpool",
  ).nullish(),
  "upgradeSettingsBlueGreen": AgentPoolBlueGreenUpgradeSettings.describe(
    "Settings for Blue-Green upgrade on the agentpool. Applies when upgrade strategy is set to BlueGreen.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current deployment or provisioning state.",
  ).nullish(),
  "powerState": PowerState.describe(
    "Whether the Agent Pool is running or stopped. When an Agent Pool is first created it is initially Running. The Agent Pool can be stopped by setting this field to Stopped. A stopped Agent Pool stops all of its VMs and does not accrue billing charges. An Agent Pool can only be stopped if it is Running and provisioning state is Succeeded",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "The list of Availability zones to use for nodes. This can only be specified if the AgentPoolType property is 'VirtualMachineScaleSets'.",
  ).nullish(),
  "enableNodePublicIP": z.boolean().describe(
    "Whether each node is allocated its own public IP. Some scenarios may require nodes in a node pool to receive their own dedicated public IP addresses. A common scenario is for gaming workloads, where a console needs to make a direct connection to a cloud virtual machine to minimize hops. For more information see [assigning a public IP per node](https://docs.microsoft.com/azure/aks/use-multiple-node-pools#assign-a-public-ip-per-node-for-your-node-pools). The default is false.",
  ).nullish(),
  "nodePublicIPPrefixID": z.string().describe(
    "The public IP prefix ID which VM nodes should use IPs from. This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/publicIPPrefixes/{publicIPPrefixName}",
  ).nullish(),
  "scaleSetPriority": z.string().describe(
    "The Virtual Machine Scale Set priority.",
  ).nullish(),
  "scaleSetEvictionPolicy": z.string().describe(
    "The Virtual Machine Scale Set eviction policy. The eviction policy specifies what to do with the VM when it is evicted. The default is Delete. For more information about eviction see [spot VMs](https://docs.microsoft.com/azure/virtual-machines/spot-vms)",
  ).nullish(),
  "spotMaxPrice": z.number().describe(
    "The max price (in US Dollars) you are willing to pay for spot instances. Possible values are any decimal value greater than zero or -1 which indicates default price to be up-to on-demand. Possible values are any decimal value greater than zero or -1 which indicates the willingness to pay any on-demand price. For more details on spot pricing, see [spot VMs pricing](https://docs.microsoft.com/azure/virtual-machines/spot-vms#pricing)",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags to be persisted on the agent pool virtual machine scale set.",
  ).nullish(),
  "nodeLabels": z.record(z.string(), z.string().nullable()).describe(
    "The node labels to be persisted across all nodes in agent pool.",
  ).nullish(),
  "nodeTaints": z.array(z.string()).describe(
    "The taints added to new nodes during node pool create and scale. For example, key=value:NoSchedule.",
  ).nullish(),
  "nodeInitializationTaints": z.array(z.string()).describe(
    "Taints added on the nodes during creation that will not be reconciled by AKS. These taints will not be reconciled by AKS and can be removed with a kubectl call. This field can be modified after node pool is created, but nodes will not be recreated with new taints until another operation that requires recreation (e.g. node image upgrade) happens. These taints allow for required configuration to run before the node is ready to accept workloads, for example 'key1=value1:NoSchedule' that then can be removed with `kubectl taint nodes node1 key1=value1:NoSchedule-`",
  ).nullish(),
  "proximityPlacementGroupID": z.string().describe(
    "The ID for Proximity Placement Group.",
  ).nullish(),
  "kubeletConfig": KubeletConfig.describe(
    "The Kubelet configuration on the agent pool nodes.",
  ).nullish(),
  "linuxOSConfig": LinuxOSConfig.describe(
    "The OS configuration of Linux agent nodes.",
  ).nullish(),
  "enableEncryptionAtHost": z.boolean().describe(
    "Whether to enable host based OS and data drive encryption. This is only supported on certain VM sizes and in certain Azure regions. For more information, see: https://docs.microsoft.com/azure/aks/enable-host-encryption",
  ).nullish(),
  "enableUltraSSD": z.boolean().describe("Whether to enable UltraSSD")
    .nullish(),
  "enableFIPS": z.boolean().describe(
    "Whether to use a FIPS-enabled OS. See [Add a FIPS-enabled node pool](https://docs.microsoft.com/azure/aks/use-multiple-node-pools#add-a-fips-enabled-node-pool-preview) for more details.",
  ).nullish(),
  "gpuInstanceProfile": z.string().describe(
    "GPUInstanceProfile to be used to specify GPU MIG instance profile for supported GPU VM SKU.",
  ).nullish(),
  "creationData": CreationData.describe(
    "CreationData to be used to specify the source Snapshot ID if the node pool will be created/upgraded using a snapshot.",
  ).nullish(),
  "capacityReservationGroupID": z.string().describe(
    "The fully qualified resource ID of the Capacity Reservation Group to provide virtual machines from a reserved group of Virtual Machines. This is of the form: '/subscriptions/{subscriptionId}/resourcegroups/{resourceGroupName}/providers/Microsoft.Compute/capacityreservationgroups/{capacityReservationGroupName}' Customers use it to create an agentpool with a specified CRG. For more information see [Capacity Reservation](https://learn.microsoft.com/en-us/azure/virtual-machines/capacity-reservation-overview)",
  ).nullish(),
  "hostGroupID": z.string().describe(
    "The fully qualified resource ID of the Dedicated Host Group to provision virtual machines from, used only in creation scenario and not allowed to changed once set. This is of the form: /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/hostGroups/{hostGroupName}. For more information see [Azure dedicated hosts](https://docs.microsoft.com/azure/virtual-machines/dedicated-hosts).",
  ).nullish(),
  "networkProfile": AgentPoolNetworkProfile.describe(
    "Network-related settings of an agent pool.",
  ).nullish(),
  "windowsProfile": AgentPoolWindowsProfile.describe(
    "The Windows agent pool's specific profile.",
  ).nullish(),
  "securityProfile": AgentPoolSecurityProfile.describe(
    "The security settings of an agent pool.",
  ).nullish(),
  "gpuProfile": GPUProfile.describe("GPU settings for the Agent Pool.")
    .nullish(),
  "gatewayProfile": AgentPoolGatewayProfile.describe(
    "Profile specific to a managed agent pool in Gateway mode. This field cannot be set if agent pool mode is not Gateway.",
  ).nullish(),
  "artifactStreamingProfile": AgentPoolArtifactStreamingProfile.describe(
    "Configuration for using artifact streaming on AKS.",
  ).nullish(),
  "virtualMachinesProfile": VirtualMachinesProfile.describe(
    "Specifications on VirtualMachines agent pool.",
  ).nullish(),
  "virtualMachineNodesStatus": z.array(VirtualMachineNodes).describe(
    "The status of nodes in a VirtualMachines agent pool.",
  ).nullish(),
  "status": AgentPoolStatus.describe(
    "Contains read-only information about the Agent Pool.",
  ).nullish(),
  "localDNSProfile": LocalDNSProfile.describe(
    "Configures the per-node local DNS, with VnetDNS and KubeDNS overrides. LocalDNS helps improve performance and reliability of DNS resolution in an AKS cluster. For more details see aka.ms/aks/localdns.",
  ).nullish(),
  "preparedImageSpecificationProfile": PreparedImageSpecificationProfile
    .describe(
      "Settings to determine the prepared image specification used to provision nodes in a pool.",
    ).nullish(),
  "flexNodesProfile": AgentPoolFlexNodesProfile.describe(
    "FlexNode-only settings. Only valid when the pool type is FlexNodes.",
  ).nullish(),
  "name": z.string().describe(
    "Unique name of the agent pool profile in the context of the subscription and resource group. Windows agent pool names must be 6 characters or less.",
  ).nullish(),
});

const ContainerServiceSshPublicKey: z.ZodType = z.looseObject({
  "keyData": z.string().describe(
    "Certificate public key used to authenticate with VMs through SSH. The certificate must be in PEM format with or without headers.",
  ).nullish(),
});

const ContainerServiceSshConfiguration: z.ZodType = z.looseObject({
  "publicKeys": z.array(ContainerServiceSshPublicKey).describe(
    "The list of SSH public keys used to authenticate with Linux-based VMs. A maximum of 1 key may be specified.",
  ).nullish(),
});

const ContainerServiceLinuxProfile: z.ZodType = z.looseObject({
  "adminUsername": z.string().describe(
    "The administrator username to use for Linux VMs.",
  ).nullish(),
  "ssh": ContainerServiceSshConfiguration.describe(
    "The SSH configuration for Linux-based VMs running on Azure.",
  ).nullish(),
});

const WindowsGmsaProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable Windows gMSA. Specifies whether to enable Windows gMSA in the managed cluster.",
  ).nullish(),
  "dnsServer": z.string().describe(
    "Specifies the DNS server for Windows gMSA. <br><br> Set it to empty if you have configured the DNS server in the vnet which is used to create the managed cluster.",
  ).nullish(),
  "rootDomainName": z.string().describe(
    "Specifies the root domain name for Windows gMSA. <br><br> Set it to empty if you have configured the DNS server in the vnet which is used to create the managed cluster.",
  ).nullish(),
});

const ManagedClusterWindowsProfile: z.ZodType = z.looseObject({
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> **Restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length:** 1 character <br><br> **Max-length:** 20 characters',
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length:** 8 characters <br><br> **Max-length:** 123 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!"',
  ).nullish(),
  "licenseType": z.string().describe(
    "The license type to use for Windows VMs. See [Azure Hybrid User Benefits](https://azure.microsoft.com/pricing/hybrid-benefit/faq/) for more details.",
  ).nullish(),
  "enableCSIProxy": z.boolean().describe(
    "Whether to enable CSI proxy. For more details on CSI proxy, see the [CSI proxy GitHub repo](https://github.com/kubernetes-csi/csi-proxy).",
  ).nullish(),
  "gmsaProfile": WindowsGmsaProfile.describe(
    "The Windows gMSA Profile in the Managed Cluster.",
  ).nullish(),
});

const ManagedClusterServicePrincipalProfile: z.ZodType = z.looseObject({
  "clientId": z.string().describe("The ID for the service principal.")
    .nullish(),
  "secret": z.string().meta({ sensitive: true }).describe(
    "The secret password associated with the service principal in plain text.",
  ).nullish(),
});

const ManagedClusterAddonProfileIdentity: z.ZodType = z.looseObject({
  "resourceId": z.string().describe(
    "The resource ID of the user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The client ID of the user assigned identity.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object ID of the user assigned identity.",
  ).nullish(),
});

const ManagedClusterAddonProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe("Whether the add-on is enabled or not.")
    .nullish(),
  "config": z.record(z.string(), z.string().nullable()).describe(
    "Key-value pairs for configuring an add-on.",
  ).nullish(),
  "identity": ManagedClusterAddonProfileIdentity.describe(
    "Information of user assigned identity used by this add-on.",
  ).nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "resourceId": z.string().describe(
    "The resource ID of the user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The client ID of the user assigned identity.",
  ).nullish(),
  "objectId": z.string().describe(
    "The object ID of the user assigned identity.",
  ).nullish(),
});

const ManagedClusterPodIdentityProvisioningErrorBody: z.ZodType = z.looseObject(
  {
    "code": z.string().describe(
      "An identifier for the error. Codes are invariant and are intended to be consumed programmatically.",
    ).nullish(),
    "message": z.string().describe(
      "A message describing the error, intended to be suitable for display in a user interface.",
    ).nullish(),
    "target": z.string().describe(
      "The target of the particular error. For example, the name of the property in error.",
    ).nullish(),
    "details": z.array(
      z.lazy(() => ManagedClusterPodIdentityProvisioningErrorBody),
    ).describe("A list of additional details about the error.").nullish(),
  },
);

const ManagedClusterPodIdentityProvisioningError: z.ZodType = z.looseObject({
  "error": ManagedClusterPodIdentityProvisioningErrorBody.describe(
    "Details about the error.",
  ).nullish(),
});

const ManagedClusterPodIdentityProvisioningInfo: z.ZodType = z.looseObject({
  "error": ManagedClusterPodIdentityProvisioningError.describe(
    "Pod identity assignment error (if any).",
  ).nullish(),
});

const ManagedClusterPodIdentity: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the pod identity.").nullish(),
  "namespace": z.string().describe("The namespace of the pod identity.")
    .nullish(),
  "bindingSelector": z.string().describe(
    "The binding selector to use for the AzureIdentityBinding resource.",
  ).nullish(),
  "identity": UserAssignedIdentity.describe(
    "The user assigned identity details.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current provisioning state of the pod identity.",
  ).nullish(),
  "provisioningInfo": ManagedClusterPodIdentityProvisioningInfo.describe(
    "The provisioning information for the pod identity.",
  ).nullish(),
});

const ManagedClusterPodIdentityException: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the pod identity exception.")
    .nullish(),
  "namespace": z.string().describe(
    "The namespace of the pod identity exception.",
  ).nullish(),
  "podLabels": z.record(z.string(), z.string().nullable()).describe(
    "The pod labels to match.",
  ).nullish(),
});

const ManagedClusterPodIdentityProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe("Whether the pod identity addon is enabled.")
    .nullish(),
  "allowNetworkPluginKubenet": z.boolean().describe(
    "Whether pod identity is allowed to run on clusters with Kubenet networking. Running in Kubenet is disabled by default due to the security related nature of AAD Pod Identity and the risks of IP spoofing. See [using Kubenet network plugin with AAD Pod Identity](https://docs.microsoft.com/azure/aks/use-azure-ad-pod-identity#using-kubenet-network-plugin-with-azure-active-directory-pod-managed-identities) for more information.",
  ).nullish(),
  "userAssignedIdentities": z.array(ManagedClusterPodIdentity).describe(
    "The pod identities to use in the cluster.",
  ).nullish(),
  "userAssignedIdentityExceptions": z.array(ManagedClusterPodIdentityException)
    .describe("The pod identity exceptions to allow.").nullish(),
});

const ManagedClusterOIDCIssuerProfile: z.ZodType = z.looseObject({
  "issuerURL": z.string().describe(
    "The OIDC issuer url of the Managed Cluster.",
  ).nullish(),
  "enabled": z.boolean().describe("Whether the OIDC issuer is enabled.")
    .nullish(),
});

const ManagedClusterNodeResourceGroupProfile: z.ZodType = z.looseObject({
  "restrictionLevel": z.string().describe(
    "The restriction level applied to the cluster's node resource group. If not specified, the default is 'Unrestricted'",
  ).nullish(),
});

const AdvancedNetworkingObservability: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates the enablement of Advanced Networking observability functionalities on clusters.",
  ).nullish(),
});

const AdvancedNetworkingSecurityTransitEncryption: z.ZodType = z.looseObject({
  "type": z.string().describe(
    "Configures pod-to-pod encryption. This can be enabled only on Cilium-based clusters. If not specified, the default value is None.",
  ).nullish(),
});

const AdvancedNetworkingSecurity: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "This feature allows user to configure network policy based on DNS (FQDN) names. It can be enabled only on cilium based clusters. If not specified, the default is false.",
  ).nullish(),
  "advancedNetworkPolicies": z.string().describe(
    "Enable advanced network policies. This allows users to configure Layer 7 network policies (FQDN, HTTP, Kafka). Policies themselves must be configured via the Cilium Network Policy resources, see https://docs.cilium.io/en/latest/security/policy/index.html. This can be enabled only on cilium-based clusters. If not specified, the default value is FQDN if security.enabled is set to true.",
  ).nullish(),
  "transitEncryption": AdvancedNetworkingSecurityTransitEncryption.describe(
    "Encryption configuration for Cilium-based clusters. Once enabled all traffic between Cilium managed pods will be encrypted when it leaves the node boundary.",
  ).nullish(),
});

const AdvancedNetworkingPerformance: z.ZodType = z.looseObject({
  "accelerationMode": z.string().describe(
    "Enable advanced network acceleration options. This allows users to configure acceleration using BPF host routing. This can be enabled only with Cilium dataplane. If not specified, the default value is None (no acceleration). The acceleration mode can be changed on a pre-existing cluster. See https://aka.ms/acnsperformance for a detailed explanation",
  ).nullish(),
});

const AdvancedNetworking: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates the enablement of Advanced Networking functionalities of observability and security on AKS clusters. When this is set to true, all observability and security features will be set to enabled unless explicitly disabled. If not specified, the default is false.",
  ).nullish(),
  "observability": AdvancedNetworkingObservability.describe(
    "Observability profile to enable advanced network metrics and flow logs with historical contexts.",
  ).nullish(),
  "security": AdvancedNetworkingSecurity.describe(
    "Security profile to enable security features on cilium based cluster.",
  ).nullish(),
  "performance": AdvancedNetworkingPerformance.describe(
    "Profile to enable performance-enhancing features on clusters that use Azure CNI powered by Cilium.",
  ).nullish(),
});

const ManagedClusterLoadBalancerProfileManagedOutboundIPs: z.ZodType = z
  .looseObject({
    "count": z.number().int().describe(
      "The desired number of IPv4 outbound IPs created/managed by Azure for the cluster load balancer. Allowed values must be in the range of 1 to 100 (inclusive). The default value is 1.",
    ).nullish(),
    "countIPv6": z.number().int().describe(
      "The desired number of IPv6 outbound IPs created/managed by Azure for the cluster load balancer. Allowed values must be in the range of 1 to 100 (inclusive). The default value is 0 for single-stack and 1 for dual-stack.",
    ).nullish(),
  });

const ResourceReference: z.ZodType = z.looseObject({
  "id": z.string().describe("The fully qualified Azure resource id.").nullish(),
});

const ManagedClusterLoadBalancerProfileOutboundIPPrefixes: z.ZodType = z
  .looseObject({
    "publicIPPrefixes": z.array(ResourceReference).describe(
      "A list of public IP prefix resources.",
    ).nullish(),
  });

const ManagedClusterLoadBalancerProfileOutboundIPs: z.ZodType = z.looseObject({
  "publicIPs": z.array(ResourceReference).describe(
    "A list of public IP resources.",
  ).nullish(),
});

const ManagedClusterLoadBalancerProfile: z.ZodType = z.looseObject({
  "managedOutboundIPs": ManagedClusterLoadBalancerProfileManagedOutboundIPs
    .describe("Desired managed outbound IPs for the cluster load balancer.")
    .nullish(),
  "outboundIPPrefixes": ManagedClusterLoadBalancerProfileOutboundIPPrefixes
    .describe(
      "Desired outbound IP Prefix resources for the cluster load balancer.",
    ).nullish(),
  "outboundIPs": ManagedClusterLoadBalancerProfileOutboundIPs.describe(
    "Desired outbound IP resources for the cluster load balancer.",
  ).nullish(),
  "effectiveOutboundIPs": z.array(ResourceReference).describe(
    "The effective outbound IP resources of the cluster load balancer.",
  ).nullish(),
  "allocatedOutboundPorts": z.number().int().describe(
    "The desired number of allocated SNAT ports per VM. Allowed values are in the range of 0 to 64000 (inclusive). The default value is 0 which results in Azure dynamically allocating ports.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "Desired outbound flow idle timeout in minutes. Allowed values are in the range of 4 to 120 (inclusive). The default value is 30 minutes.",
  ).nullish(),
  "enableMultipleStandardLoadBalancers": z.boolean().describe(
    "Enable multiple standard load balancers per AKS cluster or not.",
  ).nullish(),
  "backendPoolType": z.string().describe(
    "The type of the managed inbound Load Balancer BackendPool.",
  ).nullish(),
  "clusterServiceLoadBalancerHealthProbeMode": z.string().describe(
    "The health probing behavior for External Traffic Policy Cluster services.",
  ).nullish(),
});

const BastionProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether managed bastion is enabled.",
  ).nullish(),
  "bastionId": z.string().describe(
    "The resource ID of the managed bastion associated with the managed cluster.",
  ).nullish(),
  "sku": z.string().describe(
    "The SKU of the managed bastion.\n\nOnly Standard and Premium SKUs are supported.\nSKU downgrading is not allowed. To downgrade SKU, please disable then re-enable the managed bastion with new SKU.\n\nSee https://aka.ms/aks/BastionSKUs for more details.",
  ).nullish(),
  "scaleUnits": z.number().int().describe(
    "The scale units of the managed bastion. Default value is 2.",
  ).nullish(),
  "publicIpAddressId": z.string().describe(
    "The resource ID of the public IP address associated with the managed bastion.\n\nWhen provided during creation, the managed bastion will reference this existing public IP address instead of creating a new one.\nThe referenced public IP address must be in the same subscription and region as the managed cluster.\n\nWhen not provided during creation, AKS will automatically create a new public IP address.\n\nThis field cannot be updated. To change IP address after creation, please disable and re-enable the managed bastion with the new public IP address.",
  ).nullish(),
});

const CloudShellNetworkProfile: z.ZodType = z.looseObject({
  "subnetId": z.string().describe(
    "Dedicated IPv4 subnet used by Cloud Shell containers. For Custom networking, this subnet must be\ndelegated to Microsoft.ContainerInstance/containerGroups and be /24 or larger. Grant the cluster identity\nNetwork Contributor on the containing virtual network and grant the Azure Container Instance service principal\nNetwork Contributor on this subnet or its containing virtual network. Required when Cloud Shell mode is Custom.",
  ).nullish(),
  "relayNamespaceId": z.string().describe(
    "Azure Relay namespace used by Cloud Shell. For Custom networking, this existing namespace is required\nwith subnetId. Grant the cluster identity Reader and the Azure Container Instance service principal Contributor\non the namespace. Required when Cloud Shell mode is Custom.",
  ).nullish(),
});

const CloudShellStorageProfile: z.ZodType = z.looseObject({
  "mode": z.string().describe(
    "Whether persistent storage is disabled, managed by AKS, or provided by the user. Defaults to Disabled when\nomitted during initial Cloud Shell enablement. On update, omission preserves the existing mode.",
  ).nullish(),
  "storageAccountId": z.string().describe(
    "Storage account used for Cloud Shell files. For Custom storage, grant the cluster identity\nStorage File Data SMB Share Contributor on this existing storage account. Required when mode is Custom.",
  ).nullish(),
  "fileShareName": z.string().describe(
    "File share used for Cloud Shell files. Required when mode is Custom.",
  ).nullish(),
});

const CloudShellProfile: z.ZodType = z.looseObject({
  "mode": z.string().describe(
    "Whether Cloud Shell connectivity is disabled, uses AKS-managed network resources, or uses user-provided\nnetwork resources. Defaults to Disabled when omitted during create. On update, omission preserves the existing\nmode. Setting this property to Disabled removes AKS-created resources and connectivity artifacts. For Custom\nmode, AKS unregisters the user-provided resources but does not delete them.",
  ).nullish(),
  "network": CloudShellNetworkProfile.describe(
    "Network resources used by Cloud Shell. When configuring Custom networking, users must provide\nboth subnetId and relayNamespaceId. When updating an existing Custom configuration, either resource ID can be\nchanged independently; omitted fields preserve their existing values. In Custom mode, AKS returns the user-provided\nvalues. In Managed mode, AKS populates the effective values. Users may omit Managed values or resubmit values\nreturned by GET unchanged; different values are rejected. This property must be omitted when mode is Disabled.\nSee https://aka.ms/aks/CloudShellConnect for Custom networking requirements.",
  ).nullish(),
  "storage": CloudShellStorageProfile.describe(
    "Storage resources used for Cloud Shell file persistence. When configuring Custom storage, users\nmust provide both storageAccountId and fileShareName. When updating an existing Custom configuration, either\nproperty can be changed independently; omitted fields preserve their existing values. In Custom mode, AKS returns\nthe user-provided values. In Managed mode, AKS populates the effective values. Users may omit Managed values or\nresubmit values returned by GET unchanged; different values are rejected. Both properties must be omitted when\nmode is Disabled. See https://aka.ms/aks/CloudShellConnect for Custom storage requirements.",
  ).nullish(),
});

const ClusterAPIConnectivityProfile: z.ZodType = z.looseObject({
  "bastion": BastionProfile.describe(
    "Azure Bastion connectivity settings.\nSee https://aka.ms/aks/BastionConnect for more details.",
  ).nullish(),
  "cloudShell": CloudShellProfile.describe(
    "Cloud Shell connectivity settings.\nFor more information, see https://aka.ms/aks/CloudShellConnect.",
  ).nullish(),
});

const ManagedClusterManagedOutboundIPProfile: z.ZodType = z.looseObject({
  "count": z.number().int().describe(
    "The desired number of outbound IPs created/managed by Azure. Allowed values must be in the range of 1 to 16 (inclusive). The default value is 1.",
  ).nullish(),
  "countIPv6": z.number().int().describe(
    "The desired number of IPv6 outbound IPs created/managed by Azure. Allowed values must be in the range of 1 to 16 (inclusive).",
  ).nullish(),
});

const ManagedClusterNATGatewayProfile: z.ZodType = z.looseObject({
  "sku": z.string().describe(
    "The SKU of the managed cluster NAT Gateway. Defaults to 'StandardV2' where available in the region, otherwise 'Standard'.",
  ).nullish(),
  "managedOutboundIPProfile": ManagedClusterManagedOutboundIPProfile.describe(
    "Profile of the managed outbound IP resources of the cluster NAT gateway.",
  ).nullish(),
  "effectiveOutboundIPs": z.array(ResourceReference).describe(
    "The effective outbound IP resources of the cluster NAT gateway.",
  ).nullish(),
  "outboundIPPrefixes": z.looseObject({
    "publicIPPrefixes": z.array(z.string()).describe(
      "A list of public IP prefix resources.",
    ).nullish(),
  }).describe(
    "Desired outbound IP Prefix resources for the managed NAT Gateway. Only compatible with NAT Gateway V2.",
  ).nullish(),
  "outboundIPs": z.looseObject({
    "publicIPs": z.array(z.string()).describe("A list of public IP resources.")
      .nullish(),
  }).describe("Desired outbound IP resources for the managed NAT Gateway.")
    .nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "Desired outbound flow idle timeout in minutes. Allowed values are in the range of 4 to 120 (inclusive). The default value is 4 minutes.",
  ).nullish(),
});

const ManagedClusterStaticEgressGatewayProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Enable Static Egress Gateway addon. Indicates if Static Egress Gateway addon is enabled or not.",
  ).nullish(),
});

const ContainerServiceNetworkProfileKubeProxyConfigIpvsConfig: z.ZodType = z
  .looseObject({
    "scheduler": z.string().describe(
      "IPVS scheduler, for more information please see http://www.linuxvirtualserver.org/docs/scheduling.html.",
    ).nullish(),
    "tcpTimeoutSeconds": z.number().int().describe(
      "The timeout value used for idle IPVS TCP sessions in seconds. Must be a positive integer value.",
    ).nullish(),
    "tcpFinTimeoutSeconds": z.number().int().describe(
      "The timeout value used for IPVS TCP sessions after receiving a FIN in seconds. Must be a positive integer value.",
    ).nullish(),
    "udpTimeoutSeconds": z.number().int().describe(
      "The timeout value used for IPVS UDP packets in seconds. Must be a positive integer value.",
    ).nullish(),
  });

const ContainerServiceNetworkProfileKubeProxyConfig: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable on kube-proxy on the cluster (if no 'kubeProxyConfig' exists, kube-proxy is enabled in AKS by default without these customizations).",
  ).nullish(),
  "mode": z.string().describe(
    "Specify which proxy mode to use ('IPTABLES', 'IPVS' or 'NFTABLES')",
  ).nullish(),
  "ipvsConfig": ContainerServiceNetworkProfileKubeProxyConfigIpvsConfig
    .describe(
      "Holds configuration customizations for IPVS. May only be specified if 'mode' is set to 'IPVS'.",
    ).nullish(),
});

const ContainerServiceNetworkProfile: z.ZodType = z.looseObject({
  "networkPlugin": z.string().describe(
    "Network plugin used for building the Kubernetes network.",
  ).nullish(),
  "networkPluginMode": z.string().describe(
    "The mode the network plugin should use.",
  ).nullish(),
  "networkPolicy": z.string().describe(
    "Network policy used for building the Kubernetes network.",
  ).nullish(),
  "networkMode": z.string().describe(
    "The network mode Azure CNI is configured with. This cannot be specified if networkPlugin is anything other than 'azure'.",
  ).nullish(),
  "networkDataplane": z.string().describe(
    "Network dataplane used in the Kubernetes cluster.",
  ).nullish(),
  "advancedNetworking": AdvancedNetworking.describe(
    "Advanced Networking profile for enabling observability and security feature suite on a cluster. For more information see aka.ms/aksadvancednetworking.",
  ).nullish(),
  "podCidr": z.string().describe(
    "A CIDR notation IP range from which to assign pod IPs when kubenet is used.",
  ).nullish(),
  "serviceCidr": z.string().describe(
    "A CIDR notation IP range from which to assign service cluster IPs. It must not overlap with any Subnet IP ranges.",
  ).nullish(),
  "dnsServiceIP": z.string().describe(
    "An IP address assigned to the Kubernetes DNS service. It must be within the Kubernetes service address range specified in serviceCidr.",
  ).nullish(),
  "outboundType": z.string().describe(
    "The outbound (egress) routing method. This can only be set at cluster creation time and cannot be changed later. For more information see [egress outbound type](https://docs.microsoft.com/azure/aks/egress-outboundtype).",
  ).nullish(),
  "loadBalancerSku": z.string().describe(
    "The load balancer sku for the managed cluster. The default is 'standard'. See [Azure Load Balancer SKUs](https://docs.microsoft.com/azure/load-balancer/skus) for more information about the differences between load balancer SKUs.",
  ).nullish(),
  "loadBalancerProfile": ManagedClusterLoadBalancerProfile.describe(
    "Profile of the cluster load balancer.",
  ).nullish(),
  "clusterAPIConnectivityProfile": ClusterAPIConnectivityProfile.describe(
    "Configuration for accessing the managed cluster API through Bastion or Cloud Shell.",
  ).nullish(),
  "natGatewayProfile": ManagedClusterNATGatewayProfile.describe(
    "Profile of the cluster NAT gateway.",
  ).nullish(),
  "natGatewayId": z.string().describe(
    "The Azure resource ID of the NAT gateway to use for egress at cluster startup when outboundType is 'userAssignedNATGateway' using StandardV2 Public IP, backend pool type is podIP, and load balancer type is service SKU. This is of the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/natGateways/{natGatewayName}'. When using managed NATGateway this field is auto populated. For more information, see https://aka.ms/aks/container-native-slb",
  ).nullish(),
  "staticEgressGatewayProfile": ManagedClusterStaticEgressGatewayProfile
    .describe(
      "The profile for Static Egress Gateway addon. For more details about Static Egress Gateway, see https://aka.ms/aks/static-egress-gateway.",
    ).nullish(),
  "podCidrs": z.array(z.string()).describe(
    "The CIDR notation IP ranges from which to assign pod IPs. One IPv4 CIDR is expected for single-stack networking. Two CIDRs, one for each IP family (IPv4/IPv6), is expected for dual-stack networking.",
  ).nullish(),
  "serviceCidrs": z.array(z.string()).describe(
    "The CIDR notation IP ranges from which to assign service cluster IPs. One IPv4 CIDR is expected for single-stack networking. Two CIDRs, one for each IP family (IPv4/IPv6), is expected for dual-stack networking. They must not overlap with any Subnet IP ranges.",
  ).nullish(),
  "ipFamilies": z.array(z.string()).describe(
    "The IP families used to specify IP versions available to the cluster. IP families are used to determine single-stack or dual-stack clusters. For single-stack, the expected value is IPv4. For dual-stack, the expected values are IPv4 and IPv6.",
  ).nullish(),
  "podLinkLocalAccess": z.string().describe(
    "Defines access to special link local addresses (Azure Instance Metadata Service, aka IMDS) for pods with hostNetwork=false. if not specified, the default is 'IMDS'.",
  ).nullish(),
  "kubeProxyConfig": ContainerServiceNetworkProfileKubeProxyConfig.describe(
    "Holds configuration customizations for kube-proxy. Any values not defined will use the kube-proxy defaulting behavior. See https://v<version>.docs.kubernetes.io/docs/reference/command-line-tools-reference/kube-proxy/ where <version> is represented by a <major version>-<minor version> string. Kubernetes version 1.23 would be '1-23'.",
  ).nullish(),
});

const ManagedClusterAADProfile: z.ZodType = z.looseObject({
  "managed": z.boolean().describe("Whether to enable managed AAD.").nullish(),
  "enableAzureRBAC": z.boolean().describe(
    "Whether to enable Azure RBAC for Kubernetes authorization.",
  ).nullish(),
  "adminGroupObjectIDs": z.array(z.string()).describe(
    "The list of AAD group object IDs that will have admin role of the cluster.",
  ).nullish(),
  "clientAppID": z.string().describe(
    "(DEPRECATED) The client AAD application ID. Learn more at https://aka.ms/aks/aad-legacy.",
  ).nullish(),
  "serverAppID": z.string().describe(
    "(DEPRECATED) The server AAD application ID. Learn more at https://aka.ms/aks/aad-legacy.",
  ).nullish(),
  "serverAppSecret": z.string().meta({ sensitive: true }).describe(
    "(DEPRECATED) The server AAD application secret. Learn more at https://aka.ms/aks/aad-legacy.",
  ).nullish(),
  "tenantID": z.string().describe(
    "The AAD tenant ID to use for authentication. If not specified, will use the tenant of the deployment subscription.",
  ).nullish(),
});

const ManagedClusterAutoUpgradeProfile: z.ZodType = z.looseObject({
  "upgradeChannel": z.string().describe(
    "The upgrade channel for auto upgrade. The default is 'none'. For more information see [setting the AKS cluster auto-upgrade channel](https://docs.microsoft.com/azure/aks/upgrade-cluster#set-auto-upgrade-channel).",
  ).nullish(),
  "nodeOSUpgradeChannel": z.string().describe(
    "Node OS Upgrade Channel. Manner in which the OS on your nodes is updated. The default is NodeImage.",
  ).nullish(),
});

const UpgradeOverrideSettings: z.ZodType = z.looseObject({
  "forceUpgrade": z.boolean().describe(
    "Whether to force upgrade the cluster. Note that this option instructs upgrade operation to bypass upgrade protections such as checking for deprecated API usage. Enable this option only with caution.",
  ).nullish(),
  "until": z.string().describe(
    "Until when the overrides are effective. Note that this only matches the start time of an upgrade, and the effectiveness won't change once an upgrade starts even if the `until` expires as upgrade proceeds. This field is not set by default. It must be set for the overrides to take effect.",
  ).nullish(),
});

const ClusterUpgradeSettings: z.ZodType = z.looseObject({
  "overrideSettings": UpgradeOverrideSettings.describe(
    "Settings for overrides.",
  ).nullish(),
  "upgradeGateSettings": UpgradeGateSettings.describe(
    "Settings for upgrade gating on upgrades in this managed cluster. Health signals are `HealthSignal` custom resources published by monitoring components running in the cluster. Setting `enabled` to `true` here is a cluster-wide opt-in that applies to all agent pool upgrades in this cluster; an agent pool cannot opt out of it.",
  ).nullish(),
});

const ManagedClusterPropertiesAutoScalerProfile: z.ZodType = z.looseObject({
  "balance-similar-node-groups": z.string().describe(
    "Detects similar node pools and balances the number of nodes between them. Valid values are 'true' and 'false'",
  ).nullish(),
  "daemonset-eviction-for-empty-nodes": z.boolean().describe(
    "DaemonSet pods will be gracefully terminated from empty nodes. If set to true, all daemonset pods on empty nodes will be evicted before deletion of the node. If the daemonset pod cannot be evicted another node will be chosen for scaling. If set to false, the node will be deleted without ensuring that daemonset pods are deleted or evicted.",
  ).nullish(),
  "daemonset-eviction-for-occupied-nodes": z.boolean().describe(
    "DaemonSet pods will be gracefully terminated from non-empty nodes. If set to true, all daemonset pods on occupied nodes will be evicted before deletion of the node. If the daemonset pod cannot be evicted another node will be chosen for scaling. If set to false, the node will be deleted without ensuring that daemonset pods are deleted or evicted.",
  ).nullish(),
  "ignore-daemonsets-utilization": z.boolean().describe(
    "Should CA ignore DaemonSet pods when calculating resource utilization for scaling down. If set to true, the resources used by daemonset will be taken into account when making scaling down decisions.",
  ).nullish(),
  "expander": z.string().describe(
    "The expander to use when scaling up. If not specified, the default is 'random'. See [expanders](https://github.com/kubernetes/autoscaler/blob/master/cluster-autoscaler/FAQ.md#what-are-expanders) for more information.",
  ).nullish(),
  "max-empty-bulk-delete": z.string().describe(
    "The maximum number of empty nodes that can be deleted at the same time. This must be a positive integer. The default is 10.",
  ).nullish(),
  "max-graceful-termination-sec": z.string().describe(
    "The maximum number of seconds the cluster autoscaler waits for pod termination when trying to scale down a node. The default is 600.",
  ).nullish(),
  "max-node-provision-time": z.string().describe(
    "The maximum time the autoscaler waits for a node to be provisioned. The default is '15m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "max-total-unready-percentage": z.string().describe(
    "The maximum percentage of unready nodes in the cluster. After this percentage is exceeded, cluster autoscaler halts operations. The default is 45. The maximum is 100 and the minimum is 0.",
  ).nullish(),
  "new-pod-scale-up-delay": z.string().describe(
    "Ignore unscheduled pods before they're a certain age. For scenarios like burst/batch scale where you don't want CA to act before the kubernetes scheduler could schedule all the pods, you can tell CA to ignore unscheduled pods before they're a certain age. The default is '0s'. Values must be an integer followed by a unit ('s' for seconds, 'm' for minutes, 'h' for hours, etc).",
  ).nullish(),
  "ok-total-unready-count": z.string().describe(
    "The number of allowed unready nodes, irrespective of max-total-unready-percentage. This must be an integer. The default is 3.",
  ).nullish(),
  "scan-interval": z.string().describe(
    "How often cluster is reevaluated for scale up or down. The default is '10'. Values must be an integer number of seconds.",
  ).nullish(),
  "scale-down-delay-after-add": z.string().describe(
    "How long after scale up that scale down evaluation resumes. The default is '10m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scale-down-delay-after-delete": z.string().describe(
    "How long after node deletion that scale down evaluation resumes. The default is the scan-interval. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scale-down-delay-after-failure": z.string().describe(
    "How long after scale down failure that scale down evaluation resumes. The default is '3m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scale-down-unneeded-time": z.string().describe(
    "How long a node should be unneeded before it is eligible for scale down. The default is '10m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scale-down-unready-time": z.string().describe(
    "How long an unready node should be unneeded before it is eligible for scale down. The default is '20m'. Values must be an integer followed by an 'm'. No unit of time other than minutes (m) is supported.",
  ).nullish(),
  "scale-down-utilization-threshold": z.string().describe(
    "Node utilization level, defined as sum of requested resources divided by capacity, below which a node can be considered for scale down. The default is '0.5'.",
  ).nullish(),
  "skip-nodes-with-local-storage": z.string().describe(
    "If cluster autoscaler will skip deleting nodes with pods with local storage, for example, EmptyDir or HostPath. The default is true.",
  ).nullish(),
  "skip-nodes-with-system-pods": z.string().describe(
    "If cluster autoscaler will skip deleting nodes with pods from kube-system (except for DaemonSet or mirror pods). The default is true.",
  ).nullish(),
});

const ManagedClusterAPIServerAccessProfile: z.ZodType = z.looseObject({
  "authorizedIPRanges": z.array(z.string()).describe(
    "The IP ranges authorized to access the Kubernetes API server. IP ranges are specified in CIDR format, e.g. 137.117.106.88/29. This feature is not compatible with clusters that use Public IP Per Node, or clusters that are using a Basic Load Balancer. For more information see [API server authorized IP ranges](https://docs.microsoft.com/azure/aks/api-server-authorized-ip-ranges).",
  ).nullish(),
  "enablePrivateCluster": z.boolean().describe(
    "Whether to create the cluster as a private cluster or not. For more details, see [Creating a private AKS cluster](https://docs.microsoft.com/azure/aks/private-clusters).",
  ).nullish(),
  "privateDNSZone": z.string().describe(
    "The private DNS zone mode for the cluster. The default is System. For more details see [configure private DNS zone](https://docs.microsoft.com/azure/aks/private-clusters#configure-private-dns-zone). Allowed values are 'system' and 'none'.",
  ).nullish(),
  "enablePrivateClusterPublicFQDN": z.boolean().describe(
    "Whether to create additional public FQDN for private cluster or not.",
  ).nullish(),
  "disableRunCommand": z.boolean().describe(
    "Whether to disable run command for the cluster or not.",
  ).nullish(),
  "enableVnetIntegration": z.boolean().describe(
    "Whether to enable apiserver vnet integration for the cluster or not. See aka.ms/AksVnetIntegration for more details.",
  ).nullish(),
  "subnetId": z.string().describe(
    "The subnet to be used when apiserver vnet integration is enabled. It is required when creating a new cluster with BYO Vnet, or when updating an existing cluster to enable apiserver vnet integration.",
  ).nullish(),
});

const PrivateLinkResource: z.ZodType = z.looseObject({
  "id": z.string().describe("The ID of the private link resource.").nullish(),
  "name": z.string().describe(
    "The name of the private link resource. See [naming rules](https://aka.ms/search-naming-rules) for more details.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "groupId": z.string().describe("The group ID of the resource.").nullish(),
  "requiredMembers": z.array(z.string()).describe(
    "The RequiredMembers of the resource",
  ).nullish(),
  "privateLinkServiceID": z.string().describe(
    "The private link service ID of the resource, this field is exposed only to NRP internally.",
  ).nullish(),
});

const ManagedClusterHTTPProxyConfig: z.ZodType = z.looseObject({
  "httpProxy": z.string().describe("The HTTP proxy server endpoint to use.")
    .nullish(),
  "httpsProxy": z.string().describe("The HTTPS proxy server endpoint to use.")
    .nullish(),
  "noProxy": z.array(z.string()).describe(
    "The endpoints that should not go through proxy.",
  ).nullish(),
  "effectiveNoProxy": z.array(z.string()).describe(
    "A read-only list of all endpoints for which traffic should not be sent to the proxy. This list is a superset of noProxy and values injected by AKS.",
  ).nullish(),
  "trustedCa": z.string().describe(
    "Alternative CA cert to use for connecting to proxy servers.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Whether to enable HTTP proxy. If disabled, the specified proxy configuration will be not be set on pods and nodes. If not specified, the default is true.",
  ).nullish(),
});

const ManagedClusterSecurityProfileDefenderSecurityMonitoring: z.ZodType = z
  .looseObject({
    "enabled": z.boolean().describe(
      "Whether to enable Defender threat detection",
    ).nullish(),
  });

const ManagedClusterSecurityProfileDefenderSecurityGatingIdentity: z.ZodType = z
  .looseObject({
    "azureContainerRegistry": z.string().describe(
      "The container registry for which the identity will be used; the identity specified here should have a federated identity credential attached to it.",
    ).nullish(),
    "identity": UserAssignedIdentity.describe(
      "The identity object used to access the registry",
    ).nullish(),
  });

const ManagedClusterSecurityProfileDefenderSecurityGating: z.ZodType = z
  .looseObject({
    "enabled": z.boolean().describe(
      "Whether to enable Defender security gating. When enabled, the gating feature scans container images and audits or blocks deployment of images that do not meet security standards according to configured security rules. For more information, see https://aka.ms/KubernetesDefenderAuditRule.",
    ).nullish(),
    "identities": z.array(
      ManagedClusterSecurityProfileDefenderSecurityGatingIdentity,
    ).describe(
      "List of identities that the admission controller uses to pull security artifacts from registries. These are the same identities used by the cluster to pull container images. For more information on configuring this identity, see https://learn.microsoft.com/en-us/azure/defender-for-cloud/gated-deployment-infrastructure-as-code.",
    ).nullish(),
    "allowSecretAccess": z.boolean().describe(
      "In use only while registry access is granted by secret rather than managed identity. Sets whether to grant the Defender gating agent access to cluster secrets for pulling images from registries. If secret access is denied and the registry requires pull secrets, the add-on will not perform image validation. Default value is false.",
    ).nullish(),
  });

const ManagedClusterSecurityProfileDefender: z.ZodType = z.looseObject({
  "logAnalyticsWorkspaceResourceId": z.string().describe(
    "Resource ID of the Log Analytics workspace to be associated with Microsoft Defender. When Microsoft Defender is enabled, this field is required and must be a valid workspace resource ID. When Microsoft Defender is disabled, leave the field empty.",
  ).nullish(),
  "securityMonitoring": ManagedClusterSecurityProfileDefenderSecurityMonitoring
    .describe(
      "Microsoft Defender threat detection for Cloud settings for the security profile.",
    ).nullish(),
  "securityGating": ManagedClusterSecurityProfileDefenderSecurityGating
    .describe(
      "Microsoft Defender settings for security gating. This validates container images eligibility for deployment based on Defender for Containers security findings. Using Admission Controller, it either audits or prevents deployment of images that do not meet security standards. For more information, see https://aka.ms/KubernetesDefenderAuditRule.",
    ).nullish(),
});

const AzureKeyVaultKms: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable Azure Key Vault key management service. The default is false.",
  ).nullish(),
  "keyId": z.string().describe(
    "The identifier of the Azure Key Vault key. For more information, see [Azure Key Vault key identifiers](https://docs.microsoft.com/en-us/azure/key-vault/general/about-keys-secrets-certificates#vault-name-and-object-name). This property is required when Azure Key Vault key management service is enabled and must be omitted when the service is disabled. Starting with API versions 2026-07-01 and 2026-07-02-preview, a versioned key identifier uses the legacy KMS experience, while an unversioned key identifier uses the new KMS experience. For more information, see [KMS data encryption concepts](https://learn.microsoft.com/en-us/azure/aks/kms-data-encryption-concepts).",
  ).nullish(),
  "keyVaultNetworkAccess": z.string().describe(
    "Network access of the key vault. Network access of key vault. The possible values are `Public` and `Private`. `Public` means the key vault allows public access from all networks. `Private` means the key vault disables public access and enables private link. The default value is `Public`.",
  ).nullish(),
  "keyVaultResourceId": z.string().describe(
    "Resource ID of key vault. When keyVaultNetworkAccess is `Private`, this field is required and must be a valid resource ID. When keyVaultNetworkAccess is `Public`, leave the field empty.",
  ).nullish(),
});

const KubernetesResourceObjectEncryptionProfile: z.ZodType = z.looseObject({
  "infrastructureEncryption": z.string().describe(
    "Whether to enable encryption at rest of Kubernetes resource objects using service-managed keys. More information on this can be found under https://aka.ms/aks/kubernetesResourceObjectEncryption.",
  ).nullish(),
});

const ManagedClusterSecurityProfileWorkloadIdentity: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe("Whether to enable workload identity.")
    .nullish(),
});

const ManagedClusterSecurityProfileImageCleaner: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable Image Cleaner on AKS cluster.",
  ).nullish(),
  "intervalHours": z.number().int().describe(
    "Image Cleaner scanning interval in hours.",
  ).nullish(),
});

const ManagedClusterSecurityProfileImageIntegrity: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable image integrity. The default value is false.",
  ).nullish(),
});

const ManagedClusterSecurityProfileNodeRestriction: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe("Whether to enable Node Restriction")
    .nullish(),
});

const ServiceAccountImagePullProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether service account based image pull is enabled, for which identity bindings are required for the managed identity to be used for authentication. For more information, refer to https://aka.ms/aks/identity-binding-docs.",
  ).nullish(),
  "defaultManagedIdentityId": z.string().describe(
    "Optional. The default managed identity resource ID used for image pulls at the cluster level. When configured, this identity is used if a Pod’s service account does not explicitly specify an identity for pulling images. If not configured and no identity is specified at service account level, image will be pulled via anonymous authentication.",
  ).nullish(),
});

const ManagedClusterSecurityProfile: z.ZodType = z.looseObject({
  "defender": ManagedClusterSecurityProfileDefender.describe(
    "Microsoft Defender settings for the security profile.",
  ).nullish(),
  "azureKeyVaultKms": AzureKeyVaultKms.describe(
    "Azure Key Vault [key management service](https://kubernetes.io/docs/tasks/administer-cluster/kms-provider/) settings for the security profile.",
  ).nullish(),
  "kubernetesResourceObjectEncryptionProfile":
    KubernetesResourceObjectEncryptionProfile.describe(
      "Encryption at rest of Kubernetes resource objects. More information on this can be found under https://aka.ms/aks/kubernetesResourceObjectEncryption",
    ).nullish(),
  "workloadIdentity": ManagedClusterSecurityProfileWorkloadIdentity.describe(
    "Workload identity settings for the security profile. Workload identity enables Kubernetes applications to access Azure cloud resources securely with Azure AD. See https://aka.ms/aks/wi for more details.",
  ).nullish(),
  "imageCleaner": ManagedClusterSecurityProfileImageCleaner.describe(
    "Image Cleaner settings for the security profile.",
  ).nullish(),
  "imageIntegrity": ManagedClusterSecurityProfileImageIntegrity.describe(
    "Image integrity is a feature that works with Azure Policy to verify image integrity by signature. This will not have any effect unless Azure Policy is applied to enforce image signatures. See https://aka.ms/aks/image-integrity for how to use this feature via policy.",
  ).nullish(),
  "nodeRestriction": ManagedClusterSecurityProfileNodeRestriction.describe(
    "[Node Restriction](https://kubernetes.io/docs/reference/access-authn-authz/admission-controllers/#noderestriction) settings for the security profile.",
  ).nullish(),
  "customCATrustCertificates": z.array(z.string()).describe(
    "A list of up to 10 base64 encoded CAs that will be added to the trust store on all nodes in the cluster. For more information see [Custom CA Trust Certificates](https://learn.microsoft.com/en-us/azure/aks/custom-certificate-authority).",
  ).nullish(),
  "serviceAccountImagePullProfile": ServiceAccountImagePullProfile.describe(
    "Defines service account based image pull settings.",
  ).nullish(),
});

const ManagedClusterStorageProfileDiskCSIDriverQuickAttachDetach: z.ZodType = z
  .looseObject({
    "enabled": z.boolean().describe(
      "Whether to enable Quick Attach Detach for the AzureDisk CSI driver. The default value is false.",
    ).nullish(),
    "identity": UserAssignedIdentity.describe(
      "Identity used by Quick Attach Detach. This property is returned by GET and cannot be set by clients. The Quick Attach Detach feature uses a managed identity that is automatically created and managed by the AKS resource provider. In most scenarios, no user action is required. An exception applies when using customer-managed disks that are located outside of the AKS node resource group (Bring Your Own Disk scenario). In this case, users must grant the Quick Attach Detach managed identity the required permissions on the resource group containing the disk.",
    ).nullish(),
  });

const ManagedClusterStorageProfileDiskCSIDriver: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable AzureDisk CSI Driver. The default value is true.",
  ).nullish(),
  "quickAttachDetach":
    ManagedClusterStorageProfileDiskCSIDriverQuickAttachDetach.describe(
      "Quick Attach Detach settings for the AzureDisk CSI driver. Quick Attach Detach enables faster, higher-scale Azure Disk attach and detach operations for stateful AKS workloads by bypassing ARM/CRP control-plane bottlenecks. For more information, see https://aka.ms/aks/qad.",
    ).nullish(),
});

const ManagedClusterStorageProfileFileCSIDriver: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable AzureFile CSI Driver. The default value is true.",
  ).nullish(),
});

const ManagedClusterStorageProfileSnapshotController: z.ZodType = z.looseObject(
  {
    "enabled": z.boolean().describe(
      "Whether to enable Snapshot Controller. The default value is true.",
    ).nullish(),
  },
);

const ManagedClusterStorageProfileBlobCSIDriver: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable AzureBlob CSI Driver. The default value is false.",
  ).nullish(),
});

const ManagedClusterStorageProfile: z.ZodType = z.looseObject({
  "diskCSIDriver": ManagedClusterStorageProfileDiskCSIDriver.describe(
    "AzureDisk CSI Driver settings for the storage profile.",
  ).nullish(),
  "fileCSIDriver": ManagedClusterStorageProfileFileCSIDriver.describe(
    "AzureFile CSI Driver settings for the storage profile.",
  ).nullish(),
  "snapshotController": ManagedClusterStorageProfileSnapshotController.describe(
    "Snapshot Controller settings for the storage profile.",
  ).nullish(),
  "blobCSIDriver": ManagedClusterStorageProfileBlobCSIDriver.describe(
    "AzureBlob CSI Driver settings for the storage profile.",
  ).nullish(),
});

const ManagedClusterAppRoutingIstio: z.ZodType = z.looseObject({
  "mode": z.string().describe(
    "Whether to enable Istio as a Gateway API implementation for managed ingress with App Routing.",
  ).nullish(),
});

const ManagedClusterWebAppRoutingGatewayAPIImplementations: z.ZodType = z
  .looseObject({
    "appRoutingIstio": ManagedClusterAppRoutingIstio.describe(
      "Configuration for using a sidecar-less Istio control plane for managed ingress via the Gateway API with App Routing. See https://aka.ms/gateway-on-istio for information on using Istio for ingress via the Gateway API.",
    ).nullish(),
  });

const ManagedClusterIngressProfileNginx: z.ZodType = z.looseObject({
  "defaultIngressControllerType": z.string().describe(
    "Ingress type for the default NginxIngressController custom resource",
  ).nullish(),
});

const ManagedClusterIngressDefaultDomainProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe("Whether to enable Default Domain.")
    .nullish(),
  "domainName": z.string().describe(
    "The unique fully qualified domain name assigned to the cluster. This will not change even if disabled then reenabled.",
  ).nullish(),
});

const ManagedClusterIngressProfileWebAppRouting: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable the Application Routing add-on.",
  ).nullish(),
  "gatewayAPIImplementations":
    ManagedClusterWebAppRoutingGatewayAPIImplementations.describe(
      "Configurations for Gateway API providers to be used for managed ingress with App Routing. See https://aka.ms/k8s-gateway-api for more information on the Gateway API.",
    ).nullish(),
  "dnsZoneResourceIds": z.array(z.string()).describe(
    "Resource IDs of the DNS zones to be associated with the Application Routing add-on. Used only when Application Routing add-on is enabled. Public and private DNS zones can be in different resource groups, but all public DNS zones must be in the same resource group and all private DNS zones must be in the same resource group.",
  ).nullish(),
  "nginx": ManagedClusterIngressProfileNginx.describe(
    "Configuration for the default NginxIngressController. See more at https://learn.microsoft.com/en-us/azure/aks/app-routing-nginx-configuration#the-default-nginx-ingress-controller.",
  ).nullish(),
  "identity": UserAssignedIdentity.describe(
    "Managed identity of the Application Routing add-on. This is the identity that should be granted permissions, for example, to manage the associated Azure DNS resource and get certificates from Azure Key Vault. See [this overview of the add-on](https://learn.microsoft.com/en-us/azure/aks/web-app-routing?tabs=with-osm) for more instructions.",
  ).nullish(),
  "defaultDomain": ManagedClusterIngressDefaultDomainProfile.describe(
    "Configuration for the Default Domain. This is a unique, autogenerated domain that comes with a signed TLS Certificate allowing for secure HTTPS. See [the Default Domain documentation](https://aka.ms/aks/defaultdomain) for more instructions.",
  ).nullish(),
});

const ManagedClusterIngressProfileGatewayConfiguration: z.ZodType = z
  .looseObject({
    "installation": z.string().describe(
      "Configuration for the managed Gateway API installation. If not specified, the default is 'Disabled'. See https://aka.ms/k8s-gateway-api for more details.",
    ).nullish(),
  });

const ManagedClusterIngressProfileApplicationLoadBalancer: z.ZodType = z
  .looseObject({
    "enabled": z.boolean().describe(
      "Whether to enable Application Load Balancer.",
    ).nullish(),
    "identity": UserAssignedIdentity.describe(
      "Managed identity of the Application Load Balancer add-on. This is the identity that should be granted permissions to manage the associated Application Gateway for Containers resource.",
    ).nullish(),
  });

const ManagedClusterIngressProfile: z.ZodType = z.looseObject({
  "webAppRouting": ManagedClusterIngressProfileWebAppRouting.describe(
    "App Routing settings for the ingress profile. You can find an overview and onboarding guide for this feature at https://learn.microsoft.com/en-us/azure/aks/app-routing?tabs=default%2Cdeploy-app-default.",
  ).nullish(),
  "gatewayAPI": ManagedClusterIngressProfileGatewayConfiguration.describe(
    "Settings for the managed Gateway API installation",
  ).nullish(),
  "applicationLoadBalancer": ManagedClusterIngressProfileApplicationLoadBalancer
    .describe("Settings for the managed Application Load Balancer installation")
    .nullish(),
});

const ManagedClusterWorkloadAutoScalerProfileKeda: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe("Whether to enable KEDA.").nullish(),
});

const ManagedClusterWorkloadAutoScalerProfileVerticalPodAutoscaler: z.ZodType =
  z.looseObject({
    "enabled": z.boolean().describe(
      "Whether to enable VPA. Default value is false.",
    ).nullish(),
    "addonAutoscaling": z.string().describe(
      "Whether VPA add-on is enabled and configured to scale AKS-managed add-ons.",
    ).nullish(),
  });

const ManagedClusterWorkloadAutoScalerProfile: z.ZodType = z.looseObject({
  "keda": ManagedClusterWorkloadAutoScalerProfileKeda.describe(
    "KEDA (Kubernetes Event-driven Autoscaling) settings for the workload auto-scaler profile.",
  ).nullish(),
  "verticalPodAutoscaler":
    ManagedClusterWorkloadAutoScalerProfileVerticalPodAutoscaler.describe(
      "VPA (Vertical Pod Autoscaler) settings for the workload auto-scaler profile.",
    ).nullish(),
});

const ManagedClusterAzureMonitorProfileKubeStateMetrics: z.ZodType = z
  .looseObject({
    "metricLabelsAllowlist": z.string().describe(
      "Comma-separated list of additional Kubernetes label keys that will be used in the resource's labels metric (Example: 'namespaces=[k8s-label-1,k8s-label-n,...],pods=[app],...'). By default the metric contains only resource name and namespace labels.",
    ).nullish(),
    "metricAnnotationsAllowList": z.string().describe(
      "Comma-separated list of Kubernetes annotation keys that will be used in the resource's labels metric (Example: 'namespaces=[kubernetes.io/team,...],pods=[kubernetes.io/team],...'). By default the metric contains only resource name and namespace labels.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileMetricsControlPlane: z.ZodType = z
  .looseObject({
    "enabled": z.boolean().describe(
      "Whether to enable or disable collection of control plane metrics by the Azure Managed Prometheus addon. Defaults to disabled. See aka.ms/aks/controlplane-metrics for details.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileMetrics: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable or disable the Azure Managed Prometheus addon for Prometheus monitoring. See aka.ms/AzureManagedPrometheus-aks-enable for details on enabling and disabling.",
  ).nullish(),
  "kubeStateMetrics": ManagedClusterAzureMonitorProfileKubeStateMetrics
    .describe(
      "Kube State Metrics profile for the Azure Managed Prometheus addon. These optional settings are for the kube-state-metrics pod that is deployed with the addon. See aka.ms/AzureManagedPrometheus-optional-parameters for details.",
    ).nullish(),
  "controlPlane": ManagedClusterAzureMonitorProfileMetricsControlPlane.describe(
    "Control plane metrics collection profile for the Azure Managed Prometheus addon. Configures collection of operational runtime metrics from managed control plane components (kube-apiserver, etcd, etc). See aka.ms/aks/controlplane-metrics for an overview.",
  ).nullish(),
});

const ManagedClusterAzureMonitorProfileContainerInsights: z.ZodType = z
  .looseObject({
    "enabled": z.boolean().describe(
      "Indicates if Azure Monitor Container Insights Logs Addon is enabled or not.",
    ).nullish(),
    "logAnalyticsWorkspaceResourceId": z.string().describe(
      "Fully Qualified ARM Resource Id of Azure Log Analytics Workspace for storing Azure Monitor Container Insights Logs.",
    ).nullish(),
    "syslogPort": z.number().int().describe(
      "The syslog host port. If not specified, the default port is 28330.",
    ).nullish(),
    "disablePrometheusMetricsScraping": z.boolean().describe(
      "Indicates whether prometheus metrics scraping is disabled or not. If not specified the default is false i.e. the prometheus scraping is enabled.",
    ).nullish(),
    "containerNetworkLogs": z.string().describe(
      "Configures container network logs ingestion with Azure Monitor. The log types ingested are controlled by the associated CRD; if unspecified, defaults to `Disabled`. See https://aka.ms/ContainerNetworkLogsDoc and https://aka.ms/acns/howtoenablecnl for details.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoringAutoInstrumentation:
  z.ZodType = z.looseObject({
    "enabled": z.boolean().describe(
      "Indicates if Application Monitoring Auto-instrumentation is enabled or not.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryMetrics:
  z.ZodType = z.looseObject({
    "enabled": z.boolean().describe(
      "Indicates if Application Monitoring OpenTelemetry Metrics is enabled or not.",
    ).nullish(),
    "httpPort": z.number().int().describe(
      "The host port for OpenTelemetry HTTP/PROTOBUF metrics. If not specified, the default port is 28333.",
    ).nullish(),
    "grpcPort": z.number().int().describe(
      "The host port for OpenTelemetry GRPC metrics. If not specified, the default port is 28334.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryLogsAndTraces:
  z.ZodType = z.looseObject({
    "enabled": z.boolean().describe(
      "Indicates if Application Monitoring OpenTelemetry Logs and traces is enabled or not.",
    ).nullish(),
    "httpPort": z.number().int().describe(
      "The host port for OpenTelemetry HTTP/PROTOBUF logs and traces. If not specified, the default port is 28331.",
    ).nullish(),
    "grpcPort": z.number().int().describe(
      "The host port for OpenTelemetry GRPC logs and traces. If not specified, the default port is 28332.",
    ).nullish(),
  });

const ManagedClusterAzureMonitorProfileAppMonitoring: z.ZodType = z.looseObject(
  {
    "autoInstrumentation":
      ManagedClusterAzureMonitorProfileAppMonitoringAutoInstrumentation
        .describe(
          "Application Monitoring auto-instrumentation for AKS. Deploys a webhook that auto-instruments workloads with Microsoft OpenTelemetry Distros to collect OpenTelemetry metrics, logs, and traces. See https://aka.ms/AKSAppMonitoringDocs and https://aka.ms/AzureMonitorApplicationMonitoring for an overview.",
        ).nullish(),
    "openTelemetryMetrics":
      ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryMetrics
        .describe(
          "Application Monitoring OpenTelemetry Metrics Profile for AKS. Collects OpenTelemetry metrics of the application using Azure Monitor OpenTelemetry based SDKs. See https://aka.ms/AKSAppMonitoringDocs and https://aka.ms/AzureMonitorApplicationMonitoring for an overview.",
        ).nullish(),
    "openTelemetryLogsAndTraces":
      ManagedClusterAzureMonitorProfileAppMonitoringOpenTelemetryLogsAndTraces
        .describe(
          "Application Monitoring OpenTelemetry logs and traces profile for AKS. Collects OpenTelemetry logs and traces of the application using Azure Monitor OpenTelemetry based SDKs. See https://aka.ms/AKSAppMonitoringDocs and https://aka.ms/AzureMonitorApplicationMonitoring for an overview.",
        ).nullish(),
  },
);

const ManagedClusterAzureMonitorProfile: z.ZodType = z.looseObject({
  "metrics": ManagedClusterAzureMonitorProfileMetrics.describe(
    "Metrics profile for the Azure Monitor managed service for Prometheus addon. Collect out-of-the-box Kubernetes infrastructure metrics to send to an Azure Monitor Workspace and configure additional scraping for custom targets. See aka.ms/AzureManagedPrometheus for an overview.",
  ).nullish(),
  "containerInsights": ManagedClusterAzureMonitorProfileContainerInsights
    .describe(
      "Set this to enable and configure Azure Monitor Container Insights for the cluster, which collects Kubernetes events, inventory, and container stdout & stderr logs. See aka.ms/AzureMonitorContainerInsights for an overview.",
    ).nullish(),
  "appMonitoring": ManagedClusterAzureMonitorProfileAppMonitoring.describe(
    "Application Monitoring Profile for Kubernetes Application Container. Collects application logs, metrics and traces through auto-instrumentation of the application using Azure Monitor OpenTelemetry based SDKs. See aka.ms/AzureMonitorApplicationMonitoring for an overview.",
  ).nullish(),
});

const IstioIngressGateway: z.ZodType = z.looseObject({
  "mode": z.string().describe("Mode of an ingress gateway.").nullish(),
  "enabled": z.boolean().describe("Whether to enable the ingress gateway.")
    .nullish(),
});

const IstioEgressGateway: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe("Whether to enable the egress gateway.")
    .nullish(),
  "name": z.string().describe("Name of the Istio add-on egress gateway.")
    .nullish(),
  "namespace": z.string().describe(
    "Namespace that the Istio add-on egress gateway should be deployed in. If unspecified, the default is aks-istio-egress.",
  ).nullish(),
  "gatewayConfigurationName": z.string().describe(
    "Name of the gateway configuration custom resource for the Istio add-on egress gateway. Must be specified when enabling the Istio egress gateway. Must be deployed in the same namespace that the Istio egress gateway will be deployed in.",
  ).nullish(),
});

const IstioComponents: z.ZodType = z.looseObject({
  "ingressGateways": z.array(IstioIngressGateway).describe(
    "Istio ingress gateways.",
  ).nullish(),
  "egressGateways": z.array(IstioEgressGateway).describe(
    "Istio egress gateways.",
  ).nullish(),
  "proxyRedirectionMechanism": z.string().describe(
    "Mode of traffic redirection.",
  ).nullish(),
});

const IstioPluginCertificateAuthority: z.ZodType = z.looseObject({
  "keyVaultId": z.string().describe("The resource ID of the Key Vault.")
    .nullish(),
  "certObjectName": z.string().describe(
    "Intermediate certificate object name in Azure Key Vault.",
  ).nullish(),
  "keyObjectName": z.string().describe(
    "Intermediate certificate private key object name in Azure Key Vault.",
  ).nullish(),
  "rootCertObjectName": z.string().describe(
    "Root certificate object name in Azure Key Vault.",
  ).nullish(),
  "certChainObjectName": z.string().describe(
    "Certificate chain object name in Azure Key Vault.",
  ).nullish(),
});

const IstioCertificateAuthority: z.ZodType = z.looseObject({
  "plugin": IstioPluginCertificateAuthority.describe(
    "Plugin certificates information for Service Mesh.",
  ).nullish(),
});

const IstioServiceMesh: z.ZodType = z.looseObject({
  "components": IstioComponents.describe("Istio components configuration.")
    .nullish(),
  "certificateAuthority": IstioCertificateAuthority.describe(
    "Istio Service Mesh Certificate Authority (CA) configuration. For now, we only support plugin certificates as described here https://aka.ms/asm-plugin-ca",
  ).nullish(),
  "revisions": z.array(z.string()).describe(
    "The list of revisions of the Istio control plane. When an upgrade is not in progress, this holds one value. When canary upgrade is in progress, this can only hold two consecutive values. For more information, see: https://learn.microsoft.com/en-us/azure/aks/istio-upgrade",
  ).nullish(),
});

const ServiceMeshProfile: z.ZodType = z.looseObject({
  "mode": z.string().describe("Mode of the service mesh.").nullish(),
  "istio": IstioServiceMesh.describe("Istio service mesh configuration.")
    .nullish(),
});

const ManagedClusterCostAnalysis: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable cost analysis. The Managed Cluster sku.tier must be set to 'Standard' or 'Premium' to enable this feature. Enabling this will add Kubernetes Namespace and Deployment details to the Cost Analysis views in the Azure portal. If not specified, the default is false. For more information see aka.ms/aks/docs/cost-analysis.",
  ).nullish(),
});

const ManagedClusterMetricsProfile: z.ZodType = z.looseObject({
  "costAnalysis": ManagedClusterCostAnalysis.describe(
    "The configuration for detailed per-Kubernetes resource cost analysis.",
  ).nullish(),
});

const ManagedClusterNodeProvisioningProfile: z.ZodType = z.looseObject({
  "mode": z.string().describe(
    "The node provisioning mode. If not specified, the default is Manual.",
  ).nullish(),
  "defaultNodePools": z.string().describe(
    "The set of default Karpenter NodePools (CRDs) configured for node provisioning. This field has no effect unless mode is 'Auto'. Warning: Changing this from Auto to None on an existing cluster will cause the default Karpenter NodePools to be deleted, which will drain and delete the nodes associated with those pools. It is strongly recommended to not do this unless there are idle nodes ready to take the pods evicted by that action. If not specified, the default is Auto. For more information see aka.ms/aks/nap#node-pools.",
  ).nullish(),
});

const ManagedClusterBootstrapProfile: z.ZodType = z.looseObject({
  "artifactSource": z.string().describe(
    "The artifact source. The source where the artifacts are downloaded from.",
  ).nullish(),
  "containerRegistryId": z.string().describe(
    "The resource Id of Azure Container Registry. The registry must have private network access, premium SKU and zone redundancy.",
  ).nullish(),
});

const ManagedClusterAIToolchainOperatorProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable AI toolchain operator to the cluster. Indicates if AI toolchain operator  enabled or not.",
  ).nullish(),
});

const ManagedClusterAgentSandboxProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the Agent Sandbox core extension is enabled for the cluster. On cluster creation, the default is false.",
  ).nullish(),
});

const ManagedClusterPodSnapshotProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether the Pod Snapshot Restore core extension is enabled for the managed cluster.",
  ).nullish(),
});

const SchedulerInstanceProfile: z.ZodType = z.looseObject({
  "schedulerConfigMode": z.string().describe(
    "The configuration mode to be used by the AKS-managed scheduler.",
  ).nullish(),
});

const SchedulerProfile: z.ZodType = z.looseObject({
  "upstream": SchedulerInstanceProfile.describe(
    "Profile with settings related to upstream variant of kube-scheduler (https://github.com/kubernetes/kubernetes/tree/master/pkg/scheduler).",
  ).nullish(),
});

const ManagedClusterHostedSystemProfile: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether to enable hosted system addons for the cluster.",
  ).nullish(),
  "systemNodeSubnetID": z.string().describe(
    "The ID of the subnet that will be joined by system nodes managed and hosted by AKS for running critical system addons. This ID must be provided together with `nodeSubnetID` and `apiserverAccessProfile.subnetId`, and all three subnet IDs must belong to the same VNet. If you don’t specify it, AKS will create a subnet in the managed resource group using a default /26 CIDR.",
  ).nullish(),
  "nodeSubnetID": z.string().describe(
    "The ID of the subnet that will be joined by worker nodes managed by node auto provisioner for running workload pods in your tenant. This must be provided together with `systemNodeSubnetID` and `apiserverAccessProfile.subnetId`, and all three subnet IDs must be in the same VNet. If you don’t specify it, AKS will create a subnet in the managed resource group using a default /16 CIDR.",
  ).nullish(),
});

const ManagedClusterHealthMonitorProfile: z.ZodType = z.looseObject({
  "enableContinuousControlPlaneAndAddonMonitor": z.boolean().describe(
    "Whether to enable continuous control plane and addon monitor.",
  ).nullish(),
  "enableOnDemandMonitor": z.boolean().describe(
    "Whether to enable on-demand monitor.",
  ).nullish(),
});

const ManagedClusterControlPlaneScalingProfile: z.ZodType = z.looseObject({
  "scalingSize": z.string().describe(
    "The scaling size of the control plane. Scaling sizes offer guaranteed capacity and predictable Kubernetes performance beyond standard tier defaults. Higher H sizes provide increased performance guarantees. See https://aka.ms/aks/hyperscale for performance metrics details for each size.",
  ).nullish(),
});

const NodeDisruptionProfile: z.ZodType = z.looseObject({
  "nodeDisruptionPolicy": z.string().describe(
    "The policy configuration for when to allow certain operations which require node re-image and trigger redeployment. For example, some operations, such as updating the .properties.ManagedClusterSecurityProfile.customCATrustCertificates field on an existing managed cluster, trigger rolling updates of the nodes. This setting allows control over when such updates are accepted. The default is 'Allow'. For a full list of covered operations see aka.ms/aks/nodedisruptionpolicy\".",
  ).nullish(),
});

const ManagedClusterStatus: z.ZodType = z.looseObject({
  "provisioningError": ErrorDetail.describe(
    "The error details information of the managed cluster. Preserves the detailed info of failure. If there was no error, this field is omitted.",
  ).nullish(),
});

const ManagedClusterProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe("The current provisioning state.")
    .nullish(),
  "powerState": PowerState.describe("The Power State of the cluster.")
    .nullish(),
  "creationData": CreationData.describe(
    "CreationData to be used to specify the source Snapshot ID if the cluster will be created/upgraded using a snapshot.",
  ).nullish(),
  "maxAgentPools": z.number().int().describe(
    "The max number of agent pools for the managed cluster.",
  ).nullish(),
  "kubernetesVersion": z.string().describe(
    "The version of Kubernetes specified by the user. Both patch version <major.minor.patch> (e.g. 1.20.13) and <major.minor> (e.g. 1.20) are supported. When <major.minor> is specified, the latest supported GA patch version is chosen automatically. Updating the cluster with the same <major.minor> once it has been created (e.g. 1.14.x -> 1.14) will not trigger an upgrade, even if a newer patch version is available. When you upgrade a supported AKS cluster, Kubernetes minor versions cannot be skipped. All upgrades must be performed sequentially by major version number. For example, upgrades between 1.14.x -> 1.15.x or 1.15.x -> 1.16.x are allowed, however 1.14.x -> 1.16.x is not allowed. See [upgrading an AKS cluster](https://docs.microsoft.com/azure/aks/upgrade-cluster) for more details.",
  ).nullish(),
  "currentKubernetesVersion": z.string().describe(
    "The version of Kubernetes the Managed Cluster is running. If kubernetesVersion was a fully specified version <major.minor.patch>, this field will be exactly equal to it. If kubernetesVersion was <major.minor>, this field will contain the full <major.minor.patch> version being used.",
  ).nullish(),
  "dnsPrefix": z.string().describe(
    "The DNS prefix of the Managed Cluster. This cannot be updated once the Managed Cluster has been created.",
  ).nullish(),
  "fqdnSubdomain": z.string().describe(
    "The FQDN subdomain of the private cluster with custom private dns zone. This cannot be updated once the Managed Cluster has been created.",
  ).nullish(),
  "fqdn": z.string().describe("The FQDN of the master pool.").nullish(),
  "privateFQDN": z.string().describe("The FQDN of private cluster.").nullish(),
  "azurePortalFQDN": z.string().describe(
    "The special FQDN used by the Azure Portal to access the Managed Cluster. This FQDN is for use only by the Azure Portal and should not be used by other clients. The Azure Portal requires certain Cross-Origin Resource Sharing (CORS) headers to be sent in some responses, which Kubernetes APIServer doesn't handle by default. This special FQDN supports CORS, allowing the Azure Portal to function properly.",
  ).nullish(),
  "agentPoolProfiles": z.array(ManagedClusterAgentPoolProfile).describe(
    "The agent pool properties.",
  ).nullish(),
  "linuxProfile": ContainerServiceLinuxProfile.describe(
    "The profile for Linux VMs in the Managed Cluster.",
  ).nullish(),
  "windowsProfile": ManagedClusterWindowsProfile.describe(
    "The profile for Windows VMs in the Managed Cluster.",
  ).nullish(),
  "servicePrincipalProfile": ManagedClusterServicePrincipalProfile.describe(
    "Information about a service principal identity for the cluster to use for manipulating Azure APIs.",
  ).nullish(),
  "addonProfiles": z.record(z.string(), ManagedClusterAddonProfile.nullable())
    .describe("The profile of managed cluster add-on.").nullish(),
  "podIdentityProfile": ManagedClusterPodIdentityProfile.describe(
    "The pod identity profile of the Managed Cluster. See [use AAD pod identity](https://docs.microsoft.com/azure/aks/use-azure-ad-pod-identity) for more details on AAD pod identity integration.",
  ).nullish(),
  "oidcIssuerProfile": ManagedClusterOIDCIssuerProfile.describe(
    "The OIDC issuer profile of the Managed Cluster.",
  ).nullish(),
  "nodeResourceGroup": z.string().describe(
    "The name of the resource group containing agent pool nodes.",
  ).nullish(),
  "nodeResourceGroupProfile": ManagedClusterNodeResourceGroupProfile.describe(
    "Profile of the node resource group configuration.",
  ).nullish(),
  "enableRBAC": z.boolean().describe(
    "Whether to enable Kubernetes Role-Based Access Control.",
  ).nullish(),
  "supportPlan": z.string().describe(
    "The support plan for the Managed Cluster. If unspecified, the default is 'KubernetesOfficial'.",
  ).nullish(),
  "enableFIPS": z.boolean().describe(
    "Whether to enable FIPS mode at the cluster level. When enabled, this setting enforces FIPS compliance for all AKS-managed components, such as the node operating system, addons, and [managed containerized components](https://aka.ms/aks/components/docs). See [Enable cluster-wide FIPS](https://aka.ms/aks/fips) for more details. When this property is enabled, all node pools in the cluster must also be FIPS-enabled. Although this property is available in a stable API version, cluster-wide FIPS remains a preview feature. Write requests whose resulting cluster state has this property set to true require the `Microsoft.ContainerService/EnableFIPSPreview` subscription feature registration.",
  ).nullish(),
  "enableNodeHardening": z.boolean().describe(
    "Whether to enable node hardening at the cluster level. When enabled, AKS applies hardened defaults for soft eviction thresholds, kube-reserved, and system-reserved on all Linux node pools in the cluster. Per-node-pool kubeletConfig settings take precedence over hardening defaults. On agent pools running Kubernetes 1.37 or later, node hardening is enabled by default and cannot be disabled; setting this field to false has no effect on those pools.",
  ).nullish(),
  "enableNamespaceResources": z.boolean().describe(
    "Enable namespace as Azure resource. The default value is false. It can be enabled/disabled on creation and updating of the managed cluster. See [https://aka.ms/NamespaceARMResource](https://aka.ms/NamespaceARMResource) for more details on Namespace as a ARM Resource.",
  ).nullish(),
  "networkProfile": ContainerServiceNetworkProfile.describe(
    "The network configuration profile.",
  ).nullish(),
  "aadProfile": ManagedClusterAADProfile.describe(
    "The Azure Active Directory configuration.",
  ).nullish(),
  "autoUpgradeProfile": ManagedClusterAutoUpgradeProfile.describe(
    "The auto upgrade configuration.",
  ).nullish(),
  "upgradeSettings": ClusterUpgradeSettings.describe(
    "Settings for upgrading a cluster.",
  ).nullish(),
  "autoScalerProfile": ManagedClusterPropertiesAutoScalerProfile.describe(
    "Parameters to be applied to the cluster-autoscaler when enabled",
  ).nullish(),
  "apiServerAccessProfile": ManagedClusterAPIServerAccessProfile.describe(
    "The access profile for managed cluster API server.",
  ).nullish(),
  "diskEncryptionSetID": z.string().describe(
    "The Resource ID of the disk encryption set to use for enabling encryption at rest. This is of the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/diskEncryptionSets/{encryptionSetName}'",
  ).nullish(),
  "identityProfile": z.record(z.string(), UserAssignedIdentity.nullable())
    .describe(
      'The user identity associated with the managed cluster. This identity will be used by the kubelet. Only one user assigned identity is allowed. The only accepted key is "kubeletidentity", with value of "resourceId": "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}".',
    ).nullish(),
  "privateLinkResources": z.array(PrivateLinkResource).describe(
    "Private link resources associated with the cluster.",
  ).nullish(),
  "disableLocalAccounts": z.boolean().describe(
    "If local accounts should be disabled on the Managed Cluster. If set to true, getting static credentials will be disabled for this cluster. This must only be used on Managed Clusters that are AAD enabled. For more details see [disable local accounts](https://docs.microsoft.com/azure/aks/managed-aad#disable-local-accounts-preview).",
  ).nullish(),
  "httpProxyConfig": ManagedClusterHTTPProxyConfig.describe(
    "Configurations for provisioning the cluster with HTTP proxy servers.",
  ).nullish(),
  "securityProfile": ManagedClusterSecurityProfile.describe(
    "Security profile for the managed cluster.",
  ).nullish(),
  "storageProfile": ManagedClusterStorageProfile.describe(
    "Storage profile for the managed cluster.",
  ).nullish(),
  "ingressProfile": ManagedClusterIngressProfile.describe(
    "Ingress profile for the managed cluster.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "PublicNetworkAccess of the managedCluster. Allow or deny public network access for AKS",
  ).nullish(),
  "workloadAutoScalerProfile": ManagedClusterWorkloadAutoScalerProfile.describe(
    "Workload Auto-scaler profile for the managed cluster.",
  ).nullish(),
  "azureMonitorProfile": ManagedClusterAzureMonitorProfile.describe(
    "Azure Monitor addon profiles for monitoring the managed cluster.",
  ).nullish(),
  "serviceMeshProfile": ServiceMeshProfile.describe(
    "Service mesh profile for a managed cluster.",
  ).nullish(),
  "resourceUID": z.string().describe(
    "The resourceUID uniquely identifies ManagedClusters that reuse ARM ResourceIds (i.e: create, delete, create sequence)",
  ).nullish(),
  "metricsProfile": ManagedClusterMetricsProfile.describe(
    "Optional cluster metrics configuration.",
  ).nullish(),
  "nodeProvisioningProfile": ManagedClusterNodeProvisioningProfile.describe(
    "Node provisioning settings that apply to the whole cluster.",
  ).nullish(),
  "bootstrapProfile": ManagedClusterBootstrapProfile.describe(
    "Profile of the cluster bootstrap configuration.",
  ).nullish(),
  "aiToolchainOperatorProfile": ManagedClusterAIToolchainOperatorProfile
    .describe("AI toolchain operator settings that apply to the whole cluster.")
    .nullish(),
  "agentSandboxProfile": ManagedClusterAgentSandboxProfile.describe(
    "Agent Sandbox settings that apply to the whole cluster.",
  ).nullish(),
  "podSnapshotProfile": ManagedClusterPodSnapshotProfile.describe(
    "The Pod Snapshot Restore profile for the managed cluster.",
  ).nullish(),
  "schedulerProfile": SchedulerProfile.describe(
    "Profile with scheduler-related settings, like the configuration mode for each scheduler managed by AKS. See https://aka.ms/aks/scheduler-profile.",
  ).nullish(),
  "hostedSystemProfile": ManagedClusterHostedSystemProfile.describe(
    "Settings for hosted system addons. For more information, see https://aka.ms/aks/automatic/systemcomponents.",
  ).nullish(),
  "healthMonitorProfile": ManagedClusterHealthMonitorProfile.describe(
    "Health monitor profile for the managed cluster.",
  ).nullish(),
  "controlPlaneScalingProfile": ManagedClusterControlPlaneScalingProfile
    .describe(
      "Profile for providing scaled and performance guaranteed control plane capacity to deliver consistent performance under high workload. Requires Kubernetes version 1.33.0 or later.",
    ).nullish(),
  "nodeDisruptionProfile": NodeDisruptionProfile.describe(
    "Node disruption profile for a managed cluster.",
  ).nullish(),
  "status": ManagedClusterStatus.describe(
    "Contains read-only information about the Managed Cluster.",
  ).nullish(),
});

const ManagedClusterSKU: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of a managed cluster SKU.").nullish(),
  "tier": z.string().describe(
    "The tier of a managed cluster SKU. If not specified, the default is 'Free'. See [AKS Pricing Tier](https://learn.microsoft.com/azure/aks/free-standard-pricing-tiers) for more details.",
  ).nullish(),
});

const ExtendedLocation: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const DelegatedResource: z.ZodType = z.looseObject({
  "resourceId": z.string().describe(
    "The ARM resource id of the delegated resource - internal use only.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the delegated resource - internal use only.",
  ).nullish(),
  "referralResource": z.string().describe(
    "The delegation id of the referral delegation (optional) - internal use only.",
  ).nullish(),
  "location": z.string().describe(
    "The source resource location - internal use only.",
  ).nullish(),
});

const ManagedServiceIdentityUserAssignedIdentitiesValue: z.ZodType = z
  .looseObject({
    "principalId": z.string().describe(
      "The principal id of user assigned identity.",
    ).nullish(),
    "clientId": z.string().describe("The client id of user assigned identity.")
      .nullish(),
  });

const ManagedClusterIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the system assigned identity which is used by master components.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the system assigned identity which is used by master components.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the managed cluster. For more information see [use managed identities in AKS](https://docs.microsoft.com/azure/aks/use-managed-identity).",
  ).nullish(),
  "delegatedResources": z.record(z.string(), DelegatedResource.nullable())
    .describe(
      "The delegated identity resources assigned to this managed cluster. This can only be set by another Azure Resource Provider, and managed cluster only accept one delegated identity resource. Internal use only.",
    ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ManagedServiceIdentityUserAssignedIdentitiesValue.nullable(),
  ).describe(
    "The user identity associated with the managed cluster. This identity will be used in control plane. Only one user assigned identity is allowed. The keys must be ARM resource IDs in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ManagedCluster: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the managed cluster resource.")
    .nullish(),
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
  "properties": ManagedClusterProperties.describe(
    "Properties of a managed cluster.",
  ).nullish(),
  "eTag": z.string().describe(
    "If eTag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
  "sku": ManagedClusterSKU.describe("The managed cluster SKU.").nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the Virtual Machine.",
  ).nullish(),
  "identity": ManagedClusterIdentity.describe(
    "The identity of the managed cluster, if configured.",
  ).nullish(),
  "kind": z.string().describe(
    "This is primarily used to expose different UI experiences in the portal for different kinds",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ManagedClusterPropertiesCreate.nullish(),
  "sku": ManagedClusterSKUCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "identity": ManagedClusterIdentityCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
  "name": z.string().describe(
    "Name of the managed-cluster (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ManagedClusterPropertiesInput.describe(
    "Properties of a managed cluster.",
  ).nullish(),
  "sku": ManagedClusterSKUInput.describe("The managed cluster SKU.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the Virtual Machine.",
  ).nullish(),
  "identity": ManagedClusterIdentityInput.describe(
    "The identity of the managed cluster, if configured.",
  ).nullish(),
  "kind": z.string().describe(
    "This is primarily used to expose different UI experiences in the portal for different kinds",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters. Registered at `@swamp/azure/containerservice/managed-cluster`. */
export const model = {
  type: "@swamp/azure/containerservice/managed-cluster",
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
      toVersion: "2026.12.22.1",
      description:
        "API versions added: 2026-10-02-preview, 2026-10-01. Nested fields added: properties.agentPoolProfiles[].networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfigurations, properties.agentPoolProfiles[].flexNodesProfile",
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
        "Microsoft.ContainerService/managedClusters as last read from Azure",
      schema: ManagedCluster,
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
      description: "A managed-cluster found by list, named from its ARM ID",
      schema: ManagedCluster,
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
        "Create the managed-cluster, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "if-match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "if-none-match": z.string().describe(
          "The request should only proceed if no entity matches this string.",
        ).optional(),
      }),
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
      description: "Gets a managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates tags on a managed cluster.",
      arguments: z.object({
        "if-match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a managed cluster.",
      arguments: z.object({
        "if-match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
        "ignore-pod-disruption-budget": z.boolean().describe(
          "ignore-pod-disruption-budget=true to delete those pods on a node without considering Pod Disruption Budget",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "getAccessProfile": {
      description:
        "**WARNING**: This API will be deprecated. Instead use [ListClusterUserCredentials](https://docs.microsoft.com/rest/api/aks/managedclusters/listclusterusercredentials) or [ListClusterAdminCredentials](https://docs.microsoft.com/rest/api/aks/managedclusters/listclusteradmincredentials) .",
      arguments: z.object({
        "roleName": z.string().describe("Path parameter roleName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAccessProfile"],
          "getAccessProfile",
          args,
          false,
          "secretResult",
        ),
    },
    "listClusterAdminCredentials": {
      description: "Lists the admin credentials of a managed cluster.",
      arguments: z.object({
        "server-fqdn": z.string().describe(
          "server fqdn type for credentials to be returned",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listClusterAdminCredentials"],
          "listClusterAdminCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "listClusterUserCredentials": {
      description: "Lists the user credentials of a managed cluster.",
      arguments: z.object({
        "server-fqdn": z.string().describe(
          "server fqdn type for credentials to be returned",
        ).optional(),
        "format": z.string().describe(
          "Only apply to AAD clusters, specifies the format of returned kubeconfig. Format 'azure' will return azure auth-provider kubeconfig; format 'exec' will return exec format kubeconfig, which requires kubelogin binary in the path. Known values: azure, exec.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listClusterUserCredentials"],
          "listClusterUserCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "listClusterMonitoringUserCredentials": {
      description:
        "Lists the cluster monitoring user credentials of a managed cluster.",
      arguments: z.object({
        "server-fqdn": z.string().describe(
          "server fqdn type for credentials to be returned",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listClusterMonitoringUserCredentials"],
          "listClusterMonitoringUserCredentials",
          args,
          false,
          "secretResult",
        ),
    },
    "resetServicePrincipalProfile": {
      description:
        "This action cannot be performed on a cluster that is not using a service principal",
      arguments: z.object({
        "clientId": z.string().describe("The ID for the service principal.")
          .nullish(),
        "secret": z.string().meta({ sensitive: true }).describe(
          "The secret password associated with the service principal in plain text.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetServicePrincipalProfile"],
          "resetServicePrincipalProfile",
          args,
          true,
        ),
    },
    "resetAADProfile": {
      description:
        "**WARNING**: This API will be deprecated. Please see [AKS-managed Azure Active Directory integration](https://aka.ms/aks-managed-aad) to update your cluster with AKS-managed Azure AD.",
      arguments: z.object({
        "managed": z.boolean().describe("Whether to enable managed AAD.")
          .nullish(),
        "enableAzureRBAC": z.boolean().describe(
          "Whether to enable Azure RBAC for Kubernetes authorization.",
        ).nullish(),
        "adminGroupObjectIDs": z.array(z.string()).describe(
          "The list of AAD group object IDs that will have admin role of the cluster.",
        ).nullish(),
        "clientAppID": z.string().describe(
          "(DEPRECATED) The client AAD application ID. Learn more at https://aka.ms/aks/aad-legacy.",
        ).nullish(),
        "serverAppID": z.string().describe(
          "(DEPRECATED) The server AAD application ID. Learn more at https://aka.ms/aks/aad-legacy.",
        ).nullish(),
        "serverAppSecret": z.string().meta({ sensitive: true }).describe(
          "(DEPRECATED) The server AAD application secret. Learn more at https://aka.ms/aks/aad-legacy.",
        ).nullish(),
        "tenantID": z.string().describe(
          "The AAD tenant ID to use for authentication. If not specified, will use the tenant of the deployment subscription.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetAADProfile"],
          "resetAADProfile",
          args,
          true,
        ),
    },
    "rotateClusterCertificates": {
      description:
        "See [Certificate rotation](https://docs.microsoft.com/azure/aks/certificate-rotation) for more details about rotating managed cluster certificates.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rotateClusterCertificates"],
          "rotateClusterCertificates",
          args,
          true,
        ),
    },
    "abortLatestOperation": {
      description:
        "Aborts the currently running operation on the managed cluster. The Managed Cluster will be moved to a Canceling state and eventually to a Canceled state when cancellation finishes. If the operation completes before cancellation can take place, a 409 error code is returned.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["abortLatestOperation"],
          "abortLatestOperation",
          args,
          true,
        ),
    },
    "rotateServiceAccountSigningKeys": {
      description:
        "Rotates the service account signing keys of a managed cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rotateServiceAccountSigningKeys"],
          "rotateServiceAccountSigningKeys",
          args,
          true,
        ),
    },
    "stop": {
      description:
        "This can only be performed on Azure Virtual Machine Scale set backed clusters. Stopping a cluster stops the control plane and agent nodes entirely, while maintaining all object and cluster state. A cluster does not accrue charges while it is stopped. See [stopping a cluster](https://docs.microsoft.com/azure/aks/start-stop-cluster) for more details about stopping a cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "start": {
      description:
        "See [starting a cluster](https://docs.microsoft.com/azure/aks/start-stop-cluster) for more details about starting a cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "runCommand": {
      description:
        "AKS will create a pod to run the command. This is primarily useful for private clusters. For more information see [AKS Run Command](https://docs.microsoft.com/azure/aks/private-clusters#aks-run-command-preview).",
      arguments: z.object({
        "command": z.string().describe("The command to run.").nullish(),
        "context": z.string().describe(
          "A base64 encoded zip file containing the files required by the command.",
        ).nullish(),
        "clusterToken": z.string().meta({ sensitive: true }).describe(
          "AuthToken issued for AKS AAD Server App.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runCommand"],
          "runCommand",
          args,
          true,
        ),
    },
    "getCommandResult": {
      description:
        "Gets the results of a command which has been run on the Managed Cluster.",
      arguments: z.object({
        "commandId": z.string().describe("Path parameter commandId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getCommandResult"],
          "getCommandResult",
          args,
          false,
        ),
    },
    "listOutboundNetworkDependenciesEndpoints": {
      description:
        "Gets a list of egress endpoints (network endpoints of all outbound dependencies) in the specified managed cluster. The operation returns properties of each egress endpoint.",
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
    "rebalanceLoadBalancers": {
      description: "Rebalance nodes across specific load balancers.",
      arguments: z.object({
        "loadBalancerNames": z.array(z.string()).describe(
          "The load balancer names list.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["rebalanceLoadBalancers"],
          "rebalanceLoadBalancers",
          args,
          true,
        ),
    },
    "getAvailableAgentPoolVersions": {
      description:
        "See [supported Kubernetes versions](https://docs.microsoft.com/azure/aks/supported-kubernetes-versions) for more details about the version lifecycle.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAvailableAgentPoolVersions"],
          "getAvailableAgentPoolVersions",
          args,
          false,
        ),
    },
    "privateLinkResourcesList": {
      description:
        "To learn more about private clusters, see: https://docs.microsoft.com/azure/aks/private-clusters",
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
    "post": {
      description:
        "Gets the private link service ID for the specified managed cluster.",
      arguments: z.object({
        "id": z.string().describe("The ID of the private link resource.")
          .nullish(),
        "nameArg": z.string().describe(
          "The name of the private link resource. See [naming rules](https://aka.ms/search-naming-rules) for more details.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
        "groupId": z.string().describe("The group ID of the resource.")
          .nullish(),
        "requiredMembers": z.array(z.string()).describe(
          "The RequiredMembers of the resource",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["post"], "post", args, true),
    },
    "operationStatusResultList": {
      description: "Gets a list of operations in the specified managedCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["operationStatusResultList"],
          "operationStatusResultList",
          args,
          false,
        ),
    },
    "operationStatusResultGet": {
      description:
        "Get the status of a specific operation in the specified managed cluster.",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["operationStatusResultGet"],
          "operationStatusResultGet",
          args,
          false,
        ),
    },
    "generate": {
      description:
        "Generates (or refreshes) an upgrade readiness evaluation for the managed cluster.",
      arguments: z.object({
        "upgradeType": z.union([
          z.string(),
          z.literal("ControlPlane"),
          z.literal("AgentPool"),
          z.literal("NodeImage"),
          z.literal("ControlPlaneAndAgentPools"),
        ]).describe(
          "The type of upgrade to evaluate. Known values: ControlPlane, AgentPool, NodeImage, ControlPlaneAndAgentPools.",
        ).nullish(),
        "targetKubernetesVersion": z.string().describe(
          "The target Kubernetes version to evaluate.",
        ).nullish(),
        "agentPoolName": z.string().describe(
          "The name of the agent pool to evaluate.",
        ).nullish(),
        "targetNodeImageVersion": z.string().describe(
          "The target node OS image version to evaluate. If omitted, the server resolves and evaluates the latest available node image. The resolved full version is always returned in the generated insight's read-only `targetNodeImageVersion` property.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["generate"], "generate", args, true),
    },
  },
};
