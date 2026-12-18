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

// Auto-generated extension model for @swamp/azure/netapp/net-app-account
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NetApp/netAppAccounts.
 *
 * NetApp account resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-03-01",
      "2020-02-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-05-01",
      "2017-08-15",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-03-01",
      "2020-02-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-05-01",
      "2017-08-15",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-03-01",
      "2020-02-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-05-01",
      "2017-08-15",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-03-01",
      "2020-02-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-05-01",
      "2017-08-15",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-03-01",
      "2020-02-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-05-01",
      "2017-08-15",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NetApp/netAppAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01",
    ],
  },
  "renewCredentials": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/renewCredentials",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
    ],
  },
  "transitionToCmk": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/transitiontocmk",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "virtualNetworkId",
        "wire": "virtualNetworkId",
      },
      {
        "arg": "privateEndpointId",
        "wire": "privateEndpointId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-05-01-preview",
    ],
  },
  "getChangeKeyVaultInformation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/getKeyVaultStatus",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2024-03-01-preview",
      "2023-11-01-preview",
    ],
  },
  "changeKeyVault": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/changeKeyVault",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyVaultUri",
        "wire": "keyVaultUri",
      },
      {
        "arg": "keyName",
        "wire": "keyName",
      },
      {
        "arg": "keyVaultResourceId",
        "wire": "keyVaultResourceId",
      },
      {
        "arg": "keyVaultPrivateEndpoints",
        "wire": "keyVaultPrivateEndpoints",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-05-01-preview",
      "2024-03-01-preview",
      "2023-11-01-preview",
    ],
  },
  "listByNetAppAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/volumeGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
    ],
  },
  "migrateBackups": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/migrateBackups",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "backupVaultId",
        "wire": "backupVaultId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2022-11-01-preview",
    ],
  },
  "refreshLdapBindPassword": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}/refreshLdapBindPassword",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-05-15-preview",
      "2026-04-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.NetApp",
    "resourceType": "netAppAccounts",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.NetApp/netAppAccounts/{accountName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accountName": "name",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-10-01",
      "2026-09-15-preview",
      "2026-09-01",
      "2026-08-15-preview",
      "2026-08-01",
      "2026-07-15-preview",
      "2026-07-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-05-15-preview",
      "2026-05-01",
      "2026-04-15-preview",
      "2026-04-01",
      "2026-03-15-preview",
      "2026-03-01",
      "2026-01-15-preview",
      "2026-01-01",
      "2025-12-15-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-08-01",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-03-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2025-01-01",
      "2024-09-01-preview",
      "2024-09-01",
      "2024-07-01-preview",
      "2024-07-01",
      "2024-05-01-preview",
      "2024-05-01",
      "2024-03-01-preview",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-11-01",
      "2023-07-01-preview",
      "2023-07-01",
      "2023-05-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-11-01",
      "2022-09-01",
      "2022-05-01",
      "2022-03-01",
      "2022-01-01",
      "2021-10-01",
      "2021-08-01",
      "2021-06-01",
      "2021-04-01-preview",
      "2021-04-01",
      "2021-02-01",
      "2020-12-01",
      "2020-11-01",
      "2020-09-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-03-01",
      "2020-02-01",
      "2019-11-01",
      "2019-10-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-05-01",
      "2017-08-15",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.activeDirectories[].dns",
        "2019-05-01",
        null,
      ],
      [
        "properties.activeDirectories[].smbServerName",
        "2019-05-01",
        null,
      ],
      [
        "properties.activeDirectories[].site",
        "2019-11-01",
        null,
      ],
      [
        "properties.activeDirectories[].backupOperators",
        "2020-02-01",
        null,
      ],
      [
        "properties.activeDirectories[].administrators",
        "2021-04-01",
        null,
      ],
      [
        "properties.activeDirectories[].kdcIP",
        "2020-05-01",
        null,
      ],
      [
        "properties.activeDirectories[].adName",
        "2020-05-01",
        null,
      ],
      [
        "properties.activeDirectories[].serverRootCACertificate",
        "2020-06-01",
        null,
      ],
      [
        "properties.activeDirectories[].aesEncryption",
        "2020-07-01",
        null,
      ],
      [
        "properties.activeDirectories[].ldapSigning",
        "2020-07-01",
        null,
      ],
      [
        "properties.activeDirectories[].securityOperators",
        "2020-09-01",
        null,
      ],
      [
        "properties.activeDirectories[].ldapOverTLS",
        "2020-11-01",
        null,
      ],
      [
        "properties.activeDirectories[].allowLocalNfsUsersWithLdap",
        "2020-12-01",
        null,
      ],
      [
        "properties.activeDirectories[].encryptDCConnections",
        "2021-08-01",
        null,
      ],
      [
        "properties.activeDirectories[].ldapSearchScope",
        "2021-10-01",
        null,
      ],
      [
        "properties.activeDirectories[].ldapSearchScope.userDN",
        "2021-10-01",
        null,
      ],
      [
        "properties.activeDirectories[].ldapSearchScope.groupDN",
        "2021-10-01",
        null,
      ],
      [
        "properties.activeDirectories[].ldapSearchScope.groupMembershipFilter",
        "2021-10-01",
        null,
      ],
      [
        "properties.activeDirectories[].preferredServersForLdapClient",
        "2022-09-01",
        null,
      ],
      [
        "properties.entraIdConfig",
        "2026-01-01",
        null,
      ],
      [
        "properties.entraIdConfig.applicationId",
        "2025-06-01",
        null,
      ],
      [
        "properties.entraIdConfig.domain",
        "2025-06-01",
        null,
      ],
      [
        "properties.entraIdConfig.serverNamePrefix",
        "2025-06-01",
        null,
      ],
      [
        "properties.entraIdConfig.entraIdAkvConfig",
        "2025-06-01",
        null,
      ],
      [
        "properties.entraIdConfig.entraIdAkvConfig.azureKeyVaultUri",
        "2025-06-01",
        null,
      ],
      [
        "properties.entraIdConfig.entraIdAkvConfig.certificateName",
        "2025-06-01",
        null,
      ],
      [
        "properties.entraIdConfig.entraIdAkvConfig.userAssignedIdentity",
        "2025-06-01",
        null,
      ],
      [
        "properties.encryption",
        "2020-11-01",
        null,
      ],
      [
        "properties.encryption.keySource",
        "2020-11-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties",
        "2022-05-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyVaultUri",
        "2022-05-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyName",
        "2022-05-01",
        null,
      ],
      [
        "properties.encryption.keyVaultProperties.keyVaultResourceId",
        "2022-05-01",
        null,
      ],
      [
        "properties.encryption.identity",
        "2022-05-01",
        null,
      ],
      [
        "properties.encryption.identity.userAssignedIdentity",
        "2022-05-01",
        null,
      ],
      [
        "properties.encryption.identity.federatedClientId",
        "2025-01-01",
        null,
      ],
      [
        "properties.nfsV4IDDomain",
        "2025-01-01",
        null,
      ],
      [
        "properties.ldapConfiguration",
        "2026-01-01",
        null,
      ],
      [
        "properties.ldapConfiguration.domain",
        "2025-06-01",
        null,
      ],
      [
        "properties.ldapConfiguration.ldapServers",
        "2025-06-01",
        null,
      ],
      [
        "properties.ldapConfiguration.ldapOverTLS",
        "2025-06-01",
        "2026-07-01",
      ],
      [
        "properties.ldapConfiguration.secureLdapType",
        "2026-07-01",
        null,
      ],
      [
        "properties.ldapConfiguration.serverCACertificate",
        "2025-06-01",
        null,
      ],
      [
        "properties.ldapConfiguration.certificateCNHost",
        "2025-06-01",
        null,
      ],
      [
        "properties.ldapConfiguration.dnsServers",
        "2026-06-01",
        null,
      ],
      [
        "properties.ldapConfiguration.ldapPort",
        "2026-06-01",
        null,
      ],
      [
        "properties.ldapConfiguration.userDN",
        "2026-06-01",
        null,
      ],
      [
        "properties.ldapConfiguration.groupDN",
        "2026-06-01",
        null,
      ],
      [
        "properties.ldapConfiguration.netGroupDN",
        "2026-06-01",
        null,
      ],
      [
        "properties.ldapConfiguration.bindAuthenticationLevel",
        "2026-05-01",
        null,
      ],
      [
        "properties.ldapConfiguration.bindDN",
        "2026-05-01",
        null,
      ],
      [
        "properties.ldapConfiguration.bindPasswordAkvConfig",
        "2026-05-01",
        null,
      ],
      [
        "properties.ldapConfiguration.bindPasswordAkvConfig.azureKeyVaultUri",
        "2025-06-01",
        null,
      ],
      [
        "properties.ldapConfiguration.bindPasswordAkvConfig.secretName",
        "2025-06-01",
        null,
      ],
      [
        "properties.ldapConfiguration.bindPasswordAkvConfig.userAssignedIdentity",
        "2025-06-01",
        null,
      ],
      [
        "identity",
        "2022-05-01",
        null,
      ],
      [
        "identity.type",
        "2022-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LdapSearchScopeOptInput = z.object({
  "userDN": z.string().describe(
    "This specifies the user DN, which overrides the base DN for user lookups.",
  ).nullish(),
  "groupDN": z.string().describe(
    "This specifies the group DN, which overrides the base DN for group lookups.",
  ).nullish(),
  "groupMembershipFilter": z.string().describe(
    "This specifies the custom LDAP search filter to be used when looking up group membership from LDAP server.",
  ).nullish(),
});

const ActiveDirectoryInput = z.object({
  "activeDirectoryId": z.string().nullable().describe(
    "Id of the Active Directory",
  ).nullish(),
  "username": z.string().describe(
    "A domain user account with permission to create machine accounts",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Plain text password of Active Directory domain administrator, value is masked in the response",
  ).nullish(),
  "domain": z.string().describe("Name of the Active Directory domain")
    .nullish(),
  "dns": z.string().describe(
    "Comma separated list of DNS server IP addresses (IPv4 only) for the Active Directory domain",
  ).nullish(),
  "smbServerName": z.string().describe(
    "NetBIOS name of the SMB server. This name will be registered as a computer account in the AD and used to mount volumes",
  ).nullish(),
  "organizationalUnit": z.string().describe(
    "The Organizational Unit (OU) within the Windows Active Directory",
  ).nullish(),
  "site": z.string().describe(
    "The Active Directory site the service will limit Domain Controller discovery to",
  ).nullish(),
  "backupOperators": z.array(z.string()).describe(
    "Users to be added to the Built-in Backup Operator active directory group. A list of unique usernames without domain specifier",
  ).nullish(),
  "administrators": z.array(z.string()).describe(
    "Users to be added to the Built-in Administrators active directory group. A list of unique usernames without domain specifier",
  ).nullish(),
  "kdcIP": z.string().describe(
    "kdc server IP address for the active directory machine. This optional parameter is used only while creating kerberos volume.",
  ).nullish(),
  "adName": z.string().describe(
    "Name of the active directory machine. This optional parameter is used only while creating kerberos volume",
  ).nullish(),
  "serverRootCACertificate": z.string().meta({ sensitive: true }).describe(
    "When LDAP over SSL/TLS is enabled, the LDAP client is required to have base64 encoded Active Directory Certificate Service's self-signed root CA certificate, this optional parameter is used only for dual protocol with LDAP user-mapping volumes.",
  ).nullish(),
  "aesEncryption": z.boolean().describe(
    "If enabled, AES encryption will be enabled for SMB communication.",
  ).nullish(),
  "ldapSigning": z.boolean().describe(
    "Specifies whether or not the LDAP traffic needs to be signed.",
  ).nullish(),
  "securityOperators": z.array(z.string()).describe(
    "Domain Users in the Active directory to be given SeSecurityPrivilege privilege (Needed for SMB Continuously available shares for SQL). A list of unique usernames without domain specifier",
  ).nullish(),
  "ldapOverTLS": z.boolean().describe(
    "Specifies whether or not the LDAP traffic needs to be secured via TLS.",
  ).nullish(),
  "allowLocalNfsUsersWithLdap": z.boolean().describe(
    "If enabled, NFS client local users can also (in addition to LDAP users) access the NFS volumes.",
  ).nullish(),
  "encryptDCConnections": z.boolean().describe(
    "If enabled, Traffic between the SMB server to Domain Controller (DC) will be encrypted.",
  ).nullish(),
  "ldapSearchScope": LdapSearchScopeOptInput.describe(
    "LDAP Search scope options",
  ).nullish(),
  "preferredServersForLdapClient": z.string().describe(
    "Comma separated list of IPv4 addresses of preferred servers for LDAP client. At most two comma separated IPv4 addresses can be passed.",
  ).nullish(),
});

const EntraIdAkvConfigInput = z.object({
  "azureKeyVaultUri": z.string().describe(
    "The Azure Key Vault URI where the Entra ID credentials are stored.",
  ),
  "certificateName": z.string().describe(
    "The name of the certificate in Azure Key Vault.",
  ),
  "userAssignedIdentity": z.string().describe(
    "The ARM resource identifier of the user assigned identity used to authenticate with key vault.",
  ).nullish(),
});

const EntraIdConfigInput = z.object({
  "applicationId": z.string().describe(
    "ApplicationId of the app created by customer to provide authentication and required API permissions for Microsoft Graph endpoint.",
  ),
  "domain": z.string().describe(
    "Domain of the Active directory synced to Entra ID for hybrid identities.",
  ),
  "serverNamePrefix": z.string().describe(
    "Using ServerNamePrefix, FQDN (Fully Qualified Domain Name) will be generated for SMB share, using this FQDN, SMB Share will be mounted on Entra Joined VM.",
  ),
  "entraIdAkvConfig": EntraIdAkvConfigInput.describe(
    "Using AKV config, certificate will be fetched, which will contain private key & public certificate, that correspond to the public certificate which is uploaded on the application created by customer. This will be used further for authentication.",
  ).nullish(),
});

const KeyVaultPropertiesInput = z.object({
  "keyVaultUri": z.string().describe("The Uri of KeyVault."),
  "keyName": z.string().describe("The name of KeyVault key."),
  "keyVaultResourceId": z.string().describe("The resource ID of KeyVault.")
    .nullish(),
});

const EncryptionIdentityInput = z.object({
  "userAssignedIdentity": z.string().describe(
    "The ARM resource identifier of the user assigned identity used to authenticate with key vault. Applicable if identity.type has 'UserAssigned'. It should match key of identity.userAssignedIdentities.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "ClientId of the multi-tenant Entra ID Application. Used to access cross-tenant keyvaults.",
  ).nullish(),
});

const AccountEncryptionInput = z.object({
  "keySource": z.string().describe(
    "The encryption keySource (provider). Possible values (case-insensitive):  Microsoft.NetApp, Microsoft.KeyVault Known values: Microsoft.NetApp, Microsoft.KeyVault.",
  ).nullish(),
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "Properties provided by KeVault. Applicable if keySource is 'Microsoft.KeyVault'.",
  ).nullish(),
  "identity": EncryptionIdentityInput.describe(
    "Identity used to authenticate to KeyVault. Applicable if keySource is 'Microsoft.KeyVault'.",
  ).nullish(),
});

const BindPasswordAkvConfigInput = z.object({
  "azureKeyVaultUri": z.string().describe(
    "The Azure Key Vault URI where the Bind DN user password is stored.",
  ),
  "secretName": z.string().describe(
    "The name of the secret in Azure Key Vault that contains the Bind DN user password.",
  ),
  "userAssignedIdentity": z.string().describe(
    "The ARM resource identifier of the user assigned identity used to authenticate with key vault.",
  ).nullish(),
});

const LdapConfigurationInput = z.object({
  "domain": z.string().describe("Name of the LDAP configuration domain")
    .nullish(),
  "ldapServers": z.array(z.string()).describe(
    "List of LDAP server IP addresses (IPv4 only) for the LDAP domain.",
  ).nullish(),
  "ldapOverTLS": z.boolean().describe(
    "Specifies whether or not the LDAP traffic needs to be secured via TLS.",
  ).nullish(),
  "secureLdapType": z.string().describe(
    "Indicates the secure LDAP mode for encrypting communication between ANF storage and customer LDAP servers. Known values: LdapOverTLS, None.",
  ).nullish(),
  "serverCACertificate": z.string().meta({ sensitive: true }).describe(
    "When LDAP over SSL/TLS is enabled, the LDAP client is required to have base64 encoded ldap servers CA certificate.",
  ).nullish(),
  "certificateCNHost": z.string().nullable().describe(
    "The CN host name used while generating the certificate, LDAP Over TLS requires the CN host name to create DNS host entry.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe(
    "List of DNS server IPv4 addresses for resolving the CN host certificate. This parameter is used when LDAP over TLS is enabled.",
  ).nullish(),
  "ldapPort": z.number().int().describe(
    "Port number for LDAP communication. Default is 389 for LDAP.",
  ).nullish(),
  "userDN": z.string().describe(
    "This specifies the user DN (Distinguished Name), which overrides the base DN for user lookups.",
  ).nullish(),
  "groupDN": z.string().describe(
    "This specifies the group DN (Distinguished Name), which overrides the base DN for group lookups.",
  ).nullish(),
  "netGroupDN": z.string().describe(
    "This specifies the netgroup DN (Distinguished Name), which overrides the base DN for netgroup lookups.",
  ).nullish(),
  "bindAuthenticationLevel": z.string().describe(
    "The authentication level to use when binding to the LDAP server, defaults to Anonymous. Known values: Anonymous, Simple.",
  ).nullish(),
  "bindDN": z.string().describe(
    "The distinguished name (DN) to bind as when performing LDAP operations.",
  ).nullish(),
  "bindPasswordAkvConfig": BindPasswordAkvConfigInput.describe(
    "The Azure Key Vault configuration where the Bind DN (Distinguished Name) user password is stored.",
  ).nullish(),
});

const AccountPropertiesInput = z.object({
  "activeDirectories": z.array(ActiveDirectoryInput).describe(
    "Active Directories",
  ).nullish(),
  "entraIdConfig": EntraIdConfigInput.describe(
    "Entra ID configuration for the account.",
  ).nullish(),
  "encryption": AccountEncryptionInput.describe("Encryption settings")
    .nullish(),
  "nfsV4IDDomain": z.string().nullable().describe(
    "Domain for NFSv4 user ID mapping. This property will be set for all NetApp accounts in the subscription and region and only affect non ldap NFSv4 volumes.",
  ).nullish(),
  "ldapConfiguration": LdapConfigurationInput.describe(
    "LDAP Configuration for the account.",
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

const ActiveDirectoryPatchInput = z.object({
  "activeDirectoryId": z.string().nullable().describe(
    "Id of the Active Directory",
  ).nullish(),
  "username": z.string().describe(
    "A domain user account with permission to create machine accounts",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Plain text password of Active Directory domain administrator, value is masked in the response",
  ).nullish(),
  "domain": z.string().describe("Name of the Active Directory domain")
    .nullish(),
  "dns": z.string().describe(
    "Comma separated list of DNS server IP addresses (IPv4 only) for the Active Directory domain",
  ).nullish(),
  "smbServerName": z.string().describe(
    "NetBIOS name of the SMB server. This name will be registered as a computer account in the AD and used to mount volumes",
  ).nullish(),
  "organizationalUnit": z.string().describe(
    "The Organizational Unit (OU) within the Windows Active Directory",
  ).nullish(),
  "site": z.string().describe(
    "The Active Directory site the service will limit Domain Controller discovery to",
  ).nullish(),
  "backupOperators": z.array(z.string()).describe(
    "Users to be added to the Built-in Backup Operator active directory group. A list of unique usernames without domain specifier",
  ).nullish(),
  "administrators": z.array(z.string()).describe(
    "Users to be added to the Built-in Administrators active directory group. A list of unique usernames without domain specifier",
  ).nullish(),
  "kdcIP": z.string().describe(
    "kdc server IP address for the active directory machine. This optional parameter is used only while creating kerberos volume.",
  ).nullish(),
  "adName": z.string().describe(
    "Name of the active directory machine. This optional parameter is used only while creating kerberos volume",
  ).nullish(),
  "serverRootCACertificate": z.string().meta({ sensitive: true }).describe(
    "When LDAP over SSL/TLS is enabled, the LDAP client is required to have base64 encoded Active Directory Certificate Service's self-signed root CA certificate, this optional parameter is used only for dual protocol with LDAP user-mapping volumes.",
  ).nullish(),
  "aesEncryption": z.boolean().describe(
    "If enabled, AES encryption will be enabled for SMB communication.",
  ).nullish(),
  "ldapSigning": z.boolean().describe(
    "Specifies whether or not the LDAP traffic needs to be signed.",
  ).nullish(),
  "securityOperators": z.array(z.string()).describe(
    "Domain Users in the Active directory to be given SeSecurityPrivilege privilege (Needed for SMB Continuously available shares for SQL). A list of unique usernames without domain specifier",
  ).nullish(),
  "ldapOverTLS": z.boolean().describe(
    "Specifies whether or not the LDAP traffic needs to be secured via TLS.",
  ).nullish(),
  "allowLocalNfsUsersWithLdap": z.boolean().describe(
    "If enabled, NFS client local users can also (in addition to LDAP users) access the NFS volumes.",
  ).nullish(),
  "encryptDCConnections": z.boolean().describe(
    "If enabled, Traffic between the SMB server to Domain Controller (DC) will be encrypted.",
  ).nullish(),
  "ldapSearchScope": LdapSearchScopeOptInput.describe(
    "LDAP Search scope options",
  ).nullish(),
  "preferredServersForLdapClient": z.string().describe(
    "Comma separated list of IPv4 addresses of preferred servers for LDAP client. At most two comma separated IPv4 addresses can be passed.",
  ).nullish(),
});

const LdapSearchScopeOptCreate: z.ZodType = z.object({
  "userDN": z.string().nullish(),
  "groupDN": z.string().nullish(),
  "groupMembershipFilter": z.string().nullish(),
});

const ActiveDirectoryCreate: z.ZodType = z.object({
  "activeDirectoryId": z.string().nullable().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "domain": z.string().nullish(),
  "dns": z.string().nullish(),
  "smbServerName": z.string().nullish(),
  "organizationalUnit": z.string().nullish(),
  "site": z.string().nullish(),
  "backupOperators": z.array(z.string()).nullish(),
  "administrators": z.array(z.string()).nullish(),
  "kdcIP": z.string().nullish(),
  "adName": z.string().nullish(),
  "serverRootCACertificate": z.string().nullish(),
  "aesEncryption": z.boolean().nullish(),
  "ldapSigning": z.boolean().nullish(),
  "securityOperators": z.array(z.string()).nullish(),
  "ldapOverTLS": z.boolean().nullish(),
  "allowLocalNfsUsersWithLdap": z.boolean().nullish(),
  "encryptDCConnections": z.boolean().nullish(),
  "ldapSearchScope": LdapSearchScopeOptCreate.nullish(),
  "preferredServersForLdapClient": z.string().nullish(),
});

const EntraIdAkvConfigCreate: z.ZodType = z.object({
  "azureKeyVaultUri": z.string().nullish(),
  "certificateName": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const EntraIdConfigCreate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "domain": z.string().nullish(),
  "serverNamePrefix": z.string().nullish(),
  "entraIdAkvConfig": EntraIdAkvConfigCreate.nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVaultResourceId": z.string().nullish(),
});

const EncryptionIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
});

const AccountEncryptionCreate: z.ZodType = z.object({
  "keySource": z.string().nullish(),
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
  "identity": EncryptionIdentityCreate.nullish(),
});

const BindPasswordAkvConfigCreate: z.ZodType = z.object({
  "azureKeyVaultUri": z.string().nullish(),
  "secretName": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const LdapConfigurationCreate: z.ZodType = z.object({
  "domain": z.string().nullish(),
  "ldapServers": z.array(z.string()).nullish(),
  "ldapOverTLS": z.boolean().nullish(),
  "secureLdapType": z.string().nullish(),
  "serverCACertificate": z.string().nullish(),
  "certificateCNHost": z.string().nullable().nullish(),
  "dnsServers": z.array(z.string()).nullish(),
  "ldapPort": z.number().int().nullish(),
  "userDN": z.string().nullish(),
  "groupDN": z.string().nullish(),
  "netGroupDN": z.string().nullish(),
  "bindAuthenticationLevel": z.string().nullish(),
  "bindDN": z.string().nullish(),
  "bindPasswordAkvConfig": BindPasswordAkvConfigCreate.nullish(),
});

const AccountPropertiesCreate: z.ZodType = z.object({
  "activeDirectories": z.array(ActiveDirectoryCreate).nullish(),
  "entraIdConfig": EntraIdConfigCreate.nullish(),
  "encryption": AccountEncryptionCreate.nullish(),
  "nfsV4IDDomain": z.string().nullable().nullish(),
  "ldapConfiguration": LdapConfigurationCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const LdapSearchScopeOptUpdate: z.ZodType = z.object({
  "userDN": z.string().nullish(),
  "groupDN": z.string().nullish(),
  "groupMembershipFilter": z.string().nullish(),
});

const ActiveDirectoryPatchUpdate: z.ZodType = z.object({
  "activeDirectoryId": z.string().nullable().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
  "domain": z.string().nullish(),
  "dns": z.string().nullish(),
  "smbServerName": z.string().nullish(),
  "organizationalUnit": z.string().nullish(),
  "site": z.string().nullish(),
  "backupOperators": z.array(z.string()).nullish(),
  "administrators": z.array(z.string()).nullish(),
  "kdcIP": z.string().nullish(),
  "adName": z.string().nullish(),
  "serverRootCACertificate": z.string().nullish(),
  "aesEncryption": z.boolean().nullish(),
  "ldapSigning": z.boolean().nullish(),
  "securityOperators": z.array(z.string()).nullish(),
  "ldapOverTLS": z.boolean().nullish(),
  "allowLocalNfsUsersWithLdap": z.boolean().nullish(),
  "encryptDCConnections": z.boolean().nullish(),
  "ldapSearchScope": LdapSearchScopeOptUpdate.nullish(),
  "preferredServersForLdapClient": z.string().nullish(),
});

const KeyVaultPropertiesPatchUpdate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVaultResourceId": z.string().nullish(),
});

const EncryptionIdentityPatchUpdate: z.ZodType = z.object({
  "userAssignedIdentity": z.string().nullish(),
  "federatedClientId": z.string().nullish(),
});

const AccountEncryptionPatchUpdate: z.ZodType = z.object({
  "keySource": z.string().nullish(),
  "keyVaultProperties": KeyVaultPropertiesPatchUpdate.nullish(),
  "identity": EncryptionIdentityPatchUpdate.nullish(),
});

const EntraIdAkvConfigPatchUpdate: z.ZodType = z.object({
  "azureKeyVaultUri": z.string().nullish(),
  "certificateName": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const EntraIdConfigPatchUpdate: z.ZodType = z.object({
  "applicationId": z.string().nullish(),
  "domain": z.string().nullish(),
  "serverNamePrefix": z.string().nullish(),
  "entraIdAkvConfig": EntraIdAkvConfigPatchUpdate.nullish(),
});

const BindPasswordAkvConfigPatchUpdate: z.ZodType = z.object({
  "azureKeyVaultUri": z.string().nullish(),
  "secretName": z.string().nullish(),
  "userAssignedIdentity": z.string().nullish(),
});

const LdapConfigurationPatchUpdate: z.ZodType = z.object({
  "domain": z.string().nullish(),
  "ldapServers": z.array(z.string()).nullish(),
  "ldapOverTLS": z.boolean().nullish(),
  "secureLdapType": z.string().nullish(),
  "serverCACertificate": z.string().nullish(),
  "certificateCNHost": z.string().nullable().nullish(),
  "dnsServers": z.array(z.string()).nullish(),
  "ldapPort": z.number().int().nullish(),
  "userDN": z.string().nullish(),
  "groupDN": z.string().nullish(),
  "netGroupDN": z.string().nullish(),
  "bindAuthenticationLevel": z.string().nullish(),
  "bindDN": z.string().nullish(),
  "bindPasswordAkvConfig": BindPasswordAkvConfigPatchUpdate.nullish(),
});

const AccountPropertiesPatchUpdate: z.ZodType = z.object({
  "activeDirectories": z.array(ActiveDirectoryPatchUpdate).nullish(),
  "encryption": AccountEncryptionPatchUpdate.nullish(),
  "nfsV4IDDomain": z.string().nullable().nullish(),
  "entraIdConfig": EntraIdConfigPatchUpdate.nullish(),
  "ldapConfiguration": LdapConfigurationPatchUpdate.nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const KeyVaultPrivateEndpointInput = z.object({
  "virtualNetworkId": z.string().describe(
    "Identifier for the virtual network id",
  ).nullish(),
  "privateEndpointId": z.string().describe(
    "Identifier of the private endpoint to reach the Azure Key Vault",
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

const LdapSearchScopeOpt = z.looseObject({
  "userDN": z.string().describe(
    "This specifies the user DN, which overrides the base DN for user lookups.",
  ).nullish(),
  "groupDN": z.string().describe(
    "This specifies the group DN, which overrides the base DN for group lookups.",
  ).nullish(),
  "groupMembershipFilter": z.string().describe(
    "This specifies the custom LDAP search filter to be used when looking up group membership from LDAP server.",
  ).nullish(),
});

const ActiveDirectory = z.looseObject({
  "activeDirectoryId": z.string().nullable().describe(
    "Id of the Active Directory",
  ).nullish(),
  "username": z.string().describe(
    "A domain user account with permission to create machine accounts",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Plain text password of Active Directory domain administrator, value is masked in the response",
  ).nullish(),
  "domain": z.string().describe("Name of the Active Directory domain")
    .nullish(),
  "dns": z.string().describe(
    "Comma separated list of DNS server IP addresses (IPv4 only) for the Active Directory domain",
  ).nullish(),
  "status": z.string().describe("Status of the Active Directory").nullish(),
  "statusDetails": z.string().describe(
    "Any details in regards to the Status of the Active Directory",
  ).nullish(),
  "smbServerName": z.string().describe(
    "NetBIOS name of the SMB server. This name will be registered as a computer account in the AD and used to mount volumes",
  ).nullish(),
  "organizationalUnit": z.string().describe(
    "The Organizational Unit (OU) within the Windows Active Directory",
  ).nullish(),
  "site": z.string().describe(
    "The Active Directory site the service will limit Domain Controller discovery to",
  ).nullish(),
  "backupOperators": z.array(z.string()).describe(
    "Users to be added to the Built-in Backup Operator active directory group. A list of unique usernames without domain specifier",
  ).nullish(),
  "administrators": z.array(z.string()).describe(
    "Users to be added to the Built-in Administrators active directory group. A list of unique usernames without domain specifier",
  ).nullish(),
  "kdcIP": z.string().describe(
    "kdc server IP address for the active directory machine. This optional parameter is used only while creating kerberos volume.",
  ).nullish(),
  "adName": z.string().describe(
    "Name of the active directory machine. This optional parameter is used only while creating kerberos volume",
  ).nullish(),
  "serverRootCACertificate": z.string().meta({ sensitive: true }).describe(
    "When LDAP over SSL/TLS is enabled, the LDAP client is required to have base64 encoded Active Directory Certificate Service's self-signed root CA certificate, this optional parameter is used only for dual protocol with LDAP user-mapping volumes.",
  ).nullish(),
  "aesEncryption": z.boolean().describe(
    "If enabled, AES encryption will be enabled for SMB communication.",
  ).nullish(),
  "ldapSigning": z.boolean().describe(
    "Specifies whether or not the LDAP traffic needs to be signed.",
  ).nullish(),
  "securityOperators": z.array(z.string()).describe(
    "Domain Users in the Active directory to be given SeSecurityPrivilege privilege (Needed for SMB Continuously available shares for SQL). A list of unique usernames without domain specifier",
  ).nullish(),
  "ldapOverTLS": z.boolean().describe(
    "Specifies whether or not the LDAP traffic needs to be secured via TLS.",
  ).nullish(),
  "allowLocalNfsUsersWithLdap": z.boolean().describe(
    "If enabled, NFS client local users can also (in addition to LDAP users) access the NFS volumes.",
  ).nullish(),
  "encryptDCConnections": z.boolean().describe(
    "If enabled, Traffic between the SMB server to Domain Controller (DC) will be encrypted.",
  ).nullish(),
  "ldapSearchScope": LdapSearchScopeOpt.describe("LDAP Search scope options")
    .nullish(),
  "preferredServersForLdapClient": z.string().describe(
    "Comma separated list of IPv4 addresses of preferred servers for LDAP client. At most two comma separated IPv4 addresses can be passed.",
  ).nullish(),
});

const EntraIdAkvConfig = z.looseObject({
  "azureKeyVaultUri": z.string().describe(
    "The Azure Key Vault URI where the Entra ID credentials are stored.",
  ).nullish(),
  "certificateName": z.string().describe(
    "The name of the certificate in Azure Key Vault.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The ARM resource identifier of the user assigned identity used to authenticate with key vault.",
  ).nullish(),
});

const EntraIdConfig = z.looseObject({
  "applicationId": z.string().describe(
    "ApplicationId of the app created by customer to provide authentication and required API permissions for Microsoft Graph endpoint.",
  ).nullish(),
  "domain": z.string().describe(
    "Domain of the Active directory synced to Entra ID for hybrid identities.",
  ).nullish(),
  "serverNamePrefix": z.string().describe(
    "Using ServerNamePrefix, FQDN (Fully Qualified Domain Name) will be generated for SMB share, using this FQDN, SMB Share will be mounted on Entra Joined VM.",
  ).nullish(),
  "entraIdAkvConfig": EntraIdAkvConfig.describe(
    "Using AKV config, certificate will be fetched, which will contain private key & public certificate, that correspond to the public certificate which is uploaded on the application created by customer. This will be used further for authentication.",
  ).nullish(),
});

const KeyVaultProperties = z.looseObject({
  "keyVaultId": z.string().describe(
    "UUID v4 used to identify the Azure Key Vault configuration",
  ).nullish(),
  "keyVaultUri": z.string().describe("The Uri of KeyVault.").nullish(),
  "keyName": z.string().describe("The name of KeyVault key.").nullish(),
  "keyVaultResourceId": z.string().describe("The resource ID of KeyVault.")
    .nullish(),
  "status": z.string().describe("Status of the KeyVault connection.").nullish(),
});

const EncryptionIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID (object ID) of the identity used to authenticate with key vault. Read-only.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The ARM resource identifier of the user assigned identity used to authenticate with key vault. Applicable if identity.type has 'UserAssigned'. It should match key of identity.userAssignedIdentities.",
  ).nullish(),
  "federatedClientId": z.string().describe(
    "ClientId of the multi-tenant Entra ID Application. Used to access cross-tenant keyvaults.",
  ).nullish(),
});

const AccountEncryption = z.looseObject({
  "keySource": z.string().describe(
    "The encryption keySource (provider). Possible values (case-insensitive):  Microsoft.NetApp, Microsoft.KeyVault",
  ).nullish(),
  "keyVaultProperties": KeyVaultProperties.describe(
    "Properties provided by KeVault. Applicable if keySource is 'Microsoft.KeyVault'.",
  ).nullish(),
  "identity": EncryptionIdentity.describe(
    "Identity used to authenticate to KeyVault. Applicable if keySource is 'Microsoft.KeyVault'.",
  ).nullish(),
});

const BindPasswordAkvConfig = z.looseObject({
  "azureKeyVaultUri": z.string().describe(
    "The Azure Key Vault URI where the Bind DN user password is stored.",
  ).nullish(),
  "secretName": z.string().describe(
    "The name of the secret in Azure Key Vault that contains the Bind DN user password.",
  ).nullish(),
  "userAssignedIdentity": z.string().describe(
    "The ARM resource identifier of the user assigned identity used to authenticate with key vault.",
  ).nullish(),
});

const LdapConfiguration = z.looseObject({
  "domain": z.string().describe("Name of the LDAP configuration domain")
    .nullish(),
  "ldapServers": z.array(z.string()).describe(
    "List of LDAP server IP addresses (IPv4 only) for the LDAP domain.",
  ).nullish(),
  "ldapOverTLS": z.boolean().describe(
    "Specifies whether or not the LDAP traffic needs to be secured via TLS.",
  ).nullish(),
  "secureLdapType": z.string().describe(
    "Indicates the secure LDAP mode for encrypting communication between ANF storage and customer LDAP servers.",
  ).nullish(),
  "serverCACertificate": z.string().meta({ sensitive: true }).describe(
    "When LDAP over SSL/TLS is enabled, the LDAP client is required to have base64 encoded ldap servers CA certificate.",
  ).nullish(),
  "certificateCNHost": z.string().nullable().describe(
    "The CN host name used while generating the certificate, LDAP Over TLS requires the CN host name to create DNS host entry.",
  ).nullish(),
  "dnsServers": z.array(z.string()).describe(
    "List of DNS server IPv4 addresses for resolving the CN host certificate. This parameter is used when LDAP over TLS is enabled.",
  ).nullish(),
  "ldapPort": z.number().int().describe(
    "Port number for LDAP communication. Default is 389 for LDAP.",
  ).nullish(),
  "userDN": z.string().describe(
    "This specifies the user DN (Distinguished Name), which overrides the base DN for user lookups.",
  ).nullish(),
  "groupDN": z.string().describe(
    "This specifies the group DN (Distinguished Name), which overrides the base DN for group lookups.",
  ).nullish(),
  "netGroupDN": z.string().describe(
    "This specifies the netgroup DN (Distinguished Name), which overrides the base DN for netgroup lookups.",
  ).nullish(),
  "bindAuthenticationLevel": z.string().describe(
    "The authentication level to use when binding to the LDAP server, defaults to Anonymous.",
  ).nullish(),
  "bindDN": z.string().describe(
    "The distinguished name (DN) to bind as when performing LDAP operations.",
  ).nullish(),
  "bindPasswordAkvConfig": BindPasswordAkvConfig.describe(
    "The Azure Key Vault configuration where the Bind DN (Distinguished Name) user password is stored.",
  ).nullish(),
});

const AccountProperties = z.looseObject({
  "provisioningState": z.string().describe("Azure lifecycle management")
    .nullish(),
  "activeDirectories": z.array(ActiveDirectory).describe("Active Directories")
    .nullish(),
  "entraIdConfig": EntraIdConfig.describe(
    "Entra ID configuration for the account.",
  ).nullish(),
  "encryption": AccountEncryption.describe("Encryption settings").nullish(),
  "disableShowmount": z.boolean().nullable().describe(
    "Shows the status of disableShowmount for all volumes under the subscription, null equals false",
  ).nullish(),
  "nfsV4IDDomain": z.string().nullable().describe(
    "Domain for NFSv4 user ID mapping. This property will be set for all NetApp accounts in the subscription and region and only affect non ldap NFSv4 volumes.",
  ).nullish(),
  "multiAdStatus": z.string().describe("MultiAD Status for the account")
    .nullish(),
  "ldapConfiguration": LdapConfiguration.describe(
    "LDAP Configuration for the account.",
  ).nullish(),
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

const NetAppAccount = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the NetApp account").nullish(),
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
  "properties": AccountProperties.describe("NetApp Account properties")
    .nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AccountPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AccountPropertiesPatchUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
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
    "Name of the net-app-account (path parameter accountName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "activeDirectories": z.union([
      z.array(ActiveDirectoryInput),
      z.array(ActiveDirectoryPatchInput),
    ]).describe("Active Directories").nullish(),
    "entraIdConfig": z.object({
      "applicationId": z.string().describe(
        "ApplicationId of the app created by customer to provide authentication and required API permissions for Microsoft Graph endpoint.",
      ).nullish(),
      "domain": z.string().describe(
        "Domain of the Active directory synced to Entra ID for hybrid identities.",
      ).nullish(),
      "serverNamePrefix": z.string().describe(
        "Using ServerNamePrefix, FQDN (Fully Qualified Domain Name) will be generated for SMB share, using this FQDN, SMB Share will be mounted on Entra Joined VM.",
      ).nullish(),
      "entraIdAkvConfig": z.object({
        "azureKeyVaultUri": z.string().describe(
          "The Azure Key Vault URI where the Entra ID credentials are stored.",
        ).nullish(),
        "certificateName": z.string().describe(
          "The name of the certificate in Azure Key Vault.",
        ).nullish(),
        "userAssignedIdentity": z.string().describe(
          "The ARM resource identifier of the user assigned identity used to authenticate with key vault.",
        ).nullish(),
      }).describe(
        "Using AKV config, certificate will be fetched, which will contain private key & public certificate, that correspond to the public certificate which is uploaded on the application created by customer. This will be used further for authentication.",
      ).nullish(),
    }).describe("Entra ID configuration for the account.").nullish(),
    "encryption": z.object({
      "keySource": z.string().describe(
        "The encryption keySource (provider). Possible values (case-insensitive):  Microsoft.NetApp, Microsoft.KeyVault Known values: Microsoft.NetApp, Microsoft.KeyVault.",
      ).nullish(),
      "keyVaultProperties": z.object({
        "keyVaultUri": z.string().describe("The Uri of KeyVault.").nullish(),
        "keyName": z.string().describe("The name of KeyVault key.").nullish(),
        "keyVaultResourceId": z.string().describe(
          "The resource ID of KeyVault.",
        ).nullish(),
      }).describe(
        "Properties provided by KeVault. Applicable if keySource is 'Microsoft.KeyVault'.",
      ).nullish(),
      "identity": z.object({
        "userAssignedIdentity": z.string().describe(
          "The ARM resource identifier of the user assigned identity used to authenticate with key vault. Applicable if identity.type has 'UserAssigned'. It should match key of identity.userAssignedIdentities.",
        ).nullish(),
        "federatedClientId": z.string().describe(
          "ClientId of the multi-tenant Entra ID Application. Used to access cross-tenant keyvaults.",
        ).nullish(),
      }).describe(
        "Identity used to authenticate to KeyVault. Applicable if keySource is 'Microsoft.KeyVault'.",
      ).nullish(),
    }).describe("Encryption settings").nullish(),
    "nfsV4IDDomain": z.string().nullable().describe(
      "Domain for NFSv4 user ID mapping. This property will be set for all NetApp accounts in the subscription and region and only affect non ldap NFSv4 volumes.",
    ).nullish(),
    "ldapConfiguration": z.object({
      "domain": z.string().describe("Name of the LDAP configuration domain")
        .nullish(),
      "ldapServers": z.array(z.string()).describe(
        "List of LDAP server IP addresses (IPv4 only) for the LDAP domain.",
      ).nullish(),
      "ldapOverTLS": z.boolean().describe(
        "Specifies whether or not the LDAP traffic needs to be secured via TLS.",
      ).nullish(),
      "secureLdapType": z.string().describe(
        "Indicates the secure LDAP mode for encrypting communication between ANF storage and customer LDAP servers. Known values: LdapOverTLS, None.",
      ).nullish(),
      "serverCACertificate": z.string().meta({ sensitive: true }).describe(
        "When LDAP over SSL/TLS is enabled, the LDAP client is required to have base64 encoded ldap servers CA certificate.",
      ).nullish(),
      "certificateCNHost": z.string().nullable().describe(
        "The CN host name used while generating the certificate, LDAP Over TLS requires the CN host name to create DNS host entry.",
      ).nullish(),
      "dnsServers": z.array(z.string()).describe(
        "List of DNS server IPv4 addresses for resolving the CN host certificate. This parameter is used when LDAP over TLS is enabled.",
      ).nullish(),
      "ldapPort": z.number().int().describe(
        "Port number for LDAP communication. Default is 389 for LDAP.",
      ).nullish(),
      "userDN": z.string().describe(
        "This specifies the user DN (Distinguished Name), which overrides the base DN for user lookups.",
      ).nullish(),
      "groupDN": z.string().describe(
        "This specifies the group DN (Distinguished Name), which overrides the base DN for group lookups.",
      ).nullish(),
      "netGroupDN": z.string().describe(
        "This specifies the netgroup DN (Distinguished Name), which overrides the base DN for netgroup lookups.",
      ).nullish(),
      "bindAuthenticationLevel": z.string().describe(
        "The authentication level to use when binding to the LDAP server, defaults to Anonymous. Known values: Anonymous, Simple.",
      ).nullish(),
      "bindDN": z.string().describe(
        "The distinguished name (DN) to bind as when performing LDAP operations.",
      ).nullish(),
      "bindPasswordAkvConfig": z.object({
        "azureKeyVaultUri": z.string().describe(
          "The Azure Key Vault URI where the Bind DN user password is stored.",
        ).nullish(),
        "secretName": z.string().describe(
          "The name of the secret in Azure Key Vault that contains the Bind DN user password.",
        ).nullish(),
        "userAssignedIdentity": z.string().describe(
          "The ARM resource identifier of the user assigned identity used to authenticate with key vault.",
        ).nullish(),
      }).describe(
        "The Azure Key Vault configuration where the Bind DN (Distinguished Name) user password is stored.",
      ).nullish(),
    }).describe("LDAP Configuration for the account.").nullish(),
  }).describe("NetApp Account properties").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.NetApp/netAppAccounts. Registered at `@swamp/azure/netapp/net-app-account`. */
export const model = {
  type: "@swamp/azure/netapp/net-app-account",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.NetApp/netAppAccounts as last read from Azure",
      schema: NetAppAccount,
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
      description: "A net-app-account found by list, named from its ARM ID",
      schema: NetAppAccount,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the net-app-account, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the NetApp account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the net-app-account is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch the specified NetApp account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete the specified NetApp account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List net-app-account resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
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
    "renewCredentials": {
      description:
        "Renew identity credentials that are used to authenticate to key vault, for customer-managed key encryption. If encryption.identity.principalId does not match identity.principalId, running this operation will fix it.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["renewCredentials"],
          "renewCredentials",
          args,
          true,
        ),
    },
    "transitionToCmk": {
      description:
        "Transitions all volumes in a VNet to a different encryption key source (Microsoft-managed key or Azure Key Vault). Operation fails if targeted volumes share encryption sibling set with volumes from another account.",
      arguments: z.object({
        "virtualNetworkId": z.string().describe(
          "Identifier for the virtual network",
        ).nullish(),
        "privateEndpointId": z.string().describe(
          "Identifier of the private endpoint to reach the Azure Key Vault",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["transitionToCmk"],
          "transitionToCmk",
          args,
          true,
        ),
    },
    "getChangeKeyVaultInformation": {
      description:
        "Contains data from encryption.keyVaultProperties as well as information about which private endpoint is used by each encryption sibling set. Response from this endpoint can be modified and used as request body for POST request.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getChangeKeyVaultInformation"],
          "getChangeKeyVaultInformation",
          args,
          false,
        ),
    },
    "changeKeyVault": {
      description:
        "Affects existing volumes that are encrypted with Key Vault/Managed HSM, and new volumes. Supports HSM to Key Vault, Key Vault to HSM, HSM to HSM and Key Vault to Key Vault.",
      arguments: z.object({
        "keyVaultUri": z.string().describe(
          "The URI of the key vault/managed HSM that should be used for encryption.",
        ).nullish(),
        "keyName": z.string().describe(
          "The name of the key that should be used for encryption.",
        ).nullish(),
        "keyVaultResourceId": z.string().describe(
          "Azure resource ID of the key vault/managed HSM that should be used for encryption.",
        ).nullish(),
        "keyVaultPrivateEndpoints": z.array(KeyVaultPrivateEndpointInput)
          .describe(
            "Pairs of virtual network ID and private endpoint ID. Every virtual network that has volumes encrypted with customer-managed keys needs its own key vault private endpoint.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["changeKeyVault"],
          "changeKeyVault",
          args,
          true,
        ),
    },
    "listByNetAppAccount": {
      description: "List all volume groups for given account",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByNetAppAccount"],
          "listByNetAppAccount",
          args,
          false,
        ),
    },
    "migrateBackups": {
      description: "Migrate the backups under a NetApp account to backup vault",
      arguments: z.object({
        "backupVaultId": z.string().describe(
          "The ResourceId of the Backup Vault",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateBackups"],
          "migrateBackups",
          args,
          true,
        ),
    },
    "refreshLdapBindPassword": {
      description:
        "Refresh LDAP Bind DN password by fetching the latest password from Azure Key Vault.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshLdapBindPassword"],
          "refreshLdapBindPassword",
          args,
          true,
        ),
    },
  },
};
