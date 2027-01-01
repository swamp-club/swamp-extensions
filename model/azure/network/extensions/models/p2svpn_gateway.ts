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

// Auto-generated extension model for @swamp/azure/network/p2svpn-gateway
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/p2svpnGateways.
 *
 * P2SVpnGateway Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/p2svpnGateways/{gatewayName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/p2svpnGateways/{gatewayName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/p2svpnGateways/{gatewayName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/p2svpnGateways/{gatewayName}",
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
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/p2svpnGateways",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/p2svpnGateways",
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
    ],
  },
  "reset": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/p2svpnGateways/{gatewayName}/reset",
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
    ],
  },
  "generateVpnProfile": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/p2svpnGateways/{gatewayName}/generatevpnprofile",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "authenticationMethod",
        "wire": "authenticationMethod",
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
    ],
  },
  "getP2sVpnConnectionHealth": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/p2svpnGateways/{gatewayName}/getP2sVpnConnectionHealth",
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
  "getP2sVpnConnectionHealthDetailed": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/p2svpnGateways/{gatewayName}/getP2sVpnConnectionHealthDetailed",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "vpnUserNamesFilter",
        "wire": "vpnUserNamesFilter",
      },
      {
        "arg": "outputBlobSasUrl",
        "wire": "outputBlobSasUrl",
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
    ],
  },
  "disconnectP2sVpnConnections": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/p2svpnGateways/{p2sVpnGatewayName}/disconnectP2sVpnConnections",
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
    "pathArgs": {
      "p2sVpnGatewayName": "name",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "p2svpnGateways",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/p2svpnGateways/{gatewayName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "gatewayName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations",
        "2019-08-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].id",
        "2019-08-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties",
        "2019-08-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.vpnClientAddressPool",
        "2019-08-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.vpnClientAddressPool.addressPrefixes",
        "2019-08-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.vpnClientAddressPool.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.associatedRouteTable",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.associatedRouteTable.id",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.propagatedRouteTables",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.propagatedRouteTables.labels",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.propagatedRouteTables.ids",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.propagatedRouteTables.ids[].id",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.vnetRoutes",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.vnetRoutes.staticRoutesConfig",
        "2022-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.vnetRoutes.staticRoutesConfig.propagateStaticRoutes",
        "2025-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.vnetRoutes.staticRoutesConfig.vnetLocalRouteOverrideCriteria",
        "2022-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.vnetRoutes.staticRoutes",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.vnetRoutes.staticRoutes[].name",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.vnetRoutes.staticRoutes[].addressPrefixes",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.vnetRoutes.staticRoutes[].nextHopIpAddress",
        "2020-04-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.inboundRouteMap",
        "2022-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.inboundRouteMap.id",
        "2022-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.outboundRouteMap",
        "2022-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.routingConfiguration.outboundRouteMap.id",
        "2022-05-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.enableInternetSecurity",
        "2020-06-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.configurationPolicyGroupAssociations",
        "2024-07-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].properties.configurationPolicyGroupAssociations[].id",
        "2024-07-01",
        null,
      ],
      [
        "properties.p2SConnectionConfigurations[].name",
        "2019-08-01",
        null,
      ],
      [
        "properties.vpnServerConfiguration",
        "2019-08-01",
        null,
      ],
      [
        "properties.vpnServerConfiguration.id",
        "2019-08-01",
        null,
      ],
      [
        "properties.customDnsServers",
        "2020-05-01",
        null,
      ],
      [
        "properties.isRoutingPreferenceInternet",
        "2020-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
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

const P2SConnectionConfigurationPropertiesInput = z.object({
  "vpnClientAddressPool": AddressSpaceInput.describe(
    "The reference to the address space resource which represents Address space for P2S VpnClient.",
  ).nullish(),
  "routingConfiguration": RoutingConfigurationInput.describe(
    "The Routing Configuration indicating the associated and propagated route tables on this connection.",
  ).nullish(),
  "enableInternetSecurity": z.boolean().describe(
    "Flag indicating whether the enable internet security flag is turned on for the P2S Connections or not.",
  ).nullish(),
  "configurationPolicyGroupAssociations": z.array(SubResourceInput).describe(
    "List of Configuration Policy Groups that this P2SConnectionConfiguration is attached to.",
  ).nullish(),
});

const P2SConnectionConfigurationInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": P2SConnectionConfigurationPropertiesInput.describe(
    "Properties of the P2S connection configuration.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const P2SVpnGatewayPropertiesInput = z.object({
  "virtualHub": SubResourceInput.describe(
    "The VirtualHub to which the gateway belongs.",
  ).nullish(),
  "p2SConnectionConfigurations": z.array(P2SConnectionConfigurationInput)
    .describe("List of all p2s connection configurations of the gateway.")
    .nullish(),
  "vpnGatewayScaleUnit": z.number().int().describe(
    "The scale unit for this p2s vpn gateway.",
  ).nullish(),
  "vpnServerConfiguration": SubResourceInput.describe(
    "The VpnServerConfiguration to which the p2sVpnGateway is attached to.",
  ).nullish(),
  "customDnsServers": z.array(z.string()).describe(
    "List of all customer specified DNS servers IP addresses.",
  ).nullish(),
  "isRoutingPreferenceInternet": z.boolean().describe(
    "Enable Routing Preference property for the Public IP Interface of the P2SVpnGateway.",
  ).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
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

const P2SConnectionConfigurationPropertiesCreate: z.ZodType = z.object({
  "vpnClientAddressPool": AddressSpaceCreate.nullish(),
  "routingConfiguration": RoutingConfigurationCreate.nullish(),
  "enableInternetSecurity": z.boolean().nullish(),
  "configurationPolicyGroupAssociations": z.array(SubResourceCreate).nullish(),
});

const P2SConnectionConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": P2SConnectionConfigurationPropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const P2SVpnGatewayPropertiesCreate: z.ZodType = z.object({
  "virtualHub": SubResourceCreate.nullish(),
  "p2SConnectionConfigurations": z.array(P2SConnectionConfigurationCreate)
    .nullish(),
  "vpnGatewayScaleUnit": z.number().int().nullish(),
  "vpnServerConfiguration": SubResourceCreate.nullish(),
  "customDnsServers": z.array(z.string()).nullish(),
  "isRoutingPreferenceInternet": z.boolean().nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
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

const VpnServerConfigurationPolicyGroupMember = z.looseObject({
  "name": z.string().describe(
    "Name of the VpnServerConfigurationPolicyGroupMember.",
  ).nullish(),
  "attributeType": z.string().describe("The Vpn Policy member attribute type.")
    .nullish(),
  "attributeValue": z.string().describe(
    "The value of Attribute used for this VpnServerConfigurationPolicyGroupMember.",
  ).nullish(),
});

const VpnServerConfigurationPolicyGroupProperties = z.looseObject({
  "isDefault": z.boolean().describe(
    "Shows if this is a Default VpnServerConfigurationPolicyGroup or not.",
  ).nullish(),
  "priority": z.number().int().describe(
    "Priority for VpnServerConfigurationPolicyGroup.",
  ).nullish(),
  "policyMembers": z.array(VpnServerConfigurationPolicyGroupMember).describe(
    "Multiple PolicyMembers for VpnServerConfigurationPolicyGroup.",
  ).nullish(),
  "p2SConnectionConfigurations": z.array(SubResource).describe(
    "List of references to P2SConnectionConfigurations.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the VpnServerConfigurationPolicyGroup resource.",
  ).nullish(),
});

const VpnServerConfigurationPolicyGroup = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": VpnServerConfigurationPolicyGroupProperties.describe(
    "Properties of the VpnServerConfigurationPolicyGroup.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const P2SConnectionConfigurationProperties = z.looseObject({
  "vpnClientAddressPool": AddressSpace.describe(
    "The reference to the address space resource which represents Address space for P2S VpnClient.",
  ).nullish(),
  "routingConfiguration": RoutingConfiguration.describe(
    "The Routing Configuration indicating the associated and propagated route tables on this connection.",
  ).nullish(),
  "enableInternetSecurity": z.boolean().describe(
    "Flag indicating whether the enable internet security flag is turned on for the P2S Connections or not.",
  ).nullish(),
  "configurationPolicyGroupAssociations": z.array(SubResource).describe(
    "List of Configuration Policy Groups that this P2SConnectionConfiguration is attached to.",
  ).nullish(),
  "previousConfigurationPolicyGroupAssociations": z.array(
    VpnServerConfigurationPolicyGroup,
  ).describe(
    "List of previous Configuration Policy Groups that this P2SConnectionConfiguration was attached to.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the P2SConnectionConfiguration resource.",
  ).nullish(),
});

const P2SConnectionConfiguration = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": P2SConnectionConfigurationProperties.describe(
    "Properties of the P2S connection configuration.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const VpnClientConnectionHealth = z.looseObject({
  "totalIngressBytesTransferred": z.number().int().describe(
    "Total of the Ingress Bytes Transferred in this P2S Vpn connection.",
  ).nullish(),
  "totalEgressBytesTransferred": z.number().int().describe(
    "Total of the Egress Bytes Transferred in this connection.",
  ).nullish(),
  "vpnClientConnectionsCount": z.number().int().describe(
    "The total of p2s vpn clients connected at this time to this P2SVpnGateway.",
  ).nullish(),
  "allocatedIpAddresses": z.array(z.string()).describe(
    "List of allocated ip addresses to the connected p2s vpn clients.",
  ).nullish(),
});

const P2SVpnGatewayProperties = z.looseObject({
  "virtualHub": SubResource.describe(
    "The VirtualHub to which the gateway belongs.",
  ).nullish(),
  "p2SConnectionConfigurations": z.array(P2SConnectionConfiguration).describe(
    "List of all p2s connection configurations of the gateway.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the P2S VPN gateway resource.",
  ).nullish(),
  "vpnGatewayScaleUnit": z.number().int().describe(
    "The scale unit for this p2s vpn gateway.",
  ).nullish(),
  "vpnServerConfiguration": SubResource.describe(
    "The VpnServerConfiguration to which the p2sVpnGateway is attached to.",
  ).nullish(),
  "vpnClientConnectionHealth": VpnClientConnectionHealth.describe(
    "All P2S VPN clients' connection health status.",
  ).nullish(),
  "customDnsServers": z.array(z.string()).describe(
    "List of all customer specified DNS servers IP addresses.",
  ).nullish(),
  "isRoutingPreferenceInternet": z.boolean().describe(
    "Enable Routing Preference property for the Public IP Interface of the P2SVpnGateway.",
  ).nullish(),
});

const P2SVpnGateway = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the gateway.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": P2SVpnGatewayProperties.describe(
    "Properties of the P2SVpnGateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": P2SVpnGatewayPropertiesCreate.nullish(),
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
    "Name of the p2svpn-gateway (path parameter gatewayName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": P2SVpnGatewayPropertiesInput.describe(
    "Properties of the P2SVpnGateway.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/p2svpnGateways. Registered at `@swamp/azure/network/p2svpn-gateway`. */
export const model = {
  type: "@swamp/azure/network/p2svpn-gateway",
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
      description: "Microsoft.Network/p2svpnGateways as last read from Azure",
      schema: P2SVpnGateway,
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
      description: "A p2svpn-gateway found by list, named from its ARM ID",
      schema: P2SVpnGateway,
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
        "Create the p2svpn-gateway, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the details of a virtual wan p2s vpn gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the p2svpn-gateway is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates virtual wan p2s vpn gateway tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a virtual wan p2s vpn gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List p2svpn-gateway resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "reset": {
      description:
        "Resets the primary of the p2s vpn gateway in the specified resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reset"], "reset", args, true),
    },
    "generateVpnProfile": {
      description:
        "Generates VPN profile for P2S client of the P2SVpnGateway in the specified resource group.",
      arguments: z.object({
        "authenticationMethod": z.string().describe(
          "VPN client authentication method. Known values: EAPTLS, EAPMSCHAPv2.",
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
    "getP2sVpnConnectionHealth": {
      description:
        "Gets the connection health of P2S clients of the virtual wan P2SVpnGateway in the specified resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getP2sVpnConnectionHealth"],
          "getP2sVpnConnectionHealth",
          args,
          false,
        ),
    },
    "getP2sVpnConnectionHealthDetailed": {
      description:
        "Gets the sas url to get the connection health detail of P2S clients of the virtual wan P2SVpnGateway in the specified resource group.",
      arguments: z.object({
        "vpnUserNamesFilter": z.array(z.string()).describe(
          "The list of p2s vpn user names whose p2s vpn connection detailed health to retrieve for.",
        ).nullish(),
        "outputBlobSasUrl": z.string().meta({ sensitive: true }).describe(
          "The sas-url to download the P2S Vpn connection health detail.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getP2sVpnConnectionHealthDetailed"],
          "getP2sVpnConnectionHealthDetailed",
          args,
          false,
          "secretResult",
        ),
    },
    "disconnectP2sVpnConnections": {
      description:
        "Disconnect P2S vpn connections of the virtual wan P2SVpnGateway in the specified resource group.",
      arguments: z.object({
        "vpnConnectionIds": z.array(z.string()).describe(
          "List of p2s vpn connection Ids.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disconnectP2sVpnConnections"],
          "disconnectP2sVpnConnections",
          args,
          true,
        ),
    },
  },
};
