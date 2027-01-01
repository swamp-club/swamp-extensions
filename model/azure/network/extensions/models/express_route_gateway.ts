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

// Auto-generated extension model for @swamp/azure/network/express-route-gateway
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/expressRouteGateways.
 *
 * ExpressRoute gateway resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}",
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
  "expressRouteConnectionsCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}",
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
    "pathArgs": {
      "connectionName": "connectionName",
    },
  },
  "expressRouteConnectionsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}",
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
    "pathArgs": {
      "connectionName": "connectionName",
    },
  },
  "expressRouteConnectionsDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections/{connectionName}",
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
    "pathArgs": {
      "connectionName": "connectionName",
    },
  },
  "expressRouteGatewaysList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/expressRouteConnections",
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
  "getFailoverAllTestsDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/getFailoverAllTestsDetails",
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
    ],
  },
  "getFailoverSingleTestDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/getFailoverSingleTestDetails",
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
    ],
  },
  "startSiteFailoverTest": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/startSiteFailoverTest",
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
    ],
  },
  "stopSiteFailoverTest": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/stopSiteFailoverTest",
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
    ],
  },
  "getRoutesInformation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/getRoutesInformation",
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
    ],
  },
  "getResiliencyInformation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}/getResiliencyInformation",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "expressRouteGateways",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteGateways/{expressRouteGatewayName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "expressRouteGatewayName": "name",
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
        "properties.expressRouteConnections",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].id",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.expressRouteCircuitPeering",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.expressRouteCircuitPeering.id",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.authorizationKey",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingWeight",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.enableInternetSecurity",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.expressRouteGatewayBypass",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.enablePrivateLinkFastPath",
        "2022-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.associatedRouteTable",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.associatedRouteTable.id",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.propagatedRouteTables",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.propagatedRouteTables.labels",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.propagatedRouteTables.ids",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.propagatedRouteTables.ids[].id",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.vnetRoutes",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.vnetRoutes.staticRoutesConfig",
        "2022-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.vnetRoutes.staticRoutesConfig.propagateStaticRoutes",
        "2025-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.vnetRoutes.staticRoutesConfig.vnetLocalRouteOverrideCriteria",
        "2022-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.vnetRoutes.staticRoutes",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.vnetRoutes.staticRoutes[].name",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.vnetRoutes.staticRoutes[].addressPrefixes",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.vnetRoutes.staticRoutes[].nextHopIpAddress",
        "2021-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.inboundRouteMap",
        "2022-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.inboundRouteMap.id",
        "2022-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.outboundRouteMap",
        "2022-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].properties.routingConfiguration.outboundRouteMap.id",
        "2022-05-01",
        null,
      ],
      [
        "properties.expressRouteConnections[].name",
        "2021-05-01",
        null,
      ],
      [
        "properties.allowNonVirtualWanTraffic",
        "2022-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ExpressRouteGatewayPropertiesAutoScaleConfigurationBoundsInput = z.object(
  {
    "min": z.number().int().describe(
      "Minimum number of scale units deployed for ExpressRoute gateway.",
    ).nullish(),
    "max": z.number().int().describe(
      "Maximum number of scale units deployed for ExpressRoute gateway.",
    ).nullish(),
  },
);

const ExpressRouteGatewayPropertiesAutoScaleConfigurationInput = z.object({
  "bounds": ExpressRouteGatewayPropertiesAutoScaleConfigurationBoundsInput
    .describe("Minimum and maximum number of scale units to deploy.").nullish(),
});

const ExpressRouteCircuitPeeringIdInput = z.object({
  "id": z.string().describe("The ID of the ExpressRoute circuit peering.")
    .nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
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

const ExpressRouteConnectionPropertiesInput = z.object({
  "expressRouteCircuitPeering": ExpressRouteCircuitPeeringIdInput.describe(
    "The ExpressRoute circuit peering.",
  ),
  "authorizationKey": z.string().describe(
    "Authorization key to establish the connection.",
  ).nullish(),
  "routingWeight": z.number().int().describe(
    "The routing weight associated to the connection.",
  ).nullish(),
  "enableInternetSecurity": z.boolean().describe("Enable internet security.")
    .nullish(),
  "expressRouteGatewayBypass": z.boolean().describe(
    "Enable FastPath to vWan Firewall hub.",
  ).nullish(),
  "enablePrivateLinkFastPath": z.boolean().describe(
    "Bypass the ExpressRoute gateway when accessing private-links. ExpressRoute FastPath (expressRouteGatewayBypass) must be enabled.",
  ).nullish(),
  "routingConfiguration": RoutingConfigurationInput.describe(
    "The Routing Configuration indicating the associated and propagated route tables on this connection.",
  ).nullish(),
});

const ExpressRouteConnectionInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ExpressRouteConnectionPropertiesInput.describe(
    "Properties of the express route connection.",
  ).nullish(),
  "name": z.string().describe("The name of the resource."),
});

const VirtualHubIdInput = z.object({
  "id": z.string().describe(
    "The resource URI for the Virtual Hub where the ExpressRoute gateway is or will be deployed. The Virtual Hub resource and the ExpressRoute gateway resource reside in the same subscription.",
  ).nullish(),
});

const ExpressRouteGatewayPropertiesInput = z.object({
  "autoScaleConfiguration":
    ExpressRouteGatewayPropertiesAutoScaleConfigurationInput.describe(
      "Configuration for auto scaling.",
    ).nullish(),
  "expressRouteConnections": z.array(ExpressRouteConnectionInput).describe(
    "List of ExpressRoute connections to the ExpressRoute gateway.",
  ).nullish(),
  "virtualHub": VirtualHubIdInput.describe(
    "The Virtual Hub where the ExpressRoute gateway is or will be deployed.",
  ),
  "allowNonVirtualWanTraffic": z.boolean().describe(
    "Configures this gateway to accept traffic from non Virtual WAN networks.",
  ).nullish(),
});

const ExpressRouteGatewayPropertiesAutoScaleConfigurationBoundsCreate:
  z.ZodType = z.object({
    "min": z.number().int().nullish(),
    "max": z.number().int().nullish(),
  });

const ExpressRouteGatewayPropertiesAutoScaleConfigurationCreate: z.ZodType = z
  .object({
    "bounds": ExpressRouteGatewayPropertiesAutoScaleConfigurationBoundsCreate
      .nullish(),
  });

const ExpressRouteCircuitPeeringIdCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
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

const ExpressRouteConnectionPropertiesCreate: z.ZodType = z.object({
  "expressRouteCircuitPeering": ExpressRouteCircuitPeeringIdCreate.nullish(),
  "authorizationKey": z.string().nullish(),
  "routingWeight": z.number().int().nullish(),
  "enableInternetSecurity": z.boolean().nullish(),
  "expressRouteGatewayBypass": z.boolean().nullish(),
  "enablePrivateLinkFastPath": z.boolean().nullish(),
  "routingConfiguration": RoutingConfigurationCreate.nullish(),
});

const ExpressRouteConnectionCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": ExpressRouteConnectionPropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const VirtualHubIdCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ExpressRouteGatewayPropertiesCreate: z.ZodType = z.object({
  "autoScaleConfiguration":
    ExpressRouteGatewayPropertiesAutoScaleConfigurationCreate.nullish(),
  "expressRouteConnections": z.array(ExpressRouteConnectionCreate).nullish(),
  "virtualHub": VirtualHubIdCreate.nullish(),
  "allowNonVirtualWanTraffic": z.boolean().nullish(),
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

const ExpressRouteGatewayPropertiesAutoScaleConfigurationBounds = z.looseObject(
  {
    "min": z.number().int().describe(
      "Minimum number of scale units deployed for ExpressRoute gateway.",
    ).nullish(),
    "max": z.number().int().describe(
      "Maximum number of scale units deployed for ExpressRoute gateway.",
    ).nullish(),
  },
);

const ExpressRouteGatewayPropertiesAutoScaleConfiguration = z.looseObject({
  "bounds": ExpressRouteGatewayPropertiesAutoScaleConfigurationBounds.describe(
    "Minimum and maximum number of scale units to deploy.",
  ).nullish(),
});

const ExpressRouteCircuitPeeringId = z.looseObject({
  "id": z.string().describe("The ID of the ExpressRoute circuit peering.")
    .nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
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

const ExpressRouteConnectionProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the express route connection resource.",
  ).nullish(),
  "expressRouteCircuitPeering": ExpressRouteCircuitPeeringId.describe(
    "The ExpressRoute circuit peering.",
  ).nullish(),
  "authorizationKey": z.string().describe(
    "Authorization key to establish the connection.",
  ).nullish(),
  "routingWeight": z.number().int().describe(
    "The routing weight associated to the connection.",
  ).nullish(),
  "enableInternetSecurity": z.boolean().describe("Enable internet security.")
    .nullish(),
  "expressRouteGatewayBypass": z.boolean().describe(
    "Enable FastPath to vWan Firewall hub.",
  ).nullish(),
  "enablePrivateLinkFastPath": z.boolean().describe(
    "Bypass the ExpressRoute gateway when accessing private-links. ExpressRoute FastPath (expressRouteGatewayBypass) must be enabled.",
  ).nullish(),
  "routingConfiguration": RoutingConfiguration.describe(
    "The Routing Configuration indicating the associated and propagated route tables on this connection.",
  ).nullish(),
});

const ExpressRouteConnection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ExpressRouteConnectionProperties.describe(
    "Properties of the express route connection.",
  ).nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
});

const VirtualHubId = z.looseObject({
  "id": z.string().describe(
    "The resource URI for the Virtual Hub where the ExpressRoute gateway is or will be deployed. The Virtual Hub resource and the ExpressRoute gateway resource reside in the same subscription.",
  ).nullish(),
});

const ExpressRouteGatewayProperties = z.looseObject({
  "autoScaleConfiguration": ExpressRouteGatewayPropertiesAutoScaleConfiguration
    .describe("Configuration for auto scaling.").nullish(),
  "expressRouteConnections": z.array(ExpressRouteConnection).describe(
    "List of ExpressRoute connections to the ExpressRoute gateway.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route gateway resource.",
  ).nullish(),
  "virtualHub": VirtualHubId.describe(
    "The Virtual Hub where the ExpressRoute gateway is or will be deployed.",
  ).nullish(),
  "allowNonVirtualWanTraffic": z.boolean().describe(
    "Configures this gateway to accept traffic from non Virtual WAN networks.",
  ).nullish(),
});

const ExpressRouteGateway = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the ExpressRoute gateway.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ExpressRouteGatewayProperties.describe(
    "Properties of the express route gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ExpressRouteGatewayPropertiesCreate.nullish(),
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
    "Name of the express-route-gateway (path parameter expressRouteGatewayName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ExpressRouteGatewayPropertiesInput.describe(
    "Properties of the express route gateway.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/expressRouteGateways. Registered at `@swamp/azure/network/express-route-gateway`. */
export const model = {
  type: "@swamp/azure/network/express-route-gateway",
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
        "Microsoft.Network/expressRouteGateways as last read from Azure",
      schema: ExpressRouteGateway,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the express-route-gateway, or converge it to the definition (PUT is idempotent).",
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
        "Fetches the details of a ExpressRoute gateway in a resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the express-route-gateway is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates express route gateway tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the specified ExpressRoute gateway in a resource group. An ExpressRoute gateway resource can only be deleted when there are no connection subresources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "expressRouteConnectionsCreateOrUpdate": {
      description:
        "Creates a connection between an ExpressRoute gateway and an ExpressRoute circuit.",
      arguments: z.object({
        "connectionName": z.string().describe("Path parameter connectionName."),
        "idArg": z.string().describe("Resource ID.").nullish(),
        "propertiesArg": ExpressRouteConnectionPropertiesInput.describe(
          "Properties of the express route connection.",
        ).nullish(),
        "nameArg": z.string().describe("The name of the resource.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["expressRouteConnectionsCreateOrUpdate"],
          "expressRouteConnectionsCreateOrUpdate",
          args,
          true,
        ),
    },
    "expressRouteConnectionsGet": {
      description: "Gets the specified ExpressRouteConnection.",
      arguments: z.object({
        "connectionName": z.string().describe("Path parameter connectionName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["expressRouteConnectionsGet"],
          "expressRouteConnectionsGet",
          args,
          false,
        ),
    },
    "expressRouteConnectionsDelete": {
      description: "Deletes a connection to a ExpressRoute circuit.",
      arguments: z.object({
        "connectionName": z.string().describe("Path parameter connectionName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["expressRouteConnectionsDelete"],
          "expressRouteConnectionsDelete",
          args,
          true,
        ),
    },
    "expressRouteGatewaysList": {
      description: "Lists ExpressRouteConnections.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["expressRouteGatewaysList"],
          "expressRouteGatewaysList",
          args,
          false,
        ),
    },
    "getFailoverAllTestsDetails": {
      description:
        "Retrieves the details of all the failover tests performed on the ExpressRoute gateway for different peering locations.",
      arguments: z.object({
        "type": z.string().describe("The type of failover test.").optional(),
        "fetchLatest": z.boolean().describe(
          "Fetch only the latest tests for each peering location.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getFailoverAllTestsDetails"],
          "getFailoverAllTestsDetails",
          args,
          false,
        ),
    },
    "getFailoverSingleTestDetails": {
      description:
        "Retrieves the details of a particular failover test performed on the ExpressRoute gateway based on the test Guid.",
      arguments: z.object({
        "peeringLocation": z.string().describe("Peering location of the test."),
        "failoverTestId": z.string().describe(
          "The unique Guid value which identifies the test.",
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
    "startSiteFailoverTest": {
      description:
        "Starts failover simulation on the ExpressRoute gateway for the specified peering location.",
      arguments: z.object({
        "peeringLocation": z.string().describe("Peering location of the test."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startSiteFailoverTest"],
          "startSiteFailoverTest",
          args,
          true,
        ),
    },
    "stopSiteFailoverTest": {
      description:
        "Stops failover simulation on the ExpressRoute gateway for the specified peering location.",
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
          OPS["stopSiteFailoverTest"],
          "stopSiteFailoverTest",
          args,
          true,
        ),
    },
    "getRoutesInformation": {
      description:
        "Retrieves the route sets information for the ExpressRoute gateway.",
      arguments: z.object({
        "attemptRefresh": z.boolean().describe(
          "Whether to attempt a refresh of the route sets.",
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
    "getResiliencyInformation": {
      description:
        "Retrieves the resiliency information for the ExpressRoute gateway.",
      arguments: z.object({
        "attemptRefresh": z.boolean().describe(
          "Whether to attempt a refresh of the resiliency information.",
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
  },
};
