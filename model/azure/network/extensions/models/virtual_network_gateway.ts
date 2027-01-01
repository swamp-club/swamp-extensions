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

// Auto-generated extension model for @swamp/azure/network/virtual-network-gateway
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/virtualNetworkGateways.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways",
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
  "listConnections": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/connections",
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
    ],
  },
  "reset": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/reset",
    "lro": true,
    "query": [
      {
        "arg": "gatewayVip",
        "wire": "gatewayVip",
      },
    ],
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
  "resetVpnClientSharedKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/resetvpnclientsharedkey",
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
      "2018-06-01",
    ],
  },
  "generatevpnclientpackage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/generatevpnclientpackage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "processorArchitecture",
        "wire": "processorArchitecture",
      },
      {
        "arg": "authenticationMethod",
        "wire": "authenticationMethod",
      },
      {
        "arg": "radiusServerAuthCertificate",
        "wire": "radiusServerAuthCertificate",
      },
      {
        "arg": "clientRootCertificates",
        "wire": "clientRootCertificates",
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
    ],
  },
  "generateVpnProfile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/generatevpnprofile",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "processorArchitecture",
        "wire": "processorArchitecture",
      },
      {
        "arg": "authenticationMethod",
        "wire": "authenticationMethod",
      },
      {
        "arg": "radiusServerAuthCertificate",
        "wire": "radiusServerAuthCertificate",
      },
      {
        "arg": "clientRootCertificates",
        "wire": "clientRootCertificates",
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
    ],
  },
  "getVpnProfilePackageUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/getvpnprofilepackageurl",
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
    ],
  },
  "getBgpPeerStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/getBgpPeerStatus",
    "lro": true,
    "query": [
      {
        "arg": "peer",
        "wire": "peer",
      },
    ],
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
    ],
  },
  "supportedVpnDevices": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/supportedvpndevices",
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
    ],
  },
  "listRadiusSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/listRadiusSecrets",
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
    ],
  },
  "getLearnedRoutes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/getLearnedRoutes",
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
    ],
  },
  "getAdvertisedRoutes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/getAdvertisedRoutes",
    "lro": true,
    "query": [
      {
        "arg": "peer",
        "wire": "peer",
      },
    ],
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
    ],
  },
  "getEffectiveRoutes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/getEffectiveRoutes",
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
    ],
  },
  "getResiliencyInformation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/getResiliencyInformation",
    "lro": true,
    "query": [
      {
        "arg": "attemptRefresh",
        "wire": "attemptRefresh",
      },
    ],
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
    ],
  },
  "getRoutesInformation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/getRoutesInformation",
    "lro": true,
    "query": [
      {
        "arg": "attemptRefresh",
        "wire": "attemptRefresh",
      },
    ],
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
    ],
  },
  "setVpnclientIpsecParameters": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/setvpnclientipsecparameters",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "saLifeTimeSeconds",
        "wire": "saLifeTimeSeconds",
      },
      {
        "arg": "saDataSizeKilobytes",
        "wire": "saDataSizeKilobytes",
      },
      {
        "arg": "ipsecEncryption",
        "wire": "ipsecEncryption",
      },
      {
        "arg": "ipsecIntegrity",
        "wire": "ipsecIntegrity",
      },
      {
        "arg": "ikeEncryption",
        "wire": "ikeEncryption",
      },
      {
        "arg": "ikeIntegrity",
        "wire": "ikeIntegrity",
      },
      {
        "arg": "dhGroup",
        "wire": "dhGroup",
      },
      {
        "arg": "pfsGroup",
        "wire": "pfsGroup",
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
    ],
  },
  "getVpnclientIpsecParameters": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/getvpnclientipsecparameters",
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
    ],
  },
  "startPacketCapture": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/startPacketCapture",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/stopPacketCapture",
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
  "getFailoverAllTestDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/getFailoverAllTestsDetails",
    "lro": true,
    "query": [
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "fetchLatest",
        "wire": "fetchLatest",
      },
    ],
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
    ],
  },
  "getFailoverSingleTestDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/getFailoverSingleTestDetails",
    "lro": true,
    "query": [
      {
        "arg": "peeringLocation",
        "wire": "peeringLocation",
      },
      {
        "arg": "failoverTestId",
        "wire": "failoverTestId",
      },
    ],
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
    ],
  },
  "startExpressRouteSiteFailoverSimulation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/startSiteFailoverTest",
    "lro": true,
    "query": [
      {
        "arg": "peeringLocation",
        "wire": "peeringLocation",
      },
    ],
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
    ],
  },
  "stopExpressRouteSiteFailoverSimulation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/stopSiteFailoverTest",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "peeringLocation",
        "wire": "peeringLocation",
      },
      {
        "arg": "wasSimulationSuccessful",
        "wire": "wasSimulationSuccessful",
      },
      {
        "arg": "details",
        "wire": "details",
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
    ],
  },
  "getVpnclientConnectionHealth": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/getVpnClientConnectionHealth",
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
    ],
  },
  "disconnectVirtualNetworkGatewayVpnConnections": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/disconnectVirtualNetworkGatewayVpnConnections",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "vpnConnectionIds",
        "wire": "vpnConnectionIds",
      },
    ],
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
    ],
  },
  "invokePrepareMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/prepareMigration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "migrationType",
        "wire": "migrationType",
      },
      {
        "arg": "resourceUrl",
        "wire": "resourceUrl",
      },
    ],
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
    ],
  },
  "invokeExecuteMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/executeMigration",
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
    ],
  },
  "invokeCommitMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/commitMigration",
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
    ],
  },
  "invokeAbortMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}/abortMigration",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "virtualNetworkGateways",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworkGateways/{virtualNetworkGatewayName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualNetworkGatewayName": "name",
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
        "properties.autoScaleConfiguration",
        "2023-05-01",
        null,
      ],
      [
        "properties.autoScaleConfiguration.bounds",
        "2023-05-01",
        null,
      ],
      [
        "properties.autoScaleConfiguration.bounds.min",
        "2023-05-01",
        null,
      ],
      [
        "properties.autoScaleConfiguration.bounds.max",
        "2023-05-01",
        null,
      ],
      [
        "properties.ipConfigurations",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.privateIPAllocationMethod",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.gatewayType",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnType",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnGatewayGeneration",
        "2019-07-01",
        null,
      ],
      [
        "properties.enableBgp",
        "2015-06-15",
        null,
      ],
      [
        "properties.enablePrivateIpAddress",
        "2019-12-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayMigrationStatus",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayMigrationStatus.state",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayMigrationStatus.phase",
        "2024-07-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayMigrationStatus.errorMessage",
        "2024-07-01",
        null,
      ],
      [
        "properties.activeActive",
        "2016-06-01",
        null,
      ],
      [
        "properties.enableHighBandwidthVpnGateway",
        "2024-07-01",
        null,
      ],
      [
        "properties.disableIPSecReplayProtection",
        "2021-05-01",
        null,
      ],
      [
        "properties.gatewayDefaultSite",
        "2015-06-15",
        null,
      ],
      [
        "properties.gatewayDefaultSite.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.sku",
        "2015-06-15",
        null,
      ],
      [
        "properties.sku.name",
        "2015-06-15",
        null,
      ],
      [
        "properties.sku.tier",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientAddressPool",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientAddressPool.addressPrefixes",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientAddressPool.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientRootCertificates",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientRootCertificates[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientRootCertificates[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientRootCertificates[].properties.publicCertData",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientRootCertificates[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientRevokedCertificates",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientRevokedCertificates[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientRevokedCertificates[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientRevokedCertificates[].properties.thumbprint",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientRevokedCertificates[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientProtocols",
        "2017-06-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnAuthenticationTypes",
        "2020-11-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientIpsecPolicies",
        "2018-02-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientIpsecPolicies[].saLifeTimeSeconds",
        "2018-02-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientIpsecPolicies[].saDataSizeKilobytes",
        "2018-02-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ipsecEncryption",
        "2018-02-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ipsecIntegrity",
        "2018-02-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ikeEncryption",
        "2018-02-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientIpsecPolicies[].ikeIntegrity",
        "2018-02-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientIpsecPolicies[].dhGroup",
        "2018-02-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vpnClientIpsecPolicies[].pfsGroup",
        "2018-02-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.radiusServerAddress",
        "2017-06-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.radiusServerSecret",
        "2017-06-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.radiusServers",
        "2020-03-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.radiusServers[].radiusServerAddress",
        "2020-03-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.radiusServers[].radiusServerScore",
        "2020-03-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.radiusServers[].radiusServerSecret",
        "2020-03-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.aadTenant",
        "2019-04-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.aadAudience",
        "2019-04-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.aadIssuer",
        "2019-04-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations",
        "2022-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations[].id",
        "2022-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool",
        "2022-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.addressPrefixes",
        "2022-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.virtualNetworkGatewayPolicyGroups",
        "2022-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations[].properties.virtualNetworkGatewayPolicyGroups[].id",
        "2022-05-01",
        null,
      ],
      [
        "properties.vpnClientConfiguration.vngClientConnectionConfigurations[].name",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayPolicyGroups",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayPolicyGroups[].id",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayPolicyGroups[].properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayPolicyGroups[].properties.isDefault",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayPolicyGroups[].properties.priority",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers[].name",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers[].attributeType",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayPolicyGroups[].properties.policyMembers[].attributeValue",
        "2022-05-01",
        null,
      ],
      [
        "properties.virtualNetworkGatewayPolicyGroups[].name",
        "2022-05-01",
        null,
      ],
      [
        "properties.bgpSettings",
        "2015-06-15",
        null,
      ],
      [
        "properties.bgpSettings.asn",
        "2015-06-15",
        null,
      ],
      [
        "properties.bgpSettings.bgpPeeringAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.bgpSettings.peerWeight",
        "2015-06-15",
        null,
      ],
      [
        "properties.bgpSettings.bgpPeeringAddresses",
        "2019-12-01",
        null,
      ],
      [
        "properties.bgpSettings.bgpPeeringAddresses[].ipconfigurationId",
        "2019-12-01",
        null,
      ],
      [
        "properties.bgpSettings.bgpPeeringAddresses[].customBgpIpAddresses",
        "2019-12-01",
        null,
      ],
      [
        "properties.customRoutes",
        "2019-02-01",
        null,
      ],
      [
        "properties.customRoutes.addressPrefixes",
        "2019-02-01",
        null,
      ],
      [
        "properties.customRoutes.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.customRoutes.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.customRoutes.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.customRoutes.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.enableDnsForwarding",
        "2019-08-01",
        null,
      ],
      [
        "properties.vNetExtendedLocationResourceId",
        "2020-07-01",
        null,
      ],
      [
        "properties.natRules",
        "2021-02-01",
        null,
      ],
      [
        "properties.natRules[].id",
        "2021-02-01",
        null,
      ],
      [
        "properties.natRules[].name",
        "2021-02-01",
        null,
      ],
      [
        "properties.natRules[].properties",
        "2021-02-01",
        null,
      ],
      [
        "properties.natRules[].properties.type",
        "2021-02-01",
        null,
      ],
      [
        "properties.natRules[].properties.mode",
        "2021-02-01",
        null,
      ],
      [
        "properties.natRules[].properties.internalMappings",
        "2021-02-01",
        null,
      ],
      [
        "properties.natRules[].properties.internalMappings[].addressSpace",
        "2021-02-01",
        null,
      ],
      [
        "properties.natRules[].properties.internalMappings[].portRange",
        "2021-05-01",
        null,
      ],
      [
        "properties.natRules[].properties.externalMappings",
        "2021-02-01",
        null,
      ],
      [
        "properties.natRules[].properties.externalMappings[].addressSpace",
        "2021-02-01",
        null,
      ],
      [
        "properties.natRules[].properties.externalMappings[].portRange",
        "2021-05-01",
        null,
      ],
      [
        "properties.natRules[].properties.ipConfigurationId",
        "2021-02-01",
        null,
      ],
      [
        "properties.enableBgpRouteTranslationForNat",
        "2021-02-01",
        null,
      ],
      [
        "properties.allowVirtualWanTraffic",
        "2022-05-01",
        null,
      ],
      [
        "properties.allowRemoteVnetTraffic",
        "2022-05-01",
        null,
      ],
      [
        "properties.adminState",
        "2023-02-01",
        null,
      ],
      [
        "properties.resiliencyModel",
        "2024-03-01",
        null,
      ],
      [
        "extendedLocation",
        "2020-07-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2020-07-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2020-07-01",
        null,
      ],
      [
        "identity",
        "2024-01-01",
        null,
      ],
      [
        "identity.type",
        "2024-01-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2024-01-01",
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

const FailoverConnectionDetailsInput = z.object({
  "failoverConnectionName": z.string().describe(
    "Name of the failover connection",
  ).nullish(),
  "failoverLocation": z.string().describe("Location of the failover connection")
    .nullish(),
  "isVerified": z.boolean().describe(
    "Whether the customer was able to establish connectivity through this failover connection or not",
  ).nullish(),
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

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": VirtualNetworkGatewayPropertiesFormatCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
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
    "Name of the virtual-network-gateway (path parameter virtualNetworkGatewayName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VirtualNetworkGatewayPropertiesFormatInput.describe(
    "Properties of the virtual network gateway.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of type local virtual network gateway.",
  ).nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The identity of the virtual network gateway, if configured.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/virtualNetworkGateways. Registered at `@swamp/azure/network/virtual-network-gateway`. */
export const model = {
  type: "@swamp/azure/network/virtual-network-gateway",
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
      description:
        "Microsoft.Network/virtualNetworkGateways as last read from Azure",
      schema: VirtualNetworkGateway,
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
        "A virtual-network-gateway found by list, named from its ARM ID",
      schema: VirtualNetworkGateway,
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
        "Create the virtual-network-gateway, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified virtual network gateway by resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-network-gateway is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a virtual network gateway tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified virtual network gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-network-gateway resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "listConnections": {
      description: "Gets all the connections in a virtual network gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConnections"],
          "listConnections",
          args,
          false,
          "secretResult",
        ),
    },
    "reset": {
      description:
        "Resets the primary of the virtual network gateway in the specified resource group.",
      arguments: z.object({
        "gatewayVip": z.string().describe(
          "Virtual network gateway vip address supplied to the begin reset of the active-active feature enabled gateway.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reset"],
          "reset",
          args,
          true,
          "secretResult",
        ),
    },
    "resetVpnClientSharedKey": {
      description:
        "Resets the VPN client shared key of the virtual network gateway in the specified resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetVpnClientSharedKey"],
          "resetVpnClientSharedKey",
          args,
          true,
        ),
    },
    "generatevpnclientpackage": {
      description:
        "Generates VPN client package for P2S client of the virtual network gateway in the specified resource group.",
      arguments: z.object({
        "processorArchitecture": z.string().describe(
          "VPN client Processor Architecture. Known values: Amd64, X86.",
        ).nullish(),
        "authenticationMethod": z.string().describe(
          "VPN client authentication method. Known values: EAPTLS, EAPMSCHAPv2.",
        ).nullish(),
        "radiusServerAuthCertificate": z.string().describe(
          "The public certificate data for the radius server authentication certificate as a Base-64 encoded string. Required only if external radius authentication has been configured with EAPTLS authentication.",
        ).nullish(),
        "clientRootCertificates": z.array(z.string()).describe(
          "A list of client root certificates public certificate data encoded as Base-64 strings. Optional parameter for external radius based authentication with EAPTLS.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generatevpnclientpackage"],
          "generatevpnclientpackage",
          args,
          true,
          "secretResult",
        ),
    },
    "generateVpnProfile": {
      description:
        "Generates VPN profile for P2S client of the virtual network gateway in the specified resource group. Used for IKEV2 and radius based authentication.",
      arguments: z.object({
        "processorArchitecture": z.string().describe(
          "VPN client Processor Architecture. Known values: Amd64, X86.",
        ).nullish(),
        "authenticationMethod": z.string().describe(
          "VPN client authentication method. Known values: EAPTLS, EAPMSCHAPv2.",
        ).nullish(),
        "radiusServerAuthCertificate": z.string().describe(
          "The public certificate data for the radius server authentication certificate as a Base-64 encoded string. Required only if external radius authentication has been configured with EAPTLS authentication.",
        ).nullish(),
        "clientRootCertificates": z.array(z.string()).describe(
          "A list of client root certificates public certificate data encoded as Base-64 strings. Optional parameter for external radius based authentication with EAPTLS.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateVpnProfile"],
          "generateVpnProfile",
          args,
          true,
          "secretResult",
        ),
    },
    "getVpnProfilePackageUrl": {
      description:
        "Gets pre-generated VPN profile for P2S client of the virtual network gateway in the specified resource group. The profile needs to be generated first using generateVpnProfile.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getVpnProfilePackageUrl"],
          "getVpnProfilePackageUrl",
          args,
          false,
          "secretResult",
        ),
    },
    "getBgpPeerStatus": {
      description:
        "The GetBgpPeerStatus operation retrieves the status of all BGP peers.",
      arguments: z.object({
        "peer": z.string().describe(
          "The IP address of the peer to retrieve the status of.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getBgpPeerStatus"],
          "getBgpPeerStatus",
          args,
          false,
        ),
    },
    "supportedVpnDevices": {
      description:
        "Gets a xml format representation for supported vpn devices.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["supportedVpnDevices"],
          "supportedVpnDevices",
          args,
          true,
        ),
    },
    "listRadiusSecrets": {
      description:
        "List all Radius servers with respective radius secrets from virtual network gateway VpnClientConfiguration.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRadiusSecrets"],
          "listRadiusSecrets",
          args,
          false,
          "secretResult",
        ),
    },
    "getLearnedRoutes": {
      description:
        "This operation retrieves a list of routes the virtual network gateway has learned, including routes learned from BGP peers.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLearnedRoutes"],
          "getLearnedRoutes",
          args,
          false,
        ),
    },
    "getAdvertisedRoutes": {
      description:
        "This operation retrieves a list of routes the virtual network gateway is advertising to the specified peer.",
      arguments: z.object({
        "peer": z.string().describe("The IP address of the peer."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAdvertisedRoutes"],
          "getAdvertisedRoutes",
          args,
          false,
        ),
    },
    "getEffectiveRoutes": {
      description:
        "This operation retrieves a list of effective routes for the virtual network gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getEffectiveRoutes"],
          "getEffectiveRoutes",
          args,
          false,
        ),
    },
    "getResiliencyInformation": {
      description:
        "This operation retrieves the resiliency information for an Express Route Gateway, including the gateway's current resiliency score and recommendations to further improve the score",
      arguments: z.object({
        "attemptRefresh": z.boolean().describe(
          "Attempt to recalculate the Resiliency Information for the gateway",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getResiliencyInformation"],
          "getResiliencyInformation",
          args,
          false,
        ),
    },
    "getRoutesInformation": {
      description:
        "This operation retrieves the route set information for an Express Route Gateway based on their resiliency",
      arguments: z.object({
        "attemptRefresh": z.boolean().describe(
          "Attempt to recalculate the Route Sets Information for the gateway",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getRoutesInformation"],
          "getRoutesInformation",
          args,
          false,
        ),
    },
    "setVpnclientIpsecParameters": {
      description:
        "The Set VpnclientIpsecParameters operation sets the vpnclient ipsec policy for P2S client of virtual network gateway in the specified resource group through Network resource provider.",
      arguments: z.object({
        "saLifeTimeSeconds": z.number().int().describe(
          "The IPSec Security Association (also called Quick Mode or Phase 2 SA) lifetime in seconds for P2S client.",
        ).nullish(),
        "saDataSizeKilobytes": z.number().int().describe(
          "The IPSec Security Association (also called Quick Mode or Phase 2 SA) payload size in KB for P2S client..",
        ).nullish(),
        "ipsecEncryption": z.string().describe(
          "The IPSec encryption algorithm (IKE phase 1). Known values: None, DES, DES3, AES128, AES192, AES256, GCMAES128, GCMAES192, GCMAES256.",
        ).nullish(),
        "ipsecIntegrity": z.string().describe(
          "The IPSec integrity algorithm (IKE phase 1). Known values: MD5, SHA1, SHA256, GCMAES128, GCMAES192, GCMAES256.",
        ).nullish(),
        "ikeEncryption": z.string().describe(
          "The IKE encryption algorithm (IKE phase 2). Known values: DES, DES3, AES128, AES192, AES256, GCMAES256, GCMAES128.",
        ).nullish(),
        "ikeIntegrity": z.string().describe(
          "The IKE integrity algorithm (IKE phase 2). Known values: MD5, SHA1, SHA256, SHA384, GCMAES256, GCMAES128.",
        ).nullish(),
        "dhGroup": z.string().describe(
          "The DH Group used in IKE Phase 1 for initial SA. Known values: None, DHGroup1, DHGroup2, DHGroup14, DHGroup2048, ECP256, ECP384, DHGroup24.",
        ).nullish(),
        "pfsGroup": z.string().describe(
          "The Pfs Group used in IKE Phase 2 for new child SA. Known values: None, PFS1, PFS2, PFS2048, ECP256, ECP384, PFS24, PFS14, PFSMM.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setVpnclientIpsecParameters"],
          "setVpnclientIpsecParameters",
          args,
          true,
        ),
    },
    "getVpnclientIpsecParameters": {
      description:
        "The Get VpnclientIpsecParameters operation retrieves information about the vpnclient ipsec policy for P2S client of virtual network gateway in the specified resource group through Network resource provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getVpnclientIpsecParameters"],
          "getVpnclientIpsecParameters",
          args,
          false,
        ),
    },
    "startPacketCapture": {
      description:
        "Starts packet capture on virtual network gateway in the specified resource group.",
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
        "Stops packet capture on virtual network gateway in the specified resource group.",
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
    "getFailoverAllTestDetails": {
      description:
        "This operation retrieves the details of all the failover tests performed on the gateway for different peering locations",
      arguments: z.object({
        "type": z.string().describe("The type of failover test"),
        "fetchLatest": z.boolean().describe(
          "Fetch only the latest tests for each peering location",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getFailoverAllTestDetails"],
          "getFailoverAllTestDetails",
          args,
          false,
        ),
    },
    "getFailoverSingleTestDetails": {
      description:
        "This operation retrieves the details of a particular failover test performed on the gateway based on the test Guid",
      arguments: z.object({
        "peeringLocation": z.string().describe("Peering location of the test"),
        "failoverTestId": z.string().describe(
          "The unique Guid value which identifies the test",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getFailoverSingleTestDetails"],
          "getFailoverSingleTestDetails",
          args,
          false,
        ),
    },
    "startExpressRouteSiteFailoverSimulation": {
      description:
        "This operation starts failover simulation on the gateway for the specified peering location",
      arguments: z.object({
        "peeringLocation": z.string().describe("Peering location of the test"),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startExpressRouteSiteFailoverSimulation"],
          "startExpressRouteSiteFailoverSimulation",
          args,
          true,
        ),
    },
    "stopExpressRouteSiteFailoverSimulation": {
      description:
        "This operation stops failover simulation on the gateway for the specified peering location",
      arguments: z.object({
        "peeringLocation": z.string().describe("Peering location of the test")
          .nullish(),
        "wasSimulationSuccessful": z.boolean().describe(
          "Whether the failover simulation was successful or not",
        ).nullish(),
        "details": z.array(FailoverConnectionDetailsInput).describe(
          "List of all the failover connections for this peering location",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopExpressRouteSiteFailoverSimulation"],
          "stopExpressRouteSiteFailoverSimulation",
          args,
          true,
        ),
    },
    "getVpnclientConnectionHealth": {
      description:
        "Get VPN client connection health detail per P2S client connection of the virtual network gateway in the specified resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getVpnclientConnectionHealth"],
          "getVpnclientConnectionHealth",
          args,
          false,
        ),
    },
    "disconnectVirtualNetworkGatewayVpnConnections": {
      description:
        "Disconnect vpn connections of virtual network gateway in the specified resource group.",
      arguments: z.object({
        "vpnConnectionIds": z.array(z.string()).describe(
          "List of p2s vpn connection Ids.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disconnectVirtualNetworkGatewayVpnConnections"],
          "disconnectVirtualNetworkGatewayVpnConnections",
          args,
          true,
        ),
    },
    "invokePrepareMigration": {
      description: "Trigger prepare migration for the virtual network gateway.",
      arguments: z.object({
        "migrationType": z.string().describe(
          "MigrationType for the virtual network gateway. Known values: UpgradeDeploymentToStandardIP, UpgradeGatewayToDualStack, MigrateGatewayForPointToSiteProfile.",
        ).nullish(),
        "resourceUrl": z.string().describe(
          "Resource url that needs to be passed in to migration.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["invokePrepareMigration"],
          "invokePrepareMigration",
          args,
          true,
        ),
    },
    "invokeExecuteMigration": {
      description: "Trigger execute migration for the virtual network gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["invokeExecuteMigration"],
          "invokeExecuteMigration",
          args,
          true,
        ),
    },
    "invokeCommitMigration": {
      description: "Trigger commit migration for the virtual network gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["invokeCommitMigration"],
          "invokeCommitMigration",
          args,
          true,
        ),
    },
    "invokeAbortMigration": {
      description: "Trigger abort migration for the virtual network gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["invokeAbortMigration"],
          "invokeAbortMigration",
          args,
          true,
        ),
    },
  },
};
