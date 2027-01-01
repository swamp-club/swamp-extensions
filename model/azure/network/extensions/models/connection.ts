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

// Auto-generated extension model for @swamp/azure/network/connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/connections.
 *
 * A common class for general resource information.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}",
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
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}",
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
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}",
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
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}",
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
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections",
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
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "vpnDeviceConfigurationScript": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}/vpndeviceconfigurationscript",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "vendor",
        "wire": "vendor",
      },
      {
        "arg": "deviceFamily",
        "wire": "deviceFamily",
      },
      {
        "arg": "firmwareVersion",
        "wire": "firmwareVersion",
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
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
    ],
  },
  "setSharedKey": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}/sharedkey",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "idArg",
        "wire": "id",
      },
      {
        "arg": "value",
        "wire": "value",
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
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "getSharedKey": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}/sharedkey",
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
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "resetSharedKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}/sharedkey/reset",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyLength",
        "wire": "keyLength",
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
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "startPacketCapture": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}/startPacketCapture",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "filterData",
        "wire": "filterData",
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
      "2019-08-01",
      "2019-07-01",
    ],
  },
  "stopPacketCapture": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}/stopPacketCapture",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "sasUrl",
        "wire": "sasUrl",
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
      "2019-08-01",
      "2019-07-01",
    ],
  },
  "getIkeSas": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}/getikesas",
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
    ],
  },
  "resetConnection": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}/resetconnection",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "connections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/connections/{virtualNetworkGatewayConnectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualNetworkGatewayConnectionName": "name",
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
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
      "2015-05-01-preview",
    ],
    "fieldVersions": [
      [
        "id",
        "2015-06-15",
        null,
      ],
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "location",
        "2015-06-15",
        null,
      ],
      [
        "tags",
        "2015-06-15",
        null,
      ],
      [
        "properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.authorizationKey",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.location",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.tags",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.autoScaleConfiguration",
        "2023-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.autoScaleConfiguration.bounds",
        "2023-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.autoScaleConfiguration.bounds.min",
        "2023-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.autoScaleConfiguration.bounds.max",
        "2023-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.ipConfigurations",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.ipConfigurations[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.ipConfigurations[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.ipConfigurations[].properties.privateIPAllocationMethod",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.ipConfigurations[].properties.subnet",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.ipConfigurations[].properties.subnet.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.ipConfigurations[].properties.publicIPAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.ipConfigurations[].properties.publicIPAddress.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.ipConfigurations[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.gatewayType",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnType",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnGatewayGeneration",
        "2019-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.enableBgp",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.enablePrivateIpAddress",
        "2019-12-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayMigrationStatus",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayMigrationStatus.state",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayMigrationStatus.phase",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayMigrationStatus.errorMessage",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.activeActive",
        "2016-06-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.enableHighBandwidthVpnGateway",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.disableIPSecReplayProtection",
        "2021-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.gatewayDefaultSite",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.gatewayDefaultSite.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.sku",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.sku.name",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.sku.tier",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientAddressPool",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientAddressPool.addressPrefixes",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientRootCertificates",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientRootCertificates[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientRootCertificates[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientRootCertificates[].properties.publicCertData",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientRootCertificates[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientRevokedCertificates",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientRevokedCertificates[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientRevokedCertificates[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientRevokedCertificates[].properties.thumbprint",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientRevokedCertificates[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientProtocols",
        "2017-06-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnAuthenticationTypes",
        "2020-11-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientIpsecPolicies",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].saLifeTimeSeconds",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].saDataSizeKilobytes",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ipsecEncryption",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ipsecIntegrity",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ikeEncryption",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ikeIntegrity",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].dhGroup",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].pfsGroup",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.radiusServerAddress",
        "2017-06-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.radiusServerSecret",
        "2017-06-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.radiusServers",
        "2020-03-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.radiusServers[].radiusServerAddress",
        "2020-03-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.radiusServers[].radiusServerScore",
        "2020-03-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.radiusServers[].radiusServerSecret",
        "2020-03-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.aadTenant",
        "2019-04-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.aadAudience",
        "2019-04-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.aadIssuer",
        "2019-04-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vngClientConnectionConfigurations",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].id",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.addressPrefixes",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.virtualNetworkGatewayPolicyGroups",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.virtualNetworkGatewayPolicyGroups[].id",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].name",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayPolicyGroups",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayPolicyGroups[].id",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayPolicyGroups[].properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayPolicyGroups[].properties.isDefault",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayPolicyGroups[].properties.priority",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers[].name",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers[].attributeType",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers[].attributeValue",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.virtualNetworkGatewayPolicyGroups[].name",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.bgpSettings",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.bgpSettings.asn",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.bgpSettings.bgpPeeringAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.bgpSettings.peerWeight",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.bgpSettings.bgpPeeringAddresses",
        "2019-12-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.bgpSettings.bgpPeeringAddresses[].ipconfigurationId",
        "2019-12-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.bgpSettings.bgpPeeringAddresses[].customBgpIpAddresses",
        "2019-12-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.customRoutes",
        "2019-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.customRoutes.addressPrefixes",
        "2019-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.customRoutes.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.customRoutes.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.customRoutes.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.customRoutes.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.enableDnsForwarding",
        "2019-08-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.vNetExtendedLocationResourceId",
        "2020-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].id",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].name",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].properties",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].properties.type",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].properties.mode",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].properties.internalMappings",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].properties.internalMappings[].addressSpace",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].properties.internalMappings[].portRange",
        "2021-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].properties.externalMappings",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].properties.externalMappings[].addressSpace",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].properties.externalMappings[].portRange",
        "2021-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.natRules[].properties.ipConfigurationId",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.enableBgpRouteTranslationForNat",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.allowVirtualWanTraffic",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.allowRemoteVnetTraffic",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.adminState",
        "2023-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.properties.resiliencyModel",
        "2024-03-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.extendedLocation",
        "2020-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.extendedLocation.name",
        "2020-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.extendedLocation.type",
        "2020-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.identity",
        "2024-01-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.identity.type",
        "2024-01-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway1.identity.userAssignedIdentities",
        "2024-01-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.location",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.tags",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.autoScaleConfiguration",
        "2023-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.autoScaleConfiguration.bounds",
        "2023-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.autoScaleConfiguration.bounds.min",
        "2023-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.autoScaleConfiguration.bounds.max",
        "2023-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.ipConfigurations",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.ipConfigurations[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.ipConfigurations[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.ipConfigurations[].properties.privateIPAllocationMethod",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.ipConfigurations[].properties.subnet",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.ipConfigurations[].properties.subnet.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.ipConfigurations[].properties.publicIPAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.ipConfigurations[].properties.publicIPAddress.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.ipConfigurations[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.gatewayType",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnType",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnGatewayGeneration",
        "2019-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.enableBgp",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.enablePrivateIpAddress",
        "2019-12-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayMigrationStatus",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayMigrationStatus.state",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayMigrationStatus.phase",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayMigrationStatus.errorMessage",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.activeActive",
        "2016-06-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.enableHighBandwidthVpnGateway",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.disableIPSecReplayProtection",
        "2021-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.gatewayDefaultSite",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.gatewayDefaultSite.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.sku",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.sku.name",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.sku.tier",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientAddressPool",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientAddressPool.addressPrefixes",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientRootCertificates",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientRootCertificates[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientRootCertificates[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientRootCertificates[].properties.publicCertData",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientRootCertificates[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientRevokedCertificates",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientRevokedCertificates[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientRevokedCertificates[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientRevokedCertificates[].properties.thumbprint",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientRevokedCertificates[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientProtocols",
        "2017-06-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnAuthenticationTypes",
        "2020-11-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientIpsecPolicies",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].saLifeTimeSeconds",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].saDataSizeKilobytes",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ipsecEncryption",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ipsecIntegrity",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ikeEncryption",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ikeIntegrity",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].dhGroup",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vpnClientIpsecPolicies[].pfsGroup",
        "2018-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.radiusServerAddress",
        "2017-06-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.radiusServerSecret",
        "2017-06-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.radiusServers",
        "2020-03-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.radiusServers[].radiusServerAddress",
        "2020-03-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.radiusServers[].radiusServerScore",
        "2020-03-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.radiusServers[].radiusServerSecret",
        "2020-03-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.aadTenant",
        "2019-04-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.aadAudience",
        "2019-04-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.aadIssuer",
        "2019-04-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vngClientConnectionConfigurations",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].id",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.addressPrefixes",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.virtualNetworkGatewayPolicyGroups",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.virtualNetworkGatewayPolicyGroups[].id",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vpnClientConfiguration.vngClientConnectionConfigurations[].name",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayPolicyGroups",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayPolicyGroups[].id",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayPolicyGroups[].properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayPolicyGroups[].properties.isDefault",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayPolicyGroups[].properties.priority",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers[].name",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers[].attributeType",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers[].attributeValue",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.virtualNetworkGatewayPolicyGroups[].name",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.bgpSettings",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.bgpSettings.asn",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.bgpSettings.bgpPeeringAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.bgpSettings.peerWeight",
        "2015-06-15",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.bgpSettings.bgpPeeringAddresses",
        "2019-12-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.bgpSettings.bgpPeeringAddresses[].ipconfigurationId",
        "2019-12-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.bgpSettings.bgpPeeringAddresses[].customBgpIpAddresses",
        "2019-12-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.customRoutes",
        "2019-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.customRoutes.addressPrefixes",
        "2019-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.customRoutes.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.customRoutes.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.customRoutes.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.customRoutes.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.enableDnsForwarding",
        "2019-08-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.vNetExtendedLocationResourceId",
        "2020-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].id",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].name",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].properties",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].properties.type",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].properties.mode",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].properties.internalMappings",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].properties.internalMappings[].addressSpace",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].properties.internalMappings[].portRange",
        "2021-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].properties.externalMappings",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].properties.externalMappings[].addressSpace",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].properties.externalMappings[].portRange",
        "2021-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.natRules[].properties.ipConfigurationId",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.enableBgpRouteTranslationForNat",
        "2021-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.allowVirtualWanTraffic",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.allowRemoteVnetTraffic",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.adminState",
        "2023-02-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.properties.resiliencyModel",
        "2024-03-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.extendedLocation",
        "2020-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.extendedLocation.name",
        "2020-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.extendedLocation.type",
        "2020-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.identity",
        "2024-01-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.identity.type",
        "2024-01-01",
        null,
      ],
      [
        "properties.virtualNetworkGateway2.identity.userAssignedIdentities",
        "2024-01-01",
        null,
      ],
      [
        "properties.localNetworkGateway2",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.localNetworkGateway2.location",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.tags",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.localNetworkAddressSpace",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.localNetworkAddressSpace.addressPrefixes",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.localNetworkAddressSpace.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.localNetworkAddressSpace.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.localNetworkAddressSpace.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.localNetworkAddressSpace.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.gatewayIpAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.fqdn",
        "2019-12-01",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.bgpSettings",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.bgpSettings.asn",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.bgpSettings.bgpPeeringAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.bgpSettings.peerWeight",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.bgpSettings.bgpPeeringAddresses",
        "2019-12-01",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.bgpSettings.bgpPeeringAddresses[].ipconfigurationId",
        "2019-12-01",
        null,
      ],
      [
        "properties.localNetworkGateway2.properties.bgpSettings.bgpPeeringAddresses[].customBgpIpAddresses",
        "2019-12-01",
        null,
      ],
      [
        "properties.ingressNatRules",
        "2021-02-01",
        null,
      ],
      [
        "properties.ingressNatRules[].id",
        "2021-02-01",
        null,
      ],
      [
        "properties.egressNatRules",
        "2021-02-01",
        null,
      ],
      [
        "properties.egressNatRules[].id",
        "2021-02-01",
        null,
      ],
      [
        "properties.connectionType",
        "2015-06-15",
        null,
      ],
      [
        "properties.connectionProtocol",
        "2018-08-01",
        null,
      ],
      [
        "properties.routingWeight",
        "2015-06-15",
        null,
      ],
      [
        "properties.dpdTimeoutSeconds",
        "2020-03-01",
        null,
      ],
      [
        "properties.connectionMode",
        "2020-07-01",
        null,
      ],
      [
        "properties.tunnelProperties",
        "2024-07-01",
        null,
      ],
      [
        "properties.tunnelProperties[].tunnelIpAddress",
        "2024-07-01",
        null,
      ],
      [
        "properties.tunnelProperties[].bgpPeeringAddress",
        "2024-07-01",
        null,
      ],
      [
        "properties.sharedKey",
        "2015-06-15",
        null,
      ],
      [
        "properties.peer",
        "2015-06-15",
        null,
      ],
      [
        "properties.peer.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.enableBgp",
        "2015-06-15",
        null,
      ],
      [
        "properties.gatewayCustomBgpIpAddresses",
        "2021-08-01",
        null,
      ],
      [
        "properties.gatewayCustomBgpIpAddresses[].ipConfigurationId",
        "2021-08-01",
        null,
      ],
      [
        "properties.gatewayCustomBgpIpAddresses[].customBgpIpAddress",
        "2021-08-01",
        null,
      ],
      [
        "properties.useLocalAzureIpAddress",
        "2019-12-01",
        null,
      ],
      [
        "properties.usePolicyBasedTrafficSelectors",
        "2017-03-01",
        null,
      ],
      [
        "properties.ipsecPolicies",
        "2017-03-01",
        null,
      ],
      [
        "properties.ipsecPolicies[].saLifeTimeSeconds",
        "2017-03-01",
        null,
      ],
      [
        "properties.ipsecPolicies[].saDataSizeKilobytes",
        "2017-03-01",
        null,
      ],
      [
        "properties.ipsecPolicies[].ipsecEncryption",
        "2017-03-01",
        null,
      ],
      [
        "properties.ipsecPolicies[].ipsecIntegrity",
        "2017-03-01",
        null,
      ],
      [
        "properties.ipsecPolicies[].ikeEncryption",
        "2017-03-01",
        null,
      ],
      [
        "properties.ipsecPolicies[].ikeIntegrity",
        "2017-03-01",
        null,
      ],
      [
        "properties.ipsecPolicies[].dhGroup",
        "2017-03-01",
        null,
      ],
      [
        "properties.ipsecPolicies[].pfsGroup",
        "2017-03-01",
        null,
      ],
      [
        "properties.trafficSelectorPolicies",
        "2019-07-01",
        null,
      ],
      [
        "properties.trafficSelectorPolicies[].localAddressRanges",
        "2019-07-01",
        null,
      ],
      [
        "properties.trafficSelectorPolicies[].remoteAddressRanges",
        "2019-07-01",
        null,
      ],
      [
        "properties.expressRouteGatewayBypass",
        "2018-07-01",
        null,
      ],
      [
        "properties.enablePrivateLinkFastPath",
        "2022-05-01",
        null,
      ],
      [
        "properties.authenticationType",
        "2025-01-01",
        null,
      ],
      [
        "properties.certificateAuthentication",
        "2025-01-01",
        null,
      ],
      [
        "properties.certificateAuthentication.outboundAuthCertificate",
        "2025-01-01",
        null,
      ],
      [
        "properties.certificateAuthentication.inboundAuthCertificateSubjectName",
        "2025-01-01",
        null,
      ],
      [
        "properties.certificateAuthentication.inboundAuthCertificateChain",
        "2025-01-01",
        null,
      ],
      [
        "properties.routingConfiguration",
        "2025-07-01",
        null,
      ],
      [
        "properties.routingConfiguration.associatedRouteTable",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.associatedRouteTable.id",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.propagatedRouteTables",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.propagatedRouteTables.labels",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.propagatedRouteTables.ids",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.propagatedRouteTables.ids[].id",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutesConfig",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutesConfig.propagateStaticRoutes",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutesConfig.vnetLocalRouteOverrideCriteria",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutes",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutes[].name",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutes[].addressPrefixes",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.vnetRoutes.staticRoutes[].nextHopIpAddress",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.inboundRouteMap",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.inboundRouteMap.id",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.outboundRouteMap",
        "2025-05-01",
        null,
      ],
      [
        "properties.routingConfiguration.outboundRouteMap.id",
        "2025-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualNetworkGatewayAutoScaleBoundsInput = z.object({
  "min": z.number().int().describe(
    "Minimum scale Units for Autoscale configuration",
  ).nullish(),
  "max": z.number().int().describe(
    "Maximum Scale Units for Autoscale configuration",
  ).nullish(),
});

const VirtualNetworkGatewayAutoScaleConfigurationInput = z.object({
  "bounds": VirtualNetworkGatewayAutoScaleBoundsInput.describe(
    "The bounds of the autoscale configuration",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const VirtualNetworkGatewayIPConfigurationPropertiesFormatInput = z.object({
  "privateIPAllocationMethod": z.string().describe(
    "The private IP address allocation method. Known values: Static, Dynamic.",
  ).nullish(),
  "subnet": SubResourceInput.describe("The reference to the subnet resource.")
    .nullish(),
  "publicIPAddress": SubResourceInput.describe(
    "The reference to the public IP resource.",
  ).nullish(),
});

const VirtualNetworkGatewayIPConfigurationInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VirtualNetworkGatewayIPConfigurationPropertiesFormatInput
    .describe("Properties of the virtual network gateway ip configuration.")
    .nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const VirtualNetworkGatewayMigrationStatusInput = z.object({
  "state": z.string().describe(
    "Represent the current state of gateway migration. Known values: None, InProgress, Succeeded, Failed.",
  ).nullish(),
  "phase": z.string().describe(
    "Represent the current migration phase of gateway. Known values: None, Prepare, PrepareSucceeded, Execute, ExecuteSucceeded, Commit, CommitSucceeded, AbortSucceeded, Abort.",
  ).nullish(),
  "errorMessage": z.string().describe("Error if any occurs during migration.")
    .nullish(),
});

const VirtualNetworkGatewaySkuInput = z.object({
  "name": z.string().describe(
    "Gateway SKU name. Known values: Basic, HighPerformance, Standard, UltraPerformance, VpnGw1, VpnGw2, VpnGw3, VpnGw4, VpnGw5, VpnGw1AZ, VpnGw2AZ, VpnGw3AZ, VpnGw4AZ, VpnGw5AZ, ErGw1AZ, ErGw2AZ, ErGw3AZ, ErGwScale.",
  ).nullish(),
  "tier": z.string().describe(
    "Gateway SKU tier. Known values: Basic, HighPerformance, Standard, UltraPerformance, VpnGw1, VpnGw2, VpnGw3, VpnGw4, VpnGw5, VpnGw1AZ, VpnGw2AZ, VpnGw3AZ, VpnGw4AZ, VpnGw5AZ, ErGw1AZ, ErGw2AZ, ErGw3AZ, ErGwScale.",
  ).nullish(),
});

const IpamPoolPrefixAllocationPoolInput = z.object({
  "id": z.string().describe(
    "Resource id of the associated Azure IpamPool resource.",
  ).nullish(),
});

const IpamPoolPrefixAllocationInput = z.object({
  "pool": IpamPoolPrefixAllocationPoolInput.nullish(),
  "numberOfIpAddresses": z.string().describe(
    "Number of IP addresses to allocate.",
  ).nullish(),
});

const AddressSpaceInput = z.object({
  "addressPrefixes": z.array(z.string()).describe(
    "A list of address blocks reserved for this virtual network in CIDR notation.",
  ).nullish(),
  "ipamPoolPrefixAllocations": z.array(IpamPoolPrefixAllocationInput).describe(
    "A list of IPAM Pools allocating IP address prefixes.",
  ).nullish(),
});

const VpnClientRootCertificatePropertiesFormatInput = z.object({
  "publicCertData": z.string().describe("The certificate public data."),
});

const VpnClientRootCertificateInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VpnClientRootCertificatePropertiesFormatInput.describe(
    "Properties of the vpn client root certificate.",
  ),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const VpnClientRevokedCertificatePropertiesFormatInput = z.object({
  "thumbprint": z.string().describe(
    "The revoked VPN client certificate thumbprint.",
  ).nullish(),
});

const VpnClientRevokedCertificateInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VpnClientRevokedCertificatePropertiesFormatInput.describe(
    "Properties of the vpn client revoked certificate.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const IpsecPolicyInput = z.object({
  "saLifeTimeSeconds": z.number().int().describe(
    "The IPSec Security Association (also called Quick Mode or Phase 2 SA) lifetime in seconds for a site to site VPN tunnel.",
  ),
  "saDataSizeKilobytes": z.number().int().describe(
    "The IPSec Security Association (also called Quick Mode or Phase 2 SA) payload size in KB for a site to site VPN tunnel.",
  ),
  "ipsecEncryption": z.string().describe(
    "The IPSec encryption algorithm (IKE phase 1). Known values: None, DES, DES3, AES128, AES192, AES256, GCMAES128, GCMAES192, GCMAES256.",
  ),
  "ipsecIntegrity": z.string().describe(
    "The IPSec integrity algorithm (IKE phase 1). Known values: MD5, SHA1, SHA256, GCMAES128, GCMAES192, GCMAES256.",
  ),
  "ikeEncryption": z.string().describe(
    "The IKE encryption algorithm (IKE phase 2). Known values: DES, DES3, AES128, AES192, AES256, GCMAES256, GCMAES128.",
  ),
  "ikeIntegrity": z.string().describe(
    "The IKE integrity algorithm (IKE phase 2). Known values: MD5, SHA1, SHA256, SHA384, GCMAES256, GCMAES128.",
  ),
  "dhGroup": z.string().describe(
    "The DH Group used in IKE Phase 1 for initial SA. Known values: None, DHGroup1, DHGroup2, DHGroup14, DHGroup2048, ECP256, ECP384, DHGroup24.",
  ),
  "pfsGroup": z.string().describe(
    "The Pfs Group used in IKE Phase 2 for new child SA. Known values: None, PFS1, PFS2, PFS2048, ECP256, ECP384, PFS24, PFS14, PFSMM.",
  ),
});

const RadiusServerInput = z.object({
  "radiusServerAddress": z.string().describe(
    "The address of this radius server.",
  ),
  "radiusServerScore": z.number().int().describe(
    "The initial score assigned to this radius server.",
  ).nullish(),
  "radiusServerSecret": z.string().meta({ sensitive: true }).describe(
    "The secret used for this radius server. We will no longer return radiusServerSecret in VirtualNetworkGateway Create/Update/Get/List/UpdateTags APIs response. Please use VirtualNetworkGateway ListRadiusSecrets API to fetch radius server secrets.",
  ).nullish(),
});

const VngClientConnectionConfigurationPropertiesInput = z.object({
  "vpnClientAddressPool": AddressSpaceInput.describe(
    "The reference to the address space resource which represents Address space for P2S VpnClient.",
  ),
  "virtualNetworkGatewayPolicyGroups": z.array(SubResourceInput).describe(
    "List of references to virtualNetworkGatewayPolicyGroups",
  ),
});

const VngClientConnectionConfigurationInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VngClientConnectionConfigurationPropertiesInput.describe(
    "Properties of the vpn client root certificate.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const VpnClientConfigurationInput = z.object({
  "vpnClientAddressPool": AddressSpaceInput.describe(
    "The reference to the address space resource which represents Address space for P2S VpnClient.",
  ).nullish(),
  "vpnClientRootCertificates": z.array(VpnClientRootCertificateInput).describe(
    "VpnClientRootCertificate for virtual network gateway.",
  ).nullish(),
  "vpnClientRevokedCertificates": z.array(VpnClientRevokedCertificateInput)
    .describe("VpnClientRevokedCertificate for Virtual network gateway.")
    .nullish(),
  "vpnClientProtocols": z.array(z.string()).describe(
    "VpnClientProtocols for Virtual network gateway.",
  ).nullish(),
  "vpnAuthenticationTypes": z.array(z.string()).describe(
    "VPN authentication types for the virtual network gateway..",
  ).nullish(),
  "vpnClientIpsecPolicies": z.array(IpsecPolicyInput).describe(
    "VpnClientIpsecPolicies for virtual network gateway P2S client.",
  ).nullish(),
  "radiusServerAddress": z.string().describe(
    "The radius server address property of the VirtualNetworkGateway resource for vpn client connection.",
  ).nullish(),
  "radiusServerSecret": z.string().meta({ sensitive: true }).describe(
    "The radius secret property of the VirtualNetworkGateway resource for vpn client connection. We will no longer return radiusServerSecret in VirtualNetworkGateway Create/Update/Get/List/UpdateTags APIs response. Please use VirtualNetworkGateway ListRadiusSecrets API to fetch radius server secrets.",
  ).nullish(),
  "radiusServers": z.array(RadiusServerInput).describe(
    "The radiusServers property for multiple radius server configuration.",
  ).nullish(),
  "aadTenant": z.string().describe(
    "The AADTenant property of the VirtualNetworkGateway resource for vpn client connection used for AAD authentication.",
  ).nullish(),
  "aadAudience": z.string().describe(
    "The AADAudience property of the VirtualNetworkGateway resource for vpn client connection used for AAD authentication.",
  ).nullish(),
  "aadIssuer": z.string().describe(
    "The AADIssuer property of the VirtualNetworkGateway resource for vpn client connection used for AAD authentication.",
  ).nullish(),
  "vngClientConnectionConfigurations": z.array(
    VngClientConnectionConfigurationInput,
  ).describe(
    "per ip address pool connection policy for virtual network gateway P2S client.",
  ).nullish(),
});

const VirtualNetworkGatewayPolicyGroupMemberInput = z.object({
  "name": z.string().describe(
    "Name of the VirtualNetworkGatewayPolicyGroupMember.",
  ).nullish(),
  "attributeType": z.string().describe(
    "The Vpn Policy member attribute type. Known values: CertificateGroupId, AADGroupId, RadiusAzureGroupId.",
  ).nullish(),
  "attributeValue": z.string().describe(
    "The value of Attribute used for this VirtualNetworkGatewayPolicyGroupMember.",
  ).nullish(),
});

const VirtualNetworkGatewayPolicyGroupPropertiesInput = z.object({
  "isDefault": z.boolean().describe(
    "Shows if this is a Default VirtualNetworkGatewayPolicyGroup or not.",
  ),
  "priority": z.number().int().describe(
    "Priority for VirtualNetworkGatewayPolicyGroup.",
  ),
  "policyMembers": z.array(VirtualNetworkGatewayPolicyGroupMemberInput)
    .describe("Multiple PolicyMembers for VirtualNetworkGatewayPolicyGroup."),
});

const VirtualNetworkGatewayPolicyGroupInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VirtualNetworkGatewayPolicyGroupPropertiesInput.describe(
    "Properties of tVirtualNetworkGatewayPolicyGroup.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const IPConfigurationBgpPeeringAddressInput = z.object({
  "ipconfigurationId": z.string().describe(
    "The ID of IP configuration which belongs to gateway.",
  ).nullish(),
  "customBgpIpAddresses": z.array(z.string()).describe(
    "The list of custom BGP peering addresses which belong to IP configuration.",
  ).nullish(),
});

const BgpSettingsInput = z.object({
  "asn": z.number().int().describe("The BGP speaker's ASN.").nullish(),
  "bgpPeeringAddress": z.string().describe(
    "The BGP peering address and BGP identifier of this BGP speaker.",
  ).nullish(),
  "peerWeight": z.number().int().describe(
    "The weight added to routes learned from this BGP speaker.",
  ).nullish(),
  "bgpPeeringAddresses": z.array(IPConfigurationBgpPeeringAddressInput)
    .describe(
      "BGP peering address with IP configuration ID for virtual network gateway.",
    ).nullish(),
});

const VpnNatRuleMappingInput = z.object({
  "addressSpace": z.string().describe("Address space for Vpn NatRule mapping.")
    .nullish(),
  "portRange": z.string().describe("Port range for Vpn NatRule mapping.")
    .nullish(),
});

const VirtualNetworkGatewayNatRulePropertiesInput = z.object({
  "type": z.string().describe(
    "The type of NAT rule for VPN NAT. Known values: Static, Dynamic.",
  ).nullish(),
  "mode": z.string().describe(
    "The Source NAT direction of a VPN NAT. Known values: EgressSnat, IngressSnat.",
  ).nullish(),
  "internalMappings": z.array(VpnNatRuleMappingInput).describe(
    "The private IP address internal mapping for NAT.",
  ).nullish(),
  "externalMappings": z.array(VpnNatRuleMappingInput).describe(
    "The private IP address external mapping for NAT.",
  ).nullish(),
  "ipConfigurationId": z.string().describe(
    "The IP Configuration ID this NAT rule applies to.",
  ).nullish(),
});

const VirtualNetworkGatewayNatRuleInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "properties": VirtualNetworkGatewayNatRulePropertiesInput.describe(
    "Properties of the Virtual Network Gateway NAT rule.",
  ).nullish(),
});

const VirtualNetworkGatewayPropertiesFormatInput = z.object({
  "autoScaleConfiguration": VirtualNetworkGatewayAutoScaleConfigurationInput
    .describe("Autoscale configuration for virutal network gateway").nullish(),
  "ipConfigurations": z.array(VirtualNetworkGatewayIPConfigurationInput)
    .describe("IP configurations for virtual network gateway.").nullish(),
  "gatewayType": z.string().describe(
    "The type of this virtual network gateway. Known values: Vpn, ExpressRoute, LocalGateway.",
  ).nullish(),
  "vpnType": z.string().describe(
    "The type of this virtual network gateway. Known values: PolicyBased, RouteBased.",
  ).nullish(),
  "vpnGatewayGeneration": z.string().describe(
    "The generation for this VirtualNetworkGateway. Must be None if gatewayType is not VPN. Known values: None, Generation1, Generation2.",
  ).nullish(),
  "enableBgp": z.boolean().describe(
    "Whether BGP is enabled for this virtual network gateway or not.",
  ).nullish(),
  "enablePrivateIpAddress": z.boolean().describe(
    "Whether private IP needs to be enabled on this gateway for connections or not.",
  ).nullish(),
  "virtualNetworkGatewayMigrationStatus":
    VirtualNetworkGatewayMigrationStatusInput.describe(
      "The reference to the VirtualNetworkGatewayMigrationStatus which represents the status of migration.",
    ).nullish(),
  "activeActive": z.boolean().describe("ActiveActive flag.").nullish(),
  "enableHighBandwidthVpnGateway": z.boolean().describe(
    "To enable Advanced Connectivity feature for VPN gateway",
  ).nullish(),
  "disableIPSecReplayProtection": z.boolean().describe(
    "disableIPSecReplayProtection flag.",
  ).nullish(),
  "gatewayDefaultSite": SubResourceInput.describe(
    "The reference to the LocalNetworkGateway resource which represents local network site having default routes. Assign Null value in case of removing existing default site setting.",
  ).nullish(),
  "sku": VirtualNetworkGatewaySkuInput.describe(
    "The reference to the VirtualNetworkGatewaySku resource which represents the SKU selected for Virtual network gateway.",
  ).nullish(),
  "vpnClientConfiguration": VpnClientConfigurationInput.describe(
    "The reference to the VpnClientConfiguration resource which represents the P2S VpnClient configurations.",
  ).nullish(),
  "virtualNetworkGatewayPolicyGroups": z.array(
    VirtualNetworkGatewayPolicyGroupInput,
  ).describe(
    "The reference to the VirtualNetworkGatewayPolicyGroup resource which represents the available VirtualNetworkGatewayPolicyGroup for the gateway.",
  ).nullish(),
  "bgpSettings": BgpSettingsInput.describe(
    "Virtual network gateway's BGP speaker settings.",
  ).nullish(),
  "customRoutes": AddressSpaceInput.describe(
    "The reference to the address space resource which represents the custom routes address space specified by the customer for virtual network gateway and VpnClient.",
  ).nullish(),
  "enableDnsForwarding": z.boolean().describe(
    "Whether dns forwarding is enabled or not.",
  ).nullish(),
  "vNetExtendedLocationResourceId": z.string().describe(
    "Customer vnet resource id. VirtualNetworkGateway of type local gateway is associated with the customer vnet.",
  ).nullish(),
  "natRules": z.array(VirtualNetworkGatewayNatRuleInput).describe(
    "NatRules for virtual network gateway.",
  ).nullish(),
  "enableBgpRouteTranslationForNat": z.boolean().describe(
    "EnableBgpRouteTranslationForNat flag.",
  ).nullish(),
  "allowVirtualWanTraffic": z.boolean().describe(
    "Configures this gateway to accept traffic from remote Virtual WAN networks.",
  ).nullish(),
  "allowRemoteVnetTraffic": z.boolean().describe(
    "Configure this gateway to accept traffic from other Azure Virtual Networks. This configuration does not support connectivity to Azure Virtual WAN.",
  ).nullish(),
  "adminState": z.string().describe(
    "Property to indicate if the Express Route Gateway serves traffic when there are multiple Express Route Gateways in the vnet Known values: Enabled, Disabled.",
  ).nullish(),
  "resiliencyModel": z.string().describe(
    "Property to indicate if the Express Route Gateway has resiliency model of MultiHomed or SingleHomed Known values: SingleHomed, MultiHomed.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone.",
  ).nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesInput =
  z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesInput
      .nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const VirtualNetworkGatewayInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the virtual network gateway.")
    .nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VirtualNetworkGatewayPropertiesFormatInput.describe(
    "Properties of the virtual network gateway.",
  ),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of type local virtual network gateway.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The identity of the virtual network gateway, if configured.",
  ).nullish(),
});

const LocalNetworkGatewayPropertiesFormatInput = z.object({
  "localNetworkAddressSpace": AddressSpaceInput.describe(
    "Local network site address space.",
  ).nullish(),
  "gatewayIpAddress": z.string().describe(
    "IP address of local network gateway.",
  ).nullish(),
  "fqdn": z.string().describe("FQDN of local network gateway.").nullish(),
  "bgpSettings": BgpSettingsInput.describe(
    "Local network gateway's BGP speaker settings.",
  ).nullish(),
});

const LocalNetworkGatewayInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the local network gateway.")
    .nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": LocalNetworkGatewayPropertiesFormatInput.describe(
    "Properties of the local network gateway.",
  ),
});

const VirtualNetworkGatewayConnectionTunnelPropertiesInput = z.object({
  "tunnelIpAddress": z.string().describe("Tunnel remote IP address").nullish(),
  "bgpPeeringAddress": z.string().describe("Tunnel BGP peering address")
    .nullish(),
});

const GatewayCustomBgpIpAddressIpConfigurationInput = z.object({
  "ipConfigurationId": z.string().describe(
    "The IpconfigurationId of ipconfiguration which belongs to gateway.",
  ),
  "customBgpIpAddress": z.string().describe(
    "The custom BgpPeeringAddress which belongs to IpconfigurationId.",
  ),
});

const TrafficSelectorPolicyInput = z.object({
  "localAddressRanges": z.array(z.string()).describe(
    "A collection of local address spaces in CIDR format.",
  ),
  "remoteAddressRanges": z.array(z.string()).describe(
    "A collection of remote address spaces in CIDR format.",
  ),
});

const CertificateAuthenticationInput = z.object({
  "outboundAuthCertificate": z.string().describe(
    "Keyvault secret ID for outbound authentication certificate.",
  ).nullish(),
  "inboundAuthCertificateSubjectName": z.string().describe(
    "Inbound authentication certificate subject name.",
  ).nullish(),
  "inboundAuthCertificateChain": z.array(z.string()).describe(
    "Inbound authentication certificate public keys.",
  ).nullish(),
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

const VirtualNetworkGatewayConnectionPropertiesFormatInput = z.object({
  "authorizationKey": z.string().describe("The authorizationKey.").nullish(),
  "virtualNetworkGateway1": VirtualNetworkGatewayInput.describe(
    "The reference to virtual network gateway resource.",
  ),
  "virtualNetworkGateway2": VirtualNetworkGatewayInput.describe(
    "The reference to virtual network gateway resource.",
  ).nullish(),
  "localNetworkGateway2": LocalNetworkGatewayInput.describe(
    "The reference to local network gateway resource.",
  ).nullish(),
  "ingressNatRules": z.array(SubResourceInput).describe(
    "List of ingress NatRules.",
  ).nullish(),
  "egressNatRules": z.array(SubResourceInput).describe(
    "List of egress NatRules.",
  ).nullish(),
  "connectionType": z.string().describe(
    "Gateway connection type. Known values: IPsec, Vnet2Vnet, ExpressRoute, VPNClient.",
  ),
  "connectionProtocol": z.string().describe(
    "Connection protocol used for this connection. Known values: IKEv2, IKEv1.",
  ).nullish(),
  "routingWeight": z.number().int().describe("The routing weight.").nullish(),
  "dpdTimeoutSeconds": z.number().int().describe(
    "The dead peer detection timeout of this connection in seconds.",
  ).nullish(),
  "connectionMode": z.string().describe(
    "The connection mode for this connection. Known values: Default, ResponderOnly, InitiatorOnly.",
  ).nullish(),
  "tunnelProperties": z.array(
    VirtualNetworkGatewayConnectionTunnelPropertiesInput,
  ).describe("Tunnel properties for virtual network gateway connection")
    .nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe(
    "The IPSec shared key.",
  ).nullish(),
  "peer": SubResourceInput.describe("The reference to peerings resource.")
    .nullish(),
  "enableBgp": z.boolean().describe("EnableBgp flag.").nullish(),
  "gatewayCustomBgpIpAddresses": z.array(
    GatewayCustomBgpIpAddressIpConfigurationInput,
  ).describe(
    "GatewayCustomBgpIpAddresses to be used for virtual network gateway Connection.",
  ).nullish(),
  "useLocalAzureIpAddress": z.boolean().describe(
    "Use private local Azure IP for the connection.",
  ).nullish(),
  "usePolicyBasedTrafficSelectors": z.boolean().describe(
    "Enable policy-based traffic selectors.",
  ).nullish(),
  "ipsecPolicies": z.array(IpsecPolicyInput).describe(
    "The IPSec Policies to be considered by this connection.",
  ).nullish(),
  "trafficSelectorPolicies": z.array(TrafficSelectorPolicyInput).describe(
    "The Traffic Selector Policies to be considered by this connection.",
  ).nullish(),
  "expressRouteGatewayBypass": z.boolean().describe(
    "Bypass ExpressRoute Gateway for data forwarding.",
  ).nullish(),
  "enablePrivateLinkFastPath": z.boolean().describe(
    "Bypass the ExpressRoute gateway when accessing private-links. ExpressRoute FastPath (expressRouteGatewayBypass) must be enabled.",
  ).nullish(),
  "authenticationType": z.string().describe(
    "Gateway connection authentication type. Known values: PSK, Certificate.",
  ).nullish(),
  "certificateAuthentication": CertificateAuthenticationInput.describe(
    "Certificate Authentication information for a certificate based authentication connection.",
  ).nullish(),
  "routingConfiguration": RoutingConfigurationInput.describe(
    "The routing configuration indicating the associated and propagated route tables for this connection.",
  ).nullish(),
});

const VirtualNetworkGatewayAutoScaleBoundsCreate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const VirtualNetworkGatewayAutoScaleConfigurationCreate: z.ZodType = z.object({
  "bounds": VirtualNetworkGatewayAutoScaleBoundsCreate.nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VirtualNetworkGatewayIPConfigurationPropertiesFormatCreate: z.ZodType = z
  .object({
    "privateIPAllocationMethod": z.string().nullish(),
    "subnet": SubResourceCreate.nullish(),
    "publicIPAddress": SubResourceCreate.nullish(),
  });

const VirtualNetworkGatewayIPConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": VirtualNetworkGatewayIPConfigurationPropertiesFormatCreate
    .nullish(),
  "name": z.string().nullish(),
});

const VirtualNetworkGatewayMigrationStatusCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "phase": z.string().nullish(),
  "errorMessage": z.string().nullish(),
});

const VirtualNetworkGatewaySkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const IpamPoolPrefixAllocationPoolCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpamPoolPrefixAllocationCreate: z.ZodType = z.object({
  "pool": IpamPoolPrefixAllocationPoolCreate.nullish(),
  "numberOfIpAddresses": z.string().nullish(),
});

const AddressSpaceCreate: z.ZodType = z.object({
  "addressPrefixes": z.array(z.string()).nullish(),
  "ipamPoolPrefixAllocations": z.array(IpamPoolPrefixAllocationCreate)
    .nullish(),
});

const VpnClientRootCertificatePropertiesFormatCreate: z.ZodType = z.object({
  "publicCertData": z.string().nullish(),
});

const VpnClientRootCertificateCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": VpnClientRootCertificatePropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
});

const VpnClientRevokedCertificatePropertiesFormatCreate: z.ZodType = z.object({
  "thumbprint": z.string().nullish(),
});

const VpnClientRevokedCertificateCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": VpnClientRevokedCertificatePropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
});

const IpsecPolicyCreate: z.ZodType = z.object({
  "saLifeTimeSeconds": z.number().int().nullish(),
  "saDataSizeKilobytes": z.number().int().nullish(),
  "ipsecEncryption": z.string().nullish(),
  "ipsecIntegrity": z.string().nullish(),
  "ikeEncryption": z.string().nullish(),
  "ikeIntegrity": z.string().nullish(),
  "dhGroup": z.string().nullish(),
  "pfsGroup": z.string().nullish(),
});

const RadiusServerCreate: z.ZodType = z.object({
  "radiusServerAddress": z.string().nullish(),
  "radiusServerScore": z.number().int().nullish(),
  "radiusServerSecret": z.string().nullish(),
});

const VngClientConnectionConfigurationPropertiesCreate: z.ZodType = z.object({
  "vpnClientAddressPool": AddressSpaceCreate.nullish(),
  "virtualNetworkGatewayPolicyGroups": z.array(SubResourceCreate).nullish(),
});

const VngClientConnectionConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": VngClientConnectionConfigurationPropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const VpnClientConfigurationCreate: z.ZodType = z.object({
  "vpnClientAddressPool": AddressSpaceCreate.nullish(),
  "vpnClientRootCertificates": z.array(VpnClientRootCertificateCreate)
    .nullish(),
  "vpnClientRevokedCertificates": z.array(VpnClientRevokedCertificateCreate)
    .nullish(),
  "vpnClientProtocols": z.array(z.string()).nullish(),
  "vpnAuthenticationTypes": z.array(z.string()).nullish(),
  "vpnClientIpsecPolicies": z.array(IpsecPolicyCreate).nullish(),
  "radiusServerAddress": z.string().nullish(),
  "radiusServerSecret": z.string().nullish(),
  "radiusServers": z.array(RadiusServerCreate).nullish(),
  "aadTenant": z.string().nullish(),
  "aadAudience": z.string().nullish(),
  "aadIssuer": z.string().nullish(),
  "vngClientConnectionConfigurations": z.array(
    VngClientConnectionConfigurationCreate,
  ).nullish(),
});

const VirtualNetworkGatewayPolicyGroupMemberCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "attributeType": z.string().nullish(),
  "attributeValue": z.string().nullish(),
});

const VirtualNetworkGatewayPolicyGroupPropertiesCreate: z.ZodType = z.object({
  "isDefault": z.boolean().nullish(),
  "priority": z.number().int().nullish(),
  "policyMembers": z.array(VirtualNetworkGatewayPolicyGroupMemberCreate)
    .nullish(),
});

const VirtualNetworkGatewayPolicyGroupCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": VirtualNetworkGatewayPolicyGroupPropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const IPConfigurationBgpPeeringAddressCreate: z.ZodType = z.object({
  "ipconfigurationId": z.string().nullish(),
  "customBgpIpAddresses": z.array(z.string()).nullish(),
});

const BgpSettingsCreate: z.ZodType = z.object({
  "asn": z.number().int().nullish(),
  "bgpPeeringAddress": z.string().nullish(),
  "peerWeight": z.number().int().nullish(),
  "bgpPeeringAddresses": z.array(IPConfigurationBgpPeeringAddressCreate)
    .nullish(),
});

const VpnNatRuleMappingCreate: z.ZodType = z.object({
  "addressSpace": z.string().nullish(),
  "portRange": z.string().nullish(),
});

const VirtualNetworkGatewayNatRulePropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "mode": z.string().nullish(),
  "internalMappings": z.array(VpnNatRuleMappingCreate).nullish(),
  "externalMappings": z.array(VpnNatRuleMappingCreate).nullish(),
  "ipConfigurationId": z.string().nullish(),
});

const VirtualNetworkGatewayNatRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": VirtualNetworkGatewayNatRulePropertiesCreate.nullish(),
});

const VirtualNetworkGatewayPropertiesFormatCreate: z.ZodType = z.object({
  "autoScaleConfiguration": VirtualNetworkGatewayAutoScaleConfigurationCreate
    .nullish(),
  "ipConfigurations": z.array(VirtualNetworkGatewayIPConfigurationCreate)
    .nullish(),
  "gatewayType": z.string().nullish(),
  "vpnType": z.string().nullish(),
  "vpnGatewayGeneration": z.string().nullish(),
  "enableBgp": z.boolean().nullish(),
  "enablePrivateIpAddress": z.boolean().nullish(),
  "virtualNetworkGatewayMigrationStatus":
    VirtualNetworkGatewayMigrationStatusCreate.nullish(),
  "activeActive": z.boolean().nullish(),
  "enableHighBandwidthVpnGateway": z.boolean().nullish(),
  "disableIPSecReplayProtection": z.boolean().nullish(),
  "gatewayDefaultSite": SubResourceCreate.nullish(),
  "sku": VirtualNetworkGatewaySkuCreate.nullish(),
  "vpnClientConfiguration": VpnClientConfigurationCreate.nullish(),
  "virtualNetworkGatewayPolicyGroups": z.array(
    VirtualNetworkGatewayPolicyGroupCreate,
  ).nullish(),
  "bgpSettings": BgpSettingsCreate.nullish(),
  "customRoutes": AddressSpaceCreate.nullish(),
  "enableDnsForwarding": z.boolean().nullish(),
  "vNetExtendedLocationResourceId": z.string().nullish(),
  "natRules": z.array(VirtualNetworkGatewayNatRuleCreate).nullish(),
  "enableBgpRouteTranslationForNat": z.boolean().nullish(),
  "allowVirtualWanTraffic": z.boolean().nullish(),
  "allowRemoteVnetTraffic": z.boolean().nullish(),
  "adminState": z.string().nullish(),
  "resiliencyModel": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate:
  z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate
      .nullable(),
  ).nullish(),
});

const VirtualNetworkGatewayCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": VirtualNetworkGatewayPropertiesFormatCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const LocalNetworkGatewayPropertiesFormatCreate: z.ZodType = z.object({
  "localNetworkAddressSpace": AddressSpaceCreate.nullish(),
  "gatewayIpAddress": z.string().nullish(),
  "fqdn": z.string().nullish(),
  "bgpSettings": BgpSettingsCreate.nullish(),
});

const LocalNetworkGatewayCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": LocalNetworkGatewayPropertiesFormatCreate.nullish(),
});

const VirtualNetworkGatewayConnectionTunnelPropertiesCreate: z.ZodType = z
  .object({
    "tunnelIpAddress": z.string().nullish(),
    "bgpPeeringAddress": z.string().nullish(),
  });

const GatewayCustomBgpIpAddressIpConfigurationCreate: z.ZodType = z.object({
  "ipConfigurationId": z.string().nullish(),
  "customBgpIpAddress": z.string().nullish(),
});

const TrafficSelectorPolicyCreate: z.ZodType = z.object({
  "localAddressRanges": z.array(z.string()).nullish(),
  "remoteAddressRanges": z.array(z.string()).nullish(),
});

const CertificateAuthenticationCreate: z.ZodType = z.object({
  "outboundAuthCertificate": z.string().nullish(),
  "inboundAuthCertificateSubjectName": z.string().nullish(),
  "inboundAuthCertificateChain": z.array(z.string()).nullish(),
});

const PropagatedRouteTableCreate: z.ZodType = z.object({
  "labels": z.array(z.string()).nullish(),
  "ids": z.array(SubResourceCreate).nullish(),
});

const StaticRoutesConfigCreate: z.ZodType = z.object({
  "propagateStaticRoutes": z.boolean().nullish(),
  "vnetLocalRouteOverrideCriteria": z.string().nullish(),
});

const StaticRouteCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "addressPrefixes": z.array(z.string()).nullish(),
  "nextHopIpAddress": z.string().nullish(),
});

const VnetRouteCreate: z.ZodType = z.object({
  "staticRoutesConfig": StaticRoutesConfigCreate.nullish(),
  "staticRoutes": z.array(StaticRouteCreate).nullish(),
});

const RoutingConfigurationCreate: z.ZodType = z.object({
  "associatedRouteTable": SubResourceCreate.nullish(),
  "propagatedRouteTables": PropagatedRouteTableCreate.nullish(),
  "vnetRoutes": VnetRouteCreate.nullish(),
  "inboundRouteMap": SubResourceCreate.nullish(),
  "outboundRouteMap": SubResourceCreate.nullish(),
});

const VirtualNetworkGatewayConnectionPropertiesFormatCreate: z.ZodType = z
  .object({
    "authorizationKey": z.string().nullish(),
    "virtualNetworkGateway1": VirtualNetworkGatewayCreate.nullish(),
    "virtualNetworkGateway2": VirtualNetworkGatewayCreate.nullish(),
    "localNetworkGateway2": LocalNetworkGatewayCreate.nullish(),
    "ingressNatRules": z.array(SubResourceCreate).nullish(),
    "egressNatRules": z.array(SubResourceCreate).nullish(),
    "connectionType": z.string().nullish(),
    "connectionProtocol": z.string().nullish(),
    "routingWeight": z.number().int().nullish(),
    "dpdTimeoutSeconds": z.number().int().nullish(),
    "connectionMode": z.string().nullish(),
    "tunnelProperties": z.array(
      VirtualNetworkGatewayConnectionTunnelPropertiesCreate,
    ).nullish(),
    "sharedKey": z.string().nullish(),
    "peer": SubResourceCreate.nullish(),
    "enableBgp": z.boolean().nullish(),
    "gatewayCustomBgpIpAddresses": z.array(
      GatewayCustomBgpIpAddressIpConfigurationCreate,
    ).nullish(),
    "useLocalAzureIpAddress": z.boolean().nullish(),
    "usePolicyBasedTrafficSelectors": z.boolean().nullish(),
    "ipsecPolicies": z.array(IpsecPolicyCreate).nullish(),
    "trafficSelectorPolicies": z.array(TrafficSelectorPolicyCreate).nullish(),
    "expressRouteGatewayBypass": z.boolean().nullish(),
    "enablePrivateLinkFastPath": z.boolean().nullish(),
    "authenticationType": z.string().nullish(),
    "certificateAuthentication": CertificateAuthenticationCreate.nullish(),
    "routingConfiguration": RoutingConfigurationCreate.nullish(),
  });

const VirtualNetworkGatewayAutoScaleBounds = z.looseObject({
  "min": z.number().int().describe(
    "Minimum scale Units for Autoscale configuration",
  ).nullish(),
  "max": z.number().int().describe(
    "Maximum Scale Units for Autoscale configuration",
  ).nullish(),
});

const VirtualNetworkGatewayAutoScaleConfiguration = z.looseObject({
  "bounds": VirtualNetworkGatewayAutoScaleBounds.describe(
    "The bounds of the autoscale configuration",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const VirtualNetworkGatewayIPConfigurationPropertiesFormat = z.looseObject({
  "privateIPAllocationMethod": z.string().describe(
    "The private IP address allocation method.",
  ).nullish(),
  "subnet": SubResource.describe("The reference to the subnet resource.")
    .nullish(),
  "publicIPAddress": SubResource.describe(
    "The reference to the public IP resource.",
  ).nullish(),
  "privateIPAddress": z.string().describe(
    "Private IP Address for this gateway.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual network gateway IP configuration resource.",
  ).nullish(),
});

const VirtualNetworkGatewayIPConfiguration = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VirtualNetworkGatewayIPConfigurationPropertiesFormat.describe(
    "Properties of the virtual network gateway ip configuration.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const VirtualNetworkGatewayMigrationStatus = z.looseObject({
  "state": z.string().describe(
    "Represent the current state of gateway migration.",
  ).nullish(),
  "phase": z.string().describe(
    "Represent the current migration phase of gateway.",
  ).nullish(),
  "errorMessage": z.string().describe("Error if any occurs during migration.")
    .nullish(),
});

const VirtualNetworkGatewaySku = z.looseObject({
  "name": z.string().describe("Gateway SKU name.").nullish(),
  "tier": z.string().describe("Gateway SKU tier.").nullish(),
  "capacity": z.number().int().describe("The capacity.").nullish(),
});

const IpamPoolPrefixAllocationPool = z.looseObject({
  "id": z.string().describe(
    "Resource id of the associated Azure IpamPool resource.",
  ).nullish(),
});

const IpamPoolPrefixAllocation = z.looseObject({
  "pool": IpamPoolPrefixAllocationPool.nullish(),
  "numberOfIpAddresses": z.string().describe(
    "Number of IP addresses to allocate.",
  ).nullish(),
  "allocatedAddressPrefixes": z.array(z.string()).describe(
    "List of assigned IP address prefixes in the IpamPool of the associated resource.",
  ).nullish(),
});

const AddressSpace = z.looseObject({
  "addressPrefixes": z.array(z.string()).describe(
    "A list of address blocks reserved for this virtual network in CIDR notation.",
  ).nullish(),
  "ipamPoolPrefixAllocations": z.array(IpamPoolPrefixAllocation).describe(
    "A list of IPAM Pools allocating IP address prefixes.",
  ).nullish(),
});

const VpnClientRootCertificatePropertiesFormat = z.looseObject({
  "publicCertData": z.string().describe("The certificate public data.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the VPN client root certificate resource.",
  ).nullish(),
});

const VpnClientRootCertificate = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VpnClientRootCertificatePropertiesFormat.describe(
    "Properties of the vpn client root certificate.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const VpnClientRevokedCertificatePropertiesFormat = z.looseObject({
  "thumbprint": z.string().describe(
    "The revoked VPN client certificate thumbprint.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the VPN client revoked certificate resource.",
  ).nullish(),
});

const VpnClientRevokedCertificate = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VpnClientRevokedCertificatePropertiesFormat.describe(
    "Properties of the vpn client revoked certificate.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const IpsecPolicy = z.looseObject({
  "saLifeTimeSeconds": z.number().int().describe(
    "The IPSec Security Association (also called Quick Mode or Phase 2 SA) lifetime in seconds for a site to site VPN tunnel.",
  ).nullish(),
  "saDataSizeKilobytes": z.number().int().describe(
    "The IPSec Security Association (also called Quick Mode or Phase 2 SA) payload size in KB for a site to site VPN tunnel.",
  ).nullish(),
  "ipsecEncryption": z.string().describe(
    "The IPSec encryption algorithm (IKE phase 1).",
  ).nullish(),
  "ipsecIntegrity": z.string().describe(
    "The IPSec integrity algorithm (IKE phase 1).",
  ).nullish(),
  "ikeEncryption": z.string().describe(
    "The IKE encryption algorithm (IKE phase 2).",
  ).nullish(),
  "ikeIntegrity": z.string().describe(
    "The IKE integrity algorithm (IKE phase 2).",
  ).nullish(),
  "dhGroup": z.string().describe(
    "The DH Group used in IKE Phase 1 for initial SA.",
  ).nullish(),
  "pfsGroup": z.string().describe(
    "The Pfs Group used in IKE Phase 2 for new child SA.",
  ).nullish(),
});

const RadiusServer = z.looseObject({
  "radiusServerAddress": z.string().describe(
    "The address of this radius server.",
  ).nullish(),
  "radiusServerScore": z.number().int().describe(
    "The initial score assigned to this radius server.",
  ).nullish(),
  "radiusServerSecret": z.string().meta({ sensitive: true }).describe(
    "The secret used for this radius server. We will no longer return radiusServerSecret in VirtualNetworkGateway Create/Update/Get/List/UpdateTags APIs response. Please use VirtualNetworkGateway ListRadiusSecrets API to fetch radius server secrets.",
  ).nullish(),
});

const VngClientConnectionConfigurationProperties = z.looseObject({
  "vpnClientAddressPool": AddressSpace.describe(
    "The reference to the address space resource which represents Address space for P2S VpnClient.",
  ).nullish(),
  "virtualNetworkGatewayPolicyGroups": z.array(SubResource).describe(
    "List of references to virtualNetworkGatewayPolicyGroups",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the VngClientConnectionConfiguration resource.",
  ).nullish(),
});

const VngClientConnectionConfiguration = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VngClientConnectionConfigurationProperties.describe(
    "Properties of the vpn client root certificate.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const VpnClientConfiguration = z.looseObject({
  "vpnClientAddressPool": AddressSpace.describe(
    "The reference to the address space resource which represents Address space for P2S VpnClient.",
  ).nullish(),
  "vpnClientRootCertificates": z.array(VpnClientRootCertificate).describe(
    "VpnClientRootCertificate for virtual network gateway.",
  ).nullish(),
  "vpnClientRevokedCertificates": z.array(VpnClientRevokedCertificate).describe(
    "VpnClientRevokedCertificate for Virtual network gateway.",
  ).nullish(),
  "vpnClientProtocols": z.array(z.string()).describe(
    "VpnClientProtocols for Virtual network gateway.",
  ).nullish(),
  "vpnAuthenticationTypes": z.array(z.string()).describe(
    "VPN authentication types for the virtual network gateway..",
  ).nullish(),
  "vpnClientIpsecPolicies": z.array(IpsecPolicy).describe(
    "VpnClientIpsecPolicies for virtual network gateway P2S client.",
  ).nullish(),
  "radiusServerAddress": z.string().describe(
    "The radius server address property of the VirtualNetworkGateway resource for vpn client connection.",
  ).nullish(),
  "radiusServerSecret": z.string().meta({ sensitive: true }).describe(
    "The radius secret property of the VirtualNetworkGateway resource for vpn client connection. We will no longer return radiusServerSecret in VirtualNetworkGateway Create/Update/Get/List/UpdateTags APIs response. Please use VirtualNetworkGateway ListRadiusSecrets API to fetch radius server secrets.",
  ).nullish(),
  "radiusServers": z.array(RadiusServer).describe(
    "The radiusServers property for multiple radius server configuration.",
  ).nullish(),
  "aadTenant": z.string().describe(
    "The AADTenant property of the VirtualNetworkGateway resource for vpn client connection used for AAD authentication.",
  ).nullish(),
  "aadAudience": z.string().describe(
    "The AADAudience property of the VirtualNetworkGateway resource for vpn client connection used for AAD authentication.",
  ).nullish(),
  "aadIssuer": z.string().describe(
    "The AADIssuer property of the VirtualNetworkGateway resource for vpn client connection used for AAD authentication.",
  ).nullish(),
  "vngClientConnectionConfigurations": z.array(VngClientConnectionConfiguration)
    .describe(
      "per ip address pool connection policy for virtual network gateway P2S client.",
    ).nullish(),
});

const VirtualNetworkGatewayPolicyGroupMember = z.looseObject({
  "name": z.string().describe(
    "Name of the VirtualNetworkGatewayPolicyGroupMember.",
  ).nullish(),
  "attributeType": z.string().describe("The Vpn Policy member attribute type.")
    .nullish(),
  "attributeValue": z.string().describe(
    "The value of Attribute used for this VirtualNetworkGatewayPolicyGroupMember.",
  ).nullish(),
});

const VirtualNetworkGatewayPolicyGroupProperties = z.looseObject({
  "isDefault": z.boolean().describe(
    "Shows if this is a Default VirtualNetworkGatewayPolicyGroup or not.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority for VirtualNetworkGatewayPolicyGroup.",
  ).nullish(),
  "policyMembers": z.array(VirtualNetworkGatewayPolicyGroupMember).describe(
    "Multiple PolicyMembers for VirtualNetworkGatewayPolicyGroup.",
  ).nullish(),
  "vngClientConnectionConfigurations": z.array(SubResource).describe(
    "List of references to vngClientConnectionConfigurations.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the VirtualNetworkGatewayPolicyGroup resource.",
  ).nullish(),
});

const VirtualNetworkGatewayPolicyGroup = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VirtualNetworkGatewayPolicyGroupProperties.describe(
    "Properties of tVirtualNetworkGatewayPolicyGroup.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const IPConfigurationBgpPeeringAddress = z.looseObject({
  "ipconfigurationId": z.string().describe(
    "The ID of IP configuration which belongs to gateway.",
  ).nullish(),
  "defaultBgpIpAddresses": z.array(z.string()).describe(
    "The list of default BGP peering addresses which belong to IP configuration.",
  ).nullish(),
  "customBgpIpAddresses": z.array(z.string()).describe(
    "The list of custom BGP peering addresses which belong to IP configuration.",
  ).nullish(),
  "tunnelIpAddresses": z.array(z.string()).describe(
    "The list of tunnel public IP addresses which belong to IP configuration.",
  ).nullish(),
});

const BgpSettings = z.looseObject({
  "asn": z.number().int().describe("The BGP speaker's ASN.").nullish(),
  "bgpPeeringAddress": z.string().describe(
    "The BGP peering address and BGP identifier of this BGP speaker.",
  ).nullish(),
  "peerWeight": z.number().int().describe(
    "The weight added to routes learned from this BGP speaker.",
  ).nullish(),
  "bgpPeeringAddresses": z.array(IPConfigurationBgpPeeringAddress).describe(
    "BGP peering address with IP configuration ID for virtual network gateway.",
  ).nullish(),
});

const VpnNatRuleMapping = z.looseObject({
  "addressSpace": z.string().describe("Address space for Vpn NatRule mapping.")
    .nullish(),
  "portRange": z.string().describe("Port range for Vpn NatRule mapping.")
    .nullish(),
});

const VirtualNetworkGatewayNatRuleProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the NAT Rule resource.",
  ).nullish(),
  "type": z.string().describe("The type of NAT rule for VPN NAT.").nullish(),
  "mode": z.string().describe("The Source NAT direction of a VPN NAT.")
    .nullish(),
  "internalMappings": z.array(VpnNatRuleMapping).describe(
    "The private IP address internal mapping for NAT.",
  ).nullish(),
  "externalMappings": z.array(VpnNatRuleMapping).describe(
    "The private IP address external mapping for NAT.",
  ).nullish(),
  "ipConfigurationId": z.string().describe(
    "The IP Configuration ID this NAT rule applies to.",
  ).nullish(),
});

const VirtualNetworkGatewayNatRule = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": VirtualNetworkGatewayNatRuleProperties.describe(
    "Properties of the Virtual Network Gateway NAT rule.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const VirtualNetworkGatewayPropertiesFormat = z.looseObject({
  "autoScaleConfiguration": VirtualNetworkGatewayAutoScaleConfiguration
    .describe("Autoscale configuration for virutal network gateway").nullish(),
  "ipConfigurations": z.array(VirtualNetworkGatewayIPConfiguration).describe(
    "IP configurations for virtual network gateway.",
  ).nullish(),
  "gatewayType": z.string().describe(
    "The type of this virtual network gateway.",
  ).nullish(),
  "vpnType": z.string().describe("The type of this virtual network gateway.")
    .nullish(),
  "vpnGatewayGeneration": z.string().describe(
    "The generation for this VirtualNetworkGateway. Must be None if gatewayType is not VPN.",
  ).nullish(),
  "enableBgp": z.boolean().describe(
    "Whether BGP is enabled for this virtual network gateway or not.",
  ).nullish(),
  "enablePrivateIpAddress": z.boolean().describe(
    "Whether private IP needs to be enabled on this gateway for connections or not.",
  ).nullish(),
  "virtualNetworkGatewayMigrationStatus": VirtualNetworkGatewayMigrationStatus
    .describe(
      "The reference to the VirtualNetworkGatewayMigrationStatus which represents the status of migration.",
    ).nullish(),
  "activeActive": z.boolean().describe("ActiveActive flag.").nullish(),
  "enableHighBandwidthVpnGateway": z.boolean().describe(
    "To enable Advanced Connectivity feature for VPN gateway",
  ).nullish(),
  "disableIPSecReplayProtection": z.boolean().describe(
    "disableIPSecReplayProtection flag.",
  ).nullish(),
  "gatewayDefaultSite": SubResource.describe(
    "The reference to the LocalNetworkGateway resource which represents local network site having default routes. Assign Null value in case of removing existing default site setting.",
  ).nullish(),
  "sku": VirtualNetworkGatewaySku.describe(
    "The reference to the VirtualNetworkGatewaySku resource which represents the SKU selected for Virtual network gateway.",
  ).nullish(),
  "vpnClientConfiguration": VpnClientConfiguration.describe(
    "The reference to the VpnClientConfiguration resource which represents the P2S VpnClient configurations.",
  ).nullish(),
  "virtualNetworkGatewayPolicyGroups": z.array(VirtualNetworkGatewayPolicyGroup)
    .describe(
      "The reference to the VirtualNetworkGatewayPolicyGroup resource which represents the available VirtualNetworkGatewayPolicyGroup for the gateway.",
    ).nullish(),
  "bgpSettings": BgpSettings.describe(
    "Virtual network gateway's BGP speaker settings.",
  ).nullish(),
  "customRoutes": AddressSpace.describe(
    "The reference to the address space resource which represents the custom routes address space specified by the customer for virtual network gateway and VpnClient.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the virtual network gateway resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual network gateway resource.",
  ).nullish(),
  "enableDnsForwarding": z.boolean().describe(
    "Whether dns forwarding is enabled or not.",
  ).nullish(),
  "inboundDnsForwardingEndpoint": z.string().describe(
    "The IP address allocated by the gateway to which dns requests can be sent.",
  ).nullish(),
  "vNetExtendedLocationResourceId": z.string().describe(
    "Customer vnet resource id. VirtualNetworkGateway of type local gateway is associated with the customer vnet.",
  ).nullish(),
  "natRules": z.array(VirtualNetworkGatewayNatRule).describe(
    "NatRules for virtual network gateway.",
  ).nullish(),
  "enableBgpRouteTranslationForNat": z.boolean().describe(
    "EnableBgpRouteTranslationForNat flag.",
  ).nullish(),
  "allowVirtualWanTraffic": z.boolean().describe(
    "Configures this gateway to accept traffic from remote Virtual WAN networks.",
  ).nullish(),
  "allowRemoteVnetTraffic": z.boolean().describe(
    "Configure this gateway to accept traffic from other Azure Virtual Networks. This configuration does not support connectivity to Azure Virtual WAN.",
  ).nullish(),
  "adminState": z.string().describe(
    "Property to indicate if the Express Route Gateway serves traffic when there are multiple Express Route Gateways in the vnet",
  ).nullish(),
  "resiliencyModel": z.string().describe(
    "Property to indicate if the Express Route Gateway has resiliency model of MultiHomed or SingleHomed",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties =
  z.looseObject({
    "principalId": z.string().describe(
      "The principal id of user assigned identity.",
    ).nullish(),
    "clientId": z.string().describe("The client id of user assigned identity.")
      .nullish(),
  });

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties
      .nullable(),
  ).describe(
    "The list of user identities associated with resource. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const VirtualNetworkGateway = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the virtual network gateway.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VirtualNetworkGatewayPropertiesFormat.describe(
    "Properties of the virtual network gateway.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of type local virtual network gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The identity of the virtual network gateway, if configured.",
  ).nullish(),
});

const LocalNetworkGatewayPropertiesFormat = z.looseObject({
  "localNetworkAddressSpace": AddressSpace.describe(
    "Local network site address space.",
  ).nullish(),
  "gatewayIpAddress": z.string().describe(
    "IP address of local network gateway.",
  ).nullish(),
  "fqdn": z.string().describe("FQDN of local network gateway.").nullish(),
  "bgpSettings": BgpSettings.describe(
    "Local network gateway's BGP speaker settings.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the local network gateway resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the local network gateway resource.",
  ).nullish(),
});

const LocalNetworkGateway = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the local network gateway.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": LocalNetworkGatewayPropertiesFormat.describe(
    "Properties of the local network gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const VirtualNetworkGatewayConnectionTunnelProperties = z.looseObject({
  "tunnelIpAddress": z.string().describe("Tunnel remote IP address").nullish(),
  "bgpPeeringAddress": z.string().describe("Tunnel BGP peering address")
    .nullish(),
});

const TunnelConnectionHealth = z.looseObject({
  "tunnel": z.string().describe("Tunnel name.").nullish(),
  "connectionStatus": z.string().describe(
    "Virtual Network Gateway connection status.",
  ).nullish(),
  "ingressBytesTransferred": z.number().int().describe(
    "The Ingress Bytes Transferred in this connection.",
  ).nullish(),
  "egressBytesTransferred": z.number().int().describe(
    "The Egress Bytes Transferred in this connection.",
  ).nullish(),
  "lastConnectionEstablishedUtcTime": z.string().describe(
    "The time at which connection was established in Utc format.",
  ).nullish(),
});

const GatewayCustomBgpIpAddressIpConfiguration = z.looseObject({
  "ipConfigurationId": z.string().describe(
    "The IpconfigurationId of ipconfiguration which belongs to gateway.",
  ).nullish(),
  "customBgpIpAddress": z.string().describe(
    "The custom BgpPeeringAddress which belongs to IpconfigurationId.",
  ).nullish(),
});

const TrafficSelectorPolicy = z.looseObject({
  "localAddressRanges": z.array(z.string()).describe(
    "A collection of local address spaces in CIDR format.",
  ).nullish(),
  "remoteAddressRanges": z.array(z.string()).describe(
    "A collection of remote address spaces in CIDR format.",
  ).nullish(),
});

const CertificateAuthentication = z.looseObject({
  "outboundAuthCertificate": z.string().describe(
    "Keyvault secret ID for outbound authentication certificate.",
  ).nullish(),
  "inboundAuthCertificateSubjectName": z.string().describe(
    "Inbound authentication certificate subject name.",
  ).nullish(),
  "inboundAuthCertificateChain": z.array(z.string()).describe(
    "Inbound authentication certificate public keys.",
  ).nullish(),
});

const PropagatedRouteTable = z.looseObject({
  "labels": z.array(z.string()).describe("The list of labels.").nullish(),
  "ids": z.array(SubResource).describe(
    "The list of resource ids of all the RouteTables.",
  ).nullish(),
});

const StaticRoutesConfig = z.looseObject({
  "propagateStaticRoutes": z.boolean().describe(
    "Boolean indicating whether static routes on this connection are automatically propagate to route tables which this connection propagates to.",
  ).nullish(),
  "vnetLocalRouteOverrideCriteria": z.string().describe(
    "Parameter determining whether NVA in spoke vnet is bypassed for traffic with destination in spoke.",
  ).nullish(),
});

const StaticRoute = z.looseObject({
  "name": z.string().describe(
    "The name of the StaticRoute that is unique within a VnetRoute.",
  ).nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of all address prefixes.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe("The ip address of the next hop.")
    .nullish(),
});

const VnetRoute = z.looseObject({
  "staticRoutesConfig": StaticRoutesConfig.describe(
    "Configuration for static routes on this HubVnetConnection.",
  ).nullish(),
  "staticRoutes": z.array(StaticRoute).describe("List of all Static Routes.")
    .nullish(),
  "bgpConnections": z.array(SubResource).describe(
    "The list of references to HubBgpConnection objects.",
  ).nullish(),
});

const RoutingConfiguration = z.looseObject({
  "associatedRouteTable": SubResource.describe(
    "The resource id RouteTable associated with this RoutingConfiguration.",
  ).nullish(),
  "propagatedRouteTables": PropagatedRouteTable.describe(
    "The list of RouteTables to advertise the routes to.",
  ).nullish(),
  "vnetRoutes": VnetRoute.describe(
    "List of routes that control routing from VirtualHub into a virtual network connection.",
  ).nullish(),
  "inboundRouteMap": SubResource.describe(
    "The resource id of the RouteMap associated with this RoutingConfiguration for inbound learned routes.",
  ).nullish(),
  "outboundRouteMap": SubResource.describe(
    "The resource id of theRouteMap associated with this RoutingConfiguration for outbound advertised routes.",
  ).nullish(),
});

const VirtualNetworkGatewayConnectionPropertiesFormat = z.looseObject({
  "authorizationKey": z.string().describe("The authorizationKey.").nullish(),
  "virtualNetworkGateway1": VirtualNetworkGateway.describe(
    "The reference to virtual network gateway resource.",
  ).nullish(),
  "virtualNetworkGateway2": VirtualNetworkGateway.describe(
    "The reference to virtual network gateway resource.",
  ).nullish(),
  "localNetworkGateway2": LocalNetworkGateway.describe(
    "The reference to local network gateway resource.",
  ).nullish(),
  "ingressNatRules": z.array(SubResource).describe("List of ingress NatRules.")
    .nullish(),
  "egressNatRules": z.array(SubResource).describe("List of egress NatRules.")
    .nullish(),
  "connectionType": z.string().describe("Gateway connection type.").nullish(),
  "connectionProtocol": z.string().describe(
    "Connection protocol used for this connection.",
  ).nullish(),
  "routingWeight": z.number().int().describe("The routing weight.").nullish(),
  "dpdTimeoutSeconds": z.number().int().describe(
    "The dead peer detection timeout of this connection in seconds.",
  ).nullish(),
  "connectionMode": z.string().describe(
    "The connection mode for this connection.",
  ).nullish(),
  "tunnelProperties": z.array(VirtualNetworkGatewayConnectionTunnelProperties)
    .describe("Tunnel properties for virtual network gateway connection")
    .nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe(
    "The IPSec shared key.",
  ).nullish(),
  "connectionStatus": z.string().describe(
    "Virtual Network Gateway connection status.",
  ).nullish(),
  "tunnelConnectionStatus": z.array(TunnelConnectionHealth).describe(
    "Collection of all tunnels' connection health status.",
  ).nullish(),
  "egressBytesTransferred": z.number().int().describe(
    "The egress bytes transferred in this connection.",
  ).nullish(),
  "ingressBytesTransferred": z.number().int().describe(
    "The ingress bytes transferred in this connection.",
  ).nullish(),
  "peer": SubResource.describe("The reference to peerings resource.").nullish(),
  "enableBgp": z.boolean().describe("EnableBgp flag.").nullish(),
  "gatewayCustomBgpIpAddresses": z.array(
    GatewayCustomBgpIpAddressIpConfiguration,
  ).describe(
    "GatewayCustomBgpIpAddresses to be used for virtual network gateway Connection.",
  ).nullish(),
  "useLocalAzureIpAddress": z.boolean().describe(
    "Use private local Azure IP for the connection.",
  ).nullish(),
  "usePolicyBasedTrafficSelectors": z.boolean().describe(
    "Enable policy-based traffic selectors.",
  ).nullish(),
  "ipsecPolicies": z.array(IpsecPolicy).describe(
    "The IPSec Policies to be considered by this connection.",
  ).nullish(),
  "trafficSelectorPolicies": z.array(TrafficSelectorPolicy).describe(
    "The Traffic Selector Policies to be considered by this connection.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the virtual network gateway connection resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual network gateway connection resource.",
  ).nullish(),
  "expressRouteGatewayBypass": z.boolean().describe(
    "Bypass ExpressRoute Gateway for data forwarding.",
  ).nullish(),
  "enablePrivateLinkFastPath": z.boolean().describe(
    "Bypass the ExpressRoute gateway when accessing private-links. ExpressRoute FastPath (expressRouteGatewayBypass) must be enabled.",
  ).nullish(),
  "authenticationType": z.string().describe(
    "Gateway connection authentication type.",
  ).nullish(),
  "certificateAuthentication": CertificateAuthentication.describe(
    "Certificate Authentication information for a certificate based authentication connection.",
  ).nullish(),
  "routingConfiguration": RoutingConfiguration.describe(
    "The routing configuration indicating the associated and propagated route tables for this connection.",
  ).nullish(),
});

const VirtualNetworkGatewayConnection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the virtual network gateway connection.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VirtualNetworkGatewayConnectionPropertiesFormat.describe(
    "Properties of the virtual network gateway connection.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": VirtualNetworkGatewayConnectionPropertiesFormatCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
    "Name of the connection (path parameter virtualNetworkGatewayConnectionName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VirtualNetworkGatewayConnectionPropertiesFormatInput.describe(
    "Properties of the virtual network gateway connection.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/connections. Registered at `@swamp/azure/network/connection`. */
export const model = {
  type: "@swamp/azure/network/connection",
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
      description: "Microsoft.Network/connections as last read from Azure",
      schema: VirtualNetworkGatewayConnection,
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
      description: "A connection found by list, named from its ARM ID",
      schema: VirtualNetworkGatewayConnection,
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
        "Create the connection, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified virtual network gateway connection by resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a virtual network gateway connection tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified virtual network Gateway connection.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List connection resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "vpnDeviceConfigurationScript": {
      description:
        "Gets a xml format representation for vpn device configuration script.",
      arguments: z.object({
        "vendor": z.string().describe("The vendor for the vpn device.")
          .nullish(),
        "deviceFamily": z.string().describe(
          "The device family for the vpn device.",
        ).nullish(),
        "firmwareVersion": z.string().describe(
          "The firmware version for the vpn device.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["vpnDeviceConfigurationScript"],
          "vpnDeviceConfigurationScript",
          args,
          true,
        ),
    },
    "setSharedKey": {
      description:
        "The Put VirtualNetworkGatewayConnectionSharedKey operation sets the virtual network gateway connection shared key for passed virtual network gateway connection in the specified resource group through Network resource provider.",
      arguments: z.object({
        "idArg": z.string().describe("Resource ID.").nullish(),
        "value": z.string().describe(
          "The virtual network connection shared key value.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setSharedKey"],
          "setSharedKey",
          args,
          true,
          "secretResult",
        ),
    },
    "getSharedKey": {
      description:
        "The Get VirtualNetworkGatewayConnectionSharedKey operation retrieves information about the specified virtual network gateway connection shared key through Network resource provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSharedKey"],
          "getSharedKey",
          args,
          false,
          "secretResult",
        ),
    },
    "resetSharedKey": {
      description:
        "The VirtualNetworkGatewayConnectionResetSharedKey operation resets the virtual network gateway connection shared key for passed virtual network gateway connection in the specified resource group through Network resource provider.",
      arguments: z.object({
        "keyLength": z.number().int().describe(
          "The virtual network connection reset shared key length, should between 1 and 128.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetSharedKey"],
          "resetSharedKey",
          args,
          true,
          "secretResult",
        ),
    },
    "startPacketCapture": {
      description:
        "Starts packet capture on virtual network gateway connection in the specified resource group.",
      arguments: z.object({
        "filterData": z.string().describe("Start Packet capture parameters.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startPacketCapture"],
          "startPacketCapture",
          args,
          true,
        ),
    },
    "stopPacketCapture": {
      description:
        "Stops packet capture on virtual network gateway connection in the specified resource group.",
      arguments: z.object({
        "sasUrl": z.string().meta({ sensitive: true }).describe(
          "SAS url for packet capture on virtual network gateway.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopPacketCapture"],
          "stopPacketCapture",
          args,
          true,
        ),
    },
    "getIkeSas": {
      description:
        "Lists IKE Security Associations for the virtual network gateway connection in the specified resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getIkeSas"],
          "getIkeSas",
          args,
          false,
          "secretResult",
        ),
    },
    "resetConnection": {
      description: "Resets the virtual network gateway connection specified.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetConnection"],
          "resetConnection",
          args,
          true,
        ),
    },
  },
};
