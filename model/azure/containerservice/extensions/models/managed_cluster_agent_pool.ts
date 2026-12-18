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

// Auto-generated extension model for @swamp/azure/containerservice/managed-cluster-agent-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerService/managedClusters/agentPools.
 *
 * Agent Pool.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}",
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
    ],
    "headers": [
      {
        "arg": "if-match",
        "wire": "if-match",
      },
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
    ],
  },
  "abortLatestOperation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/abort",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
  "completeUpgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/completeUpgrade",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
    ],
  },
  "deleteMachines": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/deleteMachines",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "machineNames",
        "wire": "machineNames",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
      "2024-04-02-preview",
      "2024-03-02-preview",
      "2024-02-02-preview",
      "2024-01-02-preview",
      "2023-11-02-preview",
      "2023-10-02-preview",
    ],
  },
  "upgradeNodeImageVersion": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/upgradeNodeImageVersion",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
    ],
  },
  "listBootstrapData": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/listBootstrapData",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
      "2026-05-02-preview",
    ],
  },
  "listByAgentPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/operations",
    "lro": false,
    "query": [
      {
        "arg": "activeOnly",
        "wire": "activeOnly",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-02-preview",
      "2026-08-02-preview",
      "2026-07-02-preview",
      "2026-06-02-preview",
    ],
  },
  "getByAgentPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}/operations/{operationId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerService",
    "resourceType": "managedClusters/agentPools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerService/managedClusters/{resourceName}/agentPools/{agentPoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "agentPoolName": "name",
    },
    "knownApiVersions": [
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-10-01",
        null,
      ],
      [
        "properties.osDiskType",
        "2020-09-01",
        null,
      ],
      [
        "properties.kubeletDiskType",
        "2020-12-01",
        null,
      ],
      [
        "properties.workloadRuntime",
        "2021-08-01",
        null,
      ],
      [
        "properties.messageOfTheDay",
        "2024-10-01",
        null,
      ],
      [
        "properties.podSubnetID",
        "2020-11-01",
        null,
      ],
      [
        "properties.podIPAllocationMode",
        "2025-04-01",
        null,
      ],
      [
        "properties.osSKU",
        "2021-03-01",
        null,
      ],
      [
        "properties.scaleDownMode",
        "2021-07-01",
        null,
      ],
      [
        "properties.mode",
        "2020-03-01",
        null,
      ],
      [
        "properties.nodeImageVersion",
        "2020-04-01",
        null,
      ],
      [
        "properties.upgradeStrategy",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.enableOSDiskFullCaching",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.upgradeSettings",
        "2020-04-01",
        null,
      ],
      [
        "properties.upgradeSettings.maxSurge",
        "2020-04-01",
        null,
      ],
      [
        "properties.upgradeSettings.maxUnavailable",
        "2025-03-01",
        null,
      ],
      [
        "properties.upgradeSettings.maxBlockedNodes",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.upgradeSettings.drainTimeoutInMinutes",
        "2023-06-01",
        null,
      ],
      [
        "properties.upgradeSettings.nodeSoakDurationInMinutes",
        "2023-11-01",
        null,
      ],
      [
        "properties.upgradeSettings.undrainableNodeBehavior",
        "2025-03-01",
        null,
      ],
      [
        "properties.upgradeSettings.upgradeGateSettings",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.upgradeSettings.upgradeGateSettings.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.upgradeSettingsBlueGreen",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.upgradeSettingsBlueGreen.drainBatchSize",
        "2025-10-01",
        null,
      ],
      [
        "properties.upgradeSettingsBlueGreen.drainTimeoutInMinutes",
        "2025-10-01",
        null,
      ],
      [
        "properties.upgradeSettingsBlueGreen.batchSoakDurationInMinutes",
        "2025-10-01",
        null,
      ],
      [
        "properties.upgradeSettingsBlueGreen.finalSoakDurationInMinutes",
        "2025-10-01",
        null,
      ],
      [
        "properties.powerState",
        "2021-09-01",
        null,
      ],
      [
        "properties.powerState.code",
        "2021-09-01",
        null,
      ],
      [
        "properties.enableNodePublicIP",
        "2019-06-01",
        null,
      ],
      [
        "properties.nodePublicIPPrefixID",
        "2021-02-01",
        null,
      ],
      [
        "properties.scaleSetPriority",
        "2019-06-01",
        null,
      ],
      [
        "properties.scaleSetEvictionPolicy",
        "2019-06-01",
        null,
      ],
      [
        "properties.spotMaxPrice",
        "2020-02-01",
        null,
      ],
      [
        "properties.tags",
        "2019-11-01",
        null,
      ],
      [
        "properties.nodeLabels",
        "2019-11-01",
        null,
      ],
      [
        "properties.nodeTaints",
        "2019-06-01",
        null,
      ],
      [
        "properties.nodeInitializationTaints",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.proximityPlacementGroupID",
        "2020-06-01",
        null,
      ],
      [
        "properties.kubeletConfig",
        "2020-11-01",
        null,
      ],
      [
        "properties.kubeletConfig.cpuManagerPolicy",
        "2020-11-01",
        null,
      ],
      [
        "properties.kubeletConfig.cpuCfsQuota",
        "2020-11-01",
        null,
      ],
      [
        "properties.kubeletConfig.cpuCfsQuotaPeriod",
        "2020-11-01",
        null,
      ],
      [
        "properties.kubeletConfig.imageGcHighThreshold",
        "2020-11-01",
        null,
      ],
      [
        "properties.kubeletConfig.imageGcLowThreshold",
        "2020-11-01",
        null,
      ],
      [
        "properties.kubeletConfig.topologyManagerPolicy",
        "2020-11-01",
        null,
      ],
      [
        "properties.kubeletConfig.allowedUnsafeSysctls",
        "2020-11-01",
        null,
      ],
      [
        "properties.kubeletConfig.failSwapOn",
        "2020-11-01",
        null,
      ],
      [
        "properties.kubeletConfig.containerLogMaxSizeMB",
        "2020-12-01",
        null,
      ],
      [
        "properties.kubeletConfig.containerLogMaxFiles",
        "2020-12-01",
        null,
      ],
      [
        "properties.kubeletConfig.podMaxPids",
        "2020-12-01",
        null,
      ],
      [
        "properties.kubeletConfig.seccompDefault",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.kubeletConfig.kubeReserved",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.kubeletConfig.kubeReserved.cpuMillicores",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubeletConfig.kubeReserved.memoryMB",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubeletConfig.hardEvictionThreshold",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.kubeletConfig.hardEvictionThreshold.memoryAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubeletConfig.hardEvictionThreshold.nodeFsAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubeletConfig.hardEvictionThreshold.nodeFsInodesFree",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubeletConfig.softEvictionThreshold",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.kubeletConfig.softEvictionThreshold.memoryAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubeletConfig.softEvictionThreshold.nodeFsAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubeletConfig.softEvictionThreshold.nodeFsInodesFree",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubeletConfig.softEvictionGracePeriod",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.kubeletConfig.softEvictionGracePeriod.memoryAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubeletConfig.softEvictionGracePeriod.nodeFsAvailable",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubeletConfig.softEvictionGracePeriod.nodeFsInodesFree",
        "2025-10-01",
        null,
      ],
      [
        "properties.kubeletConfig.evictionMaxPodGracePeriodInSeconds",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.linuxOSConfig",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netCoreSomaxconn",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netCoreNetdevMaxBacklog",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netCoreRmemDefault",
        "2020-12-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netCoreRmemMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netCoreWmemDefault",
        "2020-12-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netCoreWmemMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netCoreOptmemMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netIpv4TcpMaxSynBacklog",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netIpv4TcpMaxTwBuckets",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netIpv4TcpFinTimeout",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netIpv4TcpKeepaliveTime",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netIpv4TcpKeepaliveProbes",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netIpv4TcpkeepaliveIntvl",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netIpv4TcpTwReuse",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netIpv4IpLocalPortRange",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netIpv4NeighDefaultGcThresh1",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netIpv4NeighDefaultGcThresh2",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netIpv4NeighDefaultGcThresh3",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netNetfilterNfConntrackMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.netNetfilterNfConntrackBuckets",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.fsInotifyMaxUserWatches",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.fsFileMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.fsAioMaxNr",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.fsNrOpen",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.kernelThreadsMax",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.vmMaxMapCount",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.vmSwappiness",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.sysctls.vmVfsCachePressure",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.transparentHugePageEnabled",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.transparentHugePageDefrag",
        "2020-11-01",
        null,
      ],
      [
        "properties.linuxOSConfig.swapFileSizeMB",
        "2020-11-01",
        null,
      ],
      [
        "properties.enableEncryptionAtHost",
        "2020-12-01",
        null,
      ],
      [
        "properties.enableUltraSSD",
        "2021-05-01",
        null,
      ],
      [
        "properties.enableFIPS",
        "2021-03-01",
        null,
      ],
      [
        "properties.gpuInstanceProfile",
        "2021-03-01",
        null,
      ],
      [
        "properties.creationData",
        "2021-08-01",
        null,
      ],
      [
        "properties.creationData.sourceResourceId",
        "2021-08-01",
        null,
      ],
      [
        "properties.capacityReservationGroupID",
        "2023-10-01",
        null,
      ],
      [
        "properties.hostGroupID",
        "2022-06-01",
        null,
      ],
      [
        "properties.networkProfile",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.nodePublicIPTags",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.nodePublicIPTags[].ipTagType",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.nodePublicIPTags[].tag",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.nodePublicIPPrefixIDs",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.networkProfile.allowedHostPorts",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.allowedHostPorts[].portStart",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.allowedHostPorts[].portEnd",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.allowedHostPorts[].protocol",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.applicationSecurityGroups",
        "2023-10-01",
        null,
      ],
      [
        "properties.networkProfile.secondaryNetworkInterfaces",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.networkProfile.secondaryNetworkInterfaces[].type",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.secondaryNetworkInterfaces[].vnetSubnetId",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.secondaryNetworkInterfaces[].enableAcceleratedNetworking",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfiguration",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfiguration.publicIPAddressVersion",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfiguration.ipTags",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfiguration.ipTags[].ipTagType",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfiguration.ipTags[].tag",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.secondaryNetworkInterfaces[].publicIPAddressConfiguration.publicIPPrefixID",
        "2025-10-01",
        null,
      ],
      [
        "properties.networkProfile.dranet",
        "2026-06-01",
        null,
      ],
      [
        "properties.networkProfile.dranet.mode",
        "2025-10-01",
        null,
      ],
      [
        "properties.windowsProfile",
        "2024-02-01",
        null,
      ],
      [
        "properties.windowsProfile.disableOutboundNat",
        "2024-02-01",
        null,
      ],
      [
        "properties.securityProfile",
        "2024-07-01",
        null,
      ],
      [
        "properties.securityProfile.enableVTPM",
        "2024-07-01",
        null,
      ],
      [
        "properties.securityProfile.enableSecureBoot",
        "2024-07-01",
        null,
      ],
      [
        "properties.securityProfile.sshAccess",
        "2025-08-01",
        null,
      ],
      [
        "properties.gpuProfile",
        "2025-01-01",
        null,
      ],
      [
        "properties.gpuProfile.driver",
        "2025-01-01",
        null,
      ],
      [
        "properties.gpuProfile.driverType",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.gpuProfile.nvidia",
        "2026-08-01",
        null,
      ],
      [
        "properties.gpuProfile.nvidia.managementMode",
        "2025-10-01",
        null,
      ],
      [
        "properties.gpuProfile.nvidia.driverMode",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.gpuProfile.nvidia.migStrategy",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.gpuProfile.nvidia.migProfiles",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.gatewayProfile",
        "2025-04-01",
        null,
      ],
      [
        "properties.gatewayProfile.publicIPPrefixSize",
        "2025-04-01",
        null,
      ],
      [
        "properties.artifactStreamingProfile",
        "2026-03-01",
        null,
      ],
      [
        "properties.artifactStreamingProfile.enabled",
        "2025-10-01",
        null,
      ],
      [
        "properties.virtualMachinesProfile",
        "2025-04-01",
        null,
      ],
      [
        "properties.virtualMachinesProfile.scale",
        "2025-04-01",
        null,
      ],
      [
        "properties.virtualMachinesProfile.scale.manual",
        "2025-04-01",
        null,
      ],
      [
        "properties.virtualMachinesProfile.scale.manual[].size",
        "2025-04-01",
        null,
      ],
      [
        "properties.virtualMachinesProfile.scale.manual[].count",
        "2025-04-01",
        null,
      ],
      [
        "properties.virtualMachinesProfile.scale.autoscale",
        "2026-05-01",
        null,
      ],
      [
        "properties.virtualMachinesProfile.scale.autoscale[].size",
        "2025-10-01",
        null,
      ],
      [
        "properties.virtualMachinesProfile.scale.autoscale[].minCount",
        "2025-10-01",
        null,
      ],
      [
        "properties.virtualMachinesProfile.scale.autoscale[].maxCount",
        "2025-10-01",
        null,
      ],
      [
        "properties.virtualMachineNodesStatus",
        "2025-04-01",
        null,
      ],
      [
        "properties.virtualMachineNodesStatus[].size",
        "2025-04-01",
        null,
      ],
      [
        "properties.virtualMachineNodesStatus[].count",
        "2025-04-01",
        null,
      ],
      [
        "properties.status",
        "2025-04-01",
        null,
      ],
      [
        "properties.localDNSProfile",
        "2025-09-01",
        null,
      ],
      [
        "properties.localDNSProfile.mode",
        "2025-09-01",
        null,
      ],
      [
        "properties.localDNSProfile.vnetDNSOverrides",
        "2025-09-01",
        null,
      ],
      [
        "properties.localDNSProfile.kubeDNSOverrides",
        "2025-09-01",
        null,
      ],
      [
        "properties.preparedImageSpecificationProfile",
        "2026-09-02-preview",
        null,
      ],
      [
        "properties.preparedImageSpecificationProfile.preparedImageSpecificationId",
        "2025-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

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

const CreationDataInput: z.ZodType = z.object({
  "sourceResourceId": z.string().describe(
    "This is the ARM ID of the source object to be used to create the target object.",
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
    "IP version of the public IP provisioned for this NIC. Required: its presence is what enables public IP provisioning, so an empty configuration allocates nothing. `IPv4` is the only accepted value. Known values: IPv4.",
  ),
  "ipTags": z.array(IPTagInput).describe(
    "IP tags to attach to the public IP allocated for this NIC. Each tag's `ipTagType` must be `FirstPartyUsage`, `NetworkDomain`, or `RoutingPreference`. Mutually exclusive with `publicIPPrefixID`.",
  ).nullish(),
  "publicIPPrefixID": z.string().describe(
    "The resource ID of a public IP prefix to draw this NIC's public IP from. Mutually exclusive with `ipTags`.",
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
  "publicIPAddressConfiguration": AgentPoolNICPublicIPAddressConfigurationInput
    .describe(
      "Public IP configuration for this secondary NIC. Only valid when `type` is `Standard`. Set `publicIPAddressVersion` to provision a per-VM instance-level public IP for the NIC, then optionally shape it with `ipTags` or `publicIPPrefixID`. If omitted, no public IP is provisioned. Idle timeout is not configurable. For more information, see https://aka.ms/aks/multi-nic",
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

const ManagedClusterAgentPoolProfilePropertiesInput: z.ZodType = z.object({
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
});

const AgentPoolUpdateManualScaleProfileInput: z.ZodType = z.object({
  "size": z.string().describe(
    "VM size that AKS will use when creating and scaling e.g. 'Standard_E4s_v3', 'Standard_E16s_v3' or 'Standard_D16s_v5'.",
  ).nullish(),
  "count": z.number().int().describe("Number of nodes.").nullish(),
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

const CreationDataCreate: z.ZodType = z.object({
  "sourceResourceId": z.string().nullish(),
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
  "publicIPAddressConfiguration": AgentPoolNICPublicIPAddressConfigurationCreate
    .nullish(),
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

const ManagedClusterAgentPoolProfilePropertiesCreate: z.ZodType = z.object({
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
});

const AgentPoolUpdateManualScaleProfileUpdate: z.ZodType = z.object({
  "size": z.string().nullish(),
  "count": z.number().int().nullish(),
});

const AgentPoolUpdateScaleProfileUpdate: z.ZodType = z.object({
  "manual": z.array(AgentPoolUpdateManualScaleProfileUpdate).nullish(),
});

const AgentPoolUpdateVirtualMachinesProfileUpdate: z.ZodType = z.object({
  "scale": AgentPoolUpdateScaleProfileUpdate.nullish(),
});

const AgentPoolUpdatePropertiesUpdate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "virtualMachinesProfile": AgentPoolUpdateVirtualMachinesProfileUpdate
    .nullish(),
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

const PowerState: z.ZodType = z.looseObject({
  "code": z.string().describe("Tells whether the cluster is Running or Stopped")
    .nullish(),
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

const CreationData: z.ZodType = z.looseObject({
  "sourceResourceId": z.string().describe(
    "This is the ARM ID of the source object to be used to create the target object.",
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
    "IP version of the public IP provisioned for this NIC. Required: its presence is what enables public IP provisioning, so an empty configuration allocates nothing. `IPv4` is the only accepted value.",
  ).nullish(),
  "ipTags": z.array(IPTag).describe(
    "IP tags to attach to the public IP allocated for this NIC. Each tag's `ipTagType` must be `FirstPartyUsage`, `NetworkDomain`, or `RoutingPreference`. Mutually exclusive with `publicIPPrefixID`.",
  ).nullish(),
  "publicIPPrefixID": z.string().describe(
    "The resource ID of a public IP prefix to draw this NIC's public IP from. Mutually exclusive with `ipTags`.",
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
  "publicIPAddressConfiguration": AgentPoolNICPublicIPAddressConfiguration
    .describe(
      "Public IP configuration for this secondary NIC. Only valid when `type` is `Standard`. Set `publicIPAddressVersion` to provision a per-VM instance-level public IP for the NIC, then optionally shape it with `ipTags` or `publicIPPrefixID`. If omitted, no public IP is provisioned. Idle timeout is not configurable. For more information, see https://aka.ms/aks/multi-nic",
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

const ManagedClusterAgentPoolProfileProperties: z.ZodType = z.looseObject({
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
});

const AgentPool: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the agent pool.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ManagedClusterAgentPoolProfileProperties.describe(
    "Properties of an agent pool.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ManagedClusterAgentPoolProfilePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AgentPoolUpdatePropertiesUpdate.nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-cluster-agent-pool (path parameter agentPoolName).",
  ).optional(),
  "properties": z.object({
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
    "virtualMachinesProfile": z.object({
      "scale": z.object({
        "manual": z.union([
          z.array(ManualScaleProfileInput),
          z.array(AgentPoolUpdateManualScaleProfileInput),
        ]).describe(
          "Specifications on how to scale the VirtualMachines agent pool to a fixed size.",
        ).nullish(),
        "autoscale": z.array(AutoScaleProfileInput).describe(
          "Specifications on how to auto-scale the VirtualMachines agent pool within a predefined size range.\nEach profile targets a specific VM SKU and is evaluated independently.\nScaling decisions across profiles are governed by the cluster autoscaler expander,\nconfigurable via `ManagedCluster.properties.autoScalerProfile.expander`.",
        ).nullish(),
      }).describe(
        "Specifications on how to scale a VirtualMachines agent pool.",
      ).nullish(),
    }).describe("Specifications on VirtualMachines agent pool.").nullish(),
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
  }).describe("Properties of an agent pool.").nullish(),
});

/** Swamp extension model for Microsoft.ContainerService/managedClusters/agentPools. Registered at `@swamp/azure/containerservice/managed-cluster-agent-pool`. */
export const model = {
  type: "@swamp/azure/containerservice/managed-cluster-agent-pool",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ContainerService/managedClusters/agentPools as last read from Azure",
      schema: AgentPool,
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
        "A managed-cluster-agent-pool found by list, named from its ARM ID",
      schema: AgentPool,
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
        "Create the managed-cluster-agent-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified managed cluster agent pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-cluster-agent-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an agent pool in the specified managed cluster. Visit https://aka.ms/aks/concurrent-node-operations for more information.",
      arguments: z.object({
        "if-match": z.string().describe(
          "The request should only proceed if an entity matches this string.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an agent pool in the specified managed cluster.",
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
        "List managed-cluster-agent-pool resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "abortLatestOperation": {
      description:
        "Aborts the currently running operation on the agent pool. The Agent Pool will be moved to a Canceling state and eventually to a Canceled state when cancellation finishes. If the operation completes before cancellation can take place, a 409 error code is returned.",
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
    "completeUpgrade": {
      description:
        "Completes the upgrade operation for the specified agent pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["completeUpgrade"],
          "completeUpgrade",
          args,
          true,
        ),
    },
    "deleteMachines": {
      description: "Deletes specific machines in an agent pool.",
      arguments: z.object({
        "machineNames": z.array(z.string()).describe(
          "The agent pool machine names.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteMachines"],
          "deleteMachines",
          args,
          true,
        ),
    },
    "upgradeNodeImageVersion": {
      description:
        "Upgrading the node image version of an agent pool applies the newest OS and runtime updates to the nodes. AKS provides one new image per week with the latest updates. For more details on node image versions, see: https://docs.microsoft.com/azure/aks/node-image-upgrade",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgradeNodeImageVersion"],
          "upgradeNodeImageVersion",
          args,
          true,
        ),
    },
    "listBootstrapData": {
      description:
        "Returns pool-level bootstrap configuration for FlexNode machines.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listBootstrapData"],
          "listBootstrapData",
          args,
          false,
          "secretResult",
        ),
    },
    "listByAgentPool": {
      description: "Gets a list of operations in the specified agent pool.",
      arguments: z.object({
        "activeOnly": z.boolean().describe(
          "If true, only return operations that are currently active (not terminal).",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByAgentPool"],
          "listByAgentPool",
          args,
          false,
        ),
    },
    "getByAgentPool": {
      description:
        "Get the status of a specific operation in the specified agent pool.",
      arguments: z.object({
        "operationId": z.string().describe("Path parameter operationId."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getByAgentPool"],
          "getByAgentPool",
          args,
          false,
        ),
    },
  },
};
