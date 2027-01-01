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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults.
 *
 * Resource information, as returned by the resource provider.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}",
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
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}",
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
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}",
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
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}",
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
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
  },
  "list:listBySubscriptionId": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/vaults",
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
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults",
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
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
  },
  "vaultsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/replicationUsages",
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
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
  },
  "listByVaults": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/usages",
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
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
  },
  "registeredIdentitiesDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/registeredIdentities/{identityName}",
    "lro": false,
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
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
    "pathArgs": {
      "identityName": "identityName",
    },
  },
  "check": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupCrossTenantVaultMappingStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
    ],
  },
  "backupProtectionIntentList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectionIntents",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2017-07-01",
    ],
  },
  "backupUsageSummariesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupUsageSummaries",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-15",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-11-15",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2018-12-20",
      "2017-07-01",
    ],
  },
  "export": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupJobsExport",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
      "2016-06-01",
    ],
  },
  "backupProtectedItemsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectedItems",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
      "2016-06-01",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupValidateOperation",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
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
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
    ],
  },
  "trigger": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupTriggerValidateOperation",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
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
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
    ],
  },
  "protectableContainersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/protectableContainers",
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
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
    ],
    "pathArgs": {
      "fabricName": "fabricName",
    },
  },
  "refresh": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/refreshContainers",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
      "2016-06-01",
    ],
    "pathArgs": {
      "fabricName": "fabricName",
    },
  },
  "backupProtectableItemsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectableItems",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
      "2016-06-01",
    ],
  },
  "backupProtectionContainersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupProtectionContainers",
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
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
      "2016-06-01",
    ],
  },
  "deletedProtectionContainersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupDeletedProtectionContainers",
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
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
    ],
  },
  "securityPINsGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupSecurityPIN",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceGuardOperationRequests",
        "wire": "resourceGuardOperationRequests",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
  "post": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupTieringCost/default/fetchTieringCost",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sourceTierType",
        "wire": "sourceTierType",
      },
      {
        "arg": "targetTierType",
        "wire": "targetTierType",
      },
      {
        "arg": "objectType",
        "wire": "objectType",
      },
      {
        "arg": "containerName",
        "wire": "containerName",
      },
      {
        "arg": "protectedItemName",
        "wire": "protectedItemName",
      },
      {
        "arg": "recoveryPointId",
        "wire": "recoveryPointId",
      },
      {
        "arg": "rehydrationPriority",
        "wire": "rehydrationPriority",
      },
      {
        "arg": "policyName",
        "wire": "policyName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
    ],
  },
  "getRPExtendedInfo": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupFabrics/{fabricName}/getRPExtendedInfo",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "eTag",
        "wire": "eTag",
      },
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
      "2026-10-01",
    ],
    "pathArgs": {
      "fabricName": "fabricName",
    },
  },
  "replicationAppliancesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationAppliances",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationNetworksList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationNetworks",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationNetworkMappingsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationNetworkMappings",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationProtectionContainersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationProtectionContainers",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationMigrationItemsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationMigrationItems",
    "lro": false,
    "query": [
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
      {
        "arg": "takeToken",
        "wire": "takeToken",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationProtectedItemsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationProtectedItems",
    "lro": false,
    "query": [
      {
        "arg": "skipToken",
        "wire": "skipToken",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationProtectionClustersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationProtectionClusters",
    "lro": false,
    "query": [
      {
        "arg": "skipToken",
        "wire": "skipToken",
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
    ],
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationProtectionContainerMappingsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationProtectionContainerMappings",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationRecoveryServicesProvidersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationRecoveryServicesProviders",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationStorageClassificationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationStorageClassifications",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationStorageClassificationMappingsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationStorageClassificationMappings",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationvCentersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationvCenters",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationJobsExport": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationJobs/export",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "fabricId",
        "wire": "fabricId",
      },
      {
        "arg": "affectedObjectTypes",
        "wire": "affectedObjectTypes",
      },
      {
        "arg": "jobStatus",
        "wire": "jobStatus",
      },
      {
        "arg": "jobOutputType",
        "wire": "jobOutputType",
      },
      {
        "arg": "jobName",
        "wire": "jobName",
      },
      {
        "arg": "timezoneOffset",
        "wire": "timezoneOffset",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "supportedOperatingSystemsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationSupportedOperatingSystems",
    "lro": false,
    "query": [
      {
        "arg": "instanceType",
        "wire": "instanceType",
      },
    ],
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
    ],
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationVaultHealthGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationVaultHealth",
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
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "replicationVaultHealthRefresh": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{resourceName}/replicationVaultHealth/default/refresh",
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
    ],
    "pathArgs": {
      "resourceName": "name",
    },
  },
  "vaultCertificatesCreate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/certificates/{certificateName}",
    "lro": false,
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
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
    "pathArgs": {
      "certificateName": "certificateName",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "vaults",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "name",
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
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-02-01",
        null,
      ],
      [
        "properties.encryption",
        "2020-02-02",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties",
        "2020-02-02",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyUri",
        "2020-02-02",
        null,
      ],
      [
        "properties.encryption.kekIdentity",
        "2020-02-02",
        null,
      ],
      [
        "properties.encryption.kekIdentity.useSystemAssignedIdentity",
        "2020-02-02",
        null,
      ],
      [
        "properties.encryption.kekIdentity.userAssignedIdentity",
        "2020-02-02",
        null,
      ],
      [
        "properties.encryption.infrastructureEncryption",
        "2020-02-02",
        null,
      ],
      [
        "properties.moveDetails",
        "2021-04-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2022-10-01",
        null,
      ],
      [
        "properties.monitoringSettings",
        "2022-03-01",
        null,
      ],
      [
        "properties.monitoringSettings.azureMonitorAlertSettings",
        "2022-03-01",
        null,
      ],
      [
        "properties.monitoringSettings.azureMonitorAlertSettings.alertsForAllJobFailures",
        "2022-03-01",
        null,
      ],
      [
        "properties.monitoringSettings.azureMonitorAlertSettings.alertsForAllReplicationIssues",
        "2024-02-01",
        null,
      ],
      [
        "properties.monitoringSettings.azureMonitorAlertSettings.alertsForAllFailoverIssues",
        "2024-02-01",
        null,
      ],
      [
        "properties.monitoringSettings.classicAlertSettings",
        "2022-03-01",
        null,
      ],
      [
        "properties.monitoringSettings.classicAlertSettings.alertsForCriticalOperations",
        "2022-03-01",
        null,
      ],
      [
        "properties.monitoringSettings.classicAlertSettings.emailNotificationsForSiteRecovery",
        "2024-02-01",
        null,
      ],
      [
        "properties.costManagementSettings",
        "2026-01-01",
        null,
      ],
      [
        "properties.costManagementSettings.granularityLevel",
        "2025-02-01",
        null,
      ],
      [
        "properties.restoreSettings",
        "2023-02-01",
        null,
      ],
      [
        "properties.restoreSettings.crossSubscriptionRestoreSettings",
        "2023-02-01",
        null,
      ],
      [
        "properties.restoreSettings.crossSubscriptionRestoreSettings.crossSubscriptionRestoreState",
        "2023-02-01",
        null,
      ],
      [
        "properties.redundancySettings",
        "2022-04-01",
        null,
      ],
      [
        "properties.redundancySettings.standardTierStorageRedundancy",
        "2023-08-01",
        null,
      ],
      [
        "properties.redundancySettings.crossRegionRestore",
        "2023-08-01",
        null,
      ],
      [
        "properties.securitySettings",
        "2022-08-01",
        null,
      ],
      [
        "properties.securitySettings.immutabilitySettings",
        "2022-08-01",
        null,
      ],
      [
        "properties.securitySettings.immutabilitySettings.state",
        "2022-08-01",
        null,
      ],
      [
        "properties.securitySettings.immutabilitySettings.configuration",
        "2026-05-01",
        null,
      ],
      [
        "properties.securitySettings.immutabilitySettings.configuration.type",
        "2025-02-01",
        null,
      ],
      [
        "properties.securitySettings.immutabilitySettings.configuration.durationInDays",
        "2025-02-01",
        null,
      ],
      [
        "properties.securitySettings.softDeleteSettings",
        "2023-04-01",
        null,
      ],
      [
        "properties.securitySettings.softDeleteSettings.softDeleteState",
        "2023-04-01",
        null,
      ],
      [
        "properties.securitySettings.softDeleteSettings.softDeleteRetentionPeriodInDays",
        "2023-04-01",
        null,
      ],
      [
        "properties.securitySettings.softDeleteSettings.enhancedSecurityState",
        "2023-08-01",
        null,
      ],
      [
        "properties.securitySettings.sourceScanConfiguration",
        "2025-02-01",
        null,
      ],
      [
        "properties.securitySettings.sourceScanConfiguration.state",
        "2025-02-01",
        null,
      ],
      [
        "properties.securitySettings.sourceScanConfiguration.sourceScanIdentity",
        "2025-02-01",
        null,
      ],
      [
        "properties.securitySettings.sourceScanConfiguration.sourceScanIdentity.operationIdentityType",
        "2025-02-01",
        null,
      ],
      [
        "properties.securitySettings.sourceScanConfiguration.sourceScanIdentity.userAssignedIdentity",
        "2025-02-01",
        null,
      ],
      [
        "properties.resourceGuardOperationRequests",
        "2024-04-01",
        null,
      ],
      [
        "properties.regionOfChoiceSettings",
        "2026-07-01",
        null,
      ],
      [
        "properties.regionOfChoiceSettings.status",
        "2025-02-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2020-02-02",
        null,
      ],
      [
        "sku.tier",
        "2020-10-01",
        null,
      ],
      [
        "sku.family",
        "2021-04-01",
        null,
      ],
      [
        "sku.size",
        "2021-04-01",
        null,
      ],
      [
        "sku.capacity",
        "2021-04-01",
        null,
      ],
      [
        "etag",
        "2020-10-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UpgradeDetailsInput = z.object({});

const CmkKeyVaultPropertiesInput = z.object({
  "keyUri": z.string().describe("The key uri of the Customer Managed Key")
    .nullish(),
});

const CmkKekIdentityInput = z.object({
  "useSystemAssignedIdentity": z.boolean().describe(
    "Indicate that system assigned identity should be used. Mutually exclusive with 'userAssignedIdentity' field",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user assigned identity to be used to grant permissions in case the type of identity used is UserAssigned",
  ).nullish(),
});

const VaultPropertiesEncryptionInput = z.object({
  "keyVaultProperties": CmkKeyVaultPropertiesInput.describe(
    "The properties of the Key Vault which hosts CMK",
  ).nullish(),
  "kekIdentity": CmkKekIdentityInput.describe(
    "The details of the identity used for CMK",
  ).nullish(),
  "infrastructureEncryption": z.string().describe(
    "Enabling/Disabling the Double Encryption state Known values: Enabled, Disabled.",
  ).nullish(),
});

const VaultPropertiesMoveDetailsInput = z.object({});

const AzureMonitorAlertSettingsInput = z.object({
  "alertsForAllJobFailures": z.string().describe(
    "Known values: Enabled, Disabled.",
  ).nullish(),
  "alertsForAllReplicationIssues": z.string().describe(
    "Known values: Enabled, Disabled.",
  ).nullish(),
  "alertsForAllFailoverIssues": z.string().describe(
    "Known values: Enabled, Disabled.",
  ).nullish(),
});

const ClassicAlertSettingsInput = z.object({
  "alertsForCriticalOperations": z.string().describe(
    "Known values: Enabled, Disabled.",
  ).nullish(),
  "emailNotificationsForSiteRecovery": z.string().describe(
    "Known values: Enabled, Disabled.",
  ).nullish(),
});

const MonitoringSettingsInput = z.object({
  "azureMonitorAlertSettings": AzureMonitorAlertSettingsInput.describe(
    "Settings for Azure Monitor based alerts",
  ).nullish(),
  "classicAlertSettings": ClassicAlertSettingsInput.describe(
    "Settings for classic alerts",
  ).nullish(),
});

const CostManagementSettingsInput = z.object({
  "granularityLevel": z.string().describe(
    "Settings for granularity level Known values: VaultLevel, ProtectedItemLevel, ProtectedItemWithParentTag.",
  ).nullish(),
});

const CrossSubscriptionRestoreSettingsInput = z.object({
  "crossSubscriptionRestoreState": z.string().describe(
    "Known values: Enabled, Disabled, PermanentlyDisabled.",
  ).nullish(),
});

const RestoreSettingsInput = z.object({
  "crossSubscriptionRestoreSettings": CrossSubscriptionRestoreSettingsInput
    .describe("Settings for CrossSubscriptionRestore").nullish(),
});

const VaultPropertiesRedundancySettingsInput = z.object({
  "standardTierStorageRedundancy": z.string().describe(
    "The storage redundancy setting of a vault Known values: Invalid, LocallyRedundant, GeoRedundant, ZoneRedundant.",
  ).nullish(),
  "crossRegionRestore": z.string().describe(
    "Flag to show if Cross Region Restore is enabled on the Vault or not Known values: Enabled, Disabled.",
  ).nullish(),
});

const ImmutabilityConfigurationInput = z.object({
  "type": z.string().describe(
    "Immutability type. 'AsPerPolicy' inherits duration from backup policy; 'TimeBased' requires explicit durationInDays. Known values: AsPerPolicy, TimeBased.",
  ).nullish(),
  "durationInDays": z.number().int().describe(
    "Duration in days. Required when type is TimeBased, omitted when AsPerPolicy.",
  ).nullish(),
});

const ImmutabilitySettingsInput = z.object({
  "state": z.string().describe("Known values: Disabled, Unlocked, Locked.")
    .nullish(),
  "configuration": ImmutabilityConfigurationInput.describe(
    "Immutability configuration of the vault — selects whether immutability is\ninherited from the backup policy (AsPerPolicy) or fixed for a specific\nduration (TimeBased).",
  ).nullish(),
});

const SoftDeleteSettingsInput = z.object({
  "softDeleteState": z.string().describe(
    "Known values: Invalid, Enabled, Disabled, AlwaysON.",
  ).nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().describe(
    "Soft delete retention period in days",
  ).nullish(),
  "enhancedSecurityState": z.string().describe(
    "Known values: Invalid, Enabled, Disabled, AlwaysON.",
  ).nullish(),
});

const AssociatedIdentityInput = z.object({
  "operationIdentityType": z.string().describe(
    "Identity type that should be used for an operation. Known values: SystemAssigned, UserAssigned.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "User assigned identity to be used for an operation if operationIdentityType is UserAssigned.",
  ).nullish(),
});

const SourceScanConfigurationInput = z.object({
  "state": z.string().describe("Known values: Invalid, Enabled, Disabled.")
    .nullish(),
  "sourceScanIdentity": AssociatedIdentityInput.describe(
    "Identity details to be used for an operation",
  ).nullish(),
});

const SecuritySettingsInput = z.object({
  "immutabilitySettings": ImmutabilitySettingsInput.describe(
    "Immutability Settings of a vault",
  ).nullish(),
  "softDeleteSettings": SoftDeleteSettingsInput.describe(
    "Soft delete Settings of a vault",
  ).nullish(),
  "sourceScanConfiguration": SourceScanConfigurationInput.describe(
    "Source scan configuration of vault",
  ).nullish(),
});

const RegionOfChoiceSettingsInput = z.object({
  "status": z.string().describe(
    "The status of region of choice settings - Enabled or Disabled. Known values: Invalid, Enabled, Disabled.",
  ).nullish(),
});

const VaultPropertiesInput = z.object({
  "upgradeDetails": UpgradeDetailsInput.describe("Details for upgrading vault.")
    .nullish(),
  "encryption": VaultPropertiesEncryptionInput.describe(
    "Customer Managed Key details of the resource.",
  ).nullish(),
  "moveDetails": VaultPropertiesMoveDetailsInput.describe(
    "The details of the latest move operation performed on the Azure Resource",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "property to enable or disable resource provider inbound network traffic from public clients Known values: Enabled, Disabled.",
  ).nullish(),
  "monitoringSettings": MonitoringSettingsInput.describe(
    "Monitoring Settings of the vault",
  ).nullish(),
  "costManagementSettings": CostManagementSettingsInput.describe(
    "Cost Management Settings of the vault",
  ).nullish(),
  "restoreSettings": RestoreSettingsInput.describe(
    "Restore Settings of the vault",
  ).nullish(),
  "redundancySettings": VaultPropertiesRedundancySettingsInput.describe(
    "The redundancy Settings of a Vault",
  ).nullish(),
  "securitySettings": SecuritySettingsInput.describe(
    "Security Settings of the vault",
  ).nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "regionOfChoiceSettings": RegionOfChoiceSettingsInput.describe(
    "Region of choice settings for this vault.",
  ).nullish(),
});

const UserIdentityInput = z.object({});

const IdentityDataInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove any identities. Known values: SystemAssigned, None, UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(z.string(), UserIdentityInput.nullable())
    .describe(
      "The list of user-assigned identities associated with the resource. The user-assigned identity dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
    ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "Name of SKU is RS0 (Recovery Services 0th version) and the tier is standard tier. They do not have affect on backend storage redundancy or any other vault settings. To manage storage redundancy, use the backupstorageconfig Known values: Standard, RS0.",
  ),
  "tier": z.string().describe("The Sku tier.").nullish(),
  "family": z.string().describe("The sku family").nullish(),
  "size": z.string().describe("The sku size").nullish(),
  "capacity": z.string().describe("The sku capacity").nullish(),
});

const UpgradeDetailsCreate: z.ZodType = z.object({});

const CmkKeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyUri": z.string().nullish(),
});

const CmkKekIdentityCreate: z.ZodType = z.object({
  "useSystemAssignedIdentity": z.boolean().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const VaultPropertiesEncryptionCreate: z.ZodType = z.object({
  "keyVaultProperties": CmkKeyVaultPropertiesCreate.nullish(),
  "kekIdentity": CmkKekIdentityCreate.nullish(),
  "infrastructureEncryption": z.string().nullish(),
});

const VaultPropertiesMoveDetailsCreate: z.ZodType = z.object({});

const AzureMonitorAlertSettingsCreate: z.ZodType = z.object({
  "alertsForAllJobFailures": z.string().nullish(),
  "alertsForAllReplicationIssues": z.string().nullish(),
  "alertsForAllFailoverIssues": z.string().nullish(),
});

const ClassicAlertSettingsCreate: z.ZodType = z.object({
  "alertsForCriticalOperations": z.string().nullish(),
  "emailNotificationsForSiteRecovery": z.string().nullish(),
});

const MonitoringSettingsCreate: z.ZodType = z.object({
  "azureMonitorAlertSettings": AzureMonitorAlertSettingsCreate.nullish(),
  "classicAlertSettings": ClassicAlertSettingsCreate.nullish(),
});

const CostManagementSettingsCreate: z.ZodType = z.object({
  "granularityLevel": z.string().nullish(),
});

const CrossSubscriptionRestoreSettingsCreate: z.ZodType = z.object({
  "crossSubscriptionRestoreState": z.string().nullish(),
});

const RestoreSettingsCreate: z.ZodType = z.object({
  "crossSubscriptionRestoreSettings": CrossSubscriptionRestoreSettingsCreate
    .nullish(),
});

const VaultPropertiesRedundancySettingsCreate: z.ZodType = z.object({
  "standardTierStorageRedundancy": z.string().nullish(),
  "crossRegionRestore": z.string().nullish(),
});

const ImmutabilityConfigurationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "durationInDays": z.number().int().nullish(),
});

const ImmutabilitySettingsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "configuration": ImmutabilityConfigurationCreate.nullish(),
});

const SoftDeleteSettingsCreate: z.ZodType = z.object({
  "softDeleteState": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "enhancedSecurityState": z.string().nullish(),
});

const AssociatedIdentityCreate: z.ZodType = z.object({
  "operationIdentityType": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const SourceScanConfigurationCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "sourceScanIdentity": AssociatedIdentityCreate.nullish(),
});

const SecuritySettingsCreate: z.ZodType = z.object({
  "immutabilitySettings": ImmutabilitySettingsCreate.nullish(),
  "softDeleteSettings": SoftDeleteSettingsCreate.nullish(),
  "sourceScanConfiguration": SourceScanConfigurationCreate.nullish(),
});

const RegionOfChoiceSettingsCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const VaultPropertiesCreate: z.ZodType = z.object({
  "upgradeDetails": UpgradeDetailsCreate.nullish(),
  "encryption": VaultPropertiesEncryptionCreate.nullish(),
  "moveDetails": VaultPropertiesMoveDetailsCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "monitoringSettings": MonitoringSettingsCreate.nullish(),
  "costManagementSettings": CostManagementSettingsCreate.nullish(),
  "restoreSettings": RestoreSettingsCreate.nullish(),
  "redundancySettings": VaultPropertiesRedundancySettingsCreate.nullish(),
  "securitySettings": SecuritySettingsCreate.nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "regionOfChoiceSettings": RegionOfChoiceSettingsCreate.nullish(),
});

const UserIdentityCreate: z.ZodType = z.object({});

const IdentityDataCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), UserIdentityCreate.nullable())
    .nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "family": z.string().nullish(),
  "size": z.string().nullish(),
  "capacity": z.string().nullish(),
});

const UpgradeDetailsUpdate: z.ZodType = z.object({});

const CmkKeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyUri": z.string().nullish(),
});

const CmkKekIdentityUpdate: z.ZodType = z.object({
  "useSystemAssignedIdentity": z.boolean().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const VaultPropertiesEncryptionUpdate: z.ZodType = z.object({
  "keyVaultProperties": CmkKeyVaultPropertiesUpdate.nullish(),
  "kekIdentity": CmkKekIdentityUpdate.nullish(),
  "infrastructureEncryption": z.string().nullish(),
});

const VaultPropertiesMoveDetailsUpdate: z.ZodType = z.object({});

const AzureMonitorAlertSettingsUpdate: z.ZodType = z.object({
  "alertsForAllJobFailures": z.string().nullish(),
  "alertsForAllReplicationIssues": z.string().nullish(),
  "alertsForAllFailoverIssues": z.string().nullish(),
});

const ClassicAlertSettingsUpdate: z.ZodType = z.object({
  "alertsForCriticalOperations": z.string().nullish(),
  "emailNotificationsForSiteRecovery": z.string().nullish(),
});

const MonitoringSettingsUpdate: z.ZodType = z.object({
  "azureMonitorAlertSettings": AzureMonitorAlertSettingsUpdate.nullish(),
  "classicAlertSettings": ClassicAlertSettingsUpdate.nullish(),
});

const CostManagementSettingsUpdate: z.ZodType = z.object({
  "granularityLevel": z.string().nullish(),
});

const CrossSubscriptionRestoreSettingsUpdate: z.ZodType = z.object({
  "crossSubscriptionRestoreState": z.string().nullish(),
});

const RestoreSettingsUpdate: z.ZodType = z.object({
  "crossSubscriptionRestoreSettings": CrossSubscriptionRestoreSettingsUpdate
    .nullish(),
});

const VaultPropertiesRedundancySettingsUpdate: z.ZodType = z.object({
  "standardTierStorageRedundancy": z.string().nullish(),
  "crossRegionRestore": z.string().nullish(),
});

const ImmutabilityConfigurationUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "durationInDays": z.number().int().nullish(),
});

const ImmutabilitySettingsUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "configuration": ImmutabilityConfigurationUpdate.nullish(),
});

const SoftDeleteSettingsUpdate: z.ZodType = z.object({
  "softDeleteState": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().nullish(),
  "enhancedSecurityState": z.string().nullish(),
});

const AssociatedIdentityUpdate: z.ZodType = z.object({
  "operationIdentityType": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const SourceScanConfigurationUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "sourceScanIdentity": AssociatedIdentityUpdate.nullish(),
});

const SecuritySettingsUpdate: z.ZodType = z.object({
  "immutabilitySettings": ImmutabilitySettingsUpdate.nullish(),
  "softDeleteSettings": SoftDeleteSettingsUpdate.nullish(),
  "sourceScanConfiguration": SourceScanConfigurationUpdate.nullish(),
});

const RegionOfChoiceSettingsUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const VaultPropertiesUpdate: z.ZodType = z.object({
  "upgradeDetails": UpgradeDetailsUpdate.nullish(),
  "encryption": VaultPropertiesEncryptionUpdate.nullish(),
  "moveDetails": VaultPropertiesMoveDetailsUpdate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "monitoringSettings": MonitoringSettingsUpdate.nullish(),
  "costManagementSettings": CostManagementSettingsUpdate.nullish(),
  "restoreSettings": RestoreSettingsUpdate.nullish(),
  "redundancySettings": VaultPropertiesRedundancySettingsUpdate.nullish(),
  "securitySettings": SecuritySettingsUpdate.nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "regionOfChoiceSettings": RegionOfChoiceSettingsUpdate.nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "family": z.string().nullish(),
  "size": z.string().nullish(),
  "capacity": z.string().nullish(),
});

const UserIdentityUpdate: z.ZodType = z.object({});

const IdentityDataUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(z.string(), UserIdentityUpdate.nullable())
    .nullish(),
});

const ValidateOperationRequestInput = z.looseObject({
  "objectType": z.string().describe(
    "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
  ),
});

const ValidateOperationRequestInput2 = z.looseObject({
  "objectType": z.string().describe(
    "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
  ),
});

const GetRPExtendedInfoRequestInput = z.object({
  "recoveryPointIds": z.array(z.string()).describe(
    "ARM id of the recovery point whose additional details are to be fetched. Exactly one recovery point id can be\nspecified.",
  ),
});

const RawCertificateDataInput = z.object({
  "authType": z.string().describe(
    "Specifies the authentication type. Known values: Invalid, ACS, AAD, AccessControlService, AzureActiveDirectory.",
  ).nullish(),
  "certificate": z.string().describe(
    "The base64 encoded certificate raw data string",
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

const UpgradeDetails = z.looseObject({
  "operationId": z.string().describe("ID of the vault upgrade operation.")
    .nullish(),
  "startTimeUtc": z.string().describe(
    "UTC time at which the upgrade operation has started.",
  ).nullish(),
  "lastUpdatedTimeUtc": z.string().describe(
    "UTC time at which the upgrade operation status was last updated.",
  ).nullish(),
  "endTimeUtc": z.string().describe(
    "UTC time at which the upgrade operation has ended.",
  ).nullish(),
  "status": z.string().describe("Status of the vault upgrade operation.")
    .nullish(),
  "message": z.string().describe(
    "Message to the user containing information about the upgrade operation.",
  ).nullish(),
  "triggerType": z.string().describe("The way the vault upgrade was triggered.")
    .nullish(),
  "upgradedResourceId": z.string().describe(
    "Resource ID of the upgraded vault.",
  ).nullish(),
  "previousResourceId": z.string().describe(
    "Resource ID of the vault before the upgrade.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("Gets or sets id.").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("Gets or sets the status.").nullish(),
  "description": z.string().describe("Gets or sets description.").nullish(),
  "actionsRequired": z.string().describe("Gets or sets actions required.")
    .nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "provisioningState": z.string().describe(
    "Gets or sets provisioning state of the private endpoint connection.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe(
    "The Private Endpoint network resource that is linked to the Private Endpoint connection.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Gets or sets private link service connection state.").nullish(),
  "groupIds": z.array(z.string()).describe("Group Ids for the Private Endpoint")
    .nullish(),
});

const PrivateEndpointConnectionVaultProperties = z.looseObject({
  "id": z.string().describe(
    "Format of id subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.[Service]/{resource}/{resourceName}/privateEndpointConnections/{connectionName}.",
  ).nullish(),
  "properties": PrivateEndpointConnection.describe(
    "Private Endpoint Connection Response Properties.",
  ).nullish(),
  "name": z.string().describe("The name of the private Endpoint Connection")
    .nullish(),
  "type": z.string().describe(
    "The type, which will be of the format, Microsoft.RecoveryServices/vaults/privateEndpointConnections",
  ).nullish(),
  "location": z.string().describe(
    "The location of the private Endpoint connection",
  ).nullish(),
});

const CmkKeyVaultProperties = z.looseObject({
  "keyUri": z.string().describe("The key uri of the Customer Managed Key")
    .nullish(),
});

const CmkKekIdentity = z.looseObject({
  "useSystemAssignedIdentity": z.boolean().describe(
    "Indicate that system assigned identity should be used. Mutually exclusive with 'userAssignedIdentity' field",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The user assigned identity to be used to grant permissions in case the type of identity used is UserAssigned",
  ).nullish(),
});

const VaultPropertiesEncryption = z.looseObject({
  "keyVaultProperties": CmkKeyVaultProperties.describe(
    "The properties of the Key Vault which hosts CMK",
  ).nullish(),
  "kekIdentity": CmkKekIdentity.describe(
    "The details of the identity used for CMK",
  ).nullish(),
  "infrastructureEncryption": z.string().describe(
    "Enabling/Disabling the Double Encryption state",
  ).nullish(),
});

const VaultPropertiesMoveDetails = z.looseObject({
  "operationId": z.string().describe(
    "OperationId of the Resource Move Operation",
  ).nullish(),
  "startTimeUtc": z.string().describe(
    "Start Time of the Resource Move Operation",
  ).nullish(),
  "completionTimeUtc": z.string().describe(
    "End Time of the Resource Move Operation",
  ).nullish(),
  "sourceResourceId": z.string().describe(
    "Source Resource of the Resource Move Operation",
  ).nullish(),
  "targetResourceId": z.string().describe(
    "Target Resource of the Resource Move Operation",
  ).nullish(),
});

const AzureMonitorAlertSettings = z.looseObject({
  "alertsForAllJobFailures": z.string().nullish(),
  "alertsForAllReplicationIssues": z.string().nullish(),
  "alertsForAllFailoverIssues": z.string().nullish(),
});

const ClassicAlertSettings = z.looseObject({
  "alertsForCriticalOperations": z.string().nullish(),
  "emailNotificationsForSiteRecovery": z.string().nullish(),
});

const MonitoringSettings = z.looseObject({
  "azureMonitorAlertSettings": AzureMonitorAlertSettings.describe(
    "Settings for Azure Monitor based alerts",
  ).nullish(),
  "classicAlertSettings": ClassicAlertSettings.describe(
    "Settings for classic alerts",
  ).nullish(),
});

const CostManagementSettings = z.looseObject({
  "granularityLevel": z.string().describe("Settings for granularity level")
    .nullish(),
});

const CrossSubscriptionRestoreSettings = z.looseObject({
  "crossSubscriptionRestoreState": z.string().nullish(),
});

const RestoreSettings = z.looseObject({
  "crossSubscriptionRestoreSettings": CrossSubscriptionRestoreSettings.describe(
    "Settings for CrossSubscriptionRestore",
  ).nullish(),
});

const VaultPropertiesRedundancySettings = z.looseObject({
  "standardTierStorageRedundancy": z.string().describe(
    "The storage redundancy setting of a vault",
  ).nullish(),
  "crossRegionRestore": z.string().describe(
    "Flag to show if Cross Region Restore is enabled on the Vault or not",
  ).nullish(),
});

const ImmutabilityConfiguration = z.looseObject({
  "type": z.string().describe(
    "Immutability type. 'AsPerPolicy' inherits duration from backup policy; 'TimeBased' requires explicit durationInDays.",
  ).nullish(),
  "durationInDays": z.number().int().describe(
    "Duration in days. Required when type is TimeBased, omitted when AsPerPolicy.",
  ).nullish(),
});

const ImmutabilitySettings = z.looseObject({
  "state": z.string().nullish(),
  "configuration": ImmutabilityConfiguration.describe(
    "Immutability configuration of the vault — selects whether immutability is\ninherited from the backup policy (AsPerPolicy) or fixed for a specific\nduration (TimeBased).",
  ).nullish(),
});

const SoftDeleteSettings = z.looseObject({
  "softDeleteState": z.string().nullish(),
  "softDeleteRetentionPeriodInDays": z.number().int().describe(
    "Soft delete retention period in days",
  ).nullish(),
  "enhancedSecurityState": z.string().nullish(),
});

const AssociatedIdentity = z.looseObject({
  "operationIdentityType": z.string().describe(
    "Identity type that should be used for an operation.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "User assigned identity to be used for an operation if operationIdentityType is UserAssigned.",
  ).nullish(),
});

const SourceScanConfiguration = z.looseObject({
  "state": z.string().nullish(),
  "sourceScanIdentity": AssociatedIdentity.describe(
    "Identity details to be used for an operation",
  ).nullish(),
});

const SecuritySettings = z.looseObject({
  "immutabilitySettings": ImmutabilitySettings.describe(
    "Immutability Settings of a vault",
  ).nullish(),
  "softDeleteSettings": SoftDeleteSettings.describe(
    "Soft delete Settings of a vault",
  ).nullish(),
  "multiUserAuthorization": z.string().describe("MUA Settings of a vault")
    .nullish(),
  "sourceScanConfiguration": SourceScanConfiguration.describe(
    "Source scan configuration of vault",
  ).nullish(),
});

const RegionOfChoiceSettings = z.looseObject({
  "status": z.string().describe(
    "The status of region of choice settings - Enabled or Disabled.",
  ).nullish(),
});

const VaultProperties = z.looseObject({
  "provisioningState": z.string().describe("Provisioning State.").nullish(),
  "upgradeDetails": UpgradeDetails.describe("Details for upgrading vault.")
    .nullish(),
  "privateEndpointConnections": z.array(
    PrivateEndpointConnectionVaultProperties,
  ).describe("List of private endpoint connection.").nullish(),
  "privateEndpointStateForBackup": z.string().describe(
    "Private endpoint state for backup.",
  ).nullish(),
  "privateEndpointStateForSiteRecovery": z.string().describe(
    "Private endpoint state for site recovery.",
  ).nullish(),
  "encryption": VaultPropertiesEncryption.describe(
    "Customer Managed Key details of the resource.",
  ).nullish(),
  "moveDetails": VaultPropertiesMoveDetails.describe(
    "The details of the latest move operation performed on the Azure Resource",
  ).nullish(),
  "moveState": z.string().describe(
    "The State of the Resource after the move operation",
  ).nullish(),
  "backupStorageVersion": z.string().describe("Backup storage version")
    .nullish(),
  "publicNetworkAccess": z.string().describe(
    "property to enable or disable resource provider inbound network traffic from public clients",
  ).nullish(),
  "monitoringSettings": MonitoringSettings.describe(
    "Monitoring Settings of the vault",
  ).nullish(),
  "costManagementSettings": CostManagementSettings.describe(
    "Cost Management Settings of the vault",
  ).nullish(),
  "restoreSettings": RestoreSettings.describe("Restore Settings of the vault")
    .nullish(),
  "redundancySettings": VaultPropertiesRedundancySettings.describe(
    "The redundancy Settings of a Vault",
  ).nullish(),
  "securitySettings": SecuritySettings.describe(
    "Security Settings of the vault",
  ).nullish(),
  "secureScore": z.string().describe("Secure Score of Recovery Services Vault")
    .nullish(),
  "bcdrSecurityLevel": z.string().describe(
    "Security levels of Recovery Services Vault for business continuity and disaster recovery",
  ).nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "regionOfChoiceSettings": RegionOfChoiceSettings.describe(
    "Region of choice settings for this vault.",
  ).nullish(),
});

const UserIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the user-assigned identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The client ID of the user-assigned identity.",
  ).nullish(),
});

const IdentityData = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove any identities.",
  ).nullish(),
  "userAssignedIdentities": z.record(z.string(), UserIdentity.nullable())
    .describe(
      "The list of user-assigned identities associated with the resource. The user-assigned identity dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
    ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "Name of SKU is RS0 (Recovery Services 0th version) and the tier is standard tier. They do not have affect on backend storage redundancy or any other vault settings. To manage storage redundancy, use the backupstorageconfig",
  ).nullish(),
  "tier": z.string().describe("The Sku tier.").nullish(),
  "family": z.string().describe("The sku family").nullish(),
  "size": z.string().describe("The sku size").nullish(),
  "capacity": z.string().describe("The sku capacity").nullish(),
});

const Vault = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the recovery services vault.")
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
  "properties": VaultProperties.describe("Properties of the vault.").nullish(),
  "identity": IdentityData.describe("Identity for the resource.").nullish(),
  "sku": Sku.describe(
    "Identifies the unique system identifier for each Azure resource.",
  ).nullish(),
  "etag": z.string().describe("etag for the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VaultPropertiesCreate.nullish(),
  "identity": IdentityDataCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "etag": z.string().nullish(),
  "properties": VaultPropertiesUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
  "identity": IdentityDataUpdate.nullish(),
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
  "name": z.string().describe("Name of the vault (path parameter vaultName).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": VaultPropertiesInput.describe("Properties of the vault.")
    .nullish(),
  "identity": IdentityDataInput.describe("Identity for the resource.")
    .nullish(),
  "sku": SkuInput.describe(
    "Identifies the unique system identifier for each Azure resource.",
  ).nullish(),
  "etag": z.string().describe("etag for the resource.").nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults. Registered at `@swamp/azure/recoveryservices/vault`. */
export const model = {
  type: "@swamp/azure/recoveryservices/vault",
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
      description:
        "Methods added: registeredIdentitiesDelete, check, backupProtectionIntentList, backupUsageSummariesList, export, backupProtectedItemsList, validate, trigger, protectableContainersList, refresh, backupProtectableItemsList, backupProtectionContainersList, deletedProtectionContainersList, securityPINsGet, post, getRPExtendedInfo, replicationAppliancesList, replicationNetworksList, replicationNetworkMappingsList, replicationProtectionContainersList, replicationMigrationItemsList, replicationProtectedItemsList, replicationProtectionClustersList, replicationProtectionContainerMappingsList, replicationRecoveryServicesProvidersList, replicationStorageClassificationsList, replicationStorageClassificationMappingsList, replicationvCentersList, replicationJobsExport, supportedOperatingSystemsGet, replicationVaultHealthGet, replicationVaultHealthRefresh",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
      description: "Methods added: vaultCertificatesCreate",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.4",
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
      description: "Microsoft.RecoveryServices/vaults as last read from Azure",
      schema: Vault,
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
      description: "A vault found by list, named from its ARM ID",
      schema: Vault,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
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
      description: "Get the Vault details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates the vault.",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vault resources; each is stored as an item named from its ARM ID. Operations: listBySubscriptionId, listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscriptionId", "listByResourceGroup"])
          .default("listBySubscriptionId")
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
    "vaultsList": {
      description: "Fetches the replication usages of the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["vaultsList"],
          "vaultsList",
          args,
          false,
        ),
    },
    "listByVaults": {
      description: "Fetches the usages of the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByVaults"],
          "listByVaults",
          args,
          false,
        ),
    },
    "registeredIdentitiesDelete": {
      description:
        "Unregisters the given container from your Recovery Services vault.",
      arguments: z.object({
        "identityName": z.string().describe("Path parameter identityName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["registeredIdentitiesDelete"],
          "registeredIdentitiesDelete",
          args,
          true,
        ),
    },
    "check": {
      description:
        "Gets the mapping status of the vault for cross-tenant restore operations.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["check"], "check", args, true),
    },
    "backupProtectionIntentList": {
      description:
        "Provides a pageable list of all intents that are present within a vault.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
        "$skipToken": z.string().describe("skipToken Filter.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["backupProtectionIntentList"],
          "backupProtectionIntentList",
          args,
          false,
        ),
    },
    "backupUsageSummariesList": {
      description:
        "Fetches the backup management usage summaries of the vault.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
        "$skipToken": z.string().describe("skipToken Filter.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["backupUsageSummariesList"],
          "backupUsageSummariesList",
          args,
          false,
        ),
    },
    "export": {
      description:
        "Triggers export of jobs specified by filters and returns an OperationID to track.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["export"], "export", args, true),
    },
    "backupProtectedItemsList": {
      description:
        "Provides a pageable list of all items that are backed up within a vault.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
        "$skipToken": z.string().describe("skipToken Filter.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["backupProtectedItemsList"],
          "backupProtectedItemsList",
          args,
          false,
        ),
    },
    "validate": {
      description:
        "Validate operation for specified backed up item. This is a synchronous operation.",
      arguments: z.object({
        "id": z.string().describe("Recovery point ID.").nullish(),
        "propertiesArg": ValidateOperationRequestInput.describe(
          "ValidateOperationRequestResource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
    "trigger": {
      description:
        "Validate operation for specified backed up item in the form of an asynchronous operation. Returns tracking headers which can be tracked using GetValidateOperationResult API.",
      arguments: z.object({
        "id": z.string().describe("Recovery point ID.").nullish(),
        "propertiesArg": ValidateOperationRequestInput2.describe(
          "ValidateOperationRequestResource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["trigger"], "trigger", args, true),
    },
    "protectableContainersList": {
      description:
        "Lists the containers that can be registered to Recovery Services Vault.",
      arguments: z.object({
        "fabricName": z.string().describe("Path parameter fabricName."),
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["protectableContainersList"],
          "protectableContainersList",
          args,
          false,
        ),
    },
    "refresh": {
      description:
        "Discovers all the containers in the subscription that can be backed up to Recovery Services Vault. This is an",
      arguments: z.object({
        "fabricName": z.string().describe("Path parameter fabricName."),
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["refresh"], "refresh", args, true),
    },
    "backupProtectableItemsList": {
      description:
        "Provides a pageable list of protectable objects within your subscription according to the query filter and the",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
        "$skipToken": z.string().describe("skipToken Filter.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["backupProtectableItemsList"],
          "backupProtectableItemsList",
          args,
          false,
        ),
    },
    "backupProtectionContainersList": {
      description:
        "Lists the containers registered to Recovery Services Vault.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["backupProtectionContainersList"],
          "backupProtectionContainersList",
          args,
          false,
        ),
    },
    "deletedProtectionContainersList": {
      description:
        "Lists the soft deleted containers registered to Recovery Services Vault.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deletedProtectionContainersList"],
          "deletedProtectionContainersList",
          args,
          false,
        ),
    },
    "securityPINsGet": {
      description: "Get the security PIN.",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
        "resourceGuardOperationRequests": z.array(z.string()).describe(
          "ResourceGuard Operation Requests",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["securityPINsGet"],
          "securityPINsGet",
          args,
          false,
        ),
    },
    "post": {
      description:
        "Provides the details of the tiering related sizes and cost.",
      arguments: z.object({
        "sourceTierType": z.string().describe(
          "Source tier for the request Known values: Invalid, InstantRP, HardenedRP, ArchivedRP, IASnapshotRP.",
        ).nullish(),
        "targetTierType": z.string().describe(
          "target tier for the request Known values: Invalid, InstantRP, HardenedRP, ArchivedRP, IASnapshotRP.",
        ).nullish(),
        "objectType": z.union([
          z.string(),
          z.literal("FetchTieringCostInfoForRehydrationRequest"),
          z.literal("FetchTieringCostSavingsInfoForPolicyRequest"),
          z.literal("FetchTieringCostSavingsInfoForProtectedItemRequest"),
          z.literal("FetchTieringCostSavingsInfoForVaultRequest"),
        ]).describe(
          "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
        ).nullish(),
        "containerName": z.string().describe(
          "Name of the protected item container",
        ).nullish(),
        "protectedItemName": z.string().describe(
          "Name of the protectedItemName",
        ).nullish(),
        "recoveryPointId": z.string().describe(
          "ID of the backup copy for rehydration cost info needs to be fetched.",
        ).nullish(),
        "rehydrationPriority": z.string().describe(
          "Rehydration Priority Known values: Standard, High.",
        ).nullish(),
        "policyName": z.string().describe(
          "Name of the backup policy for which the cost savings information is requested",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["post"], "post", args, true),
    },
    "getRPExtendedInfo": {
      description:
        "Triggers fetching the additional details of a recovery point, which are not returned by the recovery point GET",
      arguments: z.object({
        "fabricName": z.string().describe("Path parameter fabricName."),
        "locationArg": z.string().describe("Resource location.").nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags.",
        ).nullish(),
        "eTag": z.string().describe("Optional ETag.").nullish(),
        "propertiesArg": GetRPExtendedInfoRequestInput.describe(
          "GetRPExtendedInfoRequestResource properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getRPExtendedInfo"],
          "getRPExtendedInfo",
          args,
          false,
        ),
    },
    "replicationAppliancesList": {
      description:
        "Gets the list of Azure Site Recovery appliances for the vault.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationAppliancesList"],
          "replicationAppliancesList",
          args,
          false,
        ),
    },
    "replicationNetworksList": {
      description: "Lists the networks available in a vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationNetworksList"],
          "replicationNetworksList",
          args,
          false,
        ),
    },
    "replicationNetworkMappingsList": {
      description: "Lists all ASR network mappings in the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationNetworkMappingsList"],
          "replicationNetworkMappingsList",
          args,
          false,
        ),
    },
    "replicationProtectionContainersList": {
      description: "Lists the protection containers in a vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationProtectionContainersList"],
          "replicationProtectionContainersList",
          args,
          false,
        ),
    },
    "replicationMigrationItemsList": {
      description: "Gets the list of migration items in the vault.",
      arguments: z.object({
        "skipToken": z.string().describe("The pagination token.").optional(),
        "takeToken": z.string().describe("The page size.").optional(),
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationMigrationItemsList"],
          "replicationMigrationItemsList",
          args,
          false,
        ),
    },
    "replicationProtectedItemsList": {
      description:
        "Gets the list of ASR replication protected items in the vault.",
      arguments: z.object({
        "skipToken": z.string().describe(
          'The pagination token. Possible values: "FabricId" or "FabricId_CloudId" or null.',
        ).optional(),
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationProtectedItemsList"],
          "replicationProtectedItemsList",
          args,
          false,
        ),
    },
    "replicationProtectionClustersList": {
      description:
        "Gets the list of ASR replication protected clusters in the vault.",
      arguments: z.object({
        "skipToken": z.string().describe(
          'The pagination token. Possible values: "FabricId" or "FabricId_CloudId" or null.',
        ).optional(),
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationProtectionClustersList"],
          "replicationProtectionClustersList",
          args,
          false,
        ),
    },
    "replicationProtectionContainerMappingsList": {
      description: "Lists the protection container mappings in the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationProtectionContainerMappingsList"],
          "replicationProtectionContainerMappingsList",
          args,
          false,
        ),
    },
    "replicationRecoveryServicesProvidersList": {
      description:
        "Lists the registered recovery services providers in the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationRecoveryServicesProvidersList"],
          "replicationRecoveryServicesProvidersList",
          args,
          false,
        ),
    },
    "replicationStorageClassificationsList": {
      description: "Lists the storage classifications in the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationStorageClassificationsList"],
          "replicationStorageClassificationsList",
          args,
          false,
        ),
    },
    "replicationStorageClassificationMappingsList": {
      description: "Lists the storage classification mappings in the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationStorageClassificationMappingsList"],
          "replicationStorageClassificationMappingsList",
          args,
          false,
        ),
    },
    "replicationvCentersList": {
      description: "Lists the vCenter servers registered in the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationvCentersList"],
          "replicationvCentersList",
          args,
          false,
        ),
    },
    "replicationJobsExport": {
      description:
        "The operation to export the details of the Azure Site Recovery jobs of the vault.",
      arguments: z.object({
        "startTime": z.string().describe("Date time to get jobs from.")
          .nullish(),
        "endTime": z.string().describe("Date time to get jobs upto.").nullish(),
        "fabricId": z.string().describe(
          "The Id of the fabric to search jobs under.",
        ).nullish(),
        "affectedObjectTypes": z.string().describe("The type of objects.")
          .nullish(),
        "jobStatus": z.string().describe(
          "The states of the job to be filtered can be in.",
        ).nullish(),
        "jobOutputType": z.string().describe(
          "The output type of the jobs. Known values: Json, Xml, Excel.",
        ).nullish(),
        "jobName": z.string().describe("The job Name.").nullish(),
        "timezoneOffset": z.number().describe(
          "The timezone offset for the location of the request (in minutes).",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationJobsExport"],
          "replicationJobsExport",
          args,
          true,
        ),
    },
    "supportedOperatingSystemsGet": {
      description: "Gets the data of supported operating systems by SRS.",
      arguments: z.object({
        "instanceType": z.string().describe("The instance type.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["supportedOperatingSystemsGet"],
          "supportedOperatingSystemsGet",
          args,
          false,
        ),
    },
    "replicationVaultHealthGet": {
      description: "Gets the health details of the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationVaultHealthGet"],
          "replicationVaultHealthGet",
          args,
          false,
        ),
    },
    "replicationVaultHealthRefresh": {
      description: "Refreshes health summary of the vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicationVaultHealthRefresh"],
          "replicationVaultHealthRefresh",
          args,
          true,
        ),
    },
    "vaultCertificatesCreate": {
      description: "Uploads a certificate for a resource.",
      arguments: z.object({
        "certificateName": z.string().describe(
          "Path parameter certificateName.",
        ),
        "propertiesArg": RawCertificateDataInput.describe(
          "Raw certificate data.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["vaultCertificatesCreate"],
          "vaultCertificatesCreate",
          args,
          true,
        ),
    },
  },
};
