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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-replication-protected-item
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectedItems.
 *
 * Replication protected item.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "list:listByReplicationProtectionContainers": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "addDisks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/addDisks",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
    ],
  },
  "applyRecoveryPoint": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/applyRecoveryPoint",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "failoverCancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/failoverCancel",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-02-10",
    ],
  },
  "failoverCommit": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/failoverCommit",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "plannedFailover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/plannedFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "replicationProtectedItemsDelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/remove",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "removeDisks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/removeDisks",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
    ],
  },
  "repairReplication": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/repairReplication",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "reprotect": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/reProtect",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "resolveHealthErrors": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/resolveHealthErrors",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
    ],
  },
  "switchProvider": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/switchProvider",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
    ],
  },
  "testFailover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/testFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "testFailoverCleanup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/testFailoverCleanup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "unplannedFailover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/unplannedFailover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "updateAppliance": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/updateAppliance",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
    ],
  },
  "updateMobilityService": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/updateMobilityService",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
  },
  "reinstallMobilityService": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/reinstallMobilityService",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
    ],
  },
  "listByReplicationProtectedItems": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}/targetComputeSizes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType":
      "vaults/replicationFabrics/replicationProtectionContainers/replicationProtectedItems",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationFabrics/{fabricName}/replicationProtectionContainers/{protectionContainerName}/replicationProtectedItems/{replicatedProtectedItemName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "fabricName": "fabricName",
      "protectionContainerName": "protectionContainerName",
      "replicatedProtectedItemName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2018-07-10",
      "2018-01-10",
      "2016-08-10",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const A2AVmDiskInputDetailsInput = z.object({
  "diskUri": z.string().describe("The disk Uri."),
  "recoveryAzureStorageAccountId": z.string().describe(
    "The recovery VHD storage account Id.",
  ),
  "primaryStagingAzureStorageAccountId": z.string().describe(
    "The primary staging storage account Id.",
  ),
});

const UpdateDiskInputInput = z.object({
  "diskId": z.string().describe("The disk Id."),
  "targetDiskName": z.string().describe("The target disk name.").nullish(),
  "iops": z.number().int().describe(
    "The number of IOPS allowed for Premium V2 and Ultra disks.",
  ).nullish(),
  "throughputInMbps": z.number().int().describe(
    "The total throughput in Mbps for Premium V2 and Ultra disks.",
  ).nullish(),
  "diskSizeInGB": z.number().int().describe("The target disk size in GB.")
    .nullish(),
});

const DiskEncryptionKeyInfoInput = z.object({
  "secretIdentifier": z.string().describe("The secret url / identifier.")
    .nullish(),
  "keyVaultResourceArmId": z.string().describe(
    "The KeyVault resource ARM id for secret.",
  ).nullish(),
});

const KeyEncryptionKeyInfoInput = z.object({
  "keyIdentifier": z.string().describe("The key URL / identifier.").nullish(),
  "keyVaultResourceArmId": z.string().describe(
    "The KeyVault resource ARM Id for key.",
  ).nullish(),
});

const DiskEncryptionInfoInput = z.object({
  "diskEncryptionKeyInfo": DiskEncryptionKeyInfoInput.describe(
    "The recovery KeyVault reference for secret.",
  ).nullish(),
  "keyEncryptionKeyInfo": KeyEncryptionKeyInfoInput.describe(
    "The recovery KeyVault reference for key.",
  ).nullish(),
});

const ConfidentialDiskEncryptionInfoInput = z.object({
  "recoveryReplicaConfidentialDiskEncryptionSetId": z.string().describe(
    "The Azure resource ID of the confidential disk encryption set used for the replica disk. Applicable to CMK confidential VMs.",
  ).nullish(),
  "recoveryTargetConfidentialDiskEncryptionSetId": z.string().describe(
    "The Azure resource ID of the confidential disk encryption set used for the target disk after failover. Applicable to CMK confidential VMs.",
  ).nullish(),
});

const A2AVmManagedDiskInputDetailsInput = z.object({
  "diskId": z.string().describe("The disk Id."),
  "primaryStagingAzureStorageAccountId": z.string().describe(
    "The primary staging storage account Arm Id.",
  ),
  "recoveryResourceGroupId": z.string().describe(
    "The target resource group Arm Id.",
  ),
  "recoveryReplicaDiskAccountType": z.string().describe(
    "The replica disk type. Its an optional value and will be same as source disk type if not user provided.",
  ).nullish(),
  "recoveryTargetDiskAccountType": z.string().describe(
    "The target disk type after failover. Its an optional value and will be same as source disk type if not user provided.",
  ).nullish(),
  "recoveryDiskEncryptionSetId": z.string().describe(
    "The recovery disk encryption set Id.",
  ).nullish(),
  "diskEncryptionInfo": DiskEncryptionInfoInput.describe(
    "The recovery disk encryption information (for one / single pass flows).",
  ).nullish(),
  "recoveryNetworkAccessPolicy": z.string().describe(
    "The network access policy for the recovery managed disk. Known values: AllowAll, AllowPrivate, DenyAll.",
  ).nullish(),
  "recoveryDiskAccessId": z.string().describe(
    "The recovery disk access Arm Id.",
  ).nullish(),
  "recoveryPublicNetworkAccess": z.string().describe(
    "The public network access setting for the recovery managed disk. Known values: Enabled, Disabled.",
  ).nullish(),
  "confidentialDiskEncryptionInfo": ConfidentialDiskEncryptionInfoInput
    .describe(
      "The confidential disk encryption info for the managed disk. Applicable to CMK confidential VMs.",
    ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "The extended location type. Known values: EdgeZone.",
  ),
});

const InMageAzureV2DiskInputDetailsInput = z.object({
  "diskId": z.string().describe("The DiskId.").nullish(),
  "logStorageAccountId": z.string().describe("The LogStorageAccountId.")
    .nullish(),
  "diskType": z.string().describe(
    "The disk type. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, PremiumV2_LRS, UltraSSD_LRS, StandardSSD_ZRS, Premium_ZRS.",
  ).nullish(),
  "diskEncryptionSetId": z.string().describe("The DiskEncryptionSet ARM ID.")
    .nullish(),
});

const InMageRcmDiskInputInput = z.object({
  "diskId": z.string().describe("The disk Id."),
  "logStorageAccountId": z.string().describe("The log storage account ARM Id."),
  "diskType": z.string().describe(
    "The disk type. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, PremiumV2_LRS, UltraSSD_LRS, StandardSSD_ZRS, Premium_ZRS.",
  ),
  "diskEncryptionSetId": z.string().describe("The DiskEncryptionSet ARM Id.")
    .nullish(),
  "confidentialDiskEncryptionSetId": z.string().describe(
    "The ConfidentialDiskEncryptionSet ARM Id.",
  ).nullish(),
  "sectorSizeInBytes": z.number().int().describe(
    "The logical sector size (in bytes), 512 by default.",
  ).nullish(),
  "iops": z.number().int().describe(
    "The number of IOPS allowed for Premium V2 and Ultra disks.",
  ).nullish(),
  "throughputInMbps": z.number().int().describe(
    "The total throughput in Mbps for Premium V2 and Ultra disks.",
  ).nullish(),
  "diskSizeInGB": z.number().int().describe("The target disk size in GB.")
    .nullish(),
});

const SecurityProfilePropertiesInput = z.object({
  "targetVmSecurityType": z.string().describe(
    "The target VM security type. Known values: None, TrustedLaunch, ConfidentialVM.",
  ).nullish(),
  "targetVmSecureBoot": z.string().describe(
    "A value indicating whether secure boot to be enabled. Known values: Disabled, Enabled.",
  ).nullish(),
  "targetVmTpm": z.string().describe(
    "A value indicating whether trusted platform module to be enabled. Known values: Disabled, Enabled.",
  ).nullish(),
  "targetVmMonitoring": z.string().describe(
    "A value indicating whether integrity monitoring to be enabled. Known values: Disabled, Enabled.",
  ).nullish(),
  "targetVmConfidentialEncryption": z.string().describe(
    "A value indicating whether confidential compute encryption to be enabled. Known values: Disabled, Enabled.",
  ).nullish(),
});

const HyperVReplicaAzureDiskInputDetailsInput = z.object({
  "diskId": z.string().describe("The DiskId.").nullish(),
  "logStorageAccountId": z.string().describe("The LogStorageAccountId.")
    .nullish(),
  "diskType": z.string().describe(
    "The disk type. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, PremiumV2_LRS, UltraSSD_LRS, StandardSSD_ZRS, Premium_ZRS.",
  ).nullish(),
  "diskEncryptionSetId": z.string().describe("The DiskEncryptionSet ARM ID.")
    .nullish(),
  "sectorSizeInBytes": z.number().int().describe(
    "The logical sector size (in bytes), 512 by default.",
  ).nullish(),
  "iops": z.number().int().describe(
    "The number of IOPS allowed for Premium V2 and Ultra disks.",
  ).nullish(),
  "throughputInMbps": z.number().int().describe(
    "The total throughput in Mbps for Premium V2 and Ultra disks.",
  ).nullish(),
  "diskSizeInGB": z.number().int().describe("The target disk size in GB.")
    .nullish(),
});

const UserCreatedResourceTagInput = z.object({
  "tagName": z.string().describe(
    "The tag name. Please read for more information: https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources#limitations",
  ).nullish(),
  "tagValue": z.string().describe(
    "The tag value. Please read her for more information: https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources#limitations",
  ).nullish(),
});

const InMageVolumeExclusionOptionsInput = z.object({
  "volumeLabel": z.string().describe(
    "The volume label. The disk having any volume with this label will be excluded from replication.",
  ).nullish(),
  "onlyExcludeIfSingleVolume": z.string().describe(
    "The value indicating whether to exclude multi volume disk or not. If a disk has multiple volumes and one of the volume has label matching with VolumeLabel this disk will be excluded from replication if OnlyExcludeIfSingleVolume is false.",
  ).nullish(),
});

const InMageDiskSignatureExclusionOptionsInput = z.object({
  "diskSignature": z.string().describe(
    "The guest signature of disk to be excluded from replication.",
  ).nullish(),
});

const InMageDiskExclusionInputInput = z.object({
  "volumeOptions": z.array(InMageVolumeExclusionOptionsInput).describe(
    "The volume label based option for disk exclusion.",
  ).nullish(),
  "diskSignatureOptions": z.array(InMageDiskSignatureExclusionOptionsInput)
    .describe("The guest disk signature based option for disk exclusion.")
    .nullish(),
});

const InMageRcmDisksDefaultInputInput = z.object({
  "logStorageAccountId": z.string().describe("The log storage account ARM Id."),
  "diskType": z.string().describe(
    "The disk type. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, PremiumV2_LRS, UltraSSD_LRS, StandardSSD_ZRS, Premium_ZRS.",
  ),
  "diskEncryptionSetId": z.string().describe("The DiskEncryptionSet ARM Id.")
    .nullish(),
  "confidentialDiskEncryptionSetId": z.string().describe(
    "The ConfidentialDiskEncryptionSet ARM Id.",
  ).nullish(),
  "sectorSizeInBytes": z.number().int().describe(
    "The logical sector size (in bytes), 512 by default.",
  ).nullish(),
  "iops": z.number().int().describe(
    "The number of IOPS allowed for Premium V2 and Ultra disks.",
  ).nullish(),
  "throughputInMbps": z.number().int().describe(
    "The total throughput in Mbps for Premium V2 and Ultra disks.",
  ).nullish(),
  "diskSizeInGB": z.number().int().describe("The target disk size in GB.")
    .nullish(),
});

const UpdateConfidentialDiskEncryptionInfoInput = z.object({
  "recoveryTargetConfidentialDiskEncryptionSetId": z.string().describe(
    "The Azure resource ID of the confidential disk encryption set used for the target disk after failover. Applicable to CMK confidential VMs.",
  ).nullish(),
});

const A2AVmManagedDiskUpdateDetailsInput = z.object({
  "diskId": z.string().describe("The disk Id.").nullish(),
  "recoveryTargetDiskAccountType": z.string().describe(
    "The target disk type before failover.",
  ).nullish(),
  "recoveryReplicaDiskAccountType": z.string().describe(
    "The replica disk type before failover.",
  ).nullish(),
  "diskEncryptionInfo": DiskEncryptionInfoInput.describe(
    "The recovery os disk encryption information.",
  ).nullish(),
  "failoverDiskName": z.string().describe(
    "The target disk name for unplanned failover operation.",
  ).nullish(),
  "tfoDiskName": z.string().describe(
    "The target disk name for test failover operation.",
  ).nullish(),
  "confidentialDiskEncryptionInfo": UpdateConfidentialDiskEncryptionInfoInput
    .describe(
      "The confidential disk encryption info to update for the managed disk. Only the recovery target confidential disk encryption set can be changed through this update operation. Applicable to A2A CMK confidential VMs.",
    ).nullish(),
});

const InMageRcmNicInputInput = z.object({
  "nicId": z.string().describe("The NIC Id."),
  "isPrimaryNic": z.string().describe(
    "A value indicating whether this is the primary NIC.",
  ),
  "isSelectedForFailover": z.string().describe(
    "A value indicating whether this NIC is selected for failover.",
  ).nullish(),
  "targetSubnetName": z.string().describe("Target subnet name.").nullish(),
  "targetStaticIPAddress": z.string().describe("The target static IP address.")
    .nullish(),
  "testSubnetName": z.string().describe("The test subnet name.").nullish(),
  "testStaticIPAddress": z.string().describe("The test static IP address.")
    .nullish(),
  "targetNicName": z.string().describe("The target NIC name.").nullish(),
});

const IPConfigInputDetailsInput = z.object({
  "ipConfigName": z.string().nullish(),
  "isPrimary": z.boolean().nullish(),
  "isSeletedForFailover": z.boolean().nullish(),
  "recoverySubnetName": z.string().nullish(),
  "recoveryStaticIPAddress": z.string().nullish(),
  "recoveryPublicIPAddressId": z.string().nullish(),
  "recoveryLBBackendAddressPoolIds": z.array(z.string()).nullish(),
  "tfoSubnetName": z.string().nullish(),
  "tfoStaticIPAddress": z.string().nullish(),
  "tfoPublicIPAddressId": z.string().nullish(),
  "tfoLBBackendAddressPoolIds": z.array(z.string()).nullish(),
});

const VMNicInputDetailsInput = z.object({
  "nicId": z.string().describe("The nic Id.").nullish(),
  "ipConfigs": z.array(IPConfigInputDetailsInput).describe(
    "The IP configurations to be used by NIC during test failover and failover.",
  ).nullish(),
  "selectionType": z.string().describe("Selection type for failover.")
    .nullish(),
  "recoveryNetworkSecurityGroupId": z.string().describe(
    "The id of the NSG associated with the NIC.",
  ).nullish(),
  "enableAcceleratedNetworkingOnRecovery": z.boolean().describe(
    "Whether the NIC has accelerated networking enabled.",
  ).nullish(),
  "tfoNetworkSecurityGroupId": z.string().describe(
    "The NSG to be used by NIC during test failover.",
  ).nullish(),
  "enableAcceleratedNetworkingOnTfo": z.boolean().describe(
    "Whether the test NIC has accelerated networking enabled.",
  ).nullish(),
  "recoveryNicName": z.string().describe(
    "The name of the NIC to be used when creating target NICs.",
  ).nullish(),
  "recoveryNicResourceGroupName": z.string().describe(
    "The resource group of the NIC to be used when creating target NICs.",
  ).nullish(),
  "reuseExistingNic": z.boolean().describe(
    "A value indicating whether an existing NIC is allowed to be reused during failover subject to availability.",
  ).nullish(),
  "tfoNicName": z.string().describe(
    "The name of the NIC to be used when creating target NICs in TFO.",
  ).nullish(),
  "tfoNicResourceGroupName": z.string().describe(
    "The resource group of the NIC to be used when creating target NICs in TFO.",
  ).nullish(),
  "tfoReuseExistingNic": z.boolean().describe(
    "A value indicating whether an existing NIC is allowed to be reused during test failover subject to availability.",
  ).nullish(),
  "targetNicName": z.string().describe("Target NIC name.").nullish(),
});

const A2ACrossClusterMigrationEnableProtectionInputCreate: z.ZodType = z.object(
  {
    "instanceType": z.literal("A2ACrossClusterMigration"),
    "fabricObjectId": z.string().nullish(),
    "recoveryContainerId": z.string().nullish(),
  },
);

const A2AVmDiskInputDetailsCreate: z.ZodType = z.object({
  "diskUri": z.string().nullish(),
  "recoveryAzureStorageAccountId": z.string().nullish(),
  "primaryStagingAzureStorageAccountId": z.string().nullish(),
});

const DiskEncryptionKeyInfoCreate: z.ZodType = z.object({
  "secretIdentifier": z.string().nullish(),
  "keyVaultResourceArmId": z.string().nullish(),
});

const KeyEncryptionKeyInfoCreate: z.ZodType = z.object({
  "keyIdentifier": z.string().nullish(),
  "keyVaultResourceArmId": z.string().nullish(),
});

const DiskEncryptionInfoCreate: z.ZodType = z.object({
  "diskEncryptionKeyInfo": DiskEncryptionKeyInfoCreate.nullish(),
  "keyEncryptionKeyInfo": KeyEncryptionKeyInfoCreate.nullish(),
});

const ConfidentialDiskEncryptionInfoCreate: z.ZodType = z.object({
  "recoveryReplicaConfidentialDiskEncryptionSetId": z.string().nullish(),
  "recoveryTargetConfidentialDiskEncryptionSetId": z.string().nullish(),
});

const A2AVmManagedDiskInputDetailsCreate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "primaryStagingAzureStorageAccountId": z.string().nullish(),
  "recoveryResourceGroupId": z.string().nullish(),
  "recoveryReplicaDiskAccountType": z.string().nullish(),
  "recoveryTargetDiskAccountType": z.string().nullish(),
  "recoveryDiskEncryptionSetId": z.string().nullish(),
  "diskEncryptionInfo": DiskEncryptionInfoCreate.nullish(),
  "recoveryNetworkAccessPolicy": z.string().nullish(),
  "recoveryDiskAccessId": z.string().nullish(),
  "recoveryPublicNetworkAccess": z.string().nullish(),
  "confidentialDiskEncryptionInfo": ConfidentialDiskEncryptionInfoCreate
    .nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const A2AEnableProtectionInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("A2A"),
  "fabricObjectId": z.string().nullish(),
  "recoveryContainerId": z.string().nullish(),
  "recoveryResourceGroupId": z.string().nullish(),
  "recoveryCloudServiceId": z.string().nullish(),
  "recoveryAvailabilitySetId": z.string().nullish(),
  "recoveryProximityPlacementGroupId": z.string().nullish(),
  "vmDisks": z.array(A2AVmDiskInputDetailsCreate).nullish(),
  "vmManagedDisks": z.array(A2AVmManagedDiskInputDetailsCreate).nullish(),
  "multiVmGroupName": z.string().nullish(),
  "multiVmGroupId": z.string().nullish(),
  "protectionClusterId": z.string().nullish(),
  "recoveryBootDiagStorageAccountId": z.string().nullish(),
  "diskEncryptionInfo": DiskEncryptionInfoCreate.nullish(),
  "recoveryAvailabilityZone": z.string().nullish(),
  "recoveryExtendedLocation": ExtendedLocationCreate.nullish(),
  "recoveryAzureNetworkId": z.string().nullish(),
  "recoverySubnetName": z.string().nullish(),
  "recoveryVirtualMachineScaleSetId": z.string().nullish(),
  "recoveryCapacityReservationGroupId": z.string().nullish(),
  "platformFaultDomain": z.number().int().nullish(),
  "autoProtectionOfDataDisk": z.string().nullish(),
  "recoveryConfidentialDataDiskEncryptionIdentity": z.string().nullish(),
});

const SecurityProfilePropertiesCreate: z.ZodType = z.object({
  "targetVmSecurityType": z.string().nullish(),
  "targetVmSecureBoot": z.string().nullish(),
  "targetVmTpm": z.string().nullish(),
  "targetVmMonitoring": z.string().nullish(),
  "targetVmConfidentialEncryption": z.string().nullish(),
});

const HyperVReplicaAzureDiskInputDetailsCreate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "logStorageAccountId": z.string().nullish(),
  "diskType": z.string().nullish(),
  "diskEncryptionSetId": z.string().nullish(),
  "sectorSizeInBytes": z.number().int().nullish(),
  "iops": z.number().int().nullish(),
  "throughputInMbps": z.number().int().nullish(),
  "diskSizeInGB": z.number().int().nullish(),
});

const HyperVReplicaAzureEnableProtectionInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("HyperVReplicaAzure"),
  "hvHostVmId": z.string().nullish(),
  "vmName": z.string().nullish(),
  "osType": z.string().nullish(),
  "userSelectedOSName": z.string().nullish(),
  "vhdId": z.string().nullish(),
  "targetStorageAccountId": z.string().nullish(),
  "targetAzureNetworkId": z.string().nullish(),
  "targetAzureSubnetId": z.string().nullish(),
  "enableRdpOnTargetOption": z.string().nullish(),
  "targetAzureVmName": z.string().nullish(),
  "logStorageAccountId": z.string().nullish(),
  "disksToInclude": z.array(z.string()).nullish(),
  "targetAzureV1ResourceGroupId": z.string().nullish(),
  "targetAzureV2ResourceGroupId": z.string().nullish(),
  "useManagedDisks": z.string().nullish(),
  "targetAvailabilitySetId": z.string().nullish(),
  "targetAvailabilityZone": z.string().nullish(),
  "licenseType": z.string().nullish(),
  "sqlServerLicenseType": z.string().nullish(),
  "linuxLicenseType": z.string().nullish(),
  "targetVmSecurityProfile": SecurityProfilePropertiesCreate.nullish(),
  "targetVmSize": z.string().nullish(),
  "targetProximityPlacementGroupId": z.string().nullish(),
  "useManagedDisksForReplication": z.string().nullish(),
  "diskType": z.string().nullish(),
  "disksToIncludeForManagedDisks": z.array(
    HyperVReplicaAzureDiskInputDetailsCreate,
  ).nullish(),
  "diskEncryptionSetId": z.string().nullish(),
  "targetVmTags": z.record(z.string(), z.string().nullable()).nullish(),
  "seedManagedDiskTags": z.record(z.string(), z.string().nullable()).nullish(),
  "targetManagedDiskTags": z.record(z.string(), z.string().nullable())
    .nullish(),
  "targetNicTags": z.record(z.string(), z.string().nullable()).nullish(),
  "targetCapacityReservationGroupId": z.string().nullish(),
});

const InMageAzureV2DiskInputDetailsCreate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "logStorageAccountId": z.string().nullish(),
  "diskType": z.string().nullish(),
  "diskEncryptionSetId": z.string().nullish(),
});

const InMageAzureV2EnableProtectionInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("InMageAzureV2"),
  "masterTargetId": z.string().nullish(),
  "processServerId": z.string().nullish(),
  "storageAccountId": z.string().nullish(),
  "runAsAccountId": z.string().nullish(),
  "multiVmGroupId": z.string().nullish(),
  "multiVmGroupName": z.string().nullish(),
  "disksToInclude": z.array(InMageAzureV2DiskInputDetailsCreate).nullish(),
  "targetAzureNetworkId": z.string().nullish(),
  "targetAzureSubnetId": z.string().nullish(),
  "enableRdpOnTargetOption": z.string().nullish(),
  "targetAzureVmName": z.string().nullish(),
  "logStorageAccountId": z.string().nullish(),
  "targetAzureV1ResourceGroupId": z.string().nullish(),
  "targetAzureV2ResourceGroupId": z.string().nullish(),
  "diskType": z.string().nullish(),
  "targetAvailabilitySetId": z.string().nullish(),
  "targetAvailabilityZone": z.string().nullish(),
  "targetProximityPlacementGroupId": z.string().nullish(),
  "licenseType": z.string().nullish(),
  "sqlServerLicenseType": z.string().nullish(),
  "targetVmSize": z.string().nullish(),
  "diskEncryptionSetId": z.string().nullish(),
  "targetVmTags": z.record(z.string(), z.string().nullable()).nullish(),
  "seedManagedDiskTags": z.record(z.string(), z.string().nullable()).nullish(),
  "targetManagedDiskTags": z.record(z.string(), z.string().nullable())
    .nullish(),
  "targetNicTags": z.record(z.string(), z.string().nullable()).nullish(),
});

const InMageVolumeExclusionOptionsCreate: z.ZodType = z.object({
  "volumeLabel": z.string().nullish(),
  "onlyExcludeIfSingleVolume": z.string().nullish(),
});

const InMageDiskSignatureExclusionOptionsCreate: z.ZodType = z.object({
  "diskSignature": z.string().nullish(),
});

const InMageDiskExclusionInputCreate: z.ZodType = z.object({
  "volumeOptions": z.array(InMageVolumeExclusionOptionsCreate).nullish(),
  "diskSignatureOptions": z.array(InMageDiskSignatureExclusionOptionsCreate)
    .nullish(),
});

const InMageEnableProtectionInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("InMage"),
  "vmFriendlyName": z.string().nullish(),
  "masterTargetId": z.string().nullish(),
  "processServerId": z.string().nullish(),
  "retentionDrive": z.string().nullish(),
  "runAsAccountId": z.string().nullish(),
  "multiVmGroupId": z.string().nullish(),
  "multiVmGroupName": z.string().nullish(),
  "datastoreName": z.string().nullish(),
  "diskExclusionInput": InMageDiskExclusionInputCreate.nullish(),
  "disksToInclude": z.array(z.string()).nullish(),
});

const InMageRcmDiskInputCreate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "logStorageAccountId": z.string().nullish(),
  "diskType": z.string().nullish(),
  "diskEncryptionSetId": z.string().nullish(),
  "confidentialDiskEncryptionSetId": z.string().nullish(),
  "sectorSizeInBytes": z.number().int().nullish(),
  "iops": z.number().int().nullish(),
  "throughputInMbps": z.number().int().nullish(),
  "diskSizeInGB": z.number().int().nullish(),
});

const InMageRcmDisksDefaultInputCreate: z.ZodType = z.object({
  "logStorageAccountId": z.string().nullish(),
  "diskType": z.string().nullish(),
  "diskEncryptionSetId": z.string().nullish(),
  "confidentialDiskEncryptionSetId": z.string().nullish(),
  "sectorSizeInBytes": z.number().int().nullish(),
  "iops": z.number().int().nullish(),
  "throughputInMbps": z.number().int().nullish(),
  "diskSizeInGB": z.number().int().nullish(),
});

const UserCreatedResourceTagCreate: z.ZodType = z.object({
  "tagName": z.string().nullish(),
  "tagValue": z.string().nullish(),
});

const InMageRcmEnableProtectionInputCreate: z.ZodType = z.object({
  "instanceType": z.literal("InMageRcm"),
  "fabricDiscoveryMachineId": z.string().nullish(),
  "disksToInclude": z.array(InMageRcmDiskInputCreate).nullish(),
  "disksDefault": InMageRcmDisksDefaultInputCreate.nullish(),
  "targetResourceGroupId": z.string().nullish(),
  "targetNetworkId": z.string().nullish(),
  "testNetworkId": z.string().nullish(),
  "targetSubnetName": z.string().nullish(),
  "testSubnetName": z.string().nullish(),
  "targetVmName": z.string().nullish(),
  "targetVmSize": z.string().nullish(),
  "licenseType": z.string().nullish(),
  "targetAvailabilitySetId": z.string().nullish(),
  "targetAvailabilityZone": z.string().nullish(),
  "targetProximityPlacementGroupId": z.string().nullish(),
  "targetBootDiagnosticsStorageAccountId": z.string().nullish(),
  "runAsAccountId": z.string().nullish(),
  "processServerId": z.string().nullish(),
  "multiVmGroupName": z.string().nullish(),
  "sqlServerLicenseType": z.string().nullish(),
  "linuxLicenseType": z.string().nullish(),
  "targetVmTags": z.array(UserCreatedResourceTagCreate).nullish(),
  "seedManagedDiskTags": z.array(UserCreatedResourceTagCreate).nullish(),
  "targetManagedDiskTags": z.array(UserCreatedResourceTagCreate).nullish(),
  "targetNicTags": z.array(UserCreatedResourceTagCreate).nullish(),
  "userSelectedOSName": z.string().nullish(),
  "targetVmSecurityProfile": SecurityProfilePropertiesCreate.nullish(),
  "targetCapacityReservationGroupId": z.string().nullish(),
  "targetExtendedLocation": ExtendedLocationCreate.nullish(),
});

const EnableProtectionProviderSpecificInputCreate: z.ZodType = z.union([
  A2ACrossClusterMigrationEnableProtectionInputCreate,
  A2AEnableProtectionInputCreate,
  HyperVReplicaAzureEnableProtectionInputCreate,
  InMageAzureV2EnableProtectionInputCreate,
  InMageEnableProtectionInputCreate,
  InMageRcmEnableProtectionInputCreate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const EnableProtectionInputPropertiesCreate: z.ZodType = z.object({
  "policyId": z.string().nullish(),
  "protectableItemId": z.string().nullish(),
  "providerSpecificDetails": EnableProtectionProviderSpecificInputCreate
    .nullish(),
});

const IPConfigInputDetailsUpdate: z.ZodType = z.object({
  "ipConfigName": z.string().nullish(),
  "isPrimary": z.boolean().nullish(),
  "isSeletedForFailover": z.boolean().nullish(),
  "recoverySubnetName": z.string().nullish(),
  "recoveryStaticIPAddress": z.string().nullish(),
  "recoveryPublicIPAddressId": z.string().nullish(),
  "recoveryLBBackendAddressPoolIds": z.array(z.string()).nullish(),
  "tfoSubnetName": z.string().nullish(),
  "tfoStaticIPAddress": z.string().nullish(),
  "tfoPublicIPAddressId": z.string().nullish(),
  "tfoLBBackendAddressPoolIds": z.array(z.string()).nullish(),
});

const VMNicInputDetailsUpdate: z.ZodType = z.object({
  "nicId": z.string().nullish(),
  "ipConfigs": z.array(IPConfigInputDetailsUpdate).nullish(),
  "selectionType": z.string().nullish(),
  "recoveryNetworkSecurityGroupId": z.string().nullish(),
  "enableAcceleratedNetworkingOnRecovery": z.boolean().nullish(),
  "tfoNetworkSecurityGroupId": z.string().nullish(),
  "enableAcceleratedNetworkingOnTfo": z.boolean().nullish(),
  "recoveryNicName": z.string().nullish(),
  "recoveryNicResourceGroupName": z.string().nullish(),
  "reuseExistingNic": z.boolean().nullish(),
  "tfoNicName": z.string().nullish(),
  "tfoNicResourceGroupName": z.string().nullish(),
  "tfoReuseExistingNic": z.boolean().nullish(),
  "targetNicName": z.string().nullish(),
});

const DiskEncryptionKeyInfoUpdate: z.ZodType = z.object({
  "secretIdentifier": z.string().nullish(),
  "keyVaultResourceArmId": z.string().nullish(),
});

const KeyEncryptionKeyInfoUpdate: z.ZodType = z.object({
  "keyIdentifier": z.string().nullish(),
  "keyVaultResourceArmId": z.string().nullish(),
});

const DiskEncryptionInfoUpdate: z.ZodType = z.object({
  "diskEncryptionKeyInfo": DiskEncryptionKeyInfoUpdate.nullish(),
  "keyEncryptionKeyInfo": KeyEncryptionKeyInfoUpdate.nullish(),
});

const UpdateConfidentialDiskEncryptionInfoUpdate: z.ZodType = z.object({
  "recoveryTargetConfidentialDiskEncryptionSetId": z.string().nullish(),
});

const A2AVmManagedDiskUpdateDetailsUpdate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "recoveryTargetDiskAccountType": z.string().nullish(),
  "recoveryReplicaDiskAccountType": z.string().nullish(),
  "diskEncryptionInfo": DiskEncryptionInfoUpdate.nullish(),
  "failoverDiskName": z.string().nullish(),
  "tfoDiskName": z.string().nullish(),
  "confidentialDiskEncryptionInfo": UpdateConfidentialDiskEncryptionInfoUpdate
    .nullish(),
});

const A2AUpdateReplicationProtectedItemInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("A2A"),
  "recoveryCloudServiceId": z.string().nullish(),
  "recoveryResourceGroupId": z.string().nullish(),
  "managedDiskUpdateDetails": z.array(A2AVmManagedDiskUpdateDetailsUpdate)
    .nullish(),
  "recoveryBootDiagStorageAccountId": z.string().nullish(),
  "diskEncryptionInfo": DiskEncryptionInfoUpdate.nullish(),
  "tfoAzureVMName": z.string().nullish(),
  "recoveryProximityPlacementGroupId": z.string().nullish(),
  "recoveryVirtualMachineScaleSetId": z.string().nullish(),
  "recoveryCapacityReservationGroupId": z.string().nullish(),
  "recoveryAvailabilityZone": z.string().nullish(),
  "platformFaultDomain": z.number().int().nullish(),
  "recoveryConfidentialDataDiskEncryptionIdentity": z.string().nullish(),
});

const UpdateDiskInputUpdate: z.ZodType = z.object({
  "diskId": z.string().nullish(),
  "targetDiskName": z.string().nullish(),
  "iops": z.number().int().nullish(),
  "throughputInMbps": z.number().int().nullish(),
  "diskSizeInGB": z.number().int().nullish(),
});

const HyperVReplicaAzureUpdateReplicationProtectedItemInputUpdate: z.ZodType = z
  .object({
    "instanceType": z.literal("HyperVReplicaAzure"),
    "recoveryAzureV1ResourceGroupId": z.string().nullish(),
    "recoveryAzureV2ResourceGroupId": z.string().nullish(),
    "useManagedDisks": z.string().nullish(),
    "diskIdToDiskEncryptionMap": z.record(z.string(), z.string().nullable())
      .nullish(),
    "targetProximityPlacementGroupId": z.string().nullish(),
    "targetAvailabilityZone": z.string().nullish(),
    "targetVmTags": z.record(z.string(), z.string().nullable()).nullish(),
    "targetManagedDiskTags": z.record(z.string(), z.string().nullable())
      .nullish(),
    "targetNicTags": z.record(z.string(), z.string().nullable()).nullish(),
    "sqlServerLicenseType": z.string().nullish(),
    "linuxLicenseType": z.string().nullish(),
    "userSelectedOSName": z.string().nullish(),
    "vmDisks": z.array(UpdateDiskInputUpdate).nullish(),
    "targetCapacityReservationGroupId": z.string().nullish(),
  });

const InMageAzureV2UpdateReplicationProtectedItemInputUpdate: z.ZodType = z
  .object({
    "instanceType": z.literal("InMageAzureV2"),
    "recoveryAzureV1ResourceGroupId": z.string().nullish(),
    "recoveryAzureV2ResourceGroupId": z.string().nullish(),
    "useManagedDisks": z.string().nullish(),
    "targetProximityPlacementGroupId": z.string().nullish(),
    "targetAvailabilityZone": z.string().nullish(),
    "targetVmTags": z.record(z.string(), z.string().nullable()).nullish(),
    "targetManagedDiskTags": z.record(z.string(), z.string().nullable())
      .nullish(),
    "targetNicTags": z.record(z.string(), z.string().nullable()).nullish(),
    "sqlServerLicenseType": z.string().nullish(),
    "vmDisks": z.array(UpdateDiskInputUpdate).nullish(),
  });

const InMageRcmNicInputUpdate: z.ZodType = z.object({
  "nicId": z.string().nullish(),
  "isPrimaryNic": z.string().nullish(),
  "isSelectedForFailover": z.string().nullish(),
  "targetSubnetName": z.string().nullish(),
  "targetStaticIPAddress": z.string().nullish(),
  "testSubnetName": z.string().nullish(),
  "testStaticIPAddress": z.string().nullish(),
  "targetNicName": z.string().nullish(),
});

const UserCreatedResourceTagUpdate: z.ZodType = z.object({
  "tagName": z.string().nullish(),
  "tagValue": z.string().nullish(),
});

const InMageRcmUpdateReplicationProtectedItemInputUpdate: z.ZodType = z.object({
  "instanceType": z.literal("InMageRcm"),
  "targetVmName": z.string().nullish(),
  "targetVmSize": z.string().nullish(),
  "targetResourceGroupId": z.string().nullish(),
  "targetAvailabilitySetId": z.string().nullish(),
  "targetAvailabilityZone": z.string().nullish(),
  "targetProximityPlacementGroupId": z.string().nullish(),
  "targetBootDiagnosticsStorageAccountId": z.string().nullish(),
  "targetNetworkId": z.string().nullish(),
  "testNetworkId": z.string().nullish(),
  "vmNics": z.array(InMageRcmNicInputUpdate).nullish(),
  "licenseType": z.string().nullish(),
  "sqlServerLicenseType": z.string().nullish(),
  "linuxLicenseType": z.string().nullish(),
  "userSelectedOSName": z.string().nullish(),
  "targetVmTags": z.array(UserCreatedResourceTagUpdate).nullish(),
  "targetManagedDiskTags": z.array(UserCreatedResourceTagUpdate).nullish(),
  "targetNicTags": z.array(UserCreatedResourceTagUpdate).nullish(),
  "vmDisks": z.array(UpdateDiskInputUpdate).nullish(),
  "targetCapacityReservationGroupId": z.string().nullish(),
});

const UpdateReplicationProtectedItemProviderInputUpdate: z.ZodType = z.union([
  A2AUpdateReplicationProtectedItemInputUpdate,
  HyperVReplicaAzureUpdateReplicationProtectedItemInputUpdate,
  InMageAzureV2UpdateReplicationProtectedItemInputUpdate,
  InMageRcmUpdateReplicationProtectedItemInputUpdate,
  z.object({
    "instanceType": z.string().nullish(),
  }),
]);

const UpdateReplicationProtectedItemInputPropertiesUpdate: z.ZodType = z.object(
  {
    "recoveryAzureVMName": z.string().nullish(),
    "recoveryAzureVMSize": z.string().nullish(),
    "selectedRecoveryAzureNetworkId": z.string().nullish(),
    "selectedTfoAzureNetworkId": z.string().nullish(),
    "selectedSourceNicId": z.string().nullish(),
    "enableRdpOnTargetOption": z.string().nullish(),
    "vmNics": z.array(VMNicInputDetailsUpdate).nullish(),
    "licenseType": z.string().nullish(),
    "recoveryAvailabilitySetId": z.string().nullish(),
    "providerSpecificDetails": UpdateReplicationProtectedItemProviderInputUpdate
      .nullish(),
  },
);

const AddDisksProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const AddDisksInputPropertiesInput = z.object({
  "providerSpecificDetails": AddDisksProviderSpecificInputInput.describe(
    "The ReplicationProviderInput. For HyperVReplicaAzure provider, it will be AzureEnableProtectionInput object. For San provider, it will be SanEnableProtectionInput object. For HyperVReplicaAzure provider, it can be null.",
  ),
});

const ApplyRecoveryPointProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const ApplyRecoveryPointInputPropertiesInput = z.object({
  "recoveryPointId": z.string().describe("The recovery point Id.").nullish(),
  "providerSpecificDetails": ApplyRecoveryPointProviderSpecificInputInput
    .describe("Provider specific input for applying recovery point."),
});

const PlannedFailoverProviderSpecificFailoverInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const PlannedFailoverInputPropertiesInput = z.object({
  "failoverDirection": z.string().describe("Failover direction.").nullish(),
  "providerSpecificDetails": PlannedFailoverProviderSpecificFailoverInputInput
    .describe("Provider specific settings.").nullish(),
});

const DisableProtectionProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const DisableProtectionInputPropertiesInput = z.object({
  "disableProtectionReason": z.string().describe(
    "Disable protection reason. It can have values NotSpecified/MigrationComplete. Known values: NotSpecified, MigrationComplete.",
  ).nullish(),
  "replicationProviderInput": DisableProtectionProviderSpecificInputInput
    .describe("Replication provider specific input.").nullish(),
});

const RemoveDisksProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const RemoveDisksInputPropertiesInput = z.object({
  "providerSpecificDetails": RemoveDisksProviderSpecificInputInput.describe(
    "The ReplicationProviderInput. For HyperVReplicaAzure provider, it will be AzureEnableProtectionInput object. For San provider, it will be SanEnableProtectionInput object. For HyperVReplicaAzure provider, it can be null.",
  ).nullish(),
});

const ReverseReplicationProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const ReverseReplicationInputPropertiesInput = z.object({
  "failoverDirection": z.string().describe("Failover direction.").nullish(),
  "providerSpecificDetails": ReverseReplicationProviderSpecificInputInput
    .describe("Provider specific reverse replication input.").nullish(),
});

const ResolveHealthErrorInput = z.object({
  "healthErrorId": z.string().describe("Health error id.").nullish(),
});

const ResolveHealthInputPropertiesInput = z.object({
  "healthErrors": z.array(ResolveHealthErrorInput).describe("Health errors.")
    .nullish(),
});

const SwitchProviderProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const SwitchProviderInputPropertiesInput = z.object({
  "targetInstanceType": z.string().describe("Target provider type.").nullish(),
  "providerSpecificDetails": SwitchProviderProviderSpecificInputInput.describe(
    "Provider specific settings.",
  ).nullish(),
});

const TestFailoverProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const TestFailoverInputPropertiesInput = z.object({
  "failoverDirection": z.string().describe("Test failover direction.")
    .nullish(),
  "networkType": z.string().describe(
    "Network type to be used for test failover.",
  ).nullish(),
  "networkId": z.string().describe(
    "The id of the network to be used for test failover.",
  ).nullish(),
  "providerSpecificDetails": TestFailoverProviderSpecificInputInput.describe(
    "Provider specific settings.",
  ).nullish(),
});

const TestFailoverCleanupInputPropertiesInput = z.object({
  "comments": z.string().describe("Test failover cleanup comments.").nullish(),
});

const UnplannedFailoverProviderSpecificInputInput = z.looseObject({
  "instanceType": z.string().describe("The class type."),
});

const UnplannedFailoverInputPropertiesInput = z.object({
  "failoverDirection": z.string().describe("Failover direction.").nullish(),
  "sourceSiteOperations": z.string().describe("Source site operations status.")
    .nullish(),
  "providerSpecificDetails": UnplannedFailoverProviderSpecificInputInput
    .describe("Provider specific settings.").nullish(),
});

const UpdateApplianceForReplicationProtectedItemProviderSpecificInputInput = z
  .looseObject({
    "instanceType": z.string().describe("The class type."),
  });

const UpdateApplianceForReplicationProtectedItemInputPropertiesInput = z.object(
  {
    "targetApplianceId": z.string().describe("The target appliance Id."),
    "providerSpecificDetails":
      UpdateApplianceForReplicationProtectedItemProviderSpecificInputInput
        .describe(
          "The provider specific input to update replication protected item.",
        ),
  },
);

const UpdateMobilityServiceRequestPropertiesInput = z.object({
  "runAsAccountId": z.string().describe("The CS run as account Id.").nullish(),
});

const ReinstallMobilityServiceRequestPropertiesInput = z.object({
  "runAsAccountId": z.string().describe("The CS run as account Id.").nullish(),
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

const InnerHealthError = z.looseObject({
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable.",
  ).nullish(),
});

const HealthError = z.looseObject({
  "innerHealthErrors": z.array(InnerHealthError).describe(
    "The inner health errors. HealthError having a list of HealthError as child errors is problematic. InnerHealthError is used because this will prevent an infinite loop of structures when Hydra tries to auto-generate the contract. We are exposing the related health errors as inner health errors and all API consumers can utilize this in the same fashion as Exception -&gt; InnerException.",
  ).nullish(),
  "errorSource": z.string().describe("Source of error.").nullish(),
  "errorType": z.string().describe("Type of error.").nullish(),
  "errorLevel": z.string().describe("Level of error.").nullish(),
  "errorCategory": z.string().describe("Category of error.").nullish(),
  "errorCode": z.string().describe("Error code.").nullish(),
  "summaryMessage": z.string().describe("Summary message of the entity.")
    .nullish(),
  "errorMessage": z.string().describe("Error message.").nullish(),
  "possibleCauses": z.string().describe("Possible causes of error.").nullish(),
  "recommendedAction": z.string().describe(
    "Recommended action to resolve error.",
  ).nullish(),
  "creationTimeUtc": z.string().describe("Error creation time (UTC).")
    .nullish(),
  "recoveryProviderErrorMessage": z.string().describe("DRA error message.")
    .nullish(),
  "entityId": z.string().describe("ID of the entity.").nullish(),
  "errorId": z.string().describe("The health error unique id.").nullish(),
  "customerResolvability": z.string().describe(
    "Value indicating whether the health error is customer resolvable.",
  ).nullish(),
});

const CurrentScenarioDetails = z.looseObject({
  "scenarioName": z.string().describe("Scenario name.").nullish(),
  "jobId": z.string().describe("ARM Id of the job being executed.").nullish(),
  "startTime": z.string().describe("Start time of the workflow.").nullish(),
});

const ReplicationProviderSpecificSettings = z.looseObject({
  "instanceType": z.string().describe("Gets the Instance type.").nullish(),
});

const ReplicationProtectedItemProperties = z.looseObject({
  "friendlyName": z.string().describe("The name.").nullish(),
  "protectedItemType": z.string().describe("The type of protected item type.")
    .nullish(),
  "protectableItemId": z.string().describe("The protected item ARM Id.")
    .nullish(),
  "recoveryServicesProviderId": z.string().describe(
    "The recovery provider ARM Id.",
  ).nullish(),
  "primaryFabricFriendlyName": z.string().describe(
    "The friendly name of the primary fabric.",
  ).nullish(),
  "primaryFabricProvider": z.string().describe(
    "The fabric provider of the primary fabric.",
  ).nullish(),
  "recoveryFabricFriendlyName": z.string().describe(
    "The friendly name of recovery fabric.",
  ).nullish(),
  "recoveryFabricId": z.string().describe("The Arm Id of recovery fabric.")
    .nullish(),
  "primaryProtectionContainerFriendlyName": z.string().describe(
    "The name of primary protection container friendly name.",
  ).nullish(),
  "recoveryProtectionContainerFriendlyName": z.string().describe(
    "The name of recovery container friendly name.",
  ).nullish(),
  "protectionState": z.string().describe("The protection status.").nullish(),
  "protectionStateDescription": z.string().describe(
    "The protection state description.",
  ).nullish(),
  "activeLocation": z.string().describe(
    "The Current active location of the PE.",
  ).nullish(),
  "testFailoverState": z.string().describe("The Test failover state.")
    .nullish(),
  "testFailoverStateDescription": z.string().describe(
    "The Test failover state description.",
  ).nullish(),
  "switchProviderState": z.string().describe("The switch provider state.")
    .nullish(),
  "switchProviderStateDescription": z.string().describe(
    "The switch provider state description.",
  ).nullish(),
  "allowedOperations": z.array(z.string()).describe(
    "The allowed operations on the Replication protected item.",
  ).nullish(),
  "replicationHealth": z.string().describe(
    "The consolidated protection health for the VM taking any issues with SRS as well as all the replication units associated with the VM's replication group into account. This is a string representation of the ProtectionHealth enumeration.",
  ).nullish(),
  "failoverHealth": z.string().describe(
    "The consolidated failover health for the VM.",
  ).nullish(),
  "healthErrors": z.array(HealthError).describe("List of health errors.")
    .nullish(),
  "policyId": z.string().describe("The ID of Policy governing this PE.")
    .nullish(),
  "policyFriendlyName": z.string().describe(
    "The name of Policy governing this PE.",
  ).nullish(),
  "lastSuccessfulFailoverTime": z.string().describe(
    "The Last successful failover time.",
  ).nullish(),
  "lastSuccessfulTestFailoverTime": z.string().describe(
    "The Last successful test failover time.",
  ).nullish(),
  "currentScenario": CurrentScenarioDetails.describe("The current scenario.")
    .nullish(),
  "failoverRecoveryPointId": z.string().describe(
    "The recovery point ARM Id to which the Vm was failed over.",
  ).nullish(),
  "providerSpecificDetails": ReplicationProviderSpecificSettings.describe(
    "The Replication provider custom settings.",
  ).nullish(),
  "recoveryContainerId": z.string().describe("The recovery container Id.")
    .nullish(),
  "eventCorrelationId": z.string().describe(
    "The correlation Id for events associated with this protected item.",
  ).nullish(),
});

const ReplicationProtectedItem = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Replication protected item name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ReplicationProtectedItemProperties.describe("The custom data.")
    .nullish(),
  "location": z.string().describe("Resource Location").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": EnableProtectionInputPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": UpdateReplicationProtectedItemInputPropertiesUpdate.nullish(),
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
  "fabricName": z.string().describe("Path parameter fabricName.").optional(),
  "protectionContainerName": z.string().describe(
    "Path parameter protectionContainerName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the vault-replication-fabric-replication-protection-container-replication-protected-item (path parameter replicatedProtectedItemName).",
  ).optional(),
  "properties": z.object({
    "policyId": z.string().describe("The Policy Id.").nullish(),
    "protectableItemId": z.string().describe("The protectable item Id.")
      .nullish(),
    "providerSpecificDetails": z.looseObject({
      "instanceType": z.union([
        z.string(),
        z.literal("A2ACrossClusterMigration"),
        z.literal("A2A"),
        z.literal("HyperVReplicaAzure"),
        z.literal("InMageAzureV2"),
        z.literal("InMage"),
        z.literal("InMageRcm"),
      ]).describe("The class type.").nullish(),
      "fabricObjectId": z.string().describe(
        "The fabric specific object Id of the virtual machine.",
      ).nullish(),
      "recoveryContainerId": z.string().describe("The recovery container Id.")
        .nullish(),
      "recoveryResourceGroupId": z.string().describe(
        "The recovery resource group Id. Valid for V2 scenarios.",
      ).nullish(),
      "recoveryCloudServiceId": z.string().describe(
        "The recovery cloud service Id. Valid for V1 scenarios.",
      ).nullish(),
      "recoveryAvailabilitySetId": z.string().describe(
        "The recovery availability set Id.",
      ).nullish(),
      "recoveryProximityPlacementGroupId": z.string().describe(
        "The recovery proximity placement group Id.",
      ).nullish(),
      "vmDisks": z.union([
        z.array(A2AVmDiskInputDetailsInput),
        z.array(UpdateDiskInputInput),
      ]).describe("The list of vm disk details.").nullish(),
      "vmManagedDisks": z.array(A2AVmManagedDiskInputDetailsInput).describe(
        "The list of vm managed disk details.",
      ).nullish(),
      "multiVmGroupName": z.string().describe("The multi vm group name.")
        .nullish(),
      "multiVmGroupId": z.string().describe("The multi vm group id.").nullish(),
      "protectionClusterId": z.string().describe(
        "The replication protection cluster Id.",
      ).nullish(),
      "recoveryBootDiagStorageAccountId": z.string().describe(
        "The boot diagnostic storage account.",
      ).nullish(),
      "diskEncryptionInfo": DiskEncryptionInfoInput.describe(
        "The recovery disk encryption information (for two pass flows).",
      ).nullish(),
      "recoveryAvailabilityZone": z.string().describe(
        "The recovery availability zone.",
      ).nullish(),
      "recoveryExtendedLocation": ExtendedLocationInput.describe(
        "The recovery extended location.",
      ).nullish(),
      "recoveryAzureNetworkId": z.string().describe(
        "The recovery Azure virtual network ARM id.",
      ).nullish(),
      "recoverySubnetName": z.string().describe("The recovery subnet name.")
        .nullish(),
      "recoveryVirtualMachineScaleSetId": z.string().describe(
        "The virtual machine scale set Id.",
      ).nullish(),
      "recoveryCapacityReservationGroupId": z.string().describe(
        "The recovery capacity reservation group Id.",
      ).nullish(),
      "platformFaultDomain": z.number().int().describe(
        "the platform fault domain.",
      ).nullish(),
      "autoProtectionOfDataDisk": z.string().describe(
        "A value indicating whether the auto protection is enabled. Known values: Disabled, Enabled.",
      ).nullish(),
      "recoveryConfidentialDataDiskEncryptionIdentity": z.string().describe(
        "The Azure resource ID of the confidential data disk encryption user-assigned identity. Applicable to CMK confidential VM data disks.",
      ).nullish(),
      "hvHostVmId": z.string().describe("The Hyper-V host VM Id.").nullish(),
      "vmName": z.string().describe("The VM Name.").nullish(),
      "osType": z.string().describe("The OS type associated with VM.")
        .nullish(),
      "userSelectedOSName": z.string().describe("The OS name selected by user.")
        .nullish(),
      "vhdId": z.string().describe("The OS disk VHD id associated with VM.")
        .nullish(),
      "targetStorageAccountId": z.string().describe("The storage account Id.")
        .nullish(),
      "targetAzureNetworkId": z.string().describe(
        "The selected target Azure network Id.",
      ).nullish(),
      "targetAzureSubnetId": z.string().describe(
        "The selected target Azure subnet Id.",
      ).nullish(),
      "enableRdpOnTargetOption": z.string().describe(
        "The selected option to enable RDP\\SSH on target vm after failover. String value of SrsDataContract.EnableRDPOnTargetOption enum.",
      ).nullish(),
      "targetAzureVmName": z.string().describe("The target azure VM Name.")
        .nullish(),
      "logStorageAccountId": z.string().describe(
        "The storage account to be used for logging during replication.",
      ).nullish(),
      "disksToInclude": z.union([
        z.array(z.string()),
        z.array(InMageAzureV2DiskInputDetailsInput),
        z.array(InMageRcmDiskInputInput),
      ]).describe("The list of VHD Ids of disks to be protected.").nullish(),
      "targetAzureV1ResourceGroupId": z.string().describe(
        "The Id of the target resource group (for classic deployment) in which the failover VM is to be created.",
      ).nullish(),
      "targetAzureV2ResourceGroupId": z.string().describe(
        "The Id of the target resource group (for resource manager deployment) in which the failover VM is to be created.",
      ).nullish(),
      "useManagedDisks": z.string().describe(
        "A value indicating whether managed disks should be used during failover.",
      ).nullish(),
      "targetAvailabilitySetId": z.string().describe(
        "The target availability set ARM Id for resource manager deployment.",
      ).nullish(),
      "targetAvailabilityZone": z.string().describe(
        "The target availability zone.",
      ).nullish(),
      "licenseType": z.string().describe(
        "License type. Known values: NotSpecified, NoLicenseType, WindowsServer.",
      ).nullish(),
      "sqlServerLicenseType": z.string().describe(
        "The SQL Server license type. Known values: NotSpecified, NoLicenseType, PAYG, AHUB.",
      ).nullish(),
      "linuxLicenseType": z.string().describe(
        "The license type for Linux VM's. Known values: NotSpecified, NoLicenseType, LinuxServer.",
      ).nullish(),
      "targetVmSecurityProfile": SecurityProfilePropertiesInput.describe(
        "The target VM security profile.",
      ).nullish(),
      "targetVmSize": z.string().describe("The target VM size.").nullish(),
      "targetProximityPlacementGroupId": z.string().describe(
        "The proximity placement group ARM Id.",
      ).nullish(),
      "useManagedDisksForReplication": z.string().describe(
        "A value indicating whether managed disks should be used during replication.",
      ).nullish(),
      "diskType": z.string().describe(
        "The disk type. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, PremiumV2_LRS, UltraSSD_LRS, StandardSSD_ZRS, Premium_ZRS.",
      ).nullish(),
      "disksToIncludeForManagedDisks": z.array(
        HyperVReplicaAzureDiskInputDetailsInput,
      ).describe("The disks to include list for managed disks.").nullish(),
      "diskEncryptionSetId": z.string().describe(
        "The DiskEncryptionSet ARM Id.",
      ).nullish(),
      "targetVmTags": z.union([
        z.record(z.string(), z.string().nullable()),
        z.array(UserCreatedResourceTagInput),
      ]).describe("The target VM tags.").nullish(),
      "seedManagedDiskTags": z.union([
        z.record(z.string(), z.string().nullable()),
        z.array(UserCreatedResourceTagInput),
      ]).describe("The tags for the seed managed disks.").nullish(),
      "targetManagedDiskTags": z.union([
        z.record(z.string(), z.string().nullable()),
        z.array(UserCreatedResourceTagInput),
      ]).describe("The tags for the target managed disks.").nullish(),
      "targetNicTags": z.union([
        z.record(z.string(), z.string().nullable()),
        z.array(UserCreatedResourceTagInput),
      ]).describe("The tags for the target NICs.").nullish(),
      "targetCapacityReservationGroupId": z.string().describe(
        "The target capacity reservation group ARM Id.",
      ).nullish(),
      "masterTargetId": z.string().describe("The Master target Id.").nullish(),
      "processServerId": z.string().describe("The Process Server Id.")
        .nullish(),
      "storageAccountId": z.string().describe("The storage account Id.")
        .nullish(),
      "runAsAccountId": z.string().describe("The CS account Id.").nullish(),
      "vmFriendlyName": z.string().describe("The VM Name.").nullish(),
      "retentionDrive": z.string().describe(
        "The retention drive to use on the MT.",
      ).nullish(),
      "datastoreName": z.string().describe("The target datastore name.")
        .nullish(),
      "diskExclusionInput": InMageDiskExclusionInputInput.describe(
        "The enable disk exclusion input.",
      ).nullish(),
      "fabricDiscoveryMachineId": z.string().describe(
        "The ARM Id of discovered machine.",
      ).nullish(),
      "disksDefault": InMageRcmDisksDefaultInputInput.describe(
        "The default disk input.",
      ).nullish(),
      "targetResourceGroupId": z.string().describe(
        "The target resource group ARM Id.",
      ).nullish(),
      "targetNetworkId": z.string().describe(
        "The selected target network ARM Id.",
      ).nullish(),
      "testNetworkId": z.string().describe("The selected test network ARM Id.")
        .nullish(),
      "targetSubnetName": z.string().describe(
        "The selected target subnet name.",
      ).nullish(),
      "testSubnetName": z.string().describe("The selected test subnet name.")
        .nullish(),
      "targetVmName": z.string().describe("The target VM name.").nullish(),
      "targetBootDiagnosticsStorageAccountId": z.string().describe(
        "The target boot diagnostics storage account ARM Id.",
      ).nullish(),
      "targetExtendedLocation": ExtendedLocationInput.describe(
        "The target extended location.",
      ).nullish(),
      "managedDiskUpdateDetails": z.array(A2AVmManagedDiskUpdateDetailsInput)
        .describe("Managed disk update details.").nullish(),
      "tfoAzureVMName": z.string().describe(
        "The user given name for Test Failover VM.",
      ).nullish(),
      "recoveryAzureV1ResourceGroupId": z.string().describe(
        "The recovery Azure resource group Id for classic deployment.",
      ).nullish(),
      "recoveryAzureV2ResourceGroupId": z.string().describe(
        "The recovery Azure resource group Id for resource manager deployment.",
      ).nullish(),
      "diskIdToDiskEncryptionMap": z.record(z.string(), z.string().nullable())
        .describe(
          "The dictionary of disk resource Id to disk encryption set ARM Id.",
        ).nullish(),
      "vmNics": z.array(InMageRcmNicInputInput).describe(
        "The list of NIC details.",
      ).nullish(),
    }).describe(
      "The ReplicationProviderInput. For HyperVReplicaAzure provider, it will be AzureEnableProtectionInput object. For San provider, it will be SanEnableProtectionInput object. For HyperVReplicaAzure provider, it can be null.",
    ).nullish(),
    "recoveryAzureVMName": z.string().describe(
      "Target Azure VM name given by the user.",
    ).nullish(),
    "recoveryAzureVMSize": z.string().describe("Target Azure VM size.")
      .nullish(),
    "selectedRecoveryAzureNetworkId": z.string().describe(
      "Target Azure Network Id.",
    ).nullish(),
    "selectedTfoAzureNetworkId": z.string().describe(
      "The Azure Network Id for test failover.",
    ).nullish(),
    "selectedSourceNicId": z.string().describe(
      "The selected source nic Id which will be used as the primary nic during failover.",
    ).nullish(),
    "enableRdpOnTargetOption": z.string().describe(
      "The selected option to enable RDP\\SSH on target vm after failover. String value of SrsDataContract.EnableRDPOnTargetOption enum.",
    ).nullish(),
    "vmNics": z.array(VMNicInputDetailsInput).describe(
      "The list of VM nic details.",
    ).nullish(),
    "licenseType": z.string().describe(
      "License type. Known values: NotSpecified, NoLicenseType, WindowsServer.",
    ).nullish(),
    "recoveryAvailabilitySetId": z.string().describe(
      "The target availability set Id.",
    ).nullish(),
  }).describe("Enable protection input properties.").nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectedItems. Registered at `@swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-replication-protected-item`. */
export const model = {
  type:
    "@swamp/azure/recoveryservices/vault-replication-fabric-replication-protection-container-replication-protected-item",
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
        "Microsoft.RecoveryServices/vaults/replicationFabrics/replicationProtectionContainers/replicationProtectedItems as last read from Azure",
      schema: ReplicationProtectedItem,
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
        "A vault-replication-fabric-replication-protection-container-replication-protected-item found by list, named from its ARM ID",
      schema: ReplicationProtectedItem,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-replication-fabric-replication-protection-container-replication-protected-item, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the details of an ASR replication protected item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-replication-fabric-replication-protection-container-replication-protected-item is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "The operation to update the recovery settings of an ASR replication protected item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "The operation to delete or purge a replication protected item. This operation will force delete the replication protected item. Use the remove operation on replication protected item to perform a clean disable replication for the item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vault-replication-fabric-replication-protection-container-replication-protected-item resources; each is stored as an item named from its ARM ID. Operations: listByReplicationProtectionContainers.",
      arguments: z.object({
        listOperation: z.enum(["listByReplicationProtectionContainers"])
          .default("listByReplicationProtectionContainers")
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
    "addDisks": {
      description:
        "Operation to add disks(s) to the replication protected item.",
      arguments: z.object({
        "propertiesArg": AddDisksInputPropertiesInput.describe(
          "Add disks input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["addDisks"], "addDisks", args, true),
    },
    "applyRecoveryPoint": {
      description:
        "The operation to change the recovery point of a failed over replication protected item.",
      arguments: z.object({
        "propertiesArg": ApplyRecoveryPointInputPropertiesInput.describe(
          "The input properties to apply recovery point.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["applyRecoveryPoint"],
          "applyRecoveryPoint",
          args,
          true,
        ),
    },
    "failoverCancel": {
      description:
        "Operation to cancel the failover of the replication protected item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["failoverCancel"],
          "failoverCancel",
          args,
          true,
        ),
    },
    "failoverCommit": {
      description:
        "Operation to commit the failover of the replication protected item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["failoverCommit"],
          "failoverCommit",
          args,
          true,
        ),
    },
    "plannedFailover": {
      description:
        "Operation to initiate a planned failover of the replication protected item.",
      arguments: z.object({
        "propertiesArg": PlannedFailoverInputPropertiesInput.describe(
          "Planned failover input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["plannedFailover"],
          "plannedFailover",
          args,
          true,
        ),
    },
    "replicationProtectedItemsDelete": {
      description:
        "The operation to disable replication on a replication protected item. This will also remove the item.",
      arguments: z.object({
        "propertiesArg": DisableProtectionInputPropertiesInput.describe(
          "Disable protection input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationProtectedItemsDelete"],
          "replicationProtectedItemsDelete",
          args,
          true,
        ),
    },
    "removeDisks": {
      description:
        "Operation to remove disk(s) from the replication protected item.",
      arguments: z.object({
        "propertiesArg": RemoveDisksInputPropertiesInput.describe(
          "Remove disk input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removeDisks"],
          "removeDisks",
          args,
          true,
        ),
    },
    "repairReplication": {
      description:
        "The operation to start resynchronize/repair replication for a replication protected item requiring resynchronization.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["repairReplication"],
          "repairReplication",
          args,
          true,
        ),
    },
    "reprotect": {
      description:
        "Operation to reprotect or reverse replicate a failed over replication protected item.",
      arguments: z.object({
        "propertiesArg": ReverseReplicationInputPropertiesInput.describe(
          "Reverse replication properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reprotect"], "reprotect", args, true),
    },
    "resolveHealthErrors": {
      description:
        "Operation to resolve health issues of the replication protected item.",
      arguments: z.object({
        "propertiesArg": ResolveHealthInputPropertiesInput.describe(
          "Disable resolve health input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resolveHealthErrors"],
          "resolveHealthErrors",
          args,
          true,
        ),
    },
    "switchProvider": {
      description:
        "Operation to initiate a switch provider of the replication protected item.",
      arguments: z.object({
        "propertiesArg": SwitchProviderInputPropertiesInput.describe(
          "Switch provider input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["switchProvider"],
          "switchProvider",
          args,
          true,
        ),
    },
    "testFailover": {
      description:
        "Operation to perform a test failover of the replication protected item.",
      arguments: z.object({
        "propertiesArg": TestFailoverInputPropertiesInput.describe(
          "Test failover input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testFailover"],
          "testFailover",
          args,
          true,
        ),
    },
    "testFailoverCleanup": {
      description:
        "Operation to clean up the test failover of a replication protected item.",
      arguments: z.object({
        "propertiesArg": TestFailoverCleanupInputPropertiesInput.describe(
          "Test failover cleanup input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testFailoverCleanup"],
          "testFailoverCleanup",
          args,
          true,
        ),
    },
    "unplannedFailover": {
      description:
        "Operation to initiate a failover of the replication protected item.",
      arguments: z.object({
        "propertiesArg": UnplannedFailoverInputPropertiesInput.describe(
          "Unplanned failover input properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["unplannedFailover"],
          "unplannedFailover",
          args,
          true,
        ),
    },
    "updateAppliance": {
      description:
        "The operation to update appliance of an ASR replication protected item.",
      arguments: z.object({
        "propertiesArg":
          UpdateApplianceForReplicationProtectedItemInputPropertiesInput
            .describe("Update appliance replication protected item properties.")
            .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAppliance"],
          "updateAppliance",
          args,
          true,
        ),
    },
    "updateMobilityService": {
      description:
        "The operation to update(push update) the installed mobility service software on a replication protected item to the latest available version.",
      arguments: z.object({
        "propertiesArg": UpdateMobilityServiceRequestPropertiesInput.describe(
          "The properties of the update mobility service request.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateMobilityService"],
          "updateMobilityService",
          args,
          true,
        ),
    },
    "reinstallMobilityService": {
      description:
        "The operation to reinstall the installed mobility service software on a replication protected item to the latest available version.",
      arguments: z.object({
        "propertiesArg": ReinstallMobilityServiceRequestPropertiesInput
          .describe("The properties of the reinstall mobility service request")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reinstallMobilityService"],
          "reinstallMobilityService",
          args,
          true,
        ),
    },
    "listByReplicationProtectedItems": {
      description:
        "Lists the available target compute sizes for a replication protected item.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByReplicationProtectedItems"],
          "listByReplicationProtectedItems",
          args,
          false,
        ),
    },
  },
};
