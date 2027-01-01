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

// Auto-generated extension model for @swamp/azure/network/express-route-circuit
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/expressRouteCircuits.
 *
 * ExpressRouteCircuit resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits",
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
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/expressRouteCircuits",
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
  "getStats": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}/stats",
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
    ],
  },
  "getCircuitLinkFailoverAllTestsDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}/getCircuitLinkFailoverAllTestsDetails",
    "lro": true,
    "query": [
      {
        "arg": "failoverTestType",
        "wire": "failoverTestType",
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
  "getCircuitLinkFailoverSingleTestDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}/getCircuitLinkFailoverSingleTestDetails",
    "lro": true,
    "query": [
      {
        "arg": "linkType",
        "wire": "linkType",
      },
      {
        "arg": "circuitTestCategory",
        "wire": "circuitTestCategory",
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
  "startCircuitLinkFailoverTest": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}/startCircuitLinkFailoverTest",
    "lro": true,
    "query": [
      {
        "arg": "linkType",
        "wire": "linkType",
      },
      {
        "arg": "circuitTestCategory",
        "wire": "circuitTestCategory",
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
  "stopCircuitLinkFailoverTest": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}/stopCircuitLinkFailoverTest",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "circuitTestCategory",
        "wire": "circuitTestCategory",
      },
      {
        "arg": "linkType",
        "wire": "linkType",
      },
      {
        "arg": "wasSimulationSuccessful",
        "wire": "wasSimulationSuccessful",
      },
      {
        "arg": "isVerified",
        "wire": "isVerified",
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
  "expressRouteCircuitsGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}/",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-05-01-preview",
    ],
  },
  "listArpTable": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}/arpTable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-06-15",
    ],
  },
  "listRoutesTable": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}/routesTable",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-06-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "expressRouteCircuits",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/expressRouteCircuits/{circuitName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "circuitName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.allowClassicOperations",
        "2016-03-30",
        null,
      ],
      [
        "properties.peerings[].properties.microsoftPeeringConfig.advertisedCommunities",
        "2017-06-01",
        null,
      ],
      [
        "properties.peerings[].properties.microsoftPeeringConfig.legacyMode",
        "2017-06-01",
        null,
      ],
      [
        "properties.peerings[].properties.microsoftPeeringConfig.advertisedPublicPrefixInfo",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.microsoftPeeringConfig.advertisedPublicPrefixInfo[].prefix",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.microsoftPeeringConfig.advertisedPublicPrefixInfo[].validationId",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.microsoftPeeringConfig.advertisedPublicPrefixInfo[].signature",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.stats.primarybytesIn",
        "2016-03-30",
        null,
      ],
      [
        "properties.peerings[].properties.stats.primarybytesOut",
        "2016-03-30",
        null,
      ],
      [
        "properties.peerings[].properties.stats.secondarybytesIn",
        "2016-03-30",
        null,
      ],
      [
        "properties.peerings[].properties.stats.secondarybytesOut",
        "2016-03-30",
        null,
      ],
      [
        "properties.peerings[].properties.gatewayManagerEtag",
        "2016-06-01",
        null,
      ],
      [
        "properties.peerings[].properties.routeFilter",
        "2016-12-01",
        null,
      ],
      [
        "properties.peerings[].properties.routeFilter.id",
        "2016-12-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig",
        "2017-03-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.primaryPeerAddressPrefix",
        "2017-03-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.secondaryPeerAddressPrefix",
        "2017-03-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig",
        "2017-03-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixes",
        "2017-03-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedCommunities",
        "2017-06-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.legacyMode",
        "2017-06-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.customerASN",
        "2017-03-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.routingRegistryName",
        "2017-03-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo[].prefix",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo[].validationId",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.microsoftPeeringConfig.advertisedPublicPrefixInfo[].signature",
        "2024-07-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.routeFilter",
        "2017-03-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.routeFilter.id",
        "2017-03-01",
        null,
      ],
      [
        "properties.peerings[].properties.ipv6PeeringConfig.state",
        "2017-03-01",
        null,
      ],
      [
        "properties.peerings[].properties.expressRouteConnection",
        "2018-08-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections",
        "2018-02-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections[].id",
        "2018-02-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections[].name",
        "2018-02-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections[].properties",
        "2018-02-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections[].properties.expressRouteCircuitPeering",
        "2018-02-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections[].properties.expressRouteCircuitPeering.id",
        "2018-02-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections[].properties.peerExpressRouteCircuitPeering",
        "2018-02-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections[].properties.peerExpressRouteCircuitPeering.id",
        "2018-02-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections[].properties.addressPrefix",
        "2018-02-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections[].properties.authorizationKey",
        "2018-02-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections[].properties.ipv6CircuitConnectionConfig",
        "2019-12-01",
        null,
      ],
      [
        "properties.peerings[].properties.connections[].properties.ipv6CircuitConnectionConfig.addressPrefix",
        "2019-12-01",
        null,
      ],
      [
        "properties.expressRoutePort",
        "2018-08-01",
        null,
      ],
      [
        "properties.expressRoutePort.id",
        "2018-08-01",
        null,
      ],
      [
        "properties.expressRouteLag",
        "2026-01-01",
        null,
      ],
      [
        "properties.expressRouteLag.id",
        "2025-05-01",
        null,
      ],
      [
        "properties.bandwidthInGbps",
        "2018-08-01",
        null,
      ],
      [
        "properties.partnerAccountId",
        "2025-09-01",
        null,
      ],
      [
        "properties.activationKey",
        "2025-09-01",
        null,
      ],
      [
        "properties.gatewayManagerEtag",
        "2016-06-01",
        null,
      ],
      [
        "properties.globalReachEnabled",
        "2018-12-01",
        null,
      ],
      [
        "properties.authorizationKey",
        "2021-08-01",
        null,
      ],
      [
        "properties.enableDirectPortRateLimit",
        "2023-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AuthorizationPropertiesFormatInput = z.object({
  "authorizationKey": z.string().describe("The authorization key.").nullish(),
  "authorizationUseStatus": z.string().describe(
    "The authorization use status. Known values: Available, InUse.",
  ).nullish(),
});

const ExpressRouteCircuitAuthorizationInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the authorization.").nullish(),
  "properties": AuthorizationPropertiesFormatInput.describe(
    "Properties of the express route circuit authorization.",
  ).nullish(),
});

const AdvertisedPublicPrefixPropertiesInput = z.object({
  "prefix": z.string().describe("Advertised Public Prefix.").nullish(),
  "validationId": z.string().describe(
    "Validation string that contains circuit peering info.",
  ).nullish(),
  "signature": z.string().describe(
    "Signed string generated by encrypting validationId with a private key.",
  ).nullish(),
});

const ExpressRouteCircuitPeeringConfigInput = z.object({
  "advertisedPublicPrefixes": z.array(z.string()).describe(
    "The reference to AdvertisedPublicPrefixes.",
  ).nullish(),
  "advertisedCommunities": z.array(z.string()).describe(
    "The communities of bgp peering. Specified for microsoft peering.",
  ).nullish(),
  "legacyMode": z.number().int().describe("The legacy mode of the peering.")
    .nullish(),
  "customerASN": z.number().int().describe("The CustomerASN of the peering.")
    .nullish(),
  "routingRegistryName": z.string().describe(
    "The RoutingRegistryName of the configuration.",
  ).nullish(),
  "advertisedPublicPrefixInfo": z.array(AdvertisedPublicPrefixPropertiesInput)
    .describe("List of Prefix information required to perform validation.")
    .nullish(),
});

const ExpressRouteCircuitStatsInput = z.object({
  "primarybytesIn": z.number().int().describe(
    "The Primary BytesIn of the peering.",
  ).nullish(),
  "primarybytesOut": z.number().int().describe(
    "The primary BytesOut of the peering.",
  ).nullish(),
  "secondarybytesIn": z.number().int().describe(
    "The secondary BytesIn of the peering.",
  ).nullish(),
  "secondarybytesOut": z.number().int().describe(
    "The secondary BytesOut of the peering.",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const Ipv6ExpressRouteCircuitPeeringConfigInput = z.object({
  "primaryPeerAddressPrefix": z.string().describe("The primary address prefix.")
    .nullish(),
  "secondaryPeerAddressPrefix": z.string().describe(
    "The secondary address prefix.",
  ).nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfigInput.describe(
    "The Microsoft peering configuration.",
  ).nullish(),
  "routeFilter": SubResourceInput.describe(
    "The reference to the RouteFilter resource.",
  ).nullish(),
  "state": z.string().describe(
    "The state of peering. Known values: Disabled, Enabled.",
  ).nullish(),
});

const ExpressRouteConnectionIdInput = z.object({});

const Ipv6CircuitConnectionConfigInput = z.object({
  "addressPrefix": z.string().describe(
    "/125 IP address space to carve out customer addresses for global reach.",
  ).nullish(),
});

const ExpressRouteCircuitConnectionPropertiesFormatInput = z.object({
  "expressRouteCircuitPeering": SubResourceInput.describe(
    "Reference to Express Route Circuit Private Peering Resource of the circuit initiating connection.",
  ).nullish(),
  "peerExpressRouteCircuitPeering": SubResourceInput.describe(
    "Reference to Express Route Circuit Private Peering Resource of the peered circuit.",
  ).nullish(),
  "addressPrefix": z.string().describe(
    "/29 IP address space to carve out Customer addresses for tunnels.",
  ).nullish(),
  "authorizationKey": z.string().describe("The authorization key.").nullish(),
  "ipv6CircuitConnectionConfig": Ipv6CircuitConnectionConfigInput.describe(
    "IPv6 Address PrefixProperties of the express route circuit connection.",
  ).nullish(),
});

const ExpressRouteCircuitConnectionInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the express route circuit connection.",
  ).nullish(),
  "properties": ExpressRouteCircuitConnectionPropertiesFormatInput.describe(
    "Properties of the express route circuit connection.",
  ).nullish(),
});

const ExpressRouteCircuitPeeringPropertiesFormatInput = z.object({
  "peeringType": z.string().describe(
    "The peering type. Known values: AzurePublicPeering, AzurePrivatePeering, MicrosoftPeering.",
  ).nullish(),
  "state": z.string().describe(
    "The peering state. Known values: Disabled, Enabled.",
  ).nullish(),
  "azureASN": z.number().int().describe("The Azure ASN.").nullish(),
  "peerASN": z.number().int().describe("The peer ASN.").nullish(),
  "primaryPeerAddressPrefix": z.string().describe("The primary address prefix.")
    .nullish(),
  "secondaryPeerAddressPrefix": z.string().describe(
    "The secondary address prefix.",
  ).nullish(),
  "primaryAzurePort": z.string().describe("The primary port.").nullish(),
  "secondaryAzurePort": z.string().describe("The secondary port.").nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe("The shared key.")
    .nullish(),
  "vlanId": z.number().int().describe("The VLAN ID.").nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfigInput.describe(
    "The Microsoft peering configuration.",
  ).nullish(),
  "stats": ExpressRouteCircuitStatsInput.describe(
    "The peering stats of express route circuit.",
  ).nullish(),
  "gatewayManagerEtag": z.string().describe("The GatewayManager Etag.")
    .nullish(),
  "routeFilter": SubResourceInput.describe(
    "The reference to the RouteFilter resource.",
  ).nullish(),
  "ipv6PeeringConfig": Ipv6ExpressRouteCircuitPeeringConfigInput.describe(
    "The IPv6 peering configuration.",
  ).nullish(),
  "expressRouteConnection": ExpressRouteConnectionIdInput.describe(
    "The ExpressRoute connection.",
  ).nullish(),
  "connections": z.array(ExpressRouteCircuitConnectionInput).describe(
    "The list of circuit connections associated with Azure Private Peering for this circuit.",
  ).nullish(),
});

const ExpressRouteCircuitPeeringInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the peering.").nullish(),
  "properties": ExpressRouteCircuitPeeringPropertiesFormatInput.describe(
    "Properties of the express route circuit peering.",
  ).nullish(),
});

const ExpressRouteCircuitServiceProviderPropertiesInput = z.object({
  "serviceProviderName": z.string().describe("The serviceProviderName.")
    .nullish(),
  "peeringLocation": z.string().describe("The peering location.").nullish(),
  "bandwidthInMbps": z.number().int().describe("The BandwidthInMbps.")
    .nullish(),
});

const ExpressRouteCircuitPropertiesFormatInput = z.object({
  "allowClassicOperations": z.boolean().describe("Allow classic operations.")
    .nullish(),
  "circuitProvisioningState": z.string().describe(
    "The CircuitProvisioningState state of the resource.",
  ).nullish(),
  "serviceProviderProvisioningState": z.string().describe(
    "The ServiceProviderProvisioningState state of the resource. Known values: NotProvisioned, Provisioning, Provisioned, Deprovisioning, DeProvisioned.",
  ).nullish(),
  "authorizations": z.array(ExpressRouteCircuitAuthorizationInput).describe(
    "The list of authorizations.",
  ).nullish(),
  "peerings": z.array(ExpressRouteCircuitPeeringInput).describe(
    "The list of peerings.",
  ).nullish(),
  "serviceKey": z.string().describe("The ServiceKey.").nullish(),
  "serviceProviderNotes": z.string().describe("The ServiceProviderNotes.")
    .nullish(),
  "serviceProviderProperties": ExpressRouteCircuitServiceProviderPropertiesInput
    .describe("The ServiceProviderProperties.").nullish(),
  "expressRoutePort": SubResourceInput.describe(
    "The reference to the ExpressRoutePort resource when the circuit is provisioned on an ExpressRoutePort resource.",
  ).nullish(),
  "expressRouteLag": SubResourceInput.describe(
    "The reference to the ExpressRouteLag resource when the circuit is provisioned on an ExpressRouteLag resource.",
  ).nullish(),
  "bandwidthInGbps": z.number().describe(
    "The bandwidth of the circuit when the circuit is provisioned on an ExpressRoutePort resource.",
  ).nullish(),
  "partnerAccountId": z.string().describe(
    "Account ID of customer account on partner cloud provider.",
  ).nullish(),
  "activationKey": z.string().describe(
    "Activation Key from partner cloud provider.",
  ).nullish(),
  "gatewayManagerEtag": z.string().describe("The GatewayManager Etag.")
    .nullish(),
  "globalReachEnabled": z.boolean().describe(
    "Flag denoting global reach status.",
  ).nullish(),
  "authorizationKey": z.string().describe("The authorizationKey.").nullish(),
  "enableDirectPortRateLimit": z.boolean().describe(
    "Flag denoting rate-limiting status of the ExpressRoute direct-port circuit.",
  ).nullish(),
});

const ExpressRouteCircuitSkuInput = z.object({
  "name": z.string().describe("The name of the SKU.").nullish(),
  "tier": z.string().describe(
    "The tier of the SKU. Known values: Standard, Premium, Basic, Local, MultiCloud.",
  ).nullish(),
  "family": z.string().describe(
    "The family of the SKU. Known values: UnlimitedData, MeteredData.",
  ).nullish(),
});

const AuthorizationPropertiesFormatCreate: z.ZodType = z.object({
  "authorizationKey": z.string().nullish(),
  "authorizationUseStatus": z.string().nullish(),
});

const ExpressRouteCircuitAuthorizationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": AuthorizationPropertiesFormatCreate.nullish(),
});

const AdvertisedPublicPrefixPropertiesCreate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
  "validationId": z.string().nullish(),
  "signature": z.string().nullish(),
});

const ExpressRouteCircuitPeeringConfigCreate: z.ZodType = z.object({
  "advertisedPublicPrefixes": z.array(z.string()).nullish(),
  "advertisedCommunities": z.array(z.string()).nullish(),
  "legacyMode": z.number().int().nullish(),
  "customerASN": z.number().int().nullish(),
  "routingRegistryName": z.string().nullish(),
  "advertisedPublicPrefixInfo": z.array(AdvertisedPublicPrefixPropertiesCreate)
    .nullish(),
});

const ExpressRouteCircuitStatsCreate: z.ZodType = z.object({
  "primarybytesIn": z.number().int().nullish(),
  "primarybytesOut": z.number().int().nullish(),
  "secondarybytesIn": z.number().int().nullish(),
  "secondarybytesOut": z.number().int().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const Ipv6ExpressRouteCircuitPeeringConfigCreate: z.ZodType = z.object({
  "primaryPeerAddressPrefix": z.string().nullish(),
  "secondaryPeerAddressPrefix": z.string().nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfigCreate.nullish(),
  "routeFilter": SubResourceCreate.nullish(),
  "state": z.string().nullish(),
});

const ExpressRouteConnectionIdCreate: z.ZodType = z.object({});

const Ipv6CircuitConnectionConfigCreate: z.ZodType = z.object({
  "addressPrefix": z.string().nullish(),
});

const ExpressRouteCircuitConnectionPropertiesFormatCreate: z.ZodType = z.object(
  {
    "expressRouteCircuitPeering": SubResourceCreate.nullish(),
    "peerExpressRouteCircuitPeering": SubResourceCreate.nullish(),
    "addressPrefix": z.string().nullish(),
    "authorizationKey": z.string().nullish(),
    "ipv6CircuitConnectionConfig": Ipv6CircuitConnectionConfigCreate.nullish(),
  },
);

const ExpressRouteCircuitConnectionCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": ExpressRouteCircuitConnectionPropertiesFormatCreate.nullish(),
});

const ExpressRouteCircuitPeeringPropertiesFormatCreate: z.ZodType = z.object({
  "peeringType": z.string().nullish(),
  "state": z.string().nullish(),
  "azureASN": z.number().int().nullish(),
  "peerASN": z.number().int().nullish(),
  "primaryPeerAddressPrefix": z.string().nullish(),
  "secondaryPeerAddressPrefix": z.string().nullish(),
  "primaryAzurePort": z.string().nullish(),
  "secondaryAzurePort": z.string().nullish(),
  "sharedKey": z.string().nullish(),
  "vlanId": z.number().int().nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfigCreate.nullish(),
  "stats": ExpressRouteCircuitStatsCreate.nullish(),
  "gatewayManagerEtag": z.string().nullish(),
  "routeFilter": SubResourceCreate.nullish(),
  "ipv6PeeringConfig": Ipv6ExpressRouteCircuitPeeringConfigCreate.nullish(),
  "expressRouteConnection": ExpressRouteConnectionIdCreate.nullish(),
  "connections": z.array(ExpressRouteCircuitConnectionCreate).nullish(),
});

const ExpressRouteCircuitPeeringCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": ExpressRouteCircuitPeeringPropertiesFormatCreate.nullish(),
});

const ExpressRouteCircuitServiceProviderPropertiesCreate: z.ZodType = z.object({
  "serviceProviderName": z.string().nullish(),
  "peeringLocation": z.string().nullish(),
  "bandwidthInMbps": z.number().int().nullish(),
});

const ExpressRouteCircuitPropertiesFormatCreate: z.ZodType = z.object({
  "allowClassicOperations": z.boolean().nullish(),
  "circuitProvisioningState": z.string().nullish(),
  "serviceProviderProvisioningState": z.string().nullish(),
  "authorizations": z.array(ExpressRouteCircuitAuthorizationCreate).nullish(),
  "peerings": z.array(ExpressRouteCircuitPeeringCreate).nullish(),
  "serviceKey": z.string().nullish(),
  "serviceProviderNotes": z.string().nullish(),
  "serviceProviderProperties":
    ExpressRouteCircuitServiceProviderPropertiesCreate.nullish(),
  "expressRoutePort": SubResourceCreate.nullish(),
  "expressRouteLag": SubResourceCreate.nullish(),
  "bandwidthInGbps": z.number().nullish(),
  "partnerAccountId": z.string().nullish(),
  "activationKey": z.string().nullish(),
  "gatewayManagerEtag": z.string().nullish(),
  "globalReachEnabled": z.boolean().nullish(),
  "authorizationKey": z.string().nullish(),
  "enableDirectPortRateLimit": z.boolean().nullish(),
});

const ExpressRouteCircuitSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "family": z.string().nullish(),
});

const AuthorizationPropertiesFormat = z.looseObject({
  "authorizationKey": z.string().describe("The authorization key.").nullish(),
  "authorizationUseStatus": z.string().describe("The authorization use status.")
    .nullish(),
  "connectionResourceUri": z.string().describe(
    "The reference to the ExpressRoute connection resource using the authorization.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the authorization resource.",
  ).nullish(),
});

const ExpressRouteCircuitAuthorization = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the authorization.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": AuthorizationPropertiesFormat.describe(
    "Properties of the express route circuit authorization.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const AdvertisedPublicPrefixProperties = z.looseObject({
  "prefix": z.string().describe("Advertised Public Prefix.").nullish(),
  "validationId": z.string().describe(
    "Validation string that contains circuit peering info.",
  ).nullish(),
  "signature": z.string().describe(
    "Signed string generated by encrypting validationId with a private key.",
  ).nullish(),
  "validationState": z.string().describe(
    "Advertised Public Prefix State that denotes if the prefix is validated or not.",
  ).nullish(),
});

const ExpressRouteCircuitPeeringConfig = z.looseObject({
  "advertisedPublicPrefixes": z.array(z.string()).describe(
    "The reference to AdvertisedPublicPrefixes.",
  ).nullish(),
  "advertisedCommunities": z.array(z.string()).describe(
    "The communities of bgp peering. Specified for microsoft peering.",
  ).nullish(),
  "advertisedPublicPrefixesState": z.string().describe(
    "The advertised public prefix state of the Peering resource.",
  ).nullish(),
  "legacyMode": z.number().int().describe("The legacy mode of the peering.")
    .nullish(),
  "customerASN": z.number().int().describe("The CustomerASN of the peering.")
    .nullish(),
  "routingRegistryName": z.string().describe(
    "The RoutingRegistryName of the configuration.",
  ).nullish(),
  "advertisedPublicPrefixInfo": z.array(AdvertisedPublicPrefixProperties)
    .describe("List of Prefix information required to perform validation.")
    .nullish(),
});

const ExpressRouteCircuitStats = z.looseObject({
  "primarybytesIn": z.number().int().describe(
    "The Primary BytesIn of the peering.",
  ).nullish(),
  "primarybytesOut": z.number().int().describe(
    "The primary BytesOut of the peering.",
  ).nullish(),
  "secondarybytesIn": z.number().int().describe(
    "The secondary BytesIn of the peering.",
  ).nullish(),
  "secondarybytesOut": z.number().int().describe(
    "The secondary BytesOut of the peering.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const Ipv6ExpressRouteCircuitPeeringConfig = z.looseObject({
  "primaryPeerAddressPrefix": z.string().describe("The primary address prefix.")
    .nullish(),
  "secondaryPeerAddressPrefix": z.string().describe(
    "The secondary address prefix.",
  ).nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfig.describe(
    "The Microsoft peering configuration.",
  ).nullish(),
  "routeFilter": SubResource.describe(
    "The reference to the RouteFilter resource.",
  ).nullish(),
  "state": z.string().describe("The state of peering.").nullish(),
});

const ExpressRouteConnectionId = z.looseObject({
  "id": z.string().describe("The ID of the ExpressRouteConnection.").nullish(),
});

const Ipv6CircuitConnectionConfig = z.looseObject({
  "addressPrefix": z.string().describe(
    "/125 IP address space to carve out customer addresses for global reach.",
  ).nullish(),
  "circuitConnectionStatus": z.string().describe(
    "Express Route Circuit connection state.",
  ).nullish(),
});

const ExpressRouteCircuitConnectionPropertiesFormat = z.looseObject({
  "expressRouteCircuitPeering": SubResource.describe(
    "Reference to Express Route Circuit Private Peering Resource of the circuit initiating connection.",
  ).nullish(),
  "peerExpressRouteCircuitPeering": SubResource.describe(
    "Reference to Express Route Circuit Private Peering Resource of the peered circuit.",
  ).nullish(),
  "addressPrefix": z.string().describe(
    "/29 IP address space to carve out Customer addresses for tunnels.",
  ).nullish(),
  "authorizationKey": z.string().describe("The authorization key.").nullish(),
  "ipv6CircuitConnectionConfig": Ipv6CircuitConnectionConfig.describe(
    "IPv6 Address PrefixProperties of the express route circuit connection.",
  ).nullish(),
  "circuitConnectionStatus": z.string().describe(
    "Express Route Circuit connection state.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route circuit connection resource.",
  ).nullish(),
});

const ExpressRouteCircuitConnection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the express route circuit connection.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ExpressRouteCircuitConnectionPropertiesFormat.describe(
    "Properties of the express route circuit connection.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PeerExpressRouteCircuitConnectionPropertiesFormat = z.looseObject({
  "expressRouteCircuitPeering": SubResource.describe(
    "Reference to Express Route Circuit Private Peering Resource of the circuit.",
  ).nullish(),
  "peerExpressRouteCircuitPeering": SubResource.describe(
    "Reference to Express Route Circuit Private Peering Resource of the peered circuit.",
  ).nullish(),
  "addressPrefix": z.string().describe(
    "/29 IP address space to carve out Customer addresses for tunnels.",
  ).nullish(),
  "circuitConnectionStatus": z.string().describe(
    "Express Route Circuit connection state.",
  ).nullish(),
  "connectionName": z.string().describe(
    "The name of the express route circuit connection resource.",
  ).nullish(),
  "authResourceGuid": z.string().describe(
    "The resource guid of the authorization used for the express route circuit connection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the peer express route circuit connection resource.",
  ).nullish(),
});

const PeerExpressRouteCircuitConnection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": PeerExpressRouteCircuitConnectionPropertiesFormat.describe(
    "Properties of the peer express route circuit connection.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ExpressRouteCircuitPeeringPropertiesFormat = z.looseObject({
  "peeringType": z.string().describe("The peering type.").nullish(),
  "state": z.string().describe("The peering state.").nullish(),
  "azureASN": z.number().int().describe("The Azure ASN.").nullish(),
  "peerASN": z.number().int().describe("The peer ASN.").nullish(),
  "primaryPeerAddressPrefix": z.string().describe("The primary address prefix.")
    .nullish(),
  "secondaryPeerAddressPrefix": z.string().describe(
    "The secondary address prefix.",
  ).nullish(),
  "primaryAzurePort": z.string().describe("The primary port.").nullish(),
  "secondaryAzurePort": z.string().describe("The secondary port.").nullish(),
  "sharedKey": z.string().meta({ sensitive: true }).describe("The shared key.")
    .nullish(),
  "vlanId": z.number().int().describe("The VLAN ID.").nullish(),
  "microsoftPeeringConfig": ExpressRouteCircuitPeeringConfig.describe(
    "The Microsoft peering configuration.",
  ).nullish(),
  "stats": ExpressRouteCircuitStats.describe(
    "The peering stats of express route circuit.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route circuit peering resource.",
  ).nullish(),
  "gatewayManagerEtag": z.string().describe("The GatewayManager Etag.")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "Who was the last to modify the peering.",
  ).nullish(),
  "routeFilter": SubResource.describe(
    "The reference to the RouteFilter resource.",
  ).nullish(),
  "ipv6PeeringConfig": Ipv6ExpressRouteCircuitPeeringConfig.describe(
    "The IPv6 peering configuration.",
  ).nullish(),
  "expressRouteConnection": ExpressRouteConnectionId.describe(
    "The ExpressRoute connection.",
  ).nullish(),
  "connections": z.array(ExpressRouteCircuitConnection).describe(
    "The list of circuit connections associated with Azure Private Peering for this circuit.",
  ).nullish(),
  "peeredConnections": z.array(PeerExpressRouteCircuitConnection).describe(
    "The list of peered circuit connections associated with Azure Private Peering for this circuit.",
  ).nullish(),
});

const ExpressRouteCircuitPeering = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the peering.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ExpressRouteCircuitPeeringPropertiesFormat.describe(
    "Properties of the express route circuit peering.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ExpressRouteCircuitServiceProviderProperties = z.looseObject({
  "serviceProviderName": z.string().describe("The serviceProviderName.")
    .nullish(),
  "peeringLocation": z.string().describe("The peering location.").nullish(),
  "bandwidthInMbps": z.number().int().describe("The BandwidthInMbps.")
    .nullish(),
});

const ExpressRouteCircuitPropertiesFormat = z.looseObject({
  "allowClassicOperations": z.boolean().describe("Allow classic operations.")
    .nullish(),
  "circuitProvisioningState": z.string().describe(
    "The CircuitProvisioningState state of the resource.",
  ).nullish(),
  "serviceProviderProvisioningState": z.string().describe(
    "The ServiceProviderProvisioningState state of the resource.",
  ).nullish(),
  "authorizations": z.array(ExpressRouteCircuitAuthorization).describe(
    "The list of authorizations.",
  ).nullish(),
  "peerings": z.array(ExpressRouteCircuitPeering).describe(
    "The list of peerings.",
  ).nullish(),
  "serviceKey": z.string().describe("The ServiceKey.").nullish(),
  "serviceProviderNotes": z.string().describe("The ServiceProviderNotes.")
    .nullish(),
  "serviceProviderProperties": ExpressRouteCircuitServiceProviderProperties
    .describe("The ServiceProviderProperties.").nullish(),
  "expressRoutePort": SubResource.describe(
    "The reference to the ExpressRoutePort resource when the circuit is provisioned on an ExpressRoutePort resource.",
  ).nullish(),
  "expressRouteLag": SubResource.describe(
    "The reference to the ExpressRouteLag resource when the circuit is provisioned on an ExpressRouteLag resource.",
  ).nullish(),
  "bandwidthInGbps": z.number().describe(
    "The bandwidth of the circuit when the circuit is provisioned on an ExpressRoutePort resource.",
  ).nullish(),
  "stag": z.number().int().describe(
    "The identifier of the circuit traffic. Outer tag for QinQ encapsulation.",
  ).nullish(),
  "resiliencyLevel": z.string().describe(
    "The resiliency level of the ExpressRoute circuit.",
  ).nullish(),
  "partnerAccountId": z.string().describe(
    "Account ID of customer account on partner cloud provider.",
  ).nullish(),
  "activationKey": z.string().describe(
    "Activation Key from partner cloud provider.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the express route circuit resource.",
  ).nullish(),
  "gatewayManagerEtag": z.string().describe("The GatewayManager Etag.")
    .nullish(),
  "globalReachEnabled": z.boolean().describe(
    "Flag denoting global reach status.",
  ).nullish(),
  "authorizationKey": z.string().describe("The authorizationKey.").nullish(),
  "authorizationStatus": z.string().describe(
    "The authorization status of the Circuit.",
  ).nullish(),
  "enableDirectPortRateLimit": z.boolean().describe(
    "Flag denoting rate-limiting status of the ExpressRoute direct-port circuit.",
  ).nullish(),
});

const ExpressRouteCircuitSku = z.looseObject({
  "name": z.string().describe("The name of the SKU.").nullish(),
  "tier": z.string().describe("The tier of the SKU.").nullish(),
  "family": z.string().describe("The family of the SKU.").nullish(),
});

const ExpressRouteCircuit = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of express route circuit.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ExpressRouteCircuitPropertiesFormat.describe(
    "Properties of the express route circuit.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "sku": ExpressRouteCircuitSku.describe("The SKU.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ExpressRouteCircuitPropertiesFormatCreate.nullish(),
  "sku": ExpressRouteCircuitSkuCreate.nullish(),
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
    "Name of the express-route-circuit (path parameter circuitName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ExpressRouteCircuitPropertiesFormatInput.describe(
    "Properties of the express route circuit.",
  ).nullish(),
  "sku": ExpressRouteCircuitSkuInput.describe("The SKU.").nullish(),
});

/** Swamp extension model for Microsoft.Network/expressRouteCircuits. Registered at `@swamp/azure/network/express-route-circuit`. */
export const model = {
  type: "@swamp/azure/network/express-route-circuit",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: expressRouteCircuitsGet, listArpTable, listRoutesTable",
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
        "Microsoft.Network/expressRouteCircuits as last read from Azure",
      schema: ExpressRouteCircuit,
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
        "A express-route-circuit found by list, named from its ARM ID",
      schema: ExpressRouteCircuit,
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
        "Create the express-route-circuit, or converge it to the definition (PUT is idempotent).",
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
        "Gets information about the specified express route circuit.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the express-route-circuit is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an express route circuit tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified express route circuit.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List express-route-circuit resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
      arguments: z.object({
        listOperation: z.enum(["list", "listAll"]).default("list")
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
    "getStats": {
      description:
        "Gets all the stats from an express route circuit in a resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["getStats"], "getStats", args, false),
    },
    "getCircuitLinkFailoverAllTestsDetails": {
      description:
        "Retrieves the details of all the link failover tests performed on the express route circuit.",
      arguments: z.object({
        "failoverTestType": z.string().describe("The type of failover test.")
          .optional(),
        "fetchLatest": z.boolean().describe("Fetch only the latest tests.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getCircuitLinkFailoverAllTestsDetails"],
          "getCircuitLinkFailoverAllTestsDetails",
          args,
          false,
        ),
    },
    "getCircuitLinkFailoverSingleTestDetails": {
      description:
        "Retrieves the details of a particular link failover test performed on the express route circuit.",
      arguments: z.object({
        "linkType": z.string().describe("The link type."),
        "circuitTestCategory": z.string().describe(
          "The circuit test category.",
        ),
        "failoverTestId": z.string().describe(
          "The unique Guid value which identifies the test.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getCircuitLinkFailoverSingleTestDetails"],
          "getCircuitLinkFailoverSingleTestDetails",
          args,
          false,
        ),
    },
    "startCircuitLinkFailoverTest": {
      description:
        "Starts link failover simulation on the express route circuit for the specified link type and test category.",
      arguments: z.object({
        "linkType": z.string().describe("The link type."),
        "circuitTestCategory": z.string().describe(
          "The circuit test category.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startCircuitLinkFailoverTest"],
          "startCircuitLinkFailoverTest",
          args,
          true,
        ),
    },
    "stopCircuitLinkFailoverTest": {
      description:
        "Stops link failover simulation on the express route circuit.",
      arguments: z.object({
        "circuitTestCategory": z.string().describe(
          "The category of the circuit test.",
        ).nullish(),
        "linkType": z.string().describe("The type of the link.").nullish(),
        "wasSimulationSuccessful": z.boolean().describe(
          "Whether the simulation was successful.",
        ).nullish(),
        "isVerified": z.boolean().describe("Whether the link is verified.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["stopCircuitLinkFailoverTest"],
          "stopCircuitLinkFailoverTest",
          args,
          true,
        ),
    },
    "expressRouteCircuitsGet": {
      description:
        "The Get ExpressRouteCircuit operation retrieves information about the specified ExpressRouteCircuit.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["expressRouteCircuitsGet"],
          "expressRouteCircuitsGet",
          args,
          false,
          "secretResult",
        ),
    },
    "listArpTable": {
      description:
        "The ListArpTable from ExpressRouteCircuit operation retrieves the currently advertised arp table associated with the ExpressRouteCircuits in a resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listArpTable"],
          "listArpTable",
          args,
          false,
        ),
    },
    "listRoutesTable": {
      description:
        "The ListRoutesTable from ExpressRouteCircuit operation retrieves the currently advertised routes table associated with the ExpressRouteCircuits in a resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRoutesTable"],
          "listRoutesTable",
          args,
          false,
        ),
    },
  },
};
