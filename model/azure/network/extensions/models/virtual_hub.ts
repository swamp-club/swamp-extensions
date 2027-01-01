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

// Auto-generated extension model for @swamp/azure/network/virtual-hub
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/virtualHubs.
 *
 * VirtualHub Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/virtualHubs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
    ],
  },
  "getEffectiveVirtualHubRoutes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/effectiveRoutes",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "virtualWanResourceType",
        "wire": "virtualWanResourceType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
    ],
  },
  "getInboundRoutes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/inboundRoutes",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceUri",
        "wire": "resourceUri",
      },
      {
        "arg": "connectionType",
        "wire": "connectionType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
    ],
  },
  "getOutboundRoutes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/outboundRoutes",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceUri",
        "wire": "resourceUri",
      },
      {
        "arg": "connectionType",
        "wire": "connectionType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
    ],
  },
  "hubVirtualNetworkConnectionsCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "idArg",
        "wire": "id",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
    ],
    "pathArgs": {
      "connectionName": "connectionName",
    },
  },
  "hubVirtualNetworkConnectionsDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
    ],
    "pathArgs": {
      "connectionName": "connectionName",
    },
  },
  "hubVirtualNetworkConnectionsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
    ],
    "pathArgs": {
      "connectionName": "connectionName",
    },
  },
  "hubVirtualNetworkConnectionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/hubVirtualNetworkConnections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
    ],
  },
  "virtualHubRouteTableV2sGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
    ],
    "pathArgs": {
      "routeTableName": "routeTableName",
    },
  },
  "virtualHubRouteTableV2sCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "idArg",
        "wire": "id",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
    ],
    "pathArgs": {
      "routeTableName": "routeTableName",
    },
  },
  "virtualHubRouteTableV2sDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables/{routeTableName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
    ],
    "pathArgs": {
      "routeTableName": "routeTableName",
    },
  },
  "virtualHubRouteTableV2sList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}/routeTables",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "virtualHubs",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualHubs/{virtualHubName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualHubName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.vpnGateway",
        "2018-08-01",
        null,
      ],
      [
        "properties.vpnGateway.id",
        "2018-08-01",
        null,
      ],
      [
        "properties.p2SVpnGateway",
        "2018-08-01",
        null,
      ],
      [
        "properties.p2SVpnGateway.id",
        "2018-08-01",
        null,
      ],
      [
        "properties.expressRouteGateway",
        "2018-08-01",
        null,
      ],
      [
        "properties.expressRouteGateway.id",
        "2018-08-01",
        null,
      ],
      [
        "properties.azureFirewall",
        "2019-08-01",
        null,
      ],
      [
        "properties.azureFirewall.id",
        "2019-08-01",
        null,
      ],
      [
        "properties.securityPartnerProvider",
        "2020-03-01",
        null,
      ],
      [
        "properties.securityPartnerProvider.id",
        "2020-03-01",
        null,
      ],
      [
        "properties.routeTable",
        "2018-08-01",
        null,
      ],
      [
        "properties.routeTable.routes",
        "2018-08-01",
        null,
      ],
      [
        "properties.routeTable.routes[].addressPrefixes",
        "2018-08-01",
        null,
      ],
      [
        "properties.routeTable.routes[].nextHopIpAddress",
        "2018-08-01",
        null,
      ],
      [
        "properties.securityProviderName",
        "2019-08-01",
        null,
      ],
      [
        "properties.virtualHubRouteTableV2s",
        "2019-09-01",
        null,
      ],
      [
        "properties.virtualHubRouteTableV2s[].id",
        "2019-09-01",
        null,
      ],
      [
        "properties.virtualHubRouteTableV2s[].properties",
        "2019-09-01",
        null,
      ],
      [
        "properties.virtualHubRouteTableV2s[].properties.routes",
        "2019-09-01",
        null,
      ],
      [
        "properties.virtualHubRouteTableV2s[].properties.routes[].destinationType",
        "2019-09-01",
        null,
      ],
      [
        "properties.virtualHubRouteTableV2s[].properties.routes[].destinations",
        "2019-09-01",
        null,
      ],
      [
        "properties.virtualHubRouteTableV2s[].properties.routes[].nextHopType",
        "2019-09-01",
        null,
      ],
      [
        "properties.virtualHubRouteTableV2s[].properties.routes[].nextHops",
        "2019-09-01",
        null,
      ],
      [
        "properties.virtualHubRouteTableV2s[].properties.attachedConnections",
        "2019-09-01",
        null,
      ],
      [
        "properties.virtualHubRouteTableV2s[].name",
        "2019-09-01",
        null,
      ],
      [
        "properties.sku",
        "2019-09-01",
        null,
      ],
      [
        "properties.virtualRouterAsn",
        "2020-05-01",
        null,
      ],
      [
        "properties.virtualRouterIps",
        "2020-05-01",
        null,
      ],
      [
        "properties.addressPrefixV6",
        "2025-09-01",
        null,
      ],
      [
        "properties.virtualRouterIpsV6",
        "2025-09-01",
        null,
      ],
      [
        "properties.allowBranchToBranchTraffic",
        "2020-07-01",
        null,
      ],
      [
        "properties.preferredRoutingGateway",
        "2021-02-01",
        null,
      ],
      [
        "properties.hubRoutingPreference",
        "2021-08-01",
        null,
      ],
      [
        "properties.virtualRouterAutoScaleConfiguration",
        "2022-01-01",
        null,
      ],
      [
        "properties.virtualRouterAutoScaleConfiguration.minCapacity",
        "2022-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const VirtualHubRouteInput = z.object({
  "addressPrefixes": z.array(z.string()).describe(
    "List of all addressPrefixes.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe("NextHop ip address.").nullish(),
});

const VirtualHubRouteTableInput = z.object({
  "routes": z.array(VirtualHubRouteInput).describe("List of all routes.")
    .nullish(),
});

const VirtualHubRouteV2Input = z.object({
  "destinationType": z.string().describe("The type of destinations.").nullish(),
  "destinations": z.array(z.string()).describe("List of all destinations.")
    .nullish(),
  "nextHopType": z.string().describe("The type of next hops.").nullish(),
  "nextHops": z.array(z.string()).describe("NextHops ip address.").nullish(),
});

const VirtualHubRouteTableV2PropertiesInput = z.object({
  "routes": z.array(VirtualHubRouteV2Input).describe("List of all routes.")
    .nullish(),
  "attachedConnections": z.array(z.string()).describe(
    "List of all connections attached to this route table v2.",
  ).nullish(),
});

const VirtualHubRouteTableV2Input = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VirtualHubRouteTableV2PropertiesInput.describe(
    "Properties of the virtual hub route table v2.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const VirtualRouterAutoScaleConfigurationInput = z.object({
  "minCapacity": z.number().int().describe(
    "The minimum number of scale units for VirtualHub Router.",
  ).nullish(),
});

const VirtualHubPropertiesInput = z.object({
  "virtualWan": SubResourceInput.describe(
    "The VirtualWAN to which the VirtualHub belongs.",
  ).nullish(),
  "vpnGateway": SubResourceInput.describe(
    "The VpnGateway associated with this VirtualHub.",
  ).nullish(),
  "p2SVpnGateway": SubResourceInput.describe(
    "The P2SVpnGateway associated with this VirtualHub.",
  ).nullish(),
  "expressRouteGateway": SubResourceInput.describe(
    "The expressRouteGateway associated with this VirtualHub.",
  ).nullish(),
  "azureFirewall": SubResourceInput.describe(
    "The azureFirewall associated with this VirtualHub.",
  ).nullish(),
  "securityPartnerProvider": SubResourceInput.describe(
    "The securityPartnerProvider associated with this VirtualHub.",
  ).nullish(),
  "addressPrefix": z.string().describe("Address-prefix for this VirtualHub.")
    .nullish(),
  "routeTable": VirtualHubRouteTableInput.describe(
    "The routeTable associated with this virtual hub.",
  ).nullish(),
  "securityProviderName": z.string().describe("The Security Provider name.")
    .nullish(),
  "virtualHubRouteTableV2s": z.array(VirtualHubRouteTableV2Input).describe(
    "List of all virtual hub route table v2s associated with this VirtualHub.",
  ).nullish(),
  "sku": z.string().describe("The sku of this VirtualHub.").nullish(),
  "virtualRouterAsn": z.number().int().describe("VirtualRouter ASN.").nullish(),
  "virtualRouterIps": z.array(z.string()).describe("VirtualRouter IPs.")
    .nullish(),
  "addressPrefixV6": z.string().describe(
    "IPv6 Address-prefix for this VirtualHub.",
  ).nullish(),
  "virtualRouterIpsV6": z.array(z.string()).describe("VirtualRouter IPv6 IPs.")
    .nullish(),
  "allowBranchToBranchTraffic": z.boolean().describe(
    "Flag to control transit for VirtualRouter hub.",
  ).nullish(),
  "preferredRoutingGateway": z.string().describe(
    "The preferred gateway to route on-prem traffic Known values: ExpressRoute, VpnGateway, None.",
  ).nullish(),
  "hubRoutingPreference": z.string().describe(
    "The hubRoutingPreference of this VirtualHub. Known values: ExpressRoute, VpnGateway, ASPath.",
  ).nullish(),
  "virtualRouterAutoScaleConfiguration":
    VirtualRouterAutoScaleConfigurationInput.describe(
      "The VirtualHub Router autoscale configuration.",
    ).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VirtualHubRouteCreate: z.ZodType = z.object({
  "addressPrefixes": z.array(z.string()).nullish(),
  "nextHopIpAddress": z.string().nullish(),
});

const VirtualHubRouteTableCreate: z.ZodType = z.object({
  "routes": z.array(VirtualHubRouteCreate).nullish(),
});

const VirtualHubRouteV2Create: z.ZodType = z.object({
  "destinationType": z.string().nullish(),
  "destinations": z.array(z.string()).nullish(),
  "nextHopType": z.string().nullish(),
  "nextHops": z.array(z.string()).nullish(),
});

const VirtualHubRouteTableV2PropertiesCreate: z.ZodType = z.object({
  "routes": z.array(VirtualHubRouteV2Create).nullish(),
  "attachedConnections": z.array(z.string()).nullish(),
});

const VirtualHubRouteTableV2Create: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": VirtualHubRouteTableV2PropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const VirtualRouterAutoScaleConfigurationCreate: z.ZodType = z.object({
  "minCapacity": z.number().int().nullish(),
});

const VirtualHubPropertiesCreate: z.ZodType = z.object({
  "virtualWan": SubResourceCreate.nullish(),
  "vpnGateway": SubResourceCreate.nullish(),
  "p2SVpnGateway": SubResourceCreate.nullish(),
  "expressRouteGateway": SubResourceCreate.nullish(),
  "azureFirewall": SubResourceCreate.nullish(),
  "securityPartnerProvider": SubResourceCreate.nullish(),
  "addressPrefix": z.string().nullish(),
  "routeTable": VirtualHubRouteTableCreate.nullish(),
  "securityProviderName": z.string().nullish(),
  "virtualHubRouteTableV2s": z.array(VirtualHubRouteTableV2Create).nullish(),
  "sku": z.string().nullish(),
  "virtualRouterAsn": z.number().int().nullish(),
  "virtualRouterIps": z.array(z.string()).nullish(),
  "addressPrefixV6": z.string().nullish(),
  "virtualRouterIpsV6": z.array(z.string()).nullish(),
  "allowBranchToBranchTraffic": z.boolean().nullish(),
  "preferredRoutingGateway": z.string().nullish(),
  "hubRoutingPreference": z.string().nullish(),
  "virtualRouterAutoScaleConfiguration":
    VirtualRouterAutoScaleConfigurationCreate.nullish(),
});

const PropagatedRouteTableInput = z.object({
  "labels": z.array(z.string()).describe("The list of labels.").nullish(),
  "ids": z.array(SubResourceInput).describe(
    "The list of resource ids of all the RouteTables.",
  ).nullish(),
});

const StaticRoutesConfigInput = z.object({
  "propagateStaticRoutes": z.boolean().describe(
    "Boolean indicating whether static routes on this connection are automatically propagate to route tables which this connection propagates to.",
  ).nullish(),
  "vnetLocalRouteOverrideCriteria": z.string().describe(
    "Parameter determining whether NVA in spoke vnet is bypassed for traffic with destination in spoke. Known values: Contains, Equal.",
  ).nullish(),
});

const StaticRouteInput = z.object({
  "name": z.string().describe(
    "The name of the StaticRoute that is unique within a VnetRoute.",
  ).nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of all address prefixes.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe("The ip address of the next hop.")
    .nullish(),
});

const VnetRouteInput = z.object({
  "staticRoutesConfig": StaticRoutesConfigInput.describe(
    "Configuration for static routes on this HubVnetConnection.",
  ).nullish(),
  "staticRoutes": z.array(StaticRouteInput).describe(
    "List of all Static Routes.",
  ).nullish(),
});

const RoutingConfigurationInput = z.object({
  "associatedRouteTable": SubResourceInput.describe(
    "The resource id RouteTable associated with this RoutingConfiguration.",
  ).nullish(),
  "propagatedRouteTables": PropagatedRouteTableInput.describe(
    "The list of RouteTables to advertise the routes to.",
  ).nullish(),
  "vnetRoutes": VnetRouteInput.describe(
    "List of routes that control routing from VirtualHub into a virtual network connection.",
  ).nullish(),
  "inboundRouteMap": SubResourceInput.describe(
    "The resource id of the RouteMap associated with this RoutingConfiguration for inbound learned routes.",
  ).nullish(),
  "outboundRouteMap": SubResourceInput.describe(
    "The resource id of theRouteMap associated with this RoutingConfiguration for outbound advertised routes.",
  ).nullish(),
});

const HubVirtualNetworkConnectionPropertiesInput = z.object({
  "remoteVirtualNetwork": SubResourceInput.describe(
    "Reference to the remote virtual network.",
  ).nullish(),
  "allowHubToRemoteVnetTransit": z.boolean().describe(
    "Deprecated: VirtualHub to RemoteVnet transit to enabled or not.",
  ).nullish(),
  "allowRemoteVnetToUseHubVnetGateways": z.boolean().describe(
    "Deprecated: Allow RemoteVnet to use Virtual Hub's gateways.",
  ).nullish(),
  "connectionPolicy": SubResourceInput.describe(
    "The resource id of the ConnectionPolicy associated with this HubVirtualNetworkConnection.",
  ).nullish(),
  "enableInternetSecurity": z.boolean().describe("Enable internet security.")
    .nullish(),
  "routingConfiguration": RoutingConfigurationInput.describe(
    "The Routing Configuration indicating the associated and propagated route tables on this connection.",
  ).nullish(),
  "enableOnlyIPv6Peering": z.boolean().describe(
    "Enable Only IPv6 Peering for this connection. Set at create; cannot change.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const VirtualHubRoute = z.looseObject({
  "addressPrefixes": z.array(z.string()).describe(
    "List of all addressPrefixes.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe("NextHop ip address.").nullish(),
});

const VirtualHubRouteTable = z.looseObject({
  "routes": z.array(VirtualHubRoute).describe("List of all routes.").nullish(),
});

const VirtualHubRouteV2 = z.looseObject({
  "destinationType": z.string().describe("The type of destinations.").nullish(),
  "destinations": z.array(z.string()).describe("List of all destinations.")
    .nullish(),
  "nextHopType": z.string().describe("The type of next hops.").nullish(),
  "nextHops": z.array(z.string()).describe("NextHops ip address.").nullish(),
});

const VirtualHubRouteTableV2Properties = z.looseObject({
  "routes": z.array(VirtualHubRouteV2).describe("List of all routes.")
    .nullish(),
  "attachedConnections": z.array(z.string()).describe(
    "List of all connections attached to this route table v2.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual hub route table v2 resource.",
  ).nullish(),
});

const VirtualHubRouteTableV2 = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VirtualHubRouteTableV2Properties.describe(
    "Properties of the virtual hub route table v2.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const VirtualRouterAutoScaleConfiguration = z.looseObject({
  "minCapacity": z.number().int().describe(
    "The minimum number of scale units for VirtualHub Router.",
  ).nullish(),
});

const VirtualHubProperties = z.looseObject({
  "virtualWan": SubResource.describe(
    "The VirtualWAN to which the VirtualHub belongs.",
  ).nullish(),
  "vpnGateway": SubResource.describe(
    "The VpnGateway associated with this VirtualHub.",
  ).nullish(),
  "p2SVpnGateway": SubResource.describe(
    "The P2SVpnGateway associated with this VirtualHub.",
  ).nullish(),
  "expressRouteGateway": SubResource.describe(
    "The expressRouteGateway associated with this VirtualHub.",
  ).nullish(),
  "azureFirewall": SubResource.describe(
    "The azureFirewall associated with this VirtualHub.",
  ).nullish(),
  "securityPartnerProvider": SubResource.describe(
    "The securityPartnerProvider associated with this VirtualHub.",
  ).nullish(),
  "addressPrefix": z.string().describe("Address-prefix for this VirtualHub.")
    .nullish(),
  "routeTable": VirtualHubRouteTable.describe(
    "The routeTable associated with this virtual hub.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual hub resource.",
  ).nullish(),
  "securityProviderName": z.string().describe("The Security Provider name.")
    .nullish(),
  "virtualHubRouteTableV2s": z.array(VirtualHubRouteTableV2).describe(
    "List of all virtual hub route table v2s associated with this VirtualHub.",
  ).nullish(),
  "sku": z.string().describe("The sku of this VirtualHub.").nullish(),
  "routingState": z.string().describe("The routing state.").nullish(),
  "bgpConnections": z.array(SubResource).describe(
    "List of references to Bgp Connections.",
  ).nullish(),
  "ipConfigurations": z.array(SubResource).describe(
    "List of references to IpConfigurations.",
  ).nullish(),
  "routeMaps": z.array(SubResource).describe("List of references to RouteMaps.")
    .nullish(),
  "virtualRouterAsn": z.number().int().describe("VirtualRouter ASN.").nullish(),
  "virtualRouterIps": z.array(z.string()).describe("VirtualRouter IPs.")
    .nullish(),
  "addressPrefixV6": z.string().describe(
    "IPv6 Address-prefix for this VirtualHub.",
  ).nullish(),
  "virtualRouterIpsV6": z.array(z.string()).describe("VirtualRouter IPv6 IPs.")
    .nullish(),
  "allowBranchToBranchTraffic": z.boolean().describe(
    "Flag to control transit for VirtualRouter hub.",
  ).nullish(),
  "preferredRoutingGateway": z.string().describe(
    "The preferred gateway to route on-prem traffic",
  ).nullish(),
  "hubRoutingPreference": z.string().describe(
    "The hubRoutingPreference of this VirtualHub.",
  ).nullish(),
  "virtualRouterAutoScaleConfiguration": VirtualRouterAutoScaleConfiguration
    .describe("The VirtualHub Router autoscale configuration.").nullish(),
});

const VirtualHub = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the VirtualHub.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VirtualHubProperties.describe("Properties of the virtual hub.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of service virtual hub. This is metadata used for the Azure portal experience for Route Server.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": VirtualHubPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe(
    "Name of the virtual-hub (path parameter virtualHubName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VirtualHubPropertiesInput.describe(
    "Properties of the virtual hub.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/virtualHubs. Registered at `@swamp/azure/network/virtual-hub`. */
export const model = {
  type: "@swamp/azure/network/virtual-hub",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
      description: "Microsoft.Network/virtualHubs as last read from Azure",
      schema: VirtualHub,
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
      description: "A virtual-hub found by list, named from its ARM ID",
      schema: VirtualHub,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-hub, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the details of a VirtualHub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-hub is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates VirtualHub tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a VirtualHub.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-hub resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "getEffectiveVirtualHubRoutes": {
      description:
        "Gets the effective routes configured for the Virtual Hub resource or the specified resource .",
      arguments: z.object({
        "resourceId": z.string().describe(
          "The resource whose effective routes are being requested.",
        ).nullish(),
        "virtualWanResourceType": z.string().describe(
          "The type of the specified resource like RouteTable, ExpressRouteConnection, HubVirtualNetworkConnection, VpnConnection and P2SConnection.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getEffectiveVirtualHubRoutes"],
          "getEffectiveVirtualHubRoutes",
          args,
          false,
        ),
    },
    "getInboundRoutes": {
      description:
        "Gets the inbound routes configured for the Virtual Hub on a particular connection.",
      arguments: z.object({
        "resourceUri": z.string().describe(
          "The connection resource whose inbound routes are being requested.",
        ).nullish(),
        "connectionType": z.string().describe(
          "The type of the specified connection resource like ExpressRouteConnection, HubVirtualNetworkConnection, VpnConnection and P2SConnection.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getInboundRoutes"],
          "getInboundRoutes",
          args,
          false,
        ),
    },
    "getOutboundRoutes": {
      description:
        "Gets the outbound routes configured for the Virtual Hub on a particular connection.",
      arguments: z.object({
        "resourceUri": z.string().describe(
          "The connection resource whose outbound routes are being requested.",
        ).nullish(),
        "connectionType": z.string().describe(
          "The type of the specified connection resource like ExpressRouteConnection, HubVirtualNetworkConnection, VpnConnection and P2SConnection.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getOutboundRoutes"],
          "getOutboundRoutes",
          args,
          false,
        ),
    },
    "hubVirtualNetworkConnectionsCreateOrUpdate": {
      description:
        "Creates a hub virtual network connection if it doesn't exist else updates the existing one.",
      arguments: z.object({
        "connectionName": z.string().describe("Path parameter connectionName."),
        "idArg": z.string().describe("Resource ID.").nullish(),
        "propertiesArg": HubVirtualNetworkConnectionPropertiesInput.describe(
          "Properties of the hub virtual network connection.",
        ).nullish(),
        "nameArg": z.string().describe(
          "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["hubVirtualNetworkConnectionsCreateOrUpdate"],
          "hubVirtualNetworkConnectionsCreateOrUpdate",
          args,
          true,
        ),
    },
    "hubVirtualNetworkConnectionsDelete": {
      description: "Deletes a HubVirtualNetworkConnection.",
      arguments: z.object({
        "connectionName": z.string().describe("Path parameter connectionName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["hubVirtualNetworkConnectionsDelete"],
          "hubVirtualNetworkConnectionsDelete",
          args,
          true,
        ),
    },
    "hubVirtualNetworkConnectionsGet": {
      description: "Retrieves the details of a HubVirtualNetworkConnection.",
      arguments: z.object({
        "connectionName": z.string().describe("Path parameter connectionName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["hubVirtualNetworkConnectionsGet"],
          "hubVirtualNetworkConnectionsGet",
          args,
          false,
        ),
    },
    "hubVirtualNetworkConnectionsList": {
      description: "Retrieves the details of all HubVirtualNetworkConnections.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["hubVirtualNetworkConnectionsList"],
          "hubVirtualNetworkConnectionsList",
          args,
          false,
        ),
    },
    "virtualHubRouteTableV2sGet": {
      description: "Retrieves the details of a VirtualHubRouteTableV2.",
      arguments: z.object({
        "routeTableName": z.string().describe("Path parameter routeTableName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["virtualHubRouteTableV2sGet"],
          "virtualHubRouteTableV2sGet",
          args,
          false,
        ),
    },
    "virtualHubRouteTableV2sCreateOrUpdate": {
      description:
        "Creates a VirtualHubRouteTableV2 resource if it doesn't exist else updates the existing VirtualHubRouteTableV2.",
      arguments: z.object({
        "routeTableName": z.string().describe("Path parameter routeTableName."),
        "idArg": z.string().describe("Resource ID.").nullish(),
        "propertiesArg": VirtualHubRouteTableV2PropertiesInput.describe(
          "Properties of the virtual hub route table v2.",
        ).nullish(),
        "nameArg": z.string().describe(
          "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["virtualHubRouteTableV2sCreateOrUpdate"],
          "virtualHubRouteTableV2sCreateOrUpdate",
          args,
          true,
        ),
    },
    "virtualHubRouteTableV2sDelete": {
      description: "Deletes a VirtualHubRouteTableV2.",
      arguments: z.object({
        "routeTableName": z.string().describe("Path parameter routeTableName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["virtualHubRouteTableV2sDelete"],
          "virtualHubRouteTableV2sDelete",
          args,
          true,
        ),
    },
    "virtualHubRouteTableV2sList": {
      description: "Retrieves the details of all VirtualHubRouteTableV2s.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["virtualHubRouteTableV2sList"],
          "virtualHubRouteTableV2sList",
          args,
          false,
        ),
    },
  },
};
