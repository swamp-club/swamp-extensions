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

// Auto-generated extension model for @swamp/azure/network/network-watcher-connection-monitor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkWatchers/connectionMonitors.
 *
 * Information about the connection monitor.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionMonitors/{connectionMonitorName}",
    "lro": true,
    "query": [
      {
        "arg": "migrate",
        "wire": "migrate",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionMonitors/{connectionMonitorName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionMonitors/{connectionMonitorName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionMonitors/{connectionMonitorName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionMonitors",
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
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionMonitors/{connectionMonitorName}/stop",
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
    ],
  },
  "query": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionMonitors/{connectionMonitorName}/query",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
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
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionMonitors/{connectionMonitorName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "networkWatchers/connectionMonitors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkWatchers/{networkWatcherName}/connectionMonitors/{connectionMonitorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkWatcherName": "networkWatcherName",
      "connectionMonitorName": "name",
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
    ],
    "fieldVersions": [
      [
        "properties.endpoints",
        "2019-11-01",
        null,
      ],
      [
        "properties.endpoints[].name",
        "2019-11-01",
        null,
      ],
      [
        "properties.endpoints[].type",
        "2020-06-01",
        null,
      ],
      [
        "properties.endpoints[].resourceId",
        "2019-11-01",
        null,
      ],
      [
        "properties.endpoints[].address",
        "2019-11-01",
        null,
      ],
      [
        "properties.endpoints[].filter",
        "2019-11-01",
        null,
      ],
      [
        "properties.endpoints[].filter.type",
        "2019-11-01",
        null,
      ],
      [
        "properties.endpoints[].filter.items",
        "2019-11-01",
        null,
      ],
      [
        "properties.endpoints[].filter.items[].type",
        "2019-11-01",
        null,
      ],
      [
        "properties.endpoints[].filter.items[].address",
        "2019-11-01",
        null,
      ],
      [
        "properties.endpoints[].scope",
        "2020-06-01",
        null,
      ],
      [
        "properties.endpoints[].scope.include",
        "2020-06-01",
        null,
      ],
      [
        "properties.endpoints[].scope.include[].address",
        "2020-06-01",
        null,
      ],
      [
        "properties.endpoints[].scope.exclude",
        "2020-06-01",
        null,
      ],
      [
        "properties.endpoints[].scope.exclude[].address",
        "2020-06-01",
        null,
      ],
      [
        "properties.endpoints[].coverageLevel",
        "2020-06-01",
        null,
      ],
      [
        "properties.endpoints[].locationDetails",
        "2023-11-01",
        null,
      ],
      [
        "properties.endpoints[].locationDetails.region",
        "2023-11-01",
        null,
      ],
      [
        "properties.endpoints[].subscriptionId",
        "2023-11-01",
        null,
      ],
      [
        "properties.testConfigurations",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].name",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].testFrequencySec",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].protocol",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].preferredIPVersion",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].httpConfiguration",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].httpConfiguration.port",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].httpConfiguration.method",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].httpConfiguration.path",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].httpConfiguration.requestHeaders",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].httpConfiguration.requestHeaders[].name",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].httpConfiguration.requestHeaders[].value",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].httpConfiguration.validStatusCodeRanges",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].httpConfiguration.preferHTTPS",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].tcpConfiguration",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].tcpConfiguration.port",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].tcpConfiguration.disableTraceRoute",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].tcpConfiguration.destinationPortBehavior",
        "2020-06-01",
        null,
      ],
      [
        "properties.testConfigurations[].icmpConfiguration",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].icmpConfiguration.disableTraceRoute",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].successThreshold",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].successThreshold.checksFailedPercent",
        "2019-11-01",
        null,
      ],
      [
        "properties.testConfigurations[].successThreshold.roundTripTimeMs",
        "2019-11-01",
        null,
      ],
      [
        "properties.testGroups",
        "2019-11-01",
        null,
      ],
      [
        "properties.testGroups[].name",
        "2019-11-01",
        null,
      ],
      [
        "properties.testGroups[].disable",
        "2019-11-01",
        null,
      ],
      [
        "properties.testGroups[].testConfigurations",
        "2019-11-01",
        null,
      ],
      [
        "properties.testGroups[].sources",
        "2019-11-01",
        null,
      ],
      [
        "properties.testGroups[].destinations",
        "2019-11-01",
        null,
      ],
      [
        "properties.outputs",
        "2019-11-01",
        null,
      ],
      [
        "properties.outputs[].type",
        "2019-11-01",
        null,
      ],
      [
        "properties.outputs[].workspaceSettings",
        "2019-11-01",
        null,
      ],
      [
        "properties.outputs[].workspaceSettings.workspaceResourceId",
        "2019-11-01",
        null,
      ],
      [
        "properties.notes",
        "2019-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConnectionMonitorSourceInput = z.object({
  "resourceId": z.string().describe(
    "The ID of the resource used as the source by connection monitor.",
  ),
  "port": z.number().int().describe(
    "The source port used by connection monitor.",
  ).nullish(),
});

const ConnectionMonitorDestinationInput = z.object({
  "resourceId": z.string().describe(
    "The ID of the resource used as the destination by connection monitor.",
  ).nullish(),
  "address": z.string().describe(
    "Address of the connection monitor destination (IP or domain name).",
  ).nullish(),
  "port": z.number().int().describe(
    "The destination port used by connection monitor.",
  ).nullish(),
});

const ConnectionMonitorEndpointFilterItemInput = z.object({
  "type": z.string().describe(
    "The type of item included in the filter. Currently only 'AgentAddress' is supported. Known values: AgentAddress.",
  ).nullish(),
  "address": z.string().describe("The address of the filter item.").nullish(),
});

const ConnectionMonitorEndpointFilterInput = z.object({
  "type": z.string().describe(
    "The behavior of the endpoint filter. Currently only 'Include' is supported. Known values: Include.",
  ).nullish(),
  "items": z.array(ConnectionMonitorEndpointFilterItemInput).describe(
    "List of items in the filter.",
  ).nullish(),
});

const ConnectionMonitorEndpointScopeItemInput = z.object({
  "address": z.string().describe(
    "The address of the endpoint item. Supported types are IPv4/IPv6 subnet mask or IPv4/IPv6 IP address.",
  ).nullish(),
});

const ConnectionMonitorEndpointScopeInput = z.object({
  "include": z.array(ConnectionMonitorEndpointScopeItemInput).describe(
    "List of items which needs to be included to the endpoint scope.",
  ).nullish(),
  "exclude": z.array(ConnectionMonitorEndpointScopeItemInput).describe(
    "List of items which needs to be excluded from the endpoint scope.",
  ).nullish(),
});

const ConnectionMonitorEndpointLocationDetailsInput = z.object({
  "region": z.string().describe("Region for connection monitor endpoint.")
    .nullish(),
});

const ConnectionMonitorEndpointInput = z.object({
  "name": z.string().describe("The name of the connection monitor endpoint."),
  "type": z.string().describe(
    "The endpoint type. Known values: AzureVM, AzureVNet, AzureSubnet, ExternalAddress, MMAWorkspaceMachine, MMAWorkspaceNetwork, AzureArcVM, AzureVMSS, AzureArcNetwork.",
  ).nullish(),
  "resourceId": z.string().describe(
    "Resource ID of the connection monitor endpoint are supported for AzureVM, AzureVMSS, AzureVNet, AzureSubnet, MMAWorkspaceMachine, MMAWorkspaceNetwork, AzureArcVM endpoint type.",
  ).nullish(),
  "address": z.string().describe(
    "Address of the connection monitor endpoint. Supported for AzureVM, ExternalAddress, ArcMachine, MMAWorkspaceMachine endpoint type.",
  ).nullish(),
  "filter": ConnectionMonitorEndpointFilterInput.describe(
    "Filter field is getting deprecated and should not be used. Instead use Include/Exclude scope fields for it.",
  ).nullish(),
  "scope": ConnectionMonitorEndpointScopeInput.describe(
    "Endpoint scope defines which target resource to monitor in case of compound resource endpoints like VMSS, AzureSubnet, AzureVNet, MMAWorkspaceNetwork, AzureArcNetwork.",
  ).nullish(),
  "coverageLevel": z.string().describe(
    "Test coverage for the endpoint. Known values: Default, Low, BelowAverage, Average, AboveAverage, Full.",
  ).nullish(),
  "locationDetails": ConnectionMonitorEndpointLocationDetailsInput.describe(
    "Location details is optional and only being used for 'AzureArcNetwork' type endpoints, which contains region details.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "Subscription ID for connection monitor endpoint. It's an optional parameter which is being used for 'AzureArcNetwork' type endpoint.",
  ).nullish(),
});

const HttpHeaderInput = z.object({
  "name": z.string().describe("The name in HTTP header.").nullish(),
  "value": z.string().describe("The value in HTTP header.").nullish(),
});

const ConnectionMonitorHttpConfigurationInput = z.object({
  "port": z.number().int().describe("The port to connect to.").nullish(),
  "method": z.string().describe(
    "The HTTP method to use. Known values: Get, Post.",
  ).nullish(),
  "path": z.string().describe(
    'The path component of the URI. For instance, "/dir1/dir2".',
  ).nullish(),
  "requestHeaders": z.array(HttpHeaderInput).describe(
    "The HTTP headers to transmit with the request.",
  ).nullish(),
  "validStatusCodeRanges": z.array(z.string()).describe(
    'HTTP status codes to consider successful. For instance, "2xx,301-304,418".',
  ).nullish(),
  "preferHTTPS": z.boolean().describe(
    "Value indicating whether HTTPS is preferred over HTTP in cases where the choice is not explicit.",
  ).nullish(),
});

const ConnectionMonitorTcpConfigurationInput = z.object({
  "port": z.number().int().describe("The port to connect to.").nullish(),
  "disableTraceRoute": z.boolean().describe(
    "Value indicating whether path evaluation with trace route should be disabled.",
  ).nullish(),
  "destinationPortBehavior": z.string().describe(
    "Destination port behavior. Known values: None, ListenIfAvailable.",
  ).nullish(),
});

const ConnectionMonitorIcmpConfigurationInput = z.object({
  "disableTraceRoute": z.boolean().describe(
    "Value indicating whether path evaluation with trace route should be disabled.",
  ).nullish(),
});

const ConnectionMonitorSuccessThresholdInput = z.object({
  "checksFailedPercent": z.number().int().describe(
    "The maximum percentage of failed checks permitted for a test to evaluate as successful.",
  ).nullish(),
  "roundTripTimeMs": z.number().describe(
    "The maximum round-trip time in milliseconds permitted for a test to evaluate as successful.",
  ).nullish(),
});

const ConnectionMonitorTestConfigurationInput = z.object({
  "name": z.string().describe(
    "The name of the connection monitor test configuration.",
  ),
  "testFrequencySec": z.number().int().describe(
    "The frequency of test evaluation, in seconds.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol to use in test evaluation. Known values: Tcp, Http, Icmp.",
  ),
  "preferredIPVersion": z.string().describe(
    "The preferred IP version to use in test evaluation. The connection monitor may choose to use a different version depending on other parameters. Known values: IPv4, IPv6.",
  ).nullish(),
  "httpConfiguration": ConnectionMonitorHttpConfigurationInput.describe(
    "The parameters used to perform test evaluation over HTTP.",
  ).nullish(),
  "tcpConfiguration": ConnectionMonitorTcpConfigurationInput.describe(
    "The parameters used to perform test evaluation over TCP.",
  ).nullish(),
  "icmpConfiguration": ConnectionMonitorIcmpConfigurationInput.describe(
    "The parameters used to perform test evaluation over ICMP.",
  ).nullish(),
  "successThreshold": ConnectionMonitorSuccessThresholdInput.describe(
    "The threshold for declaring a test successful.",
  ).nullish(),
});

const ConnectionMonitorTestGroupInput = z.object({
  "name": z.string().describe("The name of the connection monitor test group."),
  "disable": z.boolean().describe(
    "Value indicating whether test group is disabled.",
  ).nullish(),
  "testConfigurations": z.array(z.string()).describe(
    "List of test configuration names.",
  ),
  "sources": z.array(z.string()).describe("List of source endpoint names."),
  "destinations": z.array(z.string()).describe(
    "List of destination endpoint names.",
  ),
});

const ConnectionMonitorWorkspaceSettingsInput = z.object({
  "workspaceResourceId": z.string().describe(
    "Log analytics workspace resource ID.",
  ).nullish(),
});

const ConnectionMonitorOutputInput = z.object({
  "type": z.string().describe(
    'Connection monitor output destination type. Currently, only "Workspace" is supported. Known values: Workspace.',
  ).nullish(),
  "workspaceSettings": ConnectionMonitorWorkspaceSettingsInput.describe(
    "Describes the settings for producing output into a log analytics workspace.",
  ).nullish(),
});

const ConnectionMonitorParametersInput = z.object({
  "source": ConnectionMonitorSourceInput.describe(
    "Describes the source of connection monitor.",
  ).nullish(),
  "destination": ConnectionMonitorDestinationInput.describe(
    "Describes the destination of connection monitor.",
  ).nullish(),
  "autoStart": z.boolean().describe(
    "Determines if the connection monitor will start automatically once created.",
  ).nullish(),
  "monitoringIntervalInSeconds": z.number().int().describe(
    "Monitoring interval in seconds.",
  ).nullish(),
  "endpoints": z.array(ConnectionMonitorEndpointInput).describe(
    "List of connection monitor endpoints.",
  ).nullish(),
  "testConfigurations": z.array(ConnectionMonitorTestConfigurationInput)
    .describe("List of connection monitor test configurations.").nullish(),
  "testGroups": z.array(ConnectionMonitorTestGroupInput).describe(
    "List of connection monitor test groups.",
  ).nullish(),
  "outputs": z.array(ConnectionMonitorOutputInput).describe(
    "List of connection monitor outputs.",
  ).nullish(),
  "notes": z.string().describe(
    "Optional notes to be associated with the connection monitor.",
  ).nullish(),
});

const ConnectionMonitorSourceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const ConnectionMonitorDestinationCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
  "address": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const ConnectionMonitorEndpointFilterItemCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "address": z.string().nullish(),
});

const ConnectionMonitorEndpointFilterCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "items": z.array(ConnectionMonitorEndpointFilterItemCreate).nullish(),
});

const ConnectionMonitorEndpointScopeItemCreate: z.ZodType = z.object({
  "address": z.string().nullish(),
});

const ConnectionMonitorEndpointScopeCreate: z.ZodType = z.object({
  "include": z.array(ConnectionMonitorEndpointScopeItemCreate).nullish(),
  "exclude": z.array(ConnectionMonitorEndpointScopeItemCreate).nullish(),
});

const ConnectionMonitorEndpointLocationDetailsCreate: z.ZodType = z.object({
  "region": z.string().nullish(),
});

const ConnectionMonitorEndpointCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "address": z.string().nullish(),
  "filter": ConnectionMonitorEndpointFilterCreate.nullish(),
  "scope": ConnectionMonitorEndpointScopeCreate.nullish(),
  "coverageLevel": z.string().nullish(),
  "locationDetails": ConnectionMonitorEndpointLocationDetailsCreate.nullish(),
  "subscriptionId": z.string().nullish(),
});

const HttpHeaderCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ConnectionMonitorHttpConfigurationCreate: z.ZodType = z.object({
  "port": z.number().int().nullish(),
  "method": z.string().nullish(),
  "path": z.string().nullish(),
  "requestHeaders": z.array(HttpHeaderCreate).nullish(),
  "validStatusCodeRanges": z.array(z.string()).nullish(),
  "preferHTTPS": z.boolean().nullish(),
});

const ConnectionMonitorTcpConfigurationCreate: z.ZodType = z.object({
  "port": z.number().int().nullish(),
  "disableTraceRoute": z.boolean().nullish(),
  "destinationPortBehavior": z.string().nullish(),
});

const ConnectionMonitorIcmpConfigurationCreate: z.ZodType = z.object({
  "disableTraceRoute": z.boolean().nullish(),
});

const ConnectionMonitorSuccessThresholdCreate: z.ZodType = z.object({
  "checksFailedPercent": z.number().int().nullish(),
  "roundTripTimeMs": z.number().nullish(),
});

const ConnectionMonitorTestConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "testFrequencySec": z.number().int().nullish(),
  "protocol": z.string().nullish(),
  "preferredIPVersion": z.string().nullish(),
  "httpConfiguration": ConnectionMonitorHttpConfigurationCreate.nullish(),
  "tcpConfiguration": ConnectionMonitorTcpConfigurationCreate.nullish(),
  "icmpConfiguration": ConnectionMonitorIcmpConfigurationCreate.nullish(),
  "successThreshold": ConnectionMonitorSuccessThresholdCreate.nullish(),
});

const ConnectionMonitorTestGroupCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "disable": z.boolean().nullish(),
  "testConfigurations": z.array(z.string()).nullish(),
  "sources": z.array(z.string()).nullish(),
  "destinations": z.array(z.string()).nullish(),
});

const ConnectionMonitorWorkspaceSettingsCreate: z.ZodType = z.object({
  "workspaceResourceId": z.string().nullish(),
});

const ConnectionMonitorOutputCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "workspaceSettings": ConnectionMonitorWorkspaceSettingsCreate.nullish(),
});

const ConnectionMonitorParametersCreate: z.ZodType = z.object({
  "source": ConnectionMonitorSourceCreate.nullish(),
  "destination": ConnectionMonitorDestinationCreate.nullish(),
  "autoStart": z.boolean().nullish(),
  "monitoringIntervalInSeconds": z.number().int().nullish(),
  "endpoints": z.array(ConnectionMonitorEndpointCreate).nullish(),
  "testConfigurations": z.array(ConnectionMonitorTestConfigurationCreate)
    .nullish(),
  "testGroups": z.array(ConnectionMonitorTestGroupCreate).nullish(),
  "outputs": z.array(ConnectionMonitorOutputCreate).nullish(),
  "notes": z.string().nullish(),
});

const ConnectionMonitorSource = z.looseObject({
  "resourceId": z.string().describe(
    "The ID of the resource used as the source by connection monitor.",
  ).nullish(),
  "port": z.number().int().describe(
    "The source port used by connection monitor.",
  ).nullish(),
});

const ConnectionMonitorDestination = z.looseObject({
  "resourceId": z.string().describe(
    "The ID of the resource used as the destination by connection monitor.",
  ).nullish(),
  "address": z.string().describe(
    "Address of the connection monitor destination (IP or domain name).",
  ).nullish(),
  "port": z.number().int().describe(
    "The destination port used by connection monitor.",
  ).nullish(),
});

const ConnectionMonitorEndpointFilterItem = z.looseObject({
  "type": z.string().describe(
    "The type of item included in the filter. Currently only 'AgentAddress' is supported.",
  ).nullish(),
  "address": z.string().describe("The address of the filter item.").nullish(),
});

const ConnectionMonitorEndpointFilter = z.looseObject({
  "type": z.string().describe(
    "The behavior of the endpoint filter. Currently only 'Include' is supported.",
  ).nullish(),
  "items": z.array(ConnectionMonitorEndpointFilterItem).describe(
    "List of items in the filter.",
  ).nullish(),
});

const ConnectionMonitorEndpointScopeItem = z.looseObject({
  "address": z.string().describe(
    "The address of the endpoint item. Supported types are IPv4/IPv6 subnet mask or IPv4/IPv6 IP address.",
  ).nullish(),
});

const ConnectionMonitorEndpointScope = z.looseObject({
  "include": z.array(ConnectionMonitorEndpointScopeItem).describe(
    "List of items which needs to be included to the endpoint scope.",
  ).nullish(),
  "exclude": z.array(ConnectionMonitorEndpointScopeItem).describe(
    "List of items which needs to be excluded from the endpoint scope.",
  ).nullish(),
});

const ConnectionMonitorEndpointLocationDetails = z.looseObject({
  "region": z.string().describe("Region for connection monitor endpoint.")
    .nullish(),
});

const ConnectionMonitorEndpoint = z.looseObject({
  "name": z.string().describe("The name of the connection monitor endpoint.")
    .nullish(),
  "type": z.string().describe("The endpoint type.").nullish(),
  "resourceId": z.string().describe(
    "Resource ID of the connection monitor endpoint are supported for AzureVM, AzureVMSS, AzureVNet, AzureSubnet, MMAWorkspaceMachine, MMAWorkspaceNetwork, AzureArcVM endpoint type.",
  ).nullish(),
  "address": z.string().describe(
    "Address of the connection monitor endpoint. Supported for AzureVM, ExternalAddress, ArcMachine, MMAWorkspaceMachine endpoint type.",
  ).nullish(),
  "filter": ConnectionMonitorEndpointFilter.describe(
    "Filter field is getting deprecated and should not be used. Instead use Include/Exclude scope fields for it.",
  ).nullish(),
  "scope": ConnectionMonitorEndpointScope.describe(
    "Endpoint scope defines which target resource to monitor in case of compound resource endpoints like VMSS, AzureSubnet, AzureVNet, MMAWorkspaceNetwork, AzureArcNetwork.",
  ).nullish(),
  "coverageLevel": z.string().describe("Test coverage for the endpoint.")
    .nullish(),
  "locationDetails": ConnectionMonitorEndpointLocationDetails.describe(
    "Location details is optional and only being used for 'AzureArcNetwork' type endpoints, which contains region details.",
  ).nullish(),
  "subscriptionId": z.string().describe(
    "Subscription ID for connection monitor endpoint. It's an optional parameter which is being used for 'AzureArcNetwork' type endpoint.",
  ).nullish(),
});

const HttpHeader = z.looseObject({
  "name": z.string().describe("The name in HTTP header.").nullish(),
  "value": z.string().describe("The value in HTTP header.").nullish(),
});

const ConnectionMonitorHttpConfiguration = z.looseObject({
  "port": z.number().int().describe("The port to connect to.").nullish(),
  "method": z.string().describe("The HTTP method to use.").nullish(),
  "path": z.string().describe(
    'The path component of the URI. For instance, "/dir1/dir2".',
  ).nullish(),
  "requestHeaders": z.array(HttpHeader).describe(
    "The HTTP headers to transmit with the request.",
  ).nullish(),
  "validStatusCodeRanges": z.array(z.string()).describe(
    'HTTP status codes to consider successful. For instance, "2xx,301-304,418".',
  ).nullish(),
  "preferHTTPS": z.boolean().describe(
    "Value indicating whether HTTPS is preferred over HTTP in cases where the choice is not explicit.",
  ).nullish(),
});

const ConnectionMonitorTcpConfiguration = z.looseObject({
  "port": z.number().int().describe("The port to connect to.").nullish(),
  "disableTraceRoute": z.boolean().describe(
    "Value indicating whether path evaluation with trace route should be disabled.",
  ).nullish(),
  "destinationPortBehavior": z.string().describe("Destination port behavior.")
    .nullish(),
});

const ConnectionMonitorIcmpConfiguration = z.looseObject({
  "disableTraceRoute": z.boolean().describe(
    "Value indicating whether path evaluation with trace route should be disabled.",
  ).nullish(),
});

const ConnectionMonitorSuccessThreshold = z.looseObject({
  "checksFailedPercent": z.number().int().describe(
    "The maximum percentage of failed checks permitted for a test to evaluate as successful.",
  ).nullish(),
  "roundTripTimeMs": z.number().describe(
    "The maximum round-trip time in milliseconds permitted for a test to evaluate as successful.",
  ).nullish(),
});

const ConnectionMonitorTestConfiguration = z.looseObject({
  "name": z.string().describe(
    "The name of the connection monitor test configuration.",
  ).nullish(),
  "testFrequencySec": z.number().int().describe(
    "The frequency of test evaluation, in seconds.",
  ).nullish(),
  "protocol": z.string().describe("The protocol to use in test evaluation.")
    .nullish(),
  "preferredIPVersion": z.string().describe(
    "The preferred IP version to use in test evaluation. The connection monitor may choose to use a different version depending on other parameters.",
  ).nullish(),
  "httpConfiguration": ConnectionMonitorHttpConfiguration.describe(
    "The parameters used to perform test evaluation over HTTP.",
  ).nullish(),
  "tcpConfiguration": ConnectionMonitorTcpConfiguration.describe(
    "The parameters used to perform test evaluation over TCP.",
  ).nullish(),
  "icmpConfiguration": ConnectionMonitorIcmpConfiguration.describe(
    "The parameters used to perform test evaluation over ICMP.",
  ).nullish(),
  "successThreshold": ConnectionMonitorSuccessThreshold.describe(
    "The threshold for declaring a test successful.",
  ).nullish(),
});

const ConnectionMonitorTestGroup = z.looseObject({
  "name": z.string().describe("The name of the connection monitor test group.")
    .nullish(),
  "disable": z.boolean().describe(
    "Value indicating whether test group is disabled.",
  ).nullish(),
  "testConfigurations": z.array(z.string()).describe(
    "List of test configuration names.",
  ).nullish(),
  "sources": z.array(z.string()).describe("List of source endpoint names.")
    .nullish(),
  "destinations": z.array(z.string()).describe(
    "List of destination endpoint names.",
  ).nullish(),
});

const ConnectionMonitorWorkspaceSettings = z.looseObject({
  "workspaceResourceId": z.string().describe(
    "Log analytics workspace resource ID.",
  ).nullish(),
});

const ConnectionMonitorOutput = z.looseObject({
  "type": z.string().describe(
    'Connection monitor output destination type. Currently, only "Workspace" is supported.',
  ).nullish(),
  "workspaceSettings": ConnectionMonitorWorkspaceSettings.describe(
    "Describes the settings for producing output into a log analytics workspace.",
  ).nullish(),
});

const ConnectionMonitorResultProperties = z.looseObject({
  "source": ConnectionMonitorSource.describe(
    "Describes the source of connection monitor.",
  ).nullish(),
  "destination": ConnectionMonitorDestination.describe(
    "Describes the destination of connection monitor.",
  ).nullish(),
  "autoStart": z.boolean().describe(
    "Determines if the connection monitor will start automatically once created.",
  ).nullish(),
  "monitoringIntervalInSeconds": z.number().int().describe(
    "Monitoring interval in seconds.",
  ).nullish(),
  "endpoints": z.array(ConnectionMonitorEndpoint).describe(
    "List of connection monitor endpoints.",
  ).nullish(),
  "testConfigurations": z.array(ConnectionMonitorTestConfiguration).describe(
    "List of connection monitor test configurations.",
  ).nullish(),
  "testGroups": z.array(ConnectionMonitorTestGroup).describe(
    "List of connection monitor test groups.",
  ).nullish(),
  "outputs": z.array(ConnectionMonitorOutput).describe(
    "List of connection monitor outputs.",
  ).nullish(),
  "notes": z.string().describe(
    "Optional notes to be associated with the connection monitor.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the connection monitor.",
  ).nullish(),
  "startTime": z.string().describe(
    "The date and time when the connection monitor was started.",
  ).nullish(),
  "monitoringStatus": z.string().describe(
    "The monitoring status of the connection monitor.",
  ).nullish(),
  "connectionMonitorType": z.string().describe("Type of connection monitor.")
    .nullish(),
});

const ConnectionMonitorResult = z.looseObject({
  "id": z.string().describe("ID of the connection monitor.").nullish(),
  "name": z.string().describe("The name of the connection monitor.").nullish(),
  "type": z.string().describe("Connection monitor type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "location": z.string().describe("Connection monitor location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Connection monitor tags.",
  ).nullish(),
  "properties": ConnectionMonitorResultProperties.describe(
    "Properties of the connection monitor result.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ConnectionMonitorParametersCreate.nullish(),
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
  "networkWatcherName": z.string().describe(
    "Path parameter networkWatcherName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the network-watcher-connection-monitor (path parameter connectionMonitorName).",
  ).optional(),
  "location": z.string().describe("Connection monitor location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Connection monitor tags.",
  ).nullish(),
  "properties": ConnectionMonitorParametersInput.describe(
    "Properties of the connection monitor.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkWatchers/connectionMonitors. Registered at `@swamp/azure/network/network-watcher-connection-monitor`. */
export const model = {
  type: "@swamp/azure/network/network-watcher-connection-monitor",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: query, start",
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
        "Microsoft.Network/networkWatchers/connectionMonitors as last read from Azure",
      schema: ConnectionMonitorResult,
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
        "A network-watcher-connection-monitor found by list, named from its ARM ID",
      schema: ConnectionMonitorResult,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-watcher-connection-monitor, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "migrate": z.string().describe(
          "Value indicating whether connection monitor V1 should be migrated to V2 format.",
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
      description: "Gets a connection monitor by name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-watcher-connection-monitor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update tags of the specified connection monitor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified connection monitor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-watcher-connection-monitor resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "stop": {
      description: "Stops the specified connection monitor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "query": {
      description: "Query a snapshot of the most recent connection states.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["query"], "query", args, true),
    },
    "start": {
      description: "Starts the specified connection monitor.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
  },
};
