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

// Auto-generated extension model for @swamp/azure/network/network-interface
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/networkInterfaces.
 *
 * A network interface in a resource group.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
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
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}",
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
      "2015-05-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/networkInterfaces",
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
  "list:listCloudServiceNetworkInterfaces": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/microsoft.Compute/cloudServices/{cloudServiceName}/networkInterfaces",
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
    ],
    "pathArgs": {
      "cloudServiceName": "cloudServiceName",
    },
  },
  "getEffectiveRouteTable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}/effectiveRouteTable",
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
    ],
  },
  "listEffectiveNetworkSecurityGroups": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}/effectiveNetworkSecurityGroups",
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
    ],
  },
  "networkInterfaceLoadBalancersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}/loadBalancers",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "networkInterfaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/networkInterfaces/{networkInterfaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkInterfaceName": "name",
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
        "properties.networkSecurityGroup",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.location",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.tags",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.flushConnection",
        "2022-01-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.description",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.protocol",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.sourcePortRange",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.destinationPortRange",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.sourceAddressPrefix",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.sourceAddressPrefixes",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.sourceApplicationSecurityGroups",
        "2017-09-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.sourceApplicationSecurityGroups[].id",
        "2017-09-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.sourceApplicationSecurityGroups[].name",
        "2025-05-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.sourceApplicationSecurityGroups[].location",
        "2017-09-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.sourceApplicationSecurityGroups[].tags",
        "2017-09-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.sourceApplicationSecurityGroups[].properties",
        "2017-09-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.destinationAddressPrefix",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.destinationAddressPrefixes",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.destinationApplicationSecurityGroups",
        "2017-09-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.destinationApplicationSecurityGroups[].id",
        "2017-09-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.destinationApplicationSecurityGroups[].name",
        "2025-05-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.destinationApplicationSecurityGroups[].location",
        "2017-09-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.destinationApplicationSecurityGroups[].tags",
        "2017-09-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.destinationApplicationSecurityGroups[].properties",
        "2017-09-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.sourcePortRanges",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.destinationPortRanges",
        "2017-06-01",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.access",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.priority",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkSecurityGroup.properties.securityRules[].properties.direction",
        "2015-06-15",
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
        "properties.ipConfigurations[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.gatewayLoadBalancer",
        "2021-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.gatewayLoadBalancer.id",
        "2021-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].id",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].name",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].location",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].tags",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationNetworkInterfaceIPConfiguration",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.id",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.name",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.privateIPAddress",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.privateIPAllocationMethod",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.privateIPAddressVersion",
        "2019-04-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.subnet",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.subnet.id",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.subnet.name",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.subnet.properties",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.publicIPAddress",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.publicIPAddress.id",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.publicIPAddress.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.publicIPAddress.location",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.publicIPAddress.tags",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.publicIPAddress.properties",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.publicIPAddress.extendedLocation",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.publicIPAddress.sku",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.publicIPAddress.zones",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.publicIPPrefix",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.publicIPPrefix.id",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.gatewayLoadBalancer",
        "2021-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.gatewayLoadBalancer.id",
        "2021-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.ddosSettings",
        "2025-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.ddosSettings.ddosCustomPolicy",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.properties.enableConnectionTracking",
        "2025-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationLoadBalancerFrontEndIPConfiguration.zones",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.virtualNetworkTaps[].properties.destinationPort",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationGatewayBackendAddressPools",
        "2016-03-30",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationGatewayBackendAddressPools[].id",
        "2016-03-30",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationGatewayBackendAddressPools[].properties",
        "2016-03-30",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationGatewayBackendAddressPools[].properties.backendAddresses",
        "2016-03-30",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationGatewayBackendAddressPools[].properties.backendAddresses[].fqdn",
        "2016-03-30",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationGatewayBackendAddressPools[].properties.backendAddresses[].ipAddress",
        "2016-03-30",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationGatewayBackendAddressPools[].name",
        "2016-03-30",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.location",
        "2020-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.tunnelInterfaces",
        "2021-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.tunnelInterfaces[].port",
        "2021-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.tunnelInterfaces[].identifier",
        "2021-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.tunnelInterfaces[].protocol",
        "2021-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.tunnelInterfaces[].type",
        "2021-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.loadBalancerBackendAddresses",
        "2020-04-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.loadBalancerBackendAddresses[].properties",
        "2020-04-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.loadBalancerBackendAddresses[].properties.virtualNetwork",
        "2020-04-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.loadBalancerBackendAddresses[].properties.virtualNetwork.id",
        "2020-04-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.loadBalancerBackendAddresses[].properties.subnet",
        "2020-11-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.loadBalancerBackendAddresses[].properties.subnet.id",
        "2020-11-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.loadBalancerBackendAddresses[].properties.ipAddress",
        "2020-04-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.loadBalancerBackendAddresses[].properties.loadBalancerFrontendIPConfiguration",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.loadBalancerBackendAddresses[].properties.loadBalancerFrontendIPConfiguration.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.loadBalancerBackendAddresses[].properties.adminState",
        "2021-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.loadBalancerBackendAddresses[].name",
        "2020-04-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.drainPeriodInSeconds",
        "2021-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.virtualNetwork",
        "2022-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.virtualNetwork.id",
        "2022-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].properties.syncMode",
        "2023-04-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.frontendIPConfiguration",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.frontendIPConfiguration.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.protocol",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.frontendPort",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.backendPort",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.idleTimeoutInMinutes",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.enableFloatingIP",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.enableTcpReset",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.frontendPortRangeStart",
        "2021-03-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.frontendPortRangeEnd",
        "2021-03-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.backendAddressPool",
        "2021-03-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.loadBalancerInboundNatRules[].properties.backendAddressPool.id",
        "2021-03-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.privateIPAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.privateIPAddressPrefixLength",
        "2023-11-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.privateIPAllocationMethod",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.privateIPAddressVersion",
        "2016-03-30",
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
        "properties.ipConfigurations[].properties.subnet.name",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.addressPrefix",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.addressPrefixes",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.location",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.tags",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.properties.flushConnection",
        "2022-01-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.properties.securityRules",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.properties.securityRules[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.properties.securityRules[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.properties.securityRules[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable.id",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable.location",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable.tags",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable.properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable.properties.routes",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable.properties.routes[].id",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable.properties.routes[].name",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable.properties.routes[].properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable.properties.disableBgpRoutePropagation",
        "2017-10-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.routeTable.properties.disablePeeringRoute",
        "2025-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.natGateway",
        "2019-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.natGateway.id",
        "2019-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpoints",
        "2017-06-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpoints[].service",
        "2017-06-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpoints[].networkIdentifier",
        "2024-01-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpoints[].networkIdentifier.id",
        "2024-01-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpoints[].locations",
        "2017-06-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].id",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].name",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].location",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].tags",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].properties",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].properties.serviceEndpointPolicyDefinitions",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].properties.serviceEndpointPolicyDefinitions[].id",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].properties.serviceEndpointPolicyDefinitions[].name",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].properties.serviceEndpointPolicyDefinitions[].properties",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].properties.serviceAlias",
        "2021-03-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].properties.contextualServiceEndpointPolicies",
        "2021-03-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.ipAllocations",
        "2020-03-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.ipAllocations[].id",
        "2020-03-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.delegations",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.delegations[].id",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.delegations[].properties",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.delegations[].properties.serviceName",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.delegations[].name",
        "2018-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.delegations[].type",
        "2020-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.privateEndpointNetworkPolicies",
        "2019-04-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.privateLinkServiceNetworkPolicies",
        "2019-04-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations",
        "2022-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations[].id",
        "2022-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations[].properties",
        "2022-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations[].properties.subnet",
        "2022-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations[].properties.subnet.id",
        "2022-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations[].name",
        "2022-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.sharingScope",
        "2023-11-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.defaultOutboundAccess",
        "2023-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceGateway",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.subnet.properties.serviceGateway.id",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.primary",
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
        "properties.ipConfigurations[].properties.publicIPAddress.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.location",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.tags",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.publicIPAllocationMethod",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.publicIPAddressVersion",
        "2016-03-30",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.dnsSettings",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.dnsSettings.domainNameLabel",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.dnsSettings.domainNameLabelScope",
        "2022-11-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.dnsSettings.fqdn",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.dnsSettings.reverseFqdn",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.ddosSettings",
        "2018-11-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.ddosSettings.protectionMode",
        "2022-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.ddosSettings.ddosCustomPolicy",
        "2025-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.ddosSettings.ddosCustomPolicy.id",
        "2018-11-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.ddosSettings.ddosProtectionPlan",
        "2022-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.ddosSettings.ddosProtectionPlan.id",
        "2022-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.ipTags",
        "2017-11-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.ipTags[].ipTagType",
        "2017-11-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.ipTags[].tag",
        "2017-11-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.ipTags[].firstPartyServiceTagId",
        "2025-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.ipAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.publicIPPrefix",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.publicIPPrefix.id",
        "2018-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.idleTimeoutInMinutes",
        "2015-06-15",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.servicePublicIPAddress",
        "2020-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.location",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.tags",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.idleTimeoutInMinutes",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.publicIpAddresses",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.publicIpAddresses[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.publicIpAddressesV6",
        "2024-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.publicIpAddressesV6[].id",
        "2024-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.publicIpPrefixes",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.publicIpPrefixes[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.publicIpPrefixesV6",
        "2024-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.publicIpPrefixesV6[].id",
        "2024-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.sourceVirtualNetwork",
        "2024-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.sourceVirtualNetwork.id",
        "2024-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.serviceGateway",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.serviceGateway.id",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.properties.nat64",
        "2025-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.sku",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.sku.name",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.natGateway.zones",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.migrationPhase",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.linkedPublicIPAddress",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.properties.deleteOption",
        "2021-02-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.extendedLocation",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.extendedLocation.name",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.extendedLocation.type",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.sku",
        "2017-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.sku.name",
        "2017-08-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.sku.tier",
        "2020-07-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.publicIPAddress.zones",
        "2017-06-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationSecurityGroups",
        "2017-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationSecurityGroups[].id",
        "2017-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationSecurityGroups[].name",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationSecurityGroups[].location",
        "2017-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationSecurityGroups[].tags",
        "2017-09-01",
        null,
      ],
      [
        "properties.ipConfigurations[].properties.applicationSecurityGroups[].properties",
        "2017-09-01",
        null,
      ],
      [
        "properties.dnsSettings",
        "2015-06-15",
        null,
      ],
      [
        "properties.dnsSettings.dnsServers",
        "2015-06-15",
        null,
      ],
      [
        "properties.dnsSettings.internalDnsNameLabel",
        "2015-06-15",
        null,
      ],
      [
        "properties.networkAdapterIndex",
        "2026-05-01",
        null,
      ],
      [
        "properties.enableAcceleratedNetworking",
        "2016-09-01",
        null,
      ],
      [
        "properties.disableTcpStateTracking",
        "2022-05-01",
        null,
      ],
      [
        "properties.enableIPForwarding",
        "2015-06-15",
        null,
      ],
      [
        "properties.workloadType",
        "2021-02-01",
        null,
      ],
      [
        "properties.nicType",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.location",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.tags",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].name",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.privateIPAddress",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.privateIPAllocationMethod",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.privateIPAddressVersion",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.name",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.addressPrefix",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.addressPrefixes",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.networkSecurityGroup",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.networkSecurityGroup.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.networkSecurityGroup.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.networkSecurityGroup.location",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.networkSecurityGroup.tags",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.networkSecurityGroup.properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.routeTable",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.routeTable.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.routeTable.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.routeTable.location",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.routeTable.tags",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.routeTable.properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.natGateway",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.natGateway.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceEndpoints",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceEndpoints[].service",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceEndpoints[].networkIdentifier",
        "2024-01-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceEndpoints[].locations",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceEndpointPolicies",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].name",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].location",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].tags",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.ipAllocations",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.ipAllocations[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.delegations",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.delegations[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.delegations[].properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.delegations[].name",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.delegations[].type",
        "2020-08-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.privateEndpointNetworkPolicies",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.privateLinkServiceNetworkPolicies",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations",
        "2022-09-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations[].id",
        "2022-09-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations[].properties",
        "2022-09-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations[].name",
        "2022-09-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.sharingScope",
        "2023-11-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.defaultOutboundAccess",
        "2023-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceGateway",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.subnet.properties.serviceGateway.id",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.location",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.tags",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.publicIPAllocationMethod",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.publicIPAddressVersion",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.dnsSettings",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.dnsSettings.domainNameLabel",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.dnsSettings.domainNameLabelScope",
        "2022-11-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.dnsSettings.fqdn",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.dnsSettings.reverseFqdn",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.ddosSettings",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.ddosSettings.protectionMode",
        "2022-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.ddosSettings.ddosCustomPolicy",
        "2025-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.ddosSettings.ddosProtectionPlan",
        "2022-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.ipTags",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.ipTags[].ipTagType",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.ipTags[].tag",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.ipTags[].firstPartyServiceTagId",
        "2025-09-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.ipAddress",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.publicIPPrefix",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.publicIPPrefix.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.idleTimeoutInMinutes",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.servicePublicIPAddress",
        "2020-08-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.natGateway",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.natGateway.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.natGateway.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.natGateway.location",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.natGateway.tags",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.natGateway.properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.natGateway.sku",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.natGateway.zones",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.migrationPhase",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.linkedPublicIPAddress",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.properties.deleteOption",
        "2021-02-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.extendedLocation",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.extendedLocation.name",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.extendedLocation.type",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.sku",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.sku.name",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.sku.tier",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPAddress.zones",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPPrefix",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.publicIPPrefix.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.gatewayLoadBalancer",
        "2021-02-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.gatewayLoadBalancer.id",
        "2021-02-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.ddosSettings",
        "2025-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.ddosSettings.ddosCustomPolicy",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.ddosSettings.ddosCustomPolicy.id",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].properties.enableConnectionTracking",
        "2025-09-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.loadBalancerFrontendIpConfigurations[].zones",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.privateIPAddress",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.privateIPAllocationMethod",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.name",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.addressPrefix",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.addressPrefixes",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.location",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.tags",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.networkSecurityGroup.properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.routeTable",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.routeTable.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.routeTable.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.routeTable.location",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.routeTable.tags",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.routeTable.properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.natGateway",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.natGateway.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceEndpoints",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceEndpoints[].service",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceEndpoints[].networkIdentifier",
        "2024-01-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceEndpoints[].locations",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].name",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].location",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].tags",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceEndpointPolicies[].properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.ipAllocations",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.ipAllocations[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.delegations",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.delegations[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.delegations[].properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.delegations[].name",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.delegations[].type",
        "2020-08-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.privateEndpointNetworkPolicies",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.privateLinkServiceNetworkPolicies",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations",
        "2022-09-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations[].id",
        "2022-09-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations[].properties",
        "2022-09-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.applicationGatewayIPConfigurations[].name",
        "2022-09-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.sharingScope",
        "2023-11-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.defaultOutboundAccess",
        "2023-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceGateway",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.subnet.properties.serviceGateway.id",
        "2025-05-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.primary",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].properties.privateIPAddressVersion",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.ipConfigurations[].name",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.destinationIPAddress",
        "2024-03-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.accessMode",
        "2025-01-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.visibility",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.visibility.subscriptions",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.autoApproval",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.autoApproval.subscriptions",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.fqdns",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.properties.enableProxyProtocol",
        "2020-07-01",
        null,
      ],
      [
        "properties.privateLinkService.extendedLocation",
        "2020-08-01",
        null,
      ],
      [
        "properties.privateLinkService.extendedLocation.name",
        "2020-08-01",
        null,
      ],
      [
        "properties.privateLinkService.extendedLocation.type",
        "2020-08-01",
        null,
      ],
      [
        "properties.migrationPhase",
        "2020-08-01",
        null,
      ],
      [
        "properties.auxiliaryMode",
        "2021-08-01",
        null,
      ],
      [
        "properties.auxiliarySku",
        "2022-11-01",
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
    ],
  },
  read: OPS.get,
};

const ApplicationSecurityGroupPropertiesFormatInput: z.ZodType = z.object({});

const ApplicationSecurityGroupInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the application security group.")
    .nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ApplicationSecurityGroupPropertiesFormatInput.describe(
    "Properties of the application security group.",
  ).nullish(),
});

const SecurityRulePropertiesFormatInput: z.ZodType = z.object({
  "description": z.string().describe(
    "A description for this rule. Restricted to 140 chars.",
  ).nullish(),
  "protocol": z.string().describe(
    "Network protocol this rule applies to. Known values: Tcp, Udp, Icmp, Esp, *, Ah.",
  ),
  "sourcePortRange": z.string().describe(
    "The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "destinationPortRange": z.string().describe(
    "The destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "sourceAddressPrefix": z.string().describe(
    "The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from.",
  ).nullish(),
  "sourceAddressPrefixes": z.array(z.string()).describe(
    "The CIDR or source IP ranges.",
  ).nullish(),
  "sourceApplicationSecurityGroups": z.array(ApplicationSecurityGroupInput)
    .describe("The application security group specified as source.").nullish(),
  "destinationAddressPrefix": z.string().describe(
    "The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used.",
  ).nullish(),
  "destinationAddressPrefixes": z.array(z.string()).describe(
    "The destination address prefixes. CIDR or destination IP ranges.",
  ).nullish(),
  "destinationApplicationSecurityGroups": z.array(ApplicationSecurityGroupInput)
    .describe("The application security group specified as destination.")
    .nullish(),
  "sourcePortRanges": z.array(z.string()).describe("The source port ranges.")
    .nullish(),
  "destinationPortRanges": z.array(z.string()).describe(
    "The destination port ranges.",
  ).nullish(),
  "access": z.string().describe(
    "The network traffic is allowed or denied. Known values: Allow, Deny.",
  ),
  "priority": z.number().int().describe(
    "The priority of the rule. The value can be between 100 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.",
  ),
  "direction": z.string().describe(
    "The direction of the rule. The direction specifies if rule will be evaluated on incoming or outgoing traffic. Known values: Inbound, Outbound.",
  ),
});

const SecurityRuleInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "properties": SecurityRulePropertiesFormatInput.describe(
    "Properties of the security rule.",
  ).nullish(),
});

const NetworkSecurityGroupPropertiesFormatInput: z.ZodType = z.object({
  "flushConnection": z.boolean().describe(
    "When enabled, flows created from Network Security Group connections will be re-evaluated when rules are updates. Initial enablement will trigger re-evaluation.",
  ).nullish(),
  "securityRules": z.array(SecurityRuleInput).describe(
    "A collection of security rules of the network security group.",
  ).nullish(),
});

const NetworkSecurityGroupInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the network security group.")
    .nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkSecurityGroupPropertiesFormatInput.describe(
    "Properties of the network security group.",
  ).nullish(),
});

const SubResourceInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const RouteNextHopEcmpInput: z.ZodType = z.object({
  "nextHopIpAddresses": z.array(z.string()).describe(
    "List of next hop IP addresses for ECMP routing. Must contain between 2 and 64 IP addresses.",
  ),
});

const RoutePropertiesFormatInput: z.ZodType = z.object({
  "addressPrefix": z.string().describe(
    "The destination CIDR to which the route applies.",
  ).nullish(),
  "nextHopType": z.string().describe(
    "The type of Azure hop the packet should be sent to. Known values: VirtualNetworkGateway, VnetLocal, Internet, VirtualAppliance, VirtualApplianceEcmp, None.",
  ),
  "nextHopIpAddress": z.string().describe(
    "The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.",
  ).nullish(),
  "nextHop": RouteNextHopEcmpInput.describe(
    "The next hop definition containing ECMP next hop IP addresses. Only allowed when nextHopType is VirtualApplianceEcmp.",
  ).nullish(),
});

const RouteInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the route.").nullish(),
  "properties": RoutePropertiesFormatInput.describe("Properties of the route.")
    .nullish(),
});

const RouteTablePropertiesFormatInput: z.ZodType = z.object({
  "routes": z.array(RouteInput).describe(
    "Collection of routes contained within a route table.",
  ).nullish(),
  "disableBgpRoutePropagation": z.boolean().describe(
    "Whether to disable the routes learned by BGP on that route table. True means disable.",
  ).nullish(),
  "disablePeeringRoute": z.string().describe(
    "Whether to disable the routes learned by peering on the route table. 'None' means peering routes are enabled, 'All' means all peering routes are disabled. Known values: None, All.",
  ).nullish(),
});

const RouteTableInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the route table.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": RouteTablePropertiesFormatInput.describe(
    "Properties of the route table.",
  ).nullish(),
});

const ServiceEndpointPropertiesFormatInput: z.ZodType = z.object({
  "service": z.string().describe("The type of the endpoint service.").nullish(),
  "networkIdentifier": SubResourceInput.describe(
    "SubResource as network identifier.",
  ).nullish(),
  "locations": z.array(z.string()).describe("A list of locations.").nullish(),
});

const ServiceEndpointPolicyDefinitionPropertiesFormatInput: z.ZodType = z
  .object({
    "description": z.string().describe(
      "A description for this rule. Restricted to 140 chars.",
    ).nullish(),
    "service": z.string().describe("Service endpoint name.").nullish(),
    "serviceResources": z.array(z.string()).describe(
      "A list of service resources.",
    ).nullish(),
  });

const ServiceEndpointPolicyDefinitionInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "properties": ServiceEndpointPolicyDefinitionPropertiesFormatInput.describe(
    "Properties of the service endpoint policy definition.",
  ).nullish(),
});

const ServiceEndpointPolicyPropertiesFormatInput: z.ZodType = z.object({
  "serviceEndpointPolicyDefinitions": z.array(
    ServiceEndpointPolicyDefinitionInput,
  ).describe(
    "A collection of service endpoint policy definitions of the service endpoint policy.",
  ).nullish(),
  "serviceAlias": z.string().describe(
    "The alias indicating if the policy belongs to a service",
  ).nullish(),
  "contextualServiceEndpointPolicies": z.array(z.string()).describe(
    "A collection of contextual service endpoint policy.",
  ).nullish(),
});

const ServiceEndpointPolicyInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the service endpoint policy.")
    .nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ServiceEndpointPolicyPropertiesFormatInput.describe(
    "Properties of the service end point policy.",
  ).nullish(),
});

const ServiceDelegationPropertiesFormatInput: z.ZodType = z.object({
  "serviceName": z.string().describe(
    "The name of the service to whom the subnet should be delegated (e.g. Microsoft.Sql/servers).",
  ).nullish(),
});

const DelegationInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ServiceDelegationPropertiesFormatInput.describe(
    "Properties of the subnet.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a subnet. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
});

const ApplicationGatewayIPConfigurationPropertiesFormatInput: z.ZodType = z
  .object({
    "subnet": SubResourceInput.describe(
      "Reference to the subnet resource. A subnet from where application gateway gets its private address.",
    ).nullish(),
  });

const ApplicationGatewayIPConfigurationInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayIPConfigurationPropertiesFormatInput.describe(
    "Properties of the application gateway IP configuration.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the IP configuration that is unique within an Application Gateway.",
  ).nullish(),
});

const IpamPoolPrefixAllocationPoolInput: z.ZodType = z.object({
  "id": z.string().describe(
    "Resource id of the associated Azure IpamPool resource.",
  ).nullish(),
});

const IpamPoolPrefixAllocationInput: z.ZodType = z.object({
  "pool": IpamPoolPrefixAllocationPoolInput.nullish(),
  "numberOfIpAddresses": z.string().describe(
    "Number of IP addresses to allocate.",
  ).nullish(),
});

const SubnetPropertiesFormatInput: z.ZodType = z.object({
  "addressPrefix": z.string().describe("The address prefix for the subnet.")
    .nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of address prefixes for the subnet.",
  ).nullish(),
  "networkSecurityGroup": NetworkSecurityGroupInput.describe(
    "The reference to the NetworkSecurityGroup resource.",
  ).nullish(),
  "routeTable": RouteTableInput.describe(
    "The reference to the RouteTable resource.",
  ).nullish(),
  "natGateway": SubResourceInput.describe(
    "Nat gateway associated with this subnet.",
  ).nullish(),
  "serviceEndpoints": z.array(ServiceEndpointPropertiesFormatInput).describe(
    "An array of service endpoints.",
  ).nullish(),
  "serviceEndpointPolicies": z.array(ServiceEndpointPolicyInput).describe(
    "An array of service endpoint policies.",
  ).nullish(),
  "ipAllocations": z.array(SubResourceInput).describe(
    "Array of IpAllocation which reference this subnet.",
  ).nullish(),
  "delegations": z.array(DelegationInput).describe(
    "An array of references to the delegations on the subnet.",
  ).nullish(),
  "privateEndpointNetworkPolicies": z.string().describe(
    "Enable or Disable apply network policies on private end point in the subnet. Known values: Enabled, Disabled, NetworkSecurityGroupEnabled, RouteTableEnabled.",
  ).nullish(),
  "privateLinkServiceNetworkPolicies": z.string().describe(
    "Enable or Disable apply network policies on private link service in the subnet. Known values: Enabled, Disabled.",
  ).nullish(),
  "applicationGatewayIPConfigurations": z.array(
    ApplicationGatewayIPConfigurationInput,
  ).describe(
    "Application gateway IP configurations of virtual network resource.",
  ).nullish(),
  "sharingScope": z.string().describe(
    "Set this property to Tenant to allow sharing subnet with other subscriptions in your AAD tenant. This property can only be set if defaultOutboundAccess is set to false, both properties can only be set if subnet is empty. Known values: Tenant, DelegatedServices.",
  ).nullish(),
  "defaultOutboundAccess": z.boolean().describe(
    "Set this property to false to disable default outbound connectivity for all VMs in the subnet.",
  ).nullish(),
  "ipamPoolPrefixAllocations": z.array(IpamPoolPrefixAllocationInput).describe(
    "A list of IPAM Pools for allocating IP address prefixes.",
  ).nullish(),
  "serviceGateway": SubResourceInput.describe(
    "Reference to an existing service gateway.",
  ).nullish(),
});

const SubnetInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the subnet.").nullish(),
  "properties": SubnetPropertiesFormatInput.describe(
    "Properties of the subnet.",
  ).nullish(),
});

const PublicIPAddressDnsSettingsInput: z.ZodType = z.object({
  "domainNameLabel": z.string().describe(
    "The domain name label. The concatenation of the domain name label and the regionalized DNS zone make up the fully qualified domain name associated with the public IP address. If a domain name label is specified, an A DNS record is created for the public IP in the Microsoft Azure DNS system.",
  ).nullish(),
  "domainNameLabelScope": z.enum([
    "TenantReuse",
    "SubscriptionReuse",
    "ResourceGroupReuse",
    "NoReuse",
  ]).describe(
    "The domain name label scope. If a domain name label and a domain name label scope are specified, an A DNS record is created for the public IP in the Microsoft Azure DNS system with a hashed value includes in FQDN.",
  ).nullish(),
  "fqdn": z.string().describe(
    "The Fully Qualified Domain Name of the A DNS record associated with the public IP. This is the concatenation of the domainNameLabel and the regionalized DNS zone.",
  ).nullish(),
  "reverseFqdn": z.string().describe(
    "The reverse FQDN. A user-visible, fully qualified domain name that resolves to this public IP address. If the reverseFqdn is specified, then a PTR DNS record is created pointing from the IP address in the in-addr.arpa domain to the reverse FQDN.",
  ).nullish(),
});

const DdosSettingsInput: z.ZodType = z.object({
  "protectionMode": z.string().describe(
    "The DDoS protection mode of the public IP Known values: VirtualNetworkInherited, Enabled, Disabled.",
  ).nullish(),
  "ddosCustomPolicy": SubResourceInput.describe(
    "The DDoS custom policy associated with the public IP.",
  ).nullish(),
  "ddosProtectionPlan": SubResourceInput.describe(
    "The DDoS protection plan associated with the public IP. Can only be set if ProtectionMode is Enabled",
  ).nullish(),
});

const IpTagInput: z.ZodType = z.object({
  "ipTagType": z.string().describe("The IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "The value of the IP tag associated with the public IP. Example: SQL.",
  ).nullish(),
  "firstPartyServiceTagId": z.string().describe(
    "The resource ID of the first party service tag associated with the IP tag.",
  ).nullish(),
});

const NatGatewayPropertiesFormatInput: z.ZodType = z.object({
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the nat gateway.",
  ).nullish(),
  "publicIpAddresses": z.array(SubResourceInput).describe(
    "An array of public ip addresses V4 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpAddressesV6": z.array(SubResourceInput).describe(
    "An array of public ip addresses V6 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpPrefixes": z.array(SubResourceInput).describe(
    "An array of public ip prefixes V4 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpPrefixesV6": z.array(SubResourceInput).describe(
    "An array of public ip prefixes V6 associated with the nat gateway resource.",
  ).nullish(),
  "sourceVirtualNetwork": SubResourceInput.describe(
    "A reference to the source virtual network using this nat gateway resource.",
  ).nullish(),
  "serviceGateway": SubResourceInput.describe(
    "Reference to an existing service gateway.",
  ).nullish(),
  "nat64": z.string().describe(
    "Whether Nat64 is enabled for the NAT gateway resource. Known values: None, Enabled, Disabled.",
  ).nullish(),
});

const NatGatewaySkuInput: z.ZodType = z.object({
  "name": z.string().describe(
    "Name of Nat Gateway SKU. Known values: Standard, StandardV2.",
  ).nullish(),
});

const NatGatewayInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the nat gateway.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NatGatewayPropertiesFormatInput.describe(
    "Nat Gateway properties.",
  ).nullish(),
  "sku": NatGatewaySkuInput.describe("The nat gateway SKU.").nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the zone in which Nat Gateway should be deployed.",
  ).nullish(),
});

const PublicIPAddressPropertiesFormatInput: z.ZodType = z.object({
  "publicIPAllocationMethod": z.string().describe(
    "The public IP address allocation method. Known values: Static, Dynamic.",
  ).nullish(),
  "publicIPAddressVersion": z.string().describe(
    "The public IP address version. Known values: IPv4, IPv6.",
  ).nullish(),
  "dnsSettings": PublicIPAddressDnsSettingsInput.describe(
    "The FQDN of the DNS record associated with the public IP address.",
  ).nullish(),
  "ddosSettings": DdosSettingsInput.describe(
    "The DDoS protection custom policy associated with the public IP address.",
  ).nullish(),
  "ipTags": z.array(IpTagInput).describe(
    "The list of tags associated with the public IP address.",
  ).nullish(),
  "ipAddress": z.string().describe(
    "The IP address associated with the public IP address resource.",
  ).nullish(),
  "publicIPPrefix": SubResourceInput.describe(
    "The Public IP Prefix this Public IP Address should be allocated from.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the public IP address.",
  ).nullish(),
  "servicePublicIPAddress": z.lazy(() => PublicIPAddressInput).describe(
    "The service public IP address of the public IP address resource.",
  ).nullish(),
  "natGateway": NatGatewayInput.describe(
    "The NatGateway for the Public IP address.",
  ).nullish(),
  "migrationPhase": z.string().describe(
    "Migration phase of Public IP Address. Known values: None, Prepare, Commit, Abort, Committed.",
  ).nullish(),
  "linkedPublicIPAddress": z.lazy(() => PublicIPAddressInput).describe(
    "The linked public IP address of the public IP address resource.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the public IP address when the VM using it is deleted Known values: Delete, Detach.",
  ).nullish(),
});

const ExtendedLocationInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone.",
  ).nullish(),
});

const PublicIPAddressSkuInput: z.ZodType = z.object({
  "name": z.string().describe(
    "Name of a public IP address SKU. Known values: Basic, Standard, StandardV2.",
  ).nullish(),
  "tier": z.string().describe(
    "Tier of a public IP address SKU. Known values: Regional, Global.",
  ).nullish(),
});

const PublicIPAddressInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the public IP Address.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": PublicIPAddressPropertiesFormatInput.describe(
    "Public IP address properties.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the public ip address.",
  ).nullish(),
  "sku": PublicIPAddressSkuInput.describe("The public IP address SKU.")
    .nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the IP allocated for the resource needs to come from.",
  ).nullish(),
});

const DdosFrontendIpConfigurationSettingsInput: z.ZodType = z.object({
  "ddosCustomPolicy": SubResourceInput.describe(
    "The reference to the DDoS Custom Policy resource.",
  ).nullish(),
});

const FrontendIPConfigurationPropertiesFormatInput: z.ZodType = z.object({
  "privateIPAddress": z.string().describe(
    "The private IP address of the IP configuration.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The Private IP allocation method. Known values: Static, Dynamic.",
  ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Known values: IPv4, IPv6.",
  ).nullish(),
  "subnet": SubnetInput.describe("The reference to the subnet resource.")
    .nullish(),
  "publicIPAddress": PublicIPAddressInput.describe(
    "The reference to the Public IP resource.",
  ).nullish(),
  "publicIPPrefix": SubResourceInput.describe(
    "The reference to the Public IP Prefix resource.",
  ).nullish(),
  "gatewayLoadBalancer": SubResourceInput.describe(
    "The reference to gateway load balancer frontend IP.",
  ).nullish(),
  "ddosSettings": DdosFrontendIpConfigurationSettingsInput.describe(
    "The DDoS protection settings associated with the frontend IP configuration.",
  ).nullish(),
  "enableConnectionTracking": z.boolean().describe(
    "Enables UDP flow tracking for traffic associated with the frontend IP configuration. When enabled, packets belonging to the same UDP flow are consistently directed to the same backend instance. This setting applies to all associated load balancing rules and takes precedence over rule-level enableConnectionTracking settings.",
  ).nullish(),
});

const FrontendIPConfigurationInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within the set of frontend IP configurations used by the load balancer. This name can be used to access the resource.",
  ).nullish(),
  "properties": FrontendIPConfigurationPropertiesFormatInput.describe(
    "Properties of the load balancer probe.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the IP allocated for the resource needs to come from.",
  ).nullish(),
});

const VirtualNetworkTapPropertiesFormatInput: z.ZodType = z.object({
  "destinationNetworkInterfaceIPConfiguration": z.lazy(() =>
    NetworkInterfaceIPConfigurationInput
  ).describe(
    "The reference to the private IP Address of the collector nic that will receive the tap.",
  ).nullish(),
  "destinationLoadBalancerFrontEndIPConfiguration": FrontendIPConfigurationInput
    .describe(
      "The reference to the private IP address on the internal Load Balancer that will receive the tap.",
    ).nullish(),
  "destinationPort": z.number().int().describe(
    "The VXLAN destination port that will receive the tapped traffic.",
  ).nullish(),
});

const VirtualNetworkTapInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of virtual network tap.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VirtualNetworkTapPropertiesFormatInput.describe(
    "Virtual Network Tap Properties.",
  ).nullish(),
});

const ApplicationGatewayBackendAddressInput: z.ZodType = z.object({
  "fqdn": z.string().describe("Fully qualified domain name (FQDN).").nullish(),
  "ipAddress": z.string().describe("IP address.").nullish(),
});

const ApplicationGatewayBackendAddressPoolPropertiesFormatInput: z.ZodType = z
  .object({
    "backendAddresses": z.array(ApplicationGatewayBackendAddressInput).describe(
      "Backend addresses.",
    ).nullish(),
  });

const ApplicationGatewayBackendAddressPoolInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayBackendAddressPoolPropertiesFormatInput
    .describe("Properties of the application gateway backend address pool.")
    .nullish(),
  "name": z.string().describe(
    "Name of the backend address pool that is unique within an Application Gateway.",
  ).nullish(),
});

const GatewayLoadBalancerTunnelInterfaceInput: z.ZodType = z.object({
  "port": z.number().int().describe(
    "Port of gateway load balancer tunnel interface.",
  ).nullish(),
  "identifier": z.number().int().describe(
    "Identifier of gateway load balancer tunnel interface.",
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol of gateway load balancer tunnel interface. Known values: None, Native, VXLAN.",
  ).nullish(),
  "type": z.string().describe(
    "Traffic type of gateway load balancer tunnel interface. Known values: None, Internal, External.",
  ).nullish(),
});

const LoadBalancerBackendAddressPropertiesFormatInput: z.ZodType = z.object({
  "virtualNetwork": SubResourceInput.describe(
    "Reference to an existing virtual network.",
  ).nullish(),
  "subnet": SubResourceInput.describe("Reference to an existing subnet.")
    .nullish(),
  "ipAddress": z.string().describe(
    "IP Address belonging to the referenced virtual network.",
  ).nullish(),
  "loadBalancerFrontendIPConfiguration": SubResourceInput.describe(
    "Reference to the frontend ip address configuration defined in regional loadbalancer.",
  ).nullish(),
  "adminState": z.string().describe(
    "A list of administrative states which once set can override health probe so that Load Balancer will always forward new connections to backend, or deny new connections and reset existing connections. Known values: None, Up, Down.",
  ).nullish(),
});

const LoadBalancerBackendAddressInput: z.ZodType = z.object({
  "properties": LoadBalancerBackendAddressPropertiesFormatInput.describe(
    "Properties of load balancer backend address pool.",
  ).nullish(),
  "name": z.string().describe("Name of the backend address.").nullish(),
});

const BackendAddressPoolPropertiesFormatInput: z.ZodType = z.object({
  "location": z.string().describe("The location of the backend address pool.")
    .nullish(),
  "tunnelInterfaces": z.array(GatewayLoadBalancerTunnelInterfaceInput).describe(
    "An array of gateway load balancer tunnel interfaces.",
  ).nullish(),
  "loadBalancerBackendAddresses": z.array(LoadBalancerBackendAddressInput)
    .describe("An array of backend addresses.").nullish(),
  "drainPeriodInSeconds": z.number().int().describe(
    "Amount of seconds Load Balancer waits for before sending RESET to client and backend address.",
  ).nullish(),
  "virtualNetwork": SubResourceInput.describe(
    "A reference to a virtual network.",
  ).nullish(),
  "syncMode": z.string().describe(
    "Backend address synchronous mode for the backend pool Known values: Automatic, Manual.",
  ).nullish(),
});

const BackendAddressPoolInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the backend address pool.")
    .nullish(),
  "properties": BackendAddressPoolPropertiesFormatInput.describe(
    "Properties of load balancer backend address pool.",
  ).nullish(),
});

const InboundNatRulePropertiesFormatInput: z.ZodType = z.object({
  "frontendIPConfiguration": SubResourceInput.describe(
    "A reference to frontend IP addresses.",
  ).nullish(),
  "protocol": z.string().describe(
    "The reference to the transport protocol used by the load balancing rule. Known values: Udp, Tcp, All, Quic.",
  ).nullish(),
  "frontendPort": z.number().int().describe(
    "The port for the external endpoint. Port numbers for each rule must be unique within the Load Balancer. Acceptable values range from 1 to 65534.",
  ).nullish(),
  "backendPort": z.number().int().describe(
    "The port used for the internal endpoint. Acceptable values range from 1 to 65535.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The timeout for the TCP idle connection. The value can be set between 4 and 30 minutes. The default value is 4 minutes. This element is only used when the protocol is set to TCP.",
  ).nullish(),
  "enableFloatingIP": z.boolean().describe(
    "Configures a virtual machine's endpoint for the floating IP capability required to configure a SQL AlwaysOn Availability Group. This setting is required when using the SQL AlwaysOn Availability Groups in SQL server. This setting can't be changed after you create the endpoint.",
  ).nullish(),
  "enableTcpReset": z.boolean().describe(
    "Receive bidirectional TCP Reset on TCP flow idle timeout or unexpected connection termination. This element is only used when the protocol is set to TCP.",
  ).nullish(),
  "frontendPortRangeStart": z.number().int().describe(
    "The port range start for the external endpoint. This property is used together with BackendAddressPool and FrontendPortRangeEnd. Individual inbound NAT rule port mappings will be created for each backend address from BackendAddressPool. Acceptable values range from 1 to 65534.",
  ).nullish(),
  "frontendPortRangeEnd": z.number().int().describe(
    "The port range end for the external endpoint. This property is used together with BackendAddressPool and FrontendPortRangeStart. Individual inbound NAT rule port mappings will be created for each backend address from BackendAddressPool. Acceptable values range from 1 to 65534.",
  ).nullish(),
  "backendAddressPool": SubResourceInput.describe(
    "A reference to backendAddressPool resource.",
  ).nullish(),
});

const InboundNatRuleInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the inbound NAT rule.").nullish(),
  "properties": InboundNatRulePropertiesFormatInput.describe(
    "Properties of load balancer inbound NAT rule.",
  ).nullish(),
});

const NetworkInterfaceIPConfigurationPropertiesFormatInput: z.ZodType = z
  .object({
    "gatewayLoadBalancer": SubResourceInput.describe(
      "The reference to gateway load balancer frontend IP.",
    ).nullish(),
    "virtualNetworkTaps": z.array(VirtualNetworkTapInput).describe(
      "The reference to Virtual Network Taps.",
    ).nullish(),
    "applicationGatewayBackendAddressPools": z.array(
      ApplicationGatewayBackendAddressPoolInput,
    ).describe(
      "The reference to ApplicationGatewayBackendAddressPool resource.",
    ).nullish(),
    "loadBalancerBackendAddressPools": z.array(BackendAddressPoolInput)
      .describe("The reference to LoadBalancerBackendAddressPool resource.")
      .nullish(),
    "loadBalancerInboundNatRules": z.array(InboundNatRuleInput).describe(
      "A list of references of LoadBalancerInboundNatRules.",
    ).nullish(),
    "privateIPAddress": z.string().describe(
      "Private IP address of the IP configuration. It can be a single IP address or a CIDR block in the format <address>/<prefix-length>.",
    ).nullish(),
    "privateIPAddressPrefixLength": z.number().int().nullable().describe(
      "The private IP address prefix length. If specified and the allocation method is dynamic, the service will allocate a CIDR block instead of a single IP address.",
    ).nullish(),
    "privateIPAllocationMethod": z.string().describe(
      "The private IP address allocation method. Known values: Static, Dynamic.",
    ).nullish(),
    "privateIPAddressVersion": z.string().describe(
      "Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4. Known values: IPv4, IPv6.",
    ).nullish(),
    "subnet": SubnetInput.describe("Subnet bound to the IP configuration.")
      .nullish(),
    "primary": z.boolean().describe(
      "Whether this is a primary customer address on the network interface.",
    ).nullish(),
    "publicIPAddress": PublicIPAddressInput.describe(
      "Public IP address bound to the IP configuration.",
    ).nullish(),
    "applicationSecurityGroups": z.array(ApplicationSecurityGroupInput)
      .describe(
        "Application security groups in which the IP configuration is included.",
      ).nullish(),
  });

const NetworkInterfaceIPConfigurationInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the ip configuration.").nullish(),
  "properties": NetworkInterfaceIPConfigurationPropertiesFormatInput.describe(
    "Network interface IP configuration properties.",
  ).nullish(),
});

const NetworkInterfaceDnsSettingsInput: z.ZodType = z.object({
  "dnsServers": z.array(z.string()).describe(
    "List of DNS servers IP addresses. Use 'AzureProvidedDNS' to switch to azure provided DNS resolution. 'AzureProvidedDNS' value cannot be combined with other IPs, it must be the only value in dnsServers collection.",
  ).nullish(),
  "internalDnsNameLabel": z.string().describe(
    "Relative DNS name for this NIC used for internal communications between VMs in the same virtual network.",
  ).nullish(),
});

const PrivateLinkServiceIpConfigurationPropertiesInput: z.ZodType = z.object({
  "privateIPAddress": z.string().describe(
    "The private IP address of the IP configuration.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The private IP address allocation method. Known values: Static, Dynamic.",
  ).nullish(),
  "subnet": SubnetInput.describe("The reference to the subnet resource.")
    .nullish(),
  "primary": z.boolean().describe(
    "Whether the ip configuration is primary or not.",
  ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4. Known values: IPv4, IPv6.",
  ).nullish(),
});

const PrivateLinkServiceIpConfigurationInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": PrivateLinkServiceIpConfigurationPropertiesInput.describe(
    "Properties of the private link service ip configuration.",
  ).nullish(),
  "name": z.string().describe(
    "The name of private link service ip configuration.",
  ).nullish(),
});

const PrivateLinkServicePropertiesVisibilityInput: z.ZodType = z.object({
  "subscriptions": z.array(z.string()).describe("The list of subscriptions.")
    .nullish(),
});

const PrivateLinkServicePropertiesAutoApprovalInput: z.ZodType = z.object({
  "subscriptions": z.array(z.string()).describe("The list of subscriptions.")
    .nullish(),
});

const PrivateLinkServicePropertiesInput: z.ZodType = z.object({
  "loadBalancerFrontendIpConfigurations": z.array(FrontendIPConfigurationInput)
    .describe("An array of references to the load balancer IP configurations.")
    .nullish(),
  "ipConfigurations": z.array(PrivateLinkServiceIpConfigurationInput).describe(
    "An array of private link service IP configurations.",
  ).nullish(),
  "destinationIPAddress": z.string().describe(
    "The destination IP address of the private link service.",
  ).nullish(),
  "accessMode": z.string().describe(
    "The access mode of the private link service. Known values: Default, Restricted.",
  ).nullish(),
  "visibility": PrivateLinkServicePropertiesVisibilityInput.describe(
    "The visibility list of the private link service.",
  ).nullish(),
  "autoApproval": PrivateLinkServicePropertiesAutoApprovalInput.describe(
    "The auto-approval list of the private link service.",
  ).nullish(),
  "fqdns": z.array(z.string()).describe("The list of Fqdn.").nullish(),
  "enableProxyProtocol": z.boolean().describe(
    "Whether the private link service is enabled for proxy protocol or not.",
  ).nullish(),
});

const PrivateLinkServiceInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the private link service.")
    .nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": PrivateLinkServicePropertiesInput.describe(
    "Properties of the private link service.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the load balancer.",
  ).nullish(),
});

const NetworkInterfacePropertiesFormatInput: z.ZodType = z.object({
  "networkSecurityGroup": NetworkSecurityGroupInput.describe(
    "The reference to the NetworkSecurityGroup resource.",
  ).nullish(),
  "ipConfigurations": z.array(NetworkInterfaceIPConfigurationInput).describe(
    "A list of IPConfigurations of the network interface.",
  ).nullish(),
  "dnsSettings": NetworkInterfaceDnsSettingsInput.describe(
    "The DNS settings in network interface.",
  ).nullish(),
  "networkAdapterIndex": z.number().int().describe(
    "The index of the physical network adapter.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "If the network interface is configured for accelerated networking. Not applicable to VM sizes which require accelerated networking.",
  ).nullish(),
  "disableTcpStateTracking": z.boolean().describe(
    "Indicates whether to disable tcp state tracking.",
  ).nullish(),
  "enableIPForwarding": z.boolean().describe(
    "Indicates whether IP forwarding is enabled on this network interface.",
  ).nullish(),
  "workloadType": z.string().describe(
    "WorkloadType of the NetworkInterface for BareMetal resources",
  ).nullish(),
  "nicType": z.string().describe(
    "Type of Network Interface resource. Known values: Standard, Elastic.",
  ).nullish(),
  "privateLinkService": PrivateLinkServiceInput.describe(
    "Privatelinkservice of the network interface resource.",
  ).nullish(),
  "migrationPhase": z.string().describe(
    "Migration phase of Network Interface resource. Known values: None, Prepare, Commit, Abort, Committed.",
  ).nullish(),
  "auxiliaryMode": z.string().describe(
    "Auxiliary mode of Network Interface resource. Known values: None, MaxConnections, Floating, AcceleratedConnections.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Auxiliary sku of Network Interface resource. Known values: None, A1, A2, A4, A8.",
  ).nullish(),
});

const ApplicationSecurityGroupPropertiesFormatCreate: z.ZodType = z.object({});

const ApplicationSecurityGroupCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ApplicationSecurityGroupPropertiesFormatCreate.nullish(),
});

const SecurityRulePropertiesFormatCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "protocol": z.string().nullish(),
  "sourcePortRange": z.string().nullish(),
  "destinationPortRange": z.string().nullish(),
  "sourceAddressPrefix": z.string().nullish(),
  "sourceAddressPrefixes": z.array(z.string()).nullish(),
  "sourceApplicationSecurityGroups": z.array(ApplicationSecurityGroupCreate)
    .nullish(),
  "destinationAddressPrefix": z.string().nullish(),
  "destinationAddressPrefixes": z.array(z.string()).nullish(),
  "destinationApplicationSecurityGroups": z.array(
    ApplicationSecurityGroupCreate,
  ).nullish(),
  "sourcePortRanges": z.array(z.string()).nullish(),
  "destinationPortRanges": z.array(z.string()).nullish(),
  "access": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "direction": z.string().nullish(),
});

const SecurityRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": SecurityRulePropertiesFormatCreate.nullish(),
});

const NetworkSecurityGroupPropertiesFormatCreate: z.ZodType = z.object({
  "flushConnection": z.boolean().nullish(),
  "securityRules": z.array(SecurityRuleCreate).nullish(),
});

const NetworkSecurityGroupCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkSecurityGroupPropertiesFormatCreate.nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const RouteNextHopEcmpCreate: z.ZodType = z.object({
  "nextHopIpAddresses": z.array(z.string()).nullish(),
});

const RoutePropertiesFormatCreate: z.ZodType = z.object({
  "addressPrefix": z.string().nullish(),
  "nextHopType": z.string().nullish(),
  "nextHopIpAddress": z.string().nullish(),
  "nextHop": RouteNextHopEcmpCreate.nullish(),
});

const RouteCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": RoutePropertiesFormatCreate.nullish(),
});

const RouteTablePropertiesFormatCreate: z.ZodType = z.object({
  "routes": z.array(RouteCreate).nullish(),
  "disableBgpRoutePropagation": z.boolean().nullish(),
  "disablePeeringRoute": z.string().nullish(),
});

const RouteTableCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": RouteTablePropertiesFormatCreate.nullish(),
});

const ServiceEndpointPropertiesFormatCreate: z.ZodType = z.object({
  "service": z.string().nullish(),
  "networkIdentifier": SubResourceCreate.nullish(),
  "locations": z.array(z.string()).nullish(),
});

const ServiceEndpointPolicyDefinitionPropertiesFormatCreate: z.ZodType = z
  .object({
    "description": z.string().nullish(),
    "service": z.string().nullish(),
    "serviceResources": z.array(z.string()).nullish(),
  });

const ServiceEndpointPolicyDefinitionCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": ServiceEndpointPolicyDefinitionPropertiesFormatCreate.nullish(),
});

const ServiceEndpointPolicyPropertiesFormatCreate: z.ZodType = z.object({
  "serviceEndpointPolicyDefinitions": z.array(
    ServiceEndpointPolicyDefinitionCreate,
  ).nullish(),
  "serviceAlias": z.string().nullish(),
  "contextualServiceEndpointPolicies": z.array(z.string()).nullish(),
});

const ServiceEndpointPolicyCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ServiceEndpointPolicyPropertiesFormatCreate.nullish(),
});

const ServiceDelegationPropertiesFormatCreate: z.ZodType = z.object({
  "serviceName": z.string().nullish(),
});

const DelegationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": ServiceDelegationPropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const ApplicationGatewayIPConfigurationPropertiesFormatCreate: z.ZodType = z
  .object({
    "subnet": SubResourceCreate.nullish(),
  });

const ApplicationGatewayIPConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": ApplicationGatewayIPConfigurationPropertiesFormatCreate
    .nullish(),
  "name": z.string().nullish(),
});

const IpamPoolPrefixAllocationPoolCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpamPoolPrefixAllocationCreate: z.ZodType = z.object({
  "pool": IpamPoolPrefixAllocationPoolCreate.nullish(),
  "numberOfIpAddresses": z.string().nullish(),
});

const SubnetPropertiesFormatCreate: z.ZodType = z.object({
  "addressPrefix": z.string().nullish(),
  "addressPrefixes": z.array(z.string()).nullish(),
  "networkSecurityGroup": NetworkSecurityGroupCreate.nullish(),
  "routeTable": RouteTableCreate.nullish(),
  "natGateway": SubResourceCreate.nullish(),
  "serviceEndpoints": z.array(ServiceEndpointPropertiesFormatCreate).nullish(),
  "serviceEndpointPolicies": z.array(ServiceEndpointPolicyCreate).nullish(),
  "ipAllocations": z.array(SubResourceCreate).nullish(),
  "delegations": z.array(DelegationCreate).nullish(),
  "privateEndpointNetworkPolicies": z.string().nullish(),
  "privateLinkServiceNetworkPolicies": z.string().nullish(),
  "applicationGatewayIPConfigurations": z.array(
    ApplicationGatewayIPConfigurationCreate,
  ).nullish(),
  "sharingScope": z.string().nullish(),
  "defaultOutboundAccess": z.boolean().nullish(),
  "ipamPoolPrefixAllocations": z.array(IpamPoolPrefixAllocationCreate)
    .nullish(),
  "serviceGateway": SubResourceCreate.nullish(),
});

const SubnetCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": SubnetPropertiesFormatCreate.nullish(),
});

const PublicIPAddressDnsSettingsCreate: z.ZodType = z.object({
  "domainNameLabel": z.string().nullish(),
  "domainNameLabelScope": z.string().nullish(),
  "fqdn": z.string().nullish(),
  "reverseFqdn": z.string().nullish(),
});

const DdosSettingsCreate: z.ZodType = z.object({
  "protectionMode": z.string().nullish(),
  "ddosCustomPolicy": SubResourceCreate.nullish(),
  "ddosProtectionPlan": SubResourceCreate.nullish(),
});

const IpTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
  "firstPartyServiceTagId": z.string().nullish(),
});

const NatGatewayPropertiesFormatCreate: z.ZodType = z.object({
  "idleTimeoutInMinutes": z.number().int().nullish(),
  "publicIpAddresses": z.array(SubResourceCreate).nullish(),
  "publicIpAddressesV6": z.array(SubResourceCreate).nullish(),
  "publicIpPrefixes": z.array(SubResourceCreate).nullish(),
  "publicIpPrefixesV6": z.array(SubResourceCreate).nullish(),
  "sourceVirtualNetwork": SubResourceCreate.nullish(),
  "serviceGateway": SubResourceCreate.nullish(),
  "nat64": z.string().nullish(),
});

const NatGatewaySkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const NatGatewayCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NatGatewayPropertiesFormatCreate.nullish(),
  "sku": NatGatewaySkuCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const PublicIPAddressPropertiesFormatCreate: z.ZodType = z.object({
  "publicIPAllocationMethod": z.string().nullish(),
  "publicIPAddressVersion": z.string().nullish(),
  "dnsSettings": PublicIPAddressDnsSettingsCreate.nullish(),
  "ddosSettings": DdosSettingsCreate.nullish(),
  "ipTags": z.array(IpTagCreate).nullish(),
  "ipAddress": z.string().nullish(),
  "publicIPPrefix": SubResourceCreate.nullish(),
  "idleTimeoutInMinutes": z.number().int().nullish(),
  "servicePublicIPAddress": z.lazy(() => PublicIPAddressCreate).nullish(),
  "natGateway": NatGatewayCreate.nullish(),
  "migrationPhase": z.string().nullish(),
  "linkedPublicIPAddress": z.lazy(() => PublicIPAddressCreate).nullish(),
  "deleteOption": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const PublicIPAddressSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const PublicIPAddressCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": PublicIPAddressPropertiesFormatCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "sku": PublicIPAddressSkuCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const DdosFrontendIpConfigurationSettingsCreate: z.ZodType = z.object({
  "ddosCustomPolicy": SubResourceCreate.nullish(),
});

const FrontendIPConfigurationPropertiesFormatCreate: z.ZodType = z.object({
  "privateIPAddress": z.string().nullish(),
  "privateIPAllocationMethod": z.string().nullish(),
  "privateIPAddressVersion": z.string().nullish(),
  "subnet": SubnetCreate.nullish(),
  "publicIPAddress": PublicIPAddressCreate.nullish(),
  "publicIPPrefix": SubResourceCreate.nullish(),
  "gatewayLoadBalancer": SubResourceCreate.nullish(),
  "ddosSettings": DdosFrontendIpConfigurationSettingsCreate.nullish(),
  "enableConnectionTracking": z.boolean().nullish(),
});

const FrontendIPConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": FrontendIPConfigurationPropertiesFormatCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const VirtualNetworkTapPropertiesFormatCreate: z.ZodType = z.object({
  "destinationNetworkInterfaceIPConfiguration": z.lazy(() =>
    NetworkInterfaceIPConfigurationCreate
  ).nullish(),
  "destinationLoadBalancerFrontEndIPConfiguration":
    FrontendIPConfigurationCreate.nullish(),
  "destinationPort": z.number().int().nullish(),
});

const VirtualNetworkTapCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": VirtualNetworkTapPropertiesFormatCreate.nullish(),
});

const ApplicationGatewayBackendAddressCreate: z.ZodType = z.object({
  "fqdn": z.string().nullish(),
  "ipAddress": z.string().nullish(),
});

const ApplicationGatewayBackendAddressPoolPropertiesFormatCreate: z.ZodType = z
  .object({
    "backendAddresses": z.array(ApplicationGatewayBackendAddressCreate)
      .nullish(),
  });

const ApplicationGatewayBackendAddressPoolCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": ApplicationGatewayBackendAddressPoolPropertiesFormatCreate
    .nullish(),
  "name": z.string().nullish(),
});

const GatewayLoadBalancerTunnelInterfaceCreate: z.ZodType = z.object({
  "port": z.number().int().nullish(),
  "identifier": z.number().int().nullish(),
  "protocol": z.string().nullish(),
  "type": z.string().nullish(),
});

const LoadBalancerBackendAddressPropertiesFormatCreate: z.ZodType = z.object({
  "virtualNetwork": SubResourceCreate.nullish(),
  "subnet": SubResourceCreate.nullish(),
  "ipAddress": z.string().nullish(),
  "loadBalancerFrontendIPConfiguration": SubResourceCreate.nullish(),
  "adminState": z.string().nullish(),
});

const LoadBalancerBackendAddressCreate: z.ZodType = z.object({
  "properties": LoadBalancerBackendAddressPropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
});

const BackendAddressPoolPropertiesFormatCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tunnelInterfaces": z.array(GatewayLoadBalancerTunnelInterfaceCreate)
    .nullish(),
  "loadBalancerBackendAddresses": z.array(LoadBalancerBackendAddressCreate)
    .nullish(),
  "drainPeriodInSeconds": z.number().int().nullish(),
  "virtualNetwork": SubResourceCreate.nullish(),
  "syncMode": z.string().nullish(),
});

const BackendAddressPoolCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": BackendAddressPoolPropertiesFormatCreate.nullish(),
});

const InboundNatRulePropertiesFormatCreate: z.ZodType = z.object({
  "frontendIPConfiguration": SubResourceCreate.nullish(),
  "protocol": z.string().nullish(),
  "frontendPort": z.number().int().nullish(),
  "backendPort": z.number().int().nullish(),
  "idleTimeoutInMinutes": z.number().int().nullish(),
  "enableFloatingIP": z.boolean().nullish(),
  "enableTcpReset": z.boolean().nullish(),
  "frontendPortRangeStart": z.number().int().nullish(),
  "frontendPortRangeEnd": z.number().int().nullish(),
  "backendAddressPool": SubResourceCreate.nullish(),
});

const InboundNatRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": InboundNatRulePropertiesFormatCreate.nullish(),
});

const NetworkInterfaceIPConfigurationPropertiesFormatCreate: z.ZodType = z
  .object({
    "gatewayLoadBalancer": SubResourceCreate.nullish(),
    "virtualNetworkTaps": z.array(VirtualNetworkTapCreate).nullish(),
    "applicationGatewayBackendAddressPools": z.array(
      ApplicationGatewayBackendAddressPoolCreate,
    ).nullish(),
    "loadBalancerBackendAddressPools": z.array(BackendAddressPoolCreate)
      .nullish(),
    "loadBalancerInboundNatRules": z.array(InboundNatRuleCreate).nullish(),
    "privateIPAddress": z.string().nullish(),
    "privateIPAddressPrefixLength": z.number().int().nullable().nullish(),
    "privateIPAllocationMethod": z.string().nullish(),
    "privateIPAddressVersion": z.string().nullish(),
    "subnet": SubnetCreate.nullish(),
    "primary": z.boolean().nullish(),
    "publicIPAddress": PublicIPAddressCreate.nullish(),
    "applicationSecurityGroups": z.array(ApplicationSecurityGroupCreate)
      .nullish(),
  });

const NetworkInterfaceIPConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": NetworkInterfaceIPConfigurationPropertiesFormatCreate.nullish(),
});

const NetworkInterfaceDnsSettingsCreate: z.ZodType = z.object({
  "dnsServers": z.array(z.string()).nullish(),
  "internalDnsNameLabel": z.string().nullish(),
});

const PrivateLinkServiceIpConfigurationPropertiesCreate: z.ZodType = z.object({
  "privateIPAddress": z.string().nullish(),
  "privateIPAllocationMethod": z.string().nullish(),
  "subnet": SubnetCreate.nullish(),
  "primary": z.boolean().nullish(),
  "privateIPAddressVersion": z.string().nullish(),
});

const PrivateLinkServiceIpConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": PrivateLinkServiceIpConfigurationPropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const PrivateLinkServicePropertiesVisibilityCreate: z.ZodType = z.object({
  "subscriptions": z.array(z.string()).nullish(),
});

const PrivateLinkServicePropertiesAutoApprovalCreate: z.ZodType = z.object({
  "subscriptions": z.array(z.string()).nullish(),
});

const PrivateLinkServicePropertiesCreate: z.ZodType = z.object({
  "loadBalancerFrontendIpConfigurations": z.array(FrontendIPConfigurationCreate)
    .nullish(),
  "ipConfigurations": z.array(PrivateLinkServiceIpConfigurationCreate)
    .nullish(),
  "destinationIPAddress": z.string().nullish(),
  "accessMode": z.string().nullish(),
  "visibility": PrivateLinkServicePropertiesVisibilityCreate.nullish(),
  "autoApproval": PrivateLinkServicePropertiesAutoApprovalCreate.nullish(),
  "fqdns": z.array(z.string()).nullish(),
  "enableProxyProtocol": z.boolean().nullish(),
});

const PrivateLinkServiceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": PrivateLinkServicePropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const NetworkInterfacePropertiesFormatCreate: z.ZodType = z.object({
  "networkSecurityGroup": NetworkSecurityGroupCreate.nullish(),
  "ipConfigurations": z.array(NetworkInterfaceIPConfigurationCreate).nullish(),
  "dnsSettings": NetworkInterfaceDnsSettingsCreate.nullish(),
  "networkAdapterIndex": z.number().int().nullish(),
  "enableAcceleratedNetworking": z.boolean().nullish(),
  "disableTcpStateTracking": z.boolean().nullish(),
  "enableIPForwarding": z.boolean().nullish(),
  "workloadType": z.string().nullish(),
  "nicType": z.string().nullish(),
  "privateLinkService": PrivateLinkServiceCreate.nullish(),
  "migrationPhase": z.string().nullish(),
  "auxiliaryMode": z.string().nullish(),
  "auxiliarySku": z.string().nullish(),
});

const SubResource: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ApplicationSecurityGroupPropertiesFormat: z.ZodType = z.looseObject({
  "resourceGuid": z.string().describe(
    "The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the application security group resource.",
  ).nullish(),
});

const ApplicationSecurityGroup: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the application security group.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ApplicationSecurityGroupPropertiesFormat.describe(
    "Properties of the application security group.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const SecurityRulePropertiesFormat: z.ZodType = z.looseObject({
  "description": z.string().describe(
    "A description for this rule. Restricted to 140 chars.",
  ).nullish(),
  "protocol": z.string().describe("Network protocol this rule applies to.")
    .nullish(),
  "sourcePortRange": z.string().describe(
    "The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "destinationPortRange": z.string().describe(
    "The destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "sourceAddressPrefix": z.string().describe(
    "The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from.",
  ).nullish(),
  "sourceAddressPrefixes": z.array(z.string()).describe(
    "The CIDR or source IP ranges.",
  ).nullish(),
  "sourceApplicationSecurityGroups": z.array(ApplicationSecurityGroup).describe(
    "The application security group specified as source.",
  ).nullish(),
  "destinationAddressPrefix": z.string().describe(
    "The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used.",
  ).nullish(),
  "destinationAddressPrefixes": z.array(z.string()).describe(
    "The destination address prefixes. CIDR or destination IP ranges.",
  ).nullish(),
  "destinationApplicationSecurityGroups": z.array(ApplicationSecurityGroup)
    .describe("The application security group specified as destination.")
    .nullish(),
  "sourcePortRanges": z.array(z.string()).describe("The source port ranges.")
    .nullish(),
  "destinationPortRanges": z.array(z.string()).describe(
    "The destination port ranges.",
  ).nullish(),
  "access": z.string().describe("The network traffic is allowed or denied.")
    .nullish(),
  "priority": z.number().int().describe(
    "The priority of the rule. The value can be between 100 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.",
  ).nullish(),
  "direction": z.string().describe(
    "The direction of the rule. The direction specifies if rule will be evaluated on incoming or outgoing traffic.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the security rule resource.",
  ).nullish(),
});

const SecurityRule: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": SecurityRulePropertiesFormat.describe(
    "Properties of the security rule.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const RouteNextHopEcmp: z.ZodType = z.looseObject({
  "nextHopIpAddresses": z.array(z.string()).describe(
    "List of next hop IP addresses for ECMP routing. Must contain between 2 and 64 IP addresses.",
  ).nullish(),
});

const RoutePropertiesFormat: z.ZodType = z.looseObject({
  "addressPrefix": z.string().describe(
    "The destination CIDR to which the route applies.",
  ).nullish(),
  "nextHopType": z.string().describe(
    "The type of Azure hop the packet should be sent to.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe(
    "The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.",
  ).nullish(),
  "nextHop": RouteNextHopEcmp.describe(
    "The next hop definition containing ECMP next hop IP addresses. Only allowed when nextHopType is VirtualApplianceEcmp.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the route resource.",
  ).nullish(),
  "hasBgpOverride": z.boolean().describe(
    "A value indicating whether this route overrides overlapping BGP routes regardless of LPM.",
  ).nullish(),
});

const Route: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the route.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RoutePropertiesFormat.describe("Properties of the route.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const RouteTablePropertiesFormat: z.ZodType = z.looseObject({
  "routes": z.array(Route).describe(
    "Collection of routes contained within a route table.",
  ).nullish(),
  "subnets": z.array(z.lazy(() => Subnet)).describe(
    "A collection of references to subnets.",
  ).nullish(),
  "disableBgpRoutePropagation": z.boolean().describe(
    "Whether to disable the routes learned by BGP on that route table. True means disable.",
  ).nullish(),
  "disablePeeringRoute": z.string().describe(
    "Whether to disable the routes learned by peering on the route table. 'None' means peering routes are enabled, 'All' means all peering routes are disabled.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the route table resource.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the route table.",
  ).nullish(),
});

const RouteTable: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the route table.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": RouteTablePropertiesFormat.describe(
    "Properties of the route table.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ServiceEndpointPropertiesFormat: z.ZodType = z.looseObject({
  "service": z.string().describe("The type of the endpoint service.").nullish(),
  "networkIdentifier": SubResource.describe(
    "SubResource as network identifier.",
  ).nullish(),
  "locations": z.array(z.string()).describe("A list of locations.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the service endpoint resource.",
  ).nullish(),
});

const ServiceEndpointPolicyDefinitionPropertiesFormat: z.ZodType = z
  .looseObject({
    "description": z.string().describe(
      "A description for this rule. Restricted to 140 chars.",
    ).nullish(),
    "service": z.string().describe("Service endpoint name.").nullish(),
    "serviceResources": z.array(z.string()).describe(
      "A list of service resources.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the service endpoint policy definition resource.",
    ).nullish(),
  });

const ServiceEndpointPolicyDefinition: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": ServiceEndpointPolicyDefinitionPropertiesFormat.describe(
    "Properties of the service endpoint policy definition.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ServiceEndpointPolicyPropertiesFormat: z.ZodType = z.looseObject({
  "serviceEndpointPolicyDefinitions": z.array(ServiceEndpointPolicyDefinition)
    .describe(
      "A collection of service endpoint policy definitions of the service endpoint policy.",
    ).nullish(),
  "subnets": z.array(z.lazy(() => Subnet)).describe(
    "A collection of references to subnets.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the service endpoint policy resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the service endpoint policy resource.",
  ).nullish(),
  "serviceAlias": z.string().describe(
    "The alias indicating if the policy belongs to a service",
  ).nullish(),
  "contextualServiceEndpointPolicies": z.array(z.string()).describe(
    "A collection of contextual service endpoint policy.",
  ).nullish(),
});

const ServiceEndpointPolicy: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the service endpoint policy.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ServiceEndpointPolicyPropertiesFormat.describe(
    "Properties of the service end point policy.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "kind": z.string().describe(
    "Kind of service endpoint policy. This is metadata used for the Azure portal experience.",
  ).nullish(),
});

const PrivateLinkServiceConnectionState: z.ZodType = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const ApprovalReference: z.ZodType = z.looseObject({
  "privateEndpointId": z.string().describe(
    "The ARM resource id of an existing approved private endpoint whose approval state is inherited by this connection.",
  ).nullish(),
});

const PrivateLinkServiceConnectionProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state of the private link service connection resource.",
  ).nullish(),
  "privateLinkServiceId": z.string().describe(
    "The resource id of private link service.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe(
    "The ID(s) of the group(s) obtained from the remote resource that this private endpoint should connect to.",
  ).nullish(),
  "requestMessage": z.string().describe(
    "A message passed to the owner of the remote resource with this connection request. Restricted to 140 chars.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of read-only information about the state of the connection to the remote resource.",
    ).nullish(),
  "approvalReference": ApprovalReference.describe(
    "A reference to an existing approved private endpoint whose connection approval state should be inherited by this connection at creation time.",
  ).nullish(),
});

const PrivateLinkServiceConnection: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": PrivateLinkServiceConnectionProperties.describe(
    "Properties of the private link service connection.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CustomDnsConfigPropertiesFormat: z.ZodType = z.looseObject({
  "fqdn": z.string().describe(
    "Fqdn that resolves to private endpoint ip address.",
  ).nullish(),
  "ipAddresses": z.array(z.string()).describe(
    "A list of private ip addresses of the private endpoint.",
  ).nullish(),
});

const PrivateEndpointIPConfigurationProperties: z.ZodType = z.looseObject({
  "groupId": z.string().describe(
    "The ID of a group obtained from the remote resource that this private endpoint should connect to.",
  ).nullish(),
  "memberName": z.string().describe(
    "The member name of a group obtained from the remote resource that this private endpoint should connect to.",
  ).nullish(),
  "privateIPAddress": z.string().describe(
    "A private ip address obtained from the private endpoint's subnet.",
  ).nullish(),
});

const PrivateEndpointIPConfiguration: z.ZodType = z.looseObject({
  "properties": PrivateEndpointIPConfigurationProperties.describe(
    "Properties of private endpoint IP configurations.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PrivateEndpointProperties: z.ZodType = z.looseObject({
  "subnet": z.lazy(() => Subnet).describe(
    "The ID of the subnet from which the private IP will be allocated.",
  ).nullish(),
  "networkInterfaces": z.array(z.lazy(() => NetworkInterface)).describe(
    "An array of references to the network interfaces created for this private endpoint.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint resource.",
  ).nullish(),
  "ipVersionType": z.string().describe(
    "Specifies the IP version type for the private IPs of the private endpoint. If not defined, this defaults to IPv4.",
  ).nullish(),
  "privateLinkServiceConnections": z.array(PrivateLinkServiceConnection)
    .describe(
      "A grouping of information about the connection to the remote resource.",
    ).nullish(),
  "manualPrivateLinkServiceConnections": z.array(PrivateLinkServiceConnection)
    .describe(
      "A grouping of information about the connection to the remote resource. Used when the network admin does not have access to approve connections to the remote resource.",
    ).nullish(),
  "customDnsConfigs": z.array(CustomDnsConfigPropertiesFormat).describe(
    "An array of custom dns configurations.",
  ).nullish(),
  "applicationSecurityGroups": z.array(ApplicationSecurityGroup).describe(
    "Application security groups in which the private endpoint IP configuration is included.",
  ).nullish(),
  "ipConfigurations": z.array(PrivateEndpointIPConfiguration).describe(
    "A list of IP configurations of the private endpoint. This will be used to map to the First Party Service's endpoints.",
  ).nullish(),
  "customNetworkInterfaceName": z.string().describe(
    "The custom name of the network interface attached to the private endpoint.",
  ).nullish(),
  "billingSku": z.string().describe("The billing sku of the private endpoint.")
    .nullish(),
});

const ExtendedLocation: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const PrivateEndpoint: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the private endpoint.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": PrivateEndpointProperties.describe(
    "Properties of the private endpoint.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the load balancer.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PublicIPAddressDnsSettings: z.ZodType = z.looseObject({
  "domainNameLabel": z.string().describe(
    "The domain name label. The concatenation of the domain name label and the regionalized DNS zone make up the fully qualified domain name associated with the public IP address. If a domain name label is specified, an A DNS record is created for the public IP in the Microsoft Azure DNS system.",
  ).nullish(),
  "domainNameLabelScope": z.string().describe(
    "The domain name label scope. If a domain name label and a domain name label scope are specified, an A DNS record is created for the public IP in the Microsoft Azure DNS system with a hashed value includes in FQDN.",
  ).nullish(),
  "fqdn": z.string().describe(
    "The Fully Qualified Domain Name of the A DNS record associated with the public IP. This is the concatenation of the domainNameLabel and the regionalized DNS zone.",
  ).nullish(),
  "reverseFqdn": z.string().describe(
    "The reverse FQDN. A user-visible, fully qualified domain name that resolves to this public IP address. If the reverseFqdn is specified, then a PTR DNS record is created pointing from the IP address in the in-addr.arpa domain to the reverse FQDN.",
  ).nullish(),
});

const DdosSettings: z.ZodType = z.looseObject({
  "protectionMode": z.string().describe(
    "The DDoS protection mode of the public IP",
  ).nullish(),
  "ddosCustomPolicy": SubResource.describe(
    "The DDoS custom policy associated with the public IP.",
  ).nullish(),
  "ddosProtectionPlan": SubResource.describe(
    "The DDoS protection plan associated with the public IP. Can only be set if ProtectionMode is Enabled",
  ).nullish(),
});

const IpTag: z.ZodType = z.looseObject({
  "ipTagType": z.string().describe("The IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "The value of the IP tag associated with the public IP. Example: SQL.",
  ).nullish(),
  "firstPartyServiceTagId": z.string().describe(
    "The resource ID of the first party service tag associated with the IP tag.",
  ).nullish(),
});

const NatGatewayPropertiesFormat: z.ZodType = z.looseObject({
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the nat gateway.",
  ).nullish(),
  "publicIpAddresses": z.array(SubResource).describe(
    "An array of public ip addresses V4 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpAddressesV6": z.array(SubResource).describe(
    "An array of public ip addresses V6 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpPrefixes": z.array(SubResource).describe(
    "An array of public ip prefixes V4 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpPrefixesV6": z.array(SubResource).describe(
    "An array of public ip prefixes V6 associated with the nat gateway resource.",
  ).nullish(),
  "subnets": z.array(SubResource).describe(
    "An array of references to the subnets using this nat gateway resource.",
  ).nullish(),
  "sourceVirtualNetwork": SubResource.describe(
    "A reference to the source virtual network using this nat gateway resource.",
  ).nullish(),
  "serviceGateway": SubResource.describe(
    "Reference to an existing service gateway.",
  ).nullish(),
  "nat64": z.string().describe(
    "Whether Nat64 is enabled for the NAT gateway resource.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the NAT gateway resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the NAT gateway resource.",
  ).nullish(),
});

const NatGatewaySku: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of Nat Gateway SKU.").nullish(),
});

const NatGateway: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the nat gateway.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NatGatewayPropertiesFormat.describe("Nat Gateway properties.")
    .nullish(),
  "sku": NatGatewaySku.describe("The nat gateway SKU.").nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the zone in which Nat Gateway should be deployed.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PublicIPAddressPropertiesFormat: z.ZodType = z.looseObject({
  "publicIPAllocationMethod": z.string().describe(
    "The public IP address allocation method.",
  ).nullish(),
  "publicIPAddressVersion": z.string().describe(
    "The public IP address version.",
  ).nullish(),
  "ipConfiguration": z.lazy(() => IPConfiguration).describe(
    "The IP configuration associated with the public IP address.",
  ).nullish(),
  "dnsSettings": PublicIPAddressDnsSettings.describe(
    "The FQDN of the DNS record associated with the public IP address.",
  ).nullish(),
  "ddosSettings": DdosSettings.describe(
    "The DDoS protection custom policy associated with the public IP address.",
  ).nullish(),
  "ipTags": z.array(IpTag).describe(
    "The list of tags associated with the public IP address.",
  ).nullish(),
  "ipAddress": z.string().describe(
    "The IP address associated with the public IP address resource.",
  ).nullish(),
  "publicIPPrefix": SubResource.describe(
    "The Public IP Prefix this Public IP Address should be allocated from.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the public IP address.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the public IP address resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the public IP address resource.",
  ).nullish(),
  "servicePublicIPAddress": z.lazy(() => PublicIPAddress).describe(
    "The service public IP address of the public IP address resource.",
  ).nullish(),
  "natGateway": NatGateway.describe("The NatGateway for the Public IP address.")
    .nullish(),
  "migrationPhase": z.string().describe("Migration phase of Public IP Address.")
    .nullish(),
  "linkedPublicIPAddress": z.lazy(() => PublicIPAddress).describe(
    "The linked public IP address of the public IP address resource.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the public IP address when the VM using it is deleted",
  ).nullish(),
  "upgradedToV2": z.boolean().describe(
    "Whether the public IP address SKU has been upgraded from Standard to StandardV2.",
  ).nullish(),
});

const PublicIPAddressSku: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of a public IP address SKU.").nullish(),
  "tier": z.string().describe("Tier of a public IP address SKU.").nullish(),
});

const PublicIPAddress: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the public IP Address.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": PublicIPAddressPropertiesFormat.describe(
    "Public IP address properties.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the public ip address.",
  ).nullish(),
  "sku": PublicIPAddressSku.describe("The public IP address SKU.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the IP allocated for the resource needs to come from.",
  ).nullish(),
});

const IPConfigurationPropertiesFormat: z.ZodType = z.looseObject({
  "privateIPAddress": z.string().describe(
    "The private IP address of the IP configuration.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The private IP address allocation method.",
  ).nullish(),
  "subnet": z.lazy(() => Subnet).describe(
    "The reference to the subnet resource.",
  ).nullish(),
  "publicIPAddress": PublicIPAddress.describe(
    "The reference to the public IP resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the IP configuration resource.",
  ).nullish(),
});

const IPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": IPConfigurationPropertiesFormat.describe(
    "Properties of the IP configuration.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const IPConfigurationProfilePropertiesFormat: z.ZodType = z.looseObject({
  "subnet": z.lazy(() => Subnet).describe(
    "The reference to the subnet resource to create a container network interface ip configuration.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the IP configuration profile resource.",
  ).nullish(),
});

const IPConfigurationProfile: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": IPConfigurationProfilePropertiesFormat.describe(
    "Properties of the IP configuration profile.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Sub Resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ResourceNavigationLinkFormat: z.ZodType = z.looseObject({
  "linkedResourceType": z.string().describe(
    "Resource type of the linked resource.",
  ).nullish(),
  "link": z.string().describe("Link to the external resource.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource navigation link resource.",
  ).nullish(),
});

const ResourceNavigationLink: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource navigation link identifier.").nullish(),
  "properties": ResourceNavigationLinkFormat.describe(
    "Resource navigation link properties format.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
});

const ServiceAssociationLinkPropertiesFormat: z.ZodType = z.looseObject({
  "linkedResourceType": z.string().describe(
    "Resource type of the linked resource.",
  ).nullish(),
  "link": z.string().describe("Link to the external resource.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the service association link resource.",
  ).nullish(),
  "allowDelete": z.boolean().describe("If true, the resource can be deleted.")
    .nullish(),
  "locations": z.array(z.string()).describe("A list of locations.").nullish(),
});

const ServiceAssociationLink: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ServiceAssociationLinkPropertiesFormat.describe(
    "Resource navigation link properties format.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
});

const ServiceDelegationPropertiesFormat: z.ZodType = z.looseObject({
  "serviceName": z.string().describe(
    "The name of the service to whom the subnet should be delegated (e.g. Microsoft.Sql/servers).",
  ).nullish(),
  "actions": z.array(z.string()).describe(
    "The actions permitted to the service upon delegation.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the service delegation resource.",
  ).nullish(),
});

const Delegation: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ServiceDelegationPropertiesFormat.describe(
    "Properties of the subnet.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a subnet. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
});

const ApplicationGatewayIPConfigurationPropertiesFormat: z.ZodType = z
  .looseObject({
    "subnet": SubResource.describe(
      "Reference to the subnet resource. A subnet from where application gateway gets its private address.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the application gateway IP configuration resource.",
    ).nullish(),
  });

const ApplicationGatewayIPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayIPConfigurationPropertiesFormat.describe(
    "Properties of the application gateway IP configuration.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the IP configuration that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const IpamPoolPrefixAllocationPool: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Resource id of the associated Azure IpamPool resource.",
  ).nullish(),
});

const IpamPoolPrefixAllocation: z.ZodType = z.looseObject({
  "pool": IpamPoolPrefixAllocationPool.nullish(),
  "numberOfIpAddresses": z.string().describe(
    "Number of IP addresses to allocate.",
  ).nullish(),
  "allocatedAddressPrefixes": z.array(z.string()).describe(
    "List of assigned IP address prefixes in the IpamPool of the associated resource.",
  ).nullish(),
});

const SubnetPropertiesFormat: z.ZodType = z.looseObject({
  "addressPrefix": z.string().describe("The address prefix for the subnet.")
    .nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of address prefixes for the subnet.",
  ).nullish(),
  "networkSecurityGroup": z.lazy(() => NetworkSecurityGroup).describe(
    "The reference to the NetworkSecurityGroup resource.",
  ).nullish(),
  "routeTable": RouteTable.describe("The reference to the RouteTable resource.")
    .nullish(),
  "natGateway": SubResource.describe("Nat gateway associated with this subnet.")
    .nullish(),
  "serviceEndpoints": z.array(ServiceEndpointPropertiesFormat).describe(
    "An array of service endpoints.",
  ).nullish(),
  "serviceEndpointPolicies": z.array(ServiceEndpointPolicy).describe(
    "An array of service endpoint policies.",
  ).nullish(),
  "privateEndpoints": z.array(PrivateEndpoint).describe(
    "An array of references to private endpoints.",
  ).nullish(),
  "ipConfigurations": z.array(IPConfiguration).describe(
    "An array of references to the network interface IP configurations using subnet.",
  ).nullish(),
  "ipConfigurationProfiles": z.array(IPConfigurationProfile).describe(
    "Array of IP configuration profiles which reference this subnet.",
  ).nullish(),
  "ipAllocations": z.array(SubResource).describe(
    "Array of IpAllocation which reference this subnet.",
  ).nullish(),
  "resourceNavigationLinks": z.array(ResourceNavigationLink).describe(
    "An array of references to the external resources using subnet.",
  ).nullish(),
  "serviceAssociationLinks": z.array(ServiceAssociationLink).describe(
    "An array of references to services injecting into this subnet.",
  ).nullish(),
  "delegations": z.array(Delegation).describe(
    "An array of references to the delegations on the subnet.",
  ).nullish(),
  "purpose": z.string().describe(
    "A read-only string identifying the intention of use for this subnet based on delegations and other user-defined properties.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the subnet resource.",
  ).nullish(),
  "privateEndpointNetworkPolicies": z.string().describe(
    "Enable or Disable apply network policies on private end point in the subnet.",
  ).nullish(),
  "privateLinkServiceNetworkPolicies": z.string().describe(
    "Enable or Disable apply network policies on private link service in the subnet.",
  ).nullish(),
  "applicationGatewayIPConfigurations": z.array(
    ApplicationGatewayIPConfiguration,
  ).describe(
    "Application gateway IP configurations of virtual network resource.",
  ).nullish(),
  "sharingScope": z.string().describe(
    "Set this property to Tenant to allow sharing subnet with other subscriptions in your AAD tenant. This property can only be set if defaultOutboundAccess is set to false, both properties can only be set if subnet is empty.",
  ).nullish(),
  "defaultOutboundAccess": z.boolean().describe(
    "Set this property to false to disable default outbound connectivity for all VMs in the subnet.",
  ).nullish(),
  "ipamPoolPrefixAllocations": z.array(IpamPoolPrefixAllocation).describe(
    "A list of IPAM Pools for allocating IP address prefixes.",
  ).nullish(),
  "serviceGateway": SubResource.describe(
    "Reference to an existing service gateway.",
  ).nullish(),
});

const Subnet: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the subnet.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": SubnetPropertiesFormat.describe("Properties of the subnet.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const RetentionPolicyParameters: z.ZodType = z.looseObject({
  "days": z.number().int().describe(
    "Number of days to retain flow log records.",
  ).nullish(),
  "enabled": z.boolean().describe("Flag to enable/disable retention.")
    .nullish(),
});

const FlowLogFormatParameters: z.ZodType = z.looseObject({
  "type": z.string().describe("The file type of flow log.").nullish(),
  "version": z.number().int().describe(
    "The version (revision) of the flow log.",
  ).nullish(),
});

const TrafficAnalyticsConfigurationProperties: z.ZodType = z.looseObject({
  "enabled": z.boolean().describe("Flag to enable/disable traffic analytics.")
    .nullish(),
  "workspaceId": z.string().describe(
    "The resource guid of the attached workspace.",
  ).nullish(),
  "workspaceRegion": z.string().describe(
    "The location of the attached workspace.",
  ).nullish(),
  "workspaceResourceId": z.string().describe(
    "Resource Id of the attached workspace.",
  ).nullish(),
  "trafficAnalyticsInterval": z.number().int().describe(
    "The interval in minutes which would decide how frequently TA service should do flow analytics.",
  ).nullish(),
});

const TrafficAnalyticsProperties: z.ZodType = z.looseObject({
  "networkWatcherFlowAnalyticsConfiguration":
    TrafficAnalyticsConfigurationProperties.describe(
      "Parameters that define the configuration of traffic analytics.",
    ).nullish(),
});

const FlowLogPropertiesFormat: z.ZodType = z.looseObject({
  "targetResourceId": z.string().describe(
    "ID of network security group to which flow log will be applied.",
  ).nullish(),
  "targetResourceGuid": z.string().describe(
    "Guid of network security group to which flow log will be applied.",
  ).nullish(),
  "storageId": z.string().describe(
    "ID of the storage account which is used to store the flow log.",
  ).nullish(),
  "enabledFilteringCriteria": z.string().describe(
    "Optional field to filter network traffic logs based on SrcIP, SrcPort, DstIP, DstPort, Protocol, Encryption, Direction and Action. If not specified, all network traffic will be logged.",
  ).nullish(),
  "recordTypes": z.string().describe(
    "Optional field to filter network traffic logs based on flow states. Value of this field could be any comma separated combination string of letters B,C,E or D. B represents Begin, when a flow is created. C represents Continue for an ongoing flow generated at every five-minute interval. E represents End, when a flow is terminated. D represents Deny, when a flow is denied. If not specified, all network traffic will be logged.",
  ).nullish(),
  "enabled": z.boolean().describe("Flag to enable/disable flow logging.")
    .nullish(),
  "retentionPolicy": RetentionPolicyParameters.describe(
    "Parameters that define the retention policy for flow log.",
  ).nullish(),
  "format": FlowLogFormatParameters.describe(
    "Parameters that define the flow log format.",
  ).nullish(),
  "flowAnalyticsConfiguration": TrafficAnalyticsProperties.describe(
    "Parameters that define the configuration of traffic analytics.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the flow log.",
  ).nullish(),
});

const Components1Jq1T4ISchemasManagedserviceidentityPropertiesUserassignedidentitiesAdditionalproperties:
  z.ZodType = z.looseObject({
    "principalId": z.string().describe(
      "The principal id of user assigned identity.",
    ).nullish(),
    "clientId": z.string().describe("The client id of user assigned identity.")
      .nullish(),
  });

const ManagedServiceIdentity: z.ZodType = z.looseObject({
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

const FlowLog: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the flow log resource.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": FlowLogPropertiesFormat.describe("Properties of the flow log.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "FlowLog resource Managed Identity",
  ).nullish(),
});

const NetworkSecurityGroupPropertiesFormat: z.ZodType = z.looseObject({
  "flushConnection": z.boolean().describe(
    "When enabled, flows created from Network Security Group connections will be re-evaluated when rules are updates. Initial enablement will trigger re-evaluation.",
  ).nullish(),
  "securityRules": z.array(SecurityRule).describe(
    "A collection of security rules of the network security group.",
  ).nullish(),
  "defaultSecurityRules": z.array(SecurityRule).describe(
    "The default security rules of network security group.",
  ).nullish(),
  "networkInterfaces": z.array(z.lazy(() => NetworkInterface)).describe(
    "A collection of references to network interfaces.",
  ).nullish(),
  "subnets": z.array(Subnet).describe("A collection of references to subnets.")
    .nullish(),
  "flowLogs": z.array(FlowLog).describe(
    "A collection of references to flow log resources.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the network security group resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the network security group resource.",
  ).nullish(),
});

const NetworkSecurityGroup: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the network security group.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkSecurityGroupPropertiesFormat.describe(
    "Properties of the network security group.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const NetworkInterfaceTapConfigurationPropertiesFormat: z.ZodType = z
  .looseObject({
    "virtualNetworkTap": z.lazy(() => VirtualNetworkTap).describe(
      "The reference to the Virtual Network Tap resource.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the network interface tap configuration resource.",
    ).nullish(),
  });

const NetworkInterfaceTapConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": NetworkInterfaceTapConfigurationPropertiesFormat.describe(
    "Properties of the Virtual Network Tap configuration.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const DdosFrontendIpConfigurationSettings: z.ZodType = z.looseObject({
  "ddosCustomPolicy": SubResource.describe(
    "The reference to the DDoS Custom Policy resource.",
  ).nullish(),
});

const FrontendIPConfigurationPropertiesFormat: z.ZodType = z.looseObject({
  "inboundNatRules": z.array(SubResource).describe(
    "An array of references to inbound rules that use this frontend IP.",
  ).nullish(),
  "inboundNatPools": z.array(SubResource).describe(
    "An array of references to inbound pools that use this frontend IP.",
  ).nullish(),
  "outboundRules": z.array(SubResource).describe(
    "An array of references to outbound rules that use this frontend IP.",
  ).nullish(),
  "loadBalancingRules": z.array(SubResource).describe(
    "An array of references to load balancing rules that use this frontend IP.",
  ).nullish(),
  "privateIPAddress": z.string().describe(
    "The private IP address of the IP configuration.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The Private IP allocation method.",
  ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.",
  ).nullish(),
  "subnet": Subnet.describe("The reference to the subnet resource.").nullish(),
  "publicIPAddress": PublicIPAddress.describe(
    "The reference to the Public IP resource.",
  ).nullish(),
  "publicIPPrefix": SubResource.describe(
    "The reference to the Public IP Prefix resource.",
  ).nullish(),
  "gatewayLoadBalancer": SubResource.describe(
    "The reference to gateway load balancer frontend IP.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the frontend IP configuration resource.",
  ).nullish(),
  "ddosSettings": DdosFrontendIpConfigurationSettings.describe(
    "The DDoS protection settings associated with the frontend IP configuration.",
  ).nullish(),
  "enableConnectionTracking": z.boolean().describe(
    "Enables UDP flow tracking for traffic associated with the frontend IP configuration. When enabled, packets belonging to the same UDP flow are consistently directed to the same backend instance. This setting applies to all associated load balancing rules and takes precedence over rule-level enableConnectionTracking settings.",
  ).nullish(),
});

const FrontendIPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within the set of frontend IP configurations used by the load balancer. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": FrontendIPConfigurationPropertiesFormat.describe(
    "Properties of the load balancer probe.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the IP allocated for the resource needs to come from.",
  ).nullish(),
});

const VirtualNetworkTapPropertiesFormat: z.ZodType = z.looseObject({
  "networkInterfaceTapConfigurations": z.array(NetworkInterfaceTapConfiguration)
    .describe(
      "Specifies the list of resource IDs for the network interface IP configuration that needs to be tapped.",
    ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the virtual network tap resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual network tap resource.",
  ).nullish(),
  "destinationNetworkInterfaceIPConfiguration": z.lazy(() =>
    NetworkInterfaceIPConfiguration
  ).describe(
    "The reference to the private IP Address of the collector nic that will receive the tap.",
  ).nullish(),
  "destinationLoadBalancerFrontEndIPConfiguration": FrontendIPConfiguration
    .describe(
      "The reference to the private IP address on the internal Load Balancer that will receive the tap.",
    ).nullish(),
  "destinationPort": z.number().int().describe(
    "The VXLAN destination port that will receive the tapped traffic.",
  ).nullish(),
});

const VirtualNetworkTap: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of virtual network tap.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VirtualNetworkTapPropertiesFormat.describe(
    "Virtual Network Tap Properties.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ApplicationGatewayBackendAddress: z.ZodType = z.looseObject({
  "fqdn": z.string().describe("Fully qualified domain name (FQDN).").nullish(),
  "ipAddress": z.string().describe("IP address.").nullish(),
});

const ApplicationGatewayBackendAddressPoolPropertiesFormat: z.ZodType = z
  .looseObject({
    "backendIPConfigurations": z.array(
      z.lazy(() => NetworkInterfaceIPConfiguration),
    ).describe("Collection of references to IPs defined in network interfaces.")
      .nullish(),
    "backendAddresses": z.array(ApplicationGatewayBackendAddress).describe(
      "Backend addresses.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the backend address pool resource.",
    ).nullish(),
  });

const ApplicationGatewayBackendAddressPool: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayBackendAddressPoolPropertiesFormat.describe(
    "Properties of the application gateway backend address pool.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the backend address pool that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const GatewayLoadBalancerTunnelInterface: z.ZodType = z.looseObject({
  "port": z.number().int().describe(
    "Port of gateway load balancer tunnel interface.",
  ).nullish(),
  "identifier": z.number().int().describe(
    "Identifier of gateway load balancer tunnel interface.",
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol of gateway load balancer tunnel interface.",
  ).nullish(),
  "type": z.string().describe(
    "Traffic type of gateway load balancer tunnel interface.",
  ).nullish(),
});

const NatRulePortMapping: z.ZodType = z.looseObject({
  "inboundNatRuleName": z.string().describe("Name of inbound NAT rule.")
    .nullish(),
  "frontendPort": z.number().int().describe("Frontend port.").nullish(),
  "backendPort": z.number().int().describe("Backend port.").nullish(),
});

const LoadBalancerBackendAddressPropertiesFormat: z.ZodType = z.looseObject({
  "virtualNetwork": SubResource.describe(
    "Reference to an existing virtual network.",
  ).nullish(),
  "subnet": SubResource.describe("Reference to an existing subnet.").nullish(),
  "ipAddress": z.string().describe(
    "IP Address belonging to the referenced virtual network.",
  ).nullish(),
  "networkInterfaceIPConfiguration": SubResource.describe(
    "Reference to IP address defined in network interfaces.",
  ).nullish(),
  "loadBalancerFrontendIPConfiguration": SubResource.describe(
    "Reference to the frontend ip address configuration defined in regional loadbalancer.",
  ).nullish(),
  "inboundNatRulesPortMapping": z.array(NatRulePortMapping).describe(
    "Collection of inbound NAT rule port mappings.",
  ).nullish(),
  "adminState": z.string().describe(
    "A list of administrative states which once set can override health probe so that Load Balancer will always forward new connections to backend, or deny new connections and reset existing connections.",
  ).nullish(),
});

const LoadBalancerBackendAddress: z.ZodType = z.looseObject({
  "properties": LoadBalancerBackendAddressPropertiesFormat.describe(
    "Properties of load balancer backend address pool.",
  ).nullish(),
  "name": z.string().describe("Name of the backend address.").nullish(),
});

const BackendAddressPoolPropertiesFormat: z.ZodType = z.looseObject({
  "location": z.string().describe("The location of the backend address pool.")
    .nullish(),
  "tunnelInterfaces": z.array(GatewayLoadBalancerTunnelInterface).describe(
    "An array of gateway load balancer tunnel interfaces.",
  ).nullish(),
  "loadBalancerBackendAddresses": z.array(LoadBalancerBackendAddress).describe(
    "An array of backend addresses.",
  ).nullish(),
  "backendIPConfigurations": z.array(
    z.lazy(() => NetworkInterfaceIPConfiguration),
  ).describe(
    "An array of references to IP addresses defined in network interfaces.",
  ).nullish(),
  "loadBalancingRules": z.array(SubResource).describe(
    "An array of references to load balancing rules that use this backend address pool.",
  ).nullish(),
  "outboundRule": SubResource.describe(
    "A reference to an outbound rule that uses this backend address pool.",
  ).nullish(),
  "outboundRules": z.array(SubResource).describe(
    "An array of references to outbound rules that use this backend address pool.",
  ).nullish(),
  "inboundNatRules": z.array(SubResource).describe(
    "An array of references to inbound NAT rules that use this backend address pool.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the backend address pool resource.",
  ).nullish(),
  "drainPeriodInSeconds": z.number().int().describe(
    "Amount of seconds Load Balancer waits for before sending RESET to client and backend address.",
  ).nullish(),
  "virtualNetwork": SubResource.describe("A reference to a virtual network.")
    .nullish(),
  "syncMode": z.string().describe(
    "Backend address synchronous mode for the backend pool",
  ).nullish(),
});

const BackendAddressPool: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the backend address pool.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": BackendAddressPoolPropertiesFormat.describe(
    "Properties of load balancer backend address pool.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const InboundNatRulePropertiesFormat: z.ZodType = z.looseObject({
  "frontendIPConfiguration": SubResource.describe(
    "A reference to frontend IP addresses.",
  ).nullish(),
  "backendIPConfiguration": z.lazy(() => NetworkInterfaceIPConfiguration)
    .describe(
      "A reference to a private IP address defined on a network interface of a VM. Traffic sent to the frontend port of each of the frontend IP configurations is forwarded to the backend IP.",
    ).nullish(),
  "protocol": z.string().describe(
    "The reference to the transport protocol used by the load balancing rule.",
  ).nullish(),
  "frontendPort": z.number().int().describe(
    "The port for the external endpoint. Port numbers for each rule must be unique within the Load Balancer. Acceptable values range from 1 to 65534.",
  ).nullish(),
  "backendPort": z.number().int().describe(
    "The port used for the internal endpoint. Acceptable values range from 1 to 65535.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The timeout for the TCP idle connection. The value can be set between 4 and 30 minutes. The default value is 4 minutes. This element is only used when the protocol is set to TCP.",
  ).nullish(),
  "enableFloatingIP": z.boolean().describe(
    "Configures a virtual machine's endpoint for the floating IP capability required to configure a SQL AlwaysOn Availability Group. This setting is required when using the SQL AlwaysOn Availability Groups in SQL server. This setting can't be changed after you create the endpoint.",
  ).nullish(),
  "enableTcpReset": z.boolean().describe(
    "Receive bidirectional TCP Reset on TCP flow idle timeout or unexpected connection termination. This element is only used when the protocol is set to TCP.",
  ).nullish(),
  "frontendPortRangeStart": z.number().int().describe(
    "The port range start for the external endpoint. This property is used together with BackendAddressPool and FrontendPortRangeEnd. Individual inbound NAT rule port mappings will be created for each backend address from BackendAddressPool. Acceptable values range from 1 to 65534.",
  ).nullish(),
  "frontendPortRangeEnd": z.number().int().describe(
    "The port range end for the external endpoint. This property is used together with BackendAddressPool and FrontendPortRangeStart. Individual inbound NAT rule port mappings will be created for each backend address from BackendAddressPool. Acceptable values range from 1 to 65534.",
  ).nullish(),
  "backendAddressPool": SubResource.describe(
    "A reference to backendAddressPool resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the inbound NAT rule resource.",
  ).nullish(),
});

const InboundNatRule: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the inbound NAT rule.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": InboundNatRulePropertiesFormat.describe(
    "Properties of load balancer inbound NAT rule.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const NetworkInterfaceIPConfigurationPrivateLinkConnectionProperties:
  z.ZodType = z.looseObject({
    "groupId": z.string().describe(
      "The group ID for current private link connection.",
    ).nullish(),
    "requiredMemberName": z.string().describe(
      "The required member name for current private link connection.",
    ).nullish(),
    "fqdns": z.array(z.string()).describe(
      "List of FQDNs for current private link connection.",
    ).nullish(),
  });

const NetworkInterfaceIPConfigurationPropertiesFormat: z.ZodType = z
  .looseObject({
    "gatewayLoadBalancer": SubResource.describe(
      "The reference to gateway load balancer frontend IP.",
    ).nullish(),
    "virtualNetworkTaps": z.array(VirtualNetworkTap).describe(
      "The reference to Virtual Network Taps.",
    ).nullish(),
    "applicationGatewayBackendAddressPools": z.array(
      ApplicationGatewayBackendAddressPool,
    ).describe(
      "The reference to ApplicationGatewayBackendAddressPool resource.",
    ).nullish(),
    "loadBalancerBackendAddressPools": z.array(BackendAddressPool).describe(
      "The reference to LoadBalancerBackendAddressPool resource.",
    ).nullish(),
    "loadBalancerInboundNatRules": z.array(InboundNatRule).describe(
      "A list of references of LoadBalancerInboundNatRules.",
    ).nullish(),
    "privateIPAddress": z.string().describe(
      "Private IP address of the IP configuration. It can be a single IP address or a CIDR block in the format <address>/<prefix-length>.",
    ).nullish(),
    "privateIPAddressPrefixLength": z.number().int().nullable().describe(
      "The private IP address prefix length. If specified and the allocation method is dynamic, the service will allocate a CIDR block instead of a single IP address.",
    ).nullish(),
    "privateIPAllocationMethod": z.string().describe(
      "The private IP address allocation method.",
    ).nullish(),
    "privateIPAddressVersion": z.string().describe(
      "Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4.",
    ).nullish(),
    "subnet": Subnet.describe("Subnet bound to the IP configuration.")
      .nullish(),
    "primary": z.boolean().describe(
      "Whether this is a primary customer address on the network interface.",
    ).nullish(),
    "publicIPAddress": PublicIPAddress.describe(
      "Public IP address bound to the IP configuration.",
    ).nullish(),
    "applicationSecurityGroups": z.array(ApplicationSecurityGroup).describe(
      "Application security groups in which the IP configuration is included.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the network interface IP configuration.",
    ).nullish(),
    "privateLinkConnectionProperties":
      NetworkInterfaceIPConfigurationPrivateLinkConnectionProperties.describe(
        "PrivateLinkConnection properties for the network interface.",
      ).nullish(),
  });

const NetworkInterfaceIPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the ip configuration.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": NetworkInterfaceIPConfigurationPropertiesFormat.describe(
    "Network interface IP configuration properties.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const NetworkInterfaceDnsSettings: z.ZodType = z.looseObject({
  "dnsServers": z.array(z.string()).describe(
    "List of DNS servers IP addresses. Use 'AzureProvidedDNS' to switch to azure provided DNS resolution. 'AzureProvidedDNS' value cannot be combined with other IPs, it must be the only value in dnsServers collection.",
  ).nullish(),
  "appliedDnsServers": z.array(z.string()).describe(
    "If the VM that uses this NIC is part of an Availability Set, then this list will have the union of all DNS servers from all NICs that are part of the Availability Set. This property is what is configured on each of those VMs.",
  ).nullish(),
  "internalDnsNameLabel": z.string().describe(
    "Relative DNS name for this NIC used for internal communications between VMs in the same virtual network.",
  ).nullish(),
  "internalFqdn": z.string().describe(
    "Fully qualified DNS name supporting internal communications between VMs in the same virtual network.",
  ).nullish(),
  "internalDomainNameSuffix": z.string().describe(
    "Even if internalDnsNameLabel is not specified, a DNS entry is created for the primary NIC of the VM. This DNS name can be constructed by concatenating the VM name with the value of internalDomainNameSuffix.",
  ).nullish(),
});

const PrivateLinkServiceIpConfigurationProperties: z.ZodType = z.looseObject({
  "privateIPAddress": z.string().describe(
    "The private IP address of the IP configuration.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The private IP address allocation method.",
  ).nullish(),
  "subnet": Subnet.describe("The reference to the subnet resource.").nullish(),
  "primary": z.boolean().describe(
    "Whether the ip configuration is primary or not.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private link service IP configuration resource.",
  ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Whether the specific IP configuration is IPv4 or IPv6. Default is IPv4.",
  ).nullish(),
});

const PrivateLinkServiceIpConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": PrivateLinkServiceIpConfigurationProperties.describe(
    "Properties of the private link service ip configuration.",
  ).nullish(),
  "name": z.string().describe(
    "The name of private link service ip configuration.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("The resource type.").nullish(),
});

const PrivateEndpointConnectionProperties: z.ZodType = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe(
    "The resource of private end point.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
  "linkIdentifier": z.string().describe("The consumer link id.").nullish(),
  "privateEndpointLocation": z.string().describe(
    "The location of the private endpoint.",
  ).nullish(),
});

const PrivateEndpointConnection: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Properties of the private end point connection.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PrivateLinkServicePropertiesVisibility: z.ZodType = z.looseObject({
  "subscriptions": z.array(z.string()).describe("The list of subscriptions.")
    .nullish(),
});

const PrivateLinkServicePropertiesAutoApproval: z.ZodType = z.looseObject({
  "subscriptions": z.array(z.string()).describe("The list of subscriptions.")
    .nullish(),
});

const PrivateLinkServiceProperties: z.ZodType = z.looseObject({
  "loadBalancerFrontendIpConfigurations": z.array(FrontendIPConfiguration)
    .describe("An array of references to the load balancer IP configurations.")
    .nullish(),
  "ipConfigurations": z.array(PrivateLinkServiceIpConfiguration).describe(
    "An array of private link service IP configurations.",
  ).nullish(),
  "destinationIPAddress": z.string().describe(
    "The destination IP address of the private link service.",
  ).nullish(),
  "accessMode": z.string().describe(
    "The access mode of the private link service.",
  ).nullish(),
  "networkInterfaces": z.array(z.lazy(() => NetworkInterface)).describe(
    "An array of references to the network interfaces created for this private link service.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private link service resource.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "An array of list about connections to the private endpoint.",
  ).nullish(),
  "visibility": PrivateLinkServicePropertiesVisibility.describe(
    "The visibility list of the private link service.",
  ).nullish(),
  "autoApproval": PrivateLinkServicePropertiesAutoApproval.describe(
    "The auto-approval list of the private link service.",
  ).nullish(),
  "fqdns": z.array(z.string()).describe("The list of Fqdn.").nullish(),
  "alias": z.string().describe("The alias of the private link service.")
    .nullish(),
  "enableProxyProtocol": z.boolean().describe(
    "Whether the private link service is enabled for proxy protocol or not.",
  ).nullish(),
});

const PrivateLinkService: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the private link service.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": PrivateLinkServiceProperties.describe(
    "Properties of the private link service.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the load balancer.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const NetworkInterfacePropertiesFormat: z.ZodType = z.looseObject({
  "virtualMachine": SubResource.describe("The reference to a virtual machine.")
    .nullish(),
  "networkSecurityGroup": NetworkSecurityGroup.describe(
    "The reference to the NetworkSecurityGroup resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe(
    "A reference to the private endpoint to which the network interface is linked.",
  ).nullish(),
  "ipConfigurations": z.array(NetworkInterfaceIPConfiguration).describe(
    "A list of IPConfigurations of the network interface.",
  ).nullish(),
  "tapConfigurations": z.array(NetworkInterfaceTapConfiguration).describe(
    "A list of TapConfigurations of the network interface.",
  ).nullish(),
  "dnsSettings": NetworkInterfaceDnsSettings.describe(
    "The DNS settings in network interface.",
  ).nullish(),
  "macAddress": z.string().describe("The MAC address of the network interface.")
    .nullish(),
  "networkAdapterIndex": z.number().int().describe(
    "The index of the physical network adapter.",
  ).nullish(),
  "primary": z.boolean().describe(
    "Whether this is a primary network interface on a virtual machine.",
  ).nullish(),
  "vnetEncryptionSupported": z.boolean().describe(
    "Whether the virtual machine this nic is attached to supports encryption.",
  ).nullish(),
  "defaultOutboundConnectivityEnabled": z.boolean().describe(
    "Whether default outbound connectivity for nic was configured or not.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "If the network interface is configured for accelerated networking. Not applicable to VM sizes which require accelerated networking.",
  ).nullish(),
  "disableTcpStateTracking": z.boolean().describe(
    "Indicates whether to disable tcp state tracking.",
  ).nullish(),
  "enableIPForwarding": z.boolean().describe(
    "Indicates whether IP forwarding is enabled on this network interface.",
  ).nullish(),
  "hostedWorkloads": z.array(z.string()).describe(
    "A list of references to linked BareMetal resources.",
  ).nullish(),
  "dscpConfiguration": SubResource.describe(
    "A reference to the dscp configuration to which the network interface is linked.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the network interface resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the network interface resource.",
  ).nullish(),
  "workloadType": z.string().describe(
    "WorkloadType of the NetworkInterface for BareMetal resources",
  ).nullish(),
  "nicType": z.string().describe("Type of Network Interface resource.")
    .nullish(),
  "privateLinkService": PrivateLinkService.describe(
    "Privatelinkservice of the network interface resource.",
  ).nullish(),
  "migrationPhase": z.string().describe(
    "Migration phase of Network Interface resource.",
  ).nullish(),
  "auxiliaryMode": z.string().describe(
    "Auxiliary mode of Network Interface resource.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Auxiliary sku of Network Interface resource.",
  ).nullish(),
});

const NetworkInterface: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the network interface.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkInterfacePropertiesFormat.describe(
    "Properties of the network interface.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the network interface.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkInterfacePropertiesFormatCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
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
    "Name of the network-interface (path parameter networkInterfaceName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkInterfacePropertiesFormatInput.describe(
    "Properties of the network interface.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the network interface.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/networkInterfaces. Registered at `@swamp/azure/network/network-interface`. */
export const model = {
  type: "@swamp/azure/network/network-interface",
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
        "Microsoft.Network/networkInterfaces as last read from Azure",
      schema: NetworkInterface,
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
      description: "A network-interface found by list, named from its ARM ID",
      schema: NetworkInterface,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-interface, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about the specified network interface.",
      arguments: z.object({
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-interface is gone.",
      arguments: z.object({
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a network interface tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified network interface.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-interface resources; each is stored as an item named from its ARM ID. Operations: list, listAll, listCloudServiceNetworkInterfaces.",
      arguments: z.object({
        listOperation: z.enum([
          "list",
          "listAll",
          "listCloudServiceNetworkInterfaces",
        ]).default("list")
          .describe("Which list operation to call"),
        "cloudServiceName": z.string().describe(
          "Path parameter cloudServiceName.",
        ).optional(),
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
    "getEffectiveRouteTable": {
      description: "Gets all route tables applied to a network interface.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getEffectiveRouteTable"],
          "getEffectiveRouteTable",
          args,
          false,
        ),
    },
    "listEffectiveNetworkSecurityGroups": {
      description:
        "Gets all network security groups applied to a network interface.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listEffectiveNetworkSecurityGroups"],
          "listEffectiveNetworkSecurityGroups",
          args,
          false,
        ),
    },
    "networkInterfaceLoadBalancersList": {
      description: "List all load balancers in a network interface.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["networkInterfaceLoadBalancersList"],
          "networkInterfaceLoadBalancersList",
          args,
          false,
        ),
    },
  },
};
