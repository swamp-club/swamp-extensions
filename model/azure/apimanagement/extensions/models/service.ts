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

// Auto-generated extension model for @swamp/azure/apimanagement/service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service.
 *
 * A single API Management service resource in List or Get response.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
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
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ApiManagement/service",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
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
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "listByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/allPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
    ],
  },
  "listByTags": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apisByTags",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "includeNotTaggedApis",
        "wire": "includeNotTaggedApis",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "performConnectivityCheckAsync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/connectivityCheck",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "source",
        "wire": "source",
      },
      {
        "arg": "destination",
        "wire": "destination",
      },
      {
        "arg": "preferredIPVersion",
        "wire": "preferredIPVersion",
      },
      {
        "arg": "protocol",
        "wire": "protocol",
      },
      {
        "arg": "protocolConfiguration",
        "wire": "protocolConfiguration",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
    ],
  },
  "listAvailableServiceSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
    ],
  },
  "restore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/restore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "storageAccount",
        "wire": "storageAccount",
      },
      {
        "arg": "containerName",
        "wire": "containerName",
      },
      {
        "arg": "backupName",
        "wire": "backupName",
      },
      {
        "arg": "accessType",
        "wire": "accessType",
      },
      {
        "arg": "accessKey",
        "wire": "accessKey",
      },
      {
        "arg": "clientId",
        "wire": "clientId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "backup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/backup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "storageAccount",
        "wire": "storageAccount",
      },
      {
        "arg": "containerName",
        "wire": "containerName",
      },
      {
        "arg": "backupName",
        "wire": "backupName",
      },
      {
        "arg": "accessType",
        "wire": "accessType",
      },
      {
        "arg": "accessKey",
        "wire": "accessKey",
      },
      {
        "arg": "clientId",
        "wire": "clientId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "migrateToStv2": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/migrateToStv2",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "mode",
        "wire": "mode",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
    ],
  },
  "getSsoToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/getssotoken",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
    ],
  },
  "applyNetworkConfigurationUpdates": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/applynetworkconfigurationupdates",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
    ],
  },
  "refreshHostnames": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/refreshHostnames",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
    ],
  },
  "networkStatusListByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/networkstatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
    ],
  },
  "listByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/locations/{locationName}/networkstatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "outboundNetworkDependenciesEndpointsListByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/outboundNetworkDependenciesEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
    ],
  },
  "policyDescriptionListByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/policyDescriptions",
    "lro": false,
    "query": [
      {
        "arg": "scope",
        "wire": "scope",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
    ],
  },
  "byService": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/validatePolicies",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
    ],
  },
  "portalSettingsListByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/portalsettings",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
    ],
  },
  "productListByTags": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/productsByTags",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "includeNotTaggedProducts",
        "wire": "includeNotTaggedProducts",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
    ],
  },
  "quotaByCounterKeysListByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/quotas/{quotaCounterKey}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "pathArgs": {
      "quotaCounterKey": "quotaCounterKey",
    },
  },
  "quotaByCounterKeysUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/quotas/{quotaCounterKey}",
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
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "pathArgs": {
      "quotaCounterKey": "quotaCounterKey",
    },
  },
  "quotaByPeriodKeysGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/quotas/{quotaCounterKey}/periods/{quotaPeriodKey}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
    ],
    "pathArgs": {
      "quotaCounterKey": "quotaCounterKey",
      "quotaPeriodKey": "quotaPeriodKey",
    },
  },
  "quotaByPeriodKeysUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/quotas/{quotaCounterKey}/periods/{quotaPeriodKey}",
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
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
    ],
    "pathArgs": {
      "quotaCounterKey": "quotaCounterKey",
      "quotaPeriodKey": "quotaPeriodKey",
    },
  },
  "regionListByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/regions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "listByApi": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/reports/byApi",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "listByUser": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/reports/byUser",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "listByOperation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/reports/byOperation",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "listByProduct": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/reports/byProduct",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "listByGeo": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/reports/byGeo",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/reports/bySubscription",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "listByTime": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/reports/byTime",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$orderby",
        "wire": "$orderby",
      },
      {
        "arg": "interval",
        "wire": "interval",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "listByRequest": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/reports/byRequest",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "tagResourceListByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tagResources",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "apiManagementServicesGetSsoToken": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/getssotoken",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-07-07",
    ],
  },
  "getIdentity": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/identity",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-01-01",
    ],
  },
  "manageDeployments": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/managedeployments",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "skuType",
        "wire": "skuType",
      },
      {
        "arg": "skuUnitCount",
        "wire": "skuUnitCount",
      },
      {
        "arg": "additionalLocations",
        "wire": "additionalLocations",
      },
      {
        "arg": "vpnConfiguration",
        "wire": "vpnConfiguration",
      },
      {
        "arg": "vpnType",
        "wire": "vpnType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "policySnippetListByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/policySnippets",
    "lro": false,
    "query": [
      {
        "arg": "scope",
        "wire": "scope",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "uploadCertificate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/updatecertificate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "certificate",
        "wire": "certificate",
      },
      {
        "arg": "certificate_password",
        "wire": "certificate_password",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-preview",
      "2018-01-01",
      "2016-07-07",
    ],
  },
  "updateHostname": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/updatehostname",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "update",
        "wire": "update",
      },
      {
        "arg": "delete",
        "wire": "delete",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "apiManagementServiceUploadCertificate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/uploadcertificate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "certificate",
        "wire": "certificate",
      },
      {
        "arg": "certificate_password",
        "wire": "certificate_password",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-03-01",
      "2016-10-10",
    ],
  },
  "tenantAccessGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tenant/access",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "tenantAccessUpdate": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tenant/access",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "enabled",
        "wire": "enabled",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "tenantAccessGitGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tenant/access/git",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "regeneratePrimaryKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tenant/access/git/regeneratePrimaryKey",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "regenerateSecondaryKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tenant/access/git/regenerateSecondaryKey",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "tenantAccessRegeneratePrimaryKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tenant/access/regeneratePrimaryKey",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "tenantAccessRegenerateSecondaryKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tenant/access/regenerateSecondaryKey",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "deploy": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tenant/configuration/deploy",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "branch",
        "wire": "branch",
      },
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "save": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tenant/configuration/save",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "branch",
        "wire": "branch",
      },
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "tenantConfigurationSyncStateGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tenant/configuration/syncState",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/tenant/configuration/validate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "branch",
        "wire": "branch",
      },
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-10-10",
      "2016-07-07",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "fieldVersions": [
      [
        "name",
        "2016-10-10",
        null,
      ],
      [
        "properties.notificationSenderEmail",
        "2017-03-01",
        null,
      ],
      [
        "properties.hostnameConfigurations[].hostName",
        "2017-03-01",
        null,
      ],
      [
        "properties.hostnameConfigurations[].keyVaultId",
        "2017-03-01",
        null,
      ],
      [
        "properties.hostnameConfigurations[].identityClientId",
        "2020-12-01",
        null,
      ],
      [
        "properties.hostnameConfigurations[].encodedCertificate",
        "2017-03-01",
        null,
      ],
      [
        "properties.hostnameConfigurations[].certificatePassword",
        "2017-03-01",
        null,
      ],
      [
        "properties.hostnameConfigurations[].defaultSslBinding",
        "2017-03-01",
        null,
      ],
      [
        "properties.hostnameConfigurations[].negotiateClientCertificate",
        "2017-03-01",
        null,
      ],
      [
        "properties.hostnameConfigurations[].certificateSource",
        "2021-08-01",
        null,
      ],
      [
        "properties.hostnameConfigurations[].certificateStatus",
        "2021-08-01",
        null,
      ],
      [
        "properties.publicIpAddressId",
        "2021-08-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-08-01",
        null,
      ],
      [
        "properties.configurationApi",
        "2024-05-01",
        null,
      ],
      [
        "properties.configurationApi.legacyApi",
        "2024-05-01",
        null,
      ],
      [
        "properties.virtualNetworkConfiguration",
        "2017-03-01",
        null,
      ],
      [
        "properties.virtualNetworkConfiguration.subnetResourceId",
        "2017-03-01",
        null,
      ],
      [
        "properties.additionalLocations[].sku",
        "2017-03-01",
        null,
      ],
      [
        "properties.additionalLocations[].sku.name",
        "2017-03-01",
        null,
      ],
      [
        "properties.additionalLocations[].sku.capacity",
        "2017-03-01",
        null,
      ],
      [
        "properties.additionalLocations[].zones",
        "2020-12-01",
        null,
      ],
      [
        "properties.additionalLocations[].publicIpAddressId",
        "2021-08-01",
        null,
      ],
      [
        "properties.additionalLocations[].virtualNetworkConfiguration",
        "2017-03-01",
        null,
      ],
      [
        "properties.additionalLocations[].virtualNetworkConfiguration.subnetResourceId",
        "2017-03-01",
        null,
      ],
      [
        "properties.additionalLocations[].natGatewayState",
        "2022-08-01",
        null,
      ],
      [
        "properties.additionalLocations[].disableGateway",
        "2019-12-01",
        null,
      ],
      [
        "properties.certificates",
        "2017-03-01",
        null,
      ],
      [
        "properties.certificates[].encodedCertificate",
        "2017-03-01",
        null,
      ],
      [
        "properties.certificates[].certificatePassword",
        "2017-03-01",
        null,
      ],
      [
        "properties.certificates[].storeName",
        "2017-03-01",
        null,
      ],
      [
        "properties.certificates[].certificate",
        "2018-01-01",
        null,
      ],
      [
        "properties.certificates[].certificate.expiry",
        "2018-01-01",
        null,
      ],
      [
        "properties.certificates[].certificate.thumbprint",
        "2018-01-01",
        null,
      ],
      [
        "properties.certificates[].certificate.subject",
        "2018-01-01",
        null,
      ],
      [
        "properties.enableClientCertificate",
        "2019-01-01",
        null,
      ],
      [
        "properties.natGatewayState",
        "2022-08-01",
        null,
      ],
      [
        "properties.disableGateway",
        "2019-12-01",
        null,
      ],
      [
        "properties.virtualNetworkType",
        "2017-03-01",
        null,
      ],
      [
        "properties.apiVersionConstraint",
        "2019-12-01",
        null,
      ],
      [
        "properties.apiVersionConstraint.minApiVersion",
        "2019-12-01",
        null,
      ],
      [
        "properties.restore",
        "2020-12-01",
        null,
      ],
      [
        "properties.privateEndpointConnections",
        "2021-08-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].id",
        "2021-08-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].name",
        "2021-08-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].type",
        "2021-08-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties",
        "2021-08-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint",
        "2021-08-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState",
        "2021-08-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.status",
        "2021-08-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.description",
        "2021-08-01",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.actionsRequired",
        "2021-08-01",
        null,
      ],
      [
        "properties.legacyPortalStatus",
        "2024-05-01",
        null,
      ],
      [
        "properties.developerPortalStatus",
        "2024-05-01",
        null,
      ],
      [
        "properties.releaseChannel",
        "2024-06-01-preview",
        null,
      ],
      [
        "properties.zoneRedundant",
        "2025-03-01-preview",
        null,
      ],
      [
        "identity",
        "2017-03-01",
        null,
      ],
      [
        "identity.type",
        "2017-03-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2019-12-01",
        null,
      ],
      [
        "zones",
        "2020-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CertificateInformationInput = z.object({
  "expiry": z.string().describe(
    "Expiration date of the certificate. The date conforms to the following format: `yyyy-MM-ddTHH:mm:ssZ` as specified by the ISO 8601 standard.",
  ),
  "thumbprint": z.string().describe("Thumbprint of the certificate."),
  "subject": z.string().describe("Subject of the certificate."),
});

const HostnameConfigurationInput = z.object({
  "type": z.string().describe(
    "Hostname type. Known values: Proxy, Portal, Management, Scm, DeveloperPortal, ConfigurationApi.",
  ),
  "hostName": z.string().describe(
    "Hostname to configure on the Api Management service.",
  ),
  "keyVaultId": z.string().describe(
    "Url to the KeyVault Secret containing the Ssl Certificate. If absolute Url containing version is provided, auto-update of ssl certificate will not work. This requires Api Management service to be configured with aka.ms/apimmsi. The secret should be of type *application/x-pkcs12*",
  ).nullish(),
  "identityClientId": z.string().describe(
    "System or User Assigned Managed identity clientId as generated by Azure AD, which has GET access to the keyVault containing the SSL certificate.",
  ).nullish(),
  "encodedCertificate": z.string().describe("Base64 Encoded certificate.")
    .nullish(),
  "certificatePassword": z.string().meta({ sensitive: true }).describe(
    "Certificate Password.",
  ).nullish(),
  "defaultSslBinding": z.boolean().describe(
    "Specify true to setup the certificate associated with this Hostname as the Default SSL Certificate. If a client does not send the SNI header, then this will be the certificate that will be challenged. The property is useful if a service has multiple custom hostname enabled and it needs to decide on the default ssl certificate. The setting only applied to gateway Hostname Type.",
  ).nullish(),
  "negotiateClientCertificate": z.boolean().describe(
    "Specify true to always negotiate client certificate on the hostname. Default Value is false.",
  ).nullish(),
  "certificate": CertificateInformationInput.describe(
    "Certificate information.",
  ).nullish(),
  "certificateSource": z.string().describe(
    "Certificate Source. Known values: Managed, KeyVault, Custom, BuiltIn.",
  ).nullish(),
  "certificateStatus": z.string().describe(
    "Certificate Status. Known values: Completed, Failed, InProgress.",
  ).nullish(),
});

const ConfigurationApiInput = z.object({
  "legacyApi": z.string().describe(
    "Indication whether or not the legacy Configuration API (v1) should be exposed on the API Management service. Value is optional but must be 'Enabled' or 'Disabled'. If 'Disabled', legacy Configuration API (v1) will not be available for self-hosted gateways. Default value is 'Enabled' Known values: Enabled, Disabled.",
  ).nullish(),
});

const VirtualNetworkConfigurationInput = z.object({
  "subnetResourceId": z.string().describe(
    "The full resource ID of a subnet in a virtual network to deploy the API Management service in.",
  ).nullish(),
});

const ApiManagementServiceSkuPropertiesInput = z.object({
  "name": z.string().describe(
    "Name of the Sku. Known values: Developer, Standard, Premium, Basic, Consumption, Isolated, BasicV2, StandardV2, PremiumV2.",
  ),
  "capacity": z.number().int().describe(
    "Capacity of the SKU (number of deployed units of the SKU). For Consumption SKU capacity must be specified as 0.",
  ),
});

const AdditionalLocationInput = z.object({
  "location": z.string().describe(
    "The location name of the additional region among Azure Data center regions.",
  ),
  "sku": ApiManagementServiceSkuPropertiesInput.describe(
    "SKU properties of the API Management service.",
  ),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting where the resource needs to come from.",
  ).nullish(),
  "publicIpAddressId": z.string().describe(
    "Public Standard SKU IP V4 based IP address to be associated with Virtual Network deployed service in the location. Supported only for Premium SKU being deployed in Virtual Network.",
  ).nullish(),
  "virtualNetworkConfiguration": VirtualNetworkConfigurationInput.describe(
    "Virtual network configuration for the location.",
  ).nullish(),
  "natGatewayState": z.string().describe(
    "Property can be used to enable NAT Gateway for this API Management service. Known values: Enabled, Disabled.",
  ).nullish(),
  "disableGateway": z.boolean().describe(
    "Property only valid for an Api Management service deployed in multiple locations. This can be used to disable the gateway in this additional location.",
  ).nullish(),
});

const CertificateConfigurationInput = z.object({
  "encodedCertificate": z.string().describe("Base64 Encoded certificate.")
    .nullish(),
  "certificatePassword": z.string().meta({ sensitive: true }).describe(
    "Certificate Password.",
  ).nullish(),
  "storeName": z.string().describe(
    "The System.Security.Cryptography.x509certificates.StoreName certificate store location. Only Root and CertificateAuthority are valid locations. Known values: CertificateAuthority, Root.",
  ),
  "certificate": CertificateInformationInput.describe(
    "Certificate information.",
  ).nullish(),
});

const ApiVersionConstraintInput = z.object({
  "minApiVersion": z.string().describe(
    "Limit control plane API calls to API Management service with version equal to or newer than this value.",
  ).nullish(),
});

const ArmIdWrapperInput = z.object({});

const PrivateLinkServiceConnectionStateInput = z.object({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service. Known values: Pending, Approved, Rejected.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionWrapperPropertiesInput = z.object({
  "privateEndpoint": ArmIdWrapperInput.describe(
    "The resource of private end point.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateInput
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ),
});

const RemotePrivateEndpointConnectionWrapperInput = z.object({
  "id": z.string().describe("Private Endpoint connection resource id")
    .nullish(),
  "name": z.string().describe("Private Endpoint Connection Name").nullish(),
  "type": z.string().describe("Private Endpoint Connection Resource Type")
    .nullish(),
  "properties": PrivateEndpointConnectionWrapperPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

const UserIdentityPropertiesInput = z.object({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const ApiManagementServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the service. Known values: SystemAssigned, UserAssigned, SystemAssigned, UserAssigned, None.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesInput.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity\ndictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\nproviders/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const CertificateInformationCreate: z.ZodType = z.object({
  "expiry": z.string().nullish(),
  "thumbprint": z.string().nullish(),
  "subject": z.string().nullish(),
});

const HostnameConfigurationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "hostName": z.string().nullish(),
  "keyVaultId": z.string().nullish(),
  "identityClientId": z.string().nullish(),
  "encodedCertificate": z.string().nullish(),
  "certificatePassword": z.string().nullish(),
  "defaultSslBinding": z.boolean().nullish(),
  "negotiateClientCertificate": z.boolean().nullish(),
  "certificate": CertificateInformationCreate.nullish(),
  "certificateSource": z.string().nullish(),
  "certificateStatus": z.string().nullish(),
});

const ConfigurationApiCreate: z.ZodType = z.object({
  "legacyApi": z.string().nullish(),
});

const VirtualNetworkConfigurationCreate: z.ZodType = z.object({
  "subnetResourceId": z.string().nullish(),
});

const ApiManagementServiceSkuPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const AdditionalLocationCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "sku": ApiManagementServiceSkuPropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "publicIpAddressId": z.string().nullish(),
  "virtualNetworkConfiguration": VirtualNetworkConfigurationCreate.nullish(),
  "natGatewayState": z.string().nullish(),
  "disableGateway": z.boolean().nullish(),
});

const CertificateConfigurationCreate: z.ZodType = z.object({
  "encodedCertificate": z.string().nullish(),
  "certificatePassword": z.string().nullish(),
  "storeName": z.string().nullish(),
  "certificate": CertificateInformationCreate.nullish(),
});

const ApiVersionConstraintCreate: z.ZodType = z.object({
  "minApiVersion": z.string().nullish(),
});

const ArmIdWrapperCreate: z.ZodType = z.object({});

const PrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionWrapperPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": ArmIdWrapperCreate.nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateCreate
    .nullish(),
});

const RemotePrivateEndpointConnectionWrapperCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "properties": PrivateEndpointConnectionWrapperPropertiesCreate.nullish(),
});

const ApiManagementServicePropertiesCreate: z.ZodType = z.object({
  "notificationSenderEmail": z.string().nullish(),
  "hostnameConfigurations": z.array(HostnameConfigurationCreate).nullish(),
  "publicIpAddressId": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "configurationApi": ConfigurationApiCreate.nullish(),
  "virtualNetworkConfiguration": VirtualNetworkConfigurationCreate.nullish(),
  "additionalLocations": z.array(AdditionalLocationCreate).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "certificates": z.array(CertificateConfigurationCreate).nullish(),
  "enableClientCertificate": z.boolean().nullish(),
  "natGatewayState": z.string().nullish(),
  "disableGateway": z.boolean().nullish(),
  "virtualNetworkType": z.string().nullish(),
  "apiVersionConstraint": ApiVersionConstraintCreate.nullish(),
  "restore": z.boolean().nullish(),
  "privateEndpointConnections": z.array(
    RemotePrivateEndpointConnectionWrapperCreate,
  ).nullish(),
  "legacyPortalStatus": z.string().nullish(),
  "developerPortalStatus": z.string().nullish(),
  "releaseChannel": z.string().nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "publisherEmail": z.string().nullish(),
  "publisherName": z.string().nullish(),
});

const UserIdentityPropertiesCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const ApiManagementServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesCreate.nullable(),
  ).nullish(),
});

const CertificateInformationUpdate: z.ZodType = z.object({
  "expiry": z.string().nullish(),
  "thumbprint": z.string().nullish(),
  "subject": z.string().nullish(),
});

const HostnameConfigurationUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "hostName": z.string().nullish(),
  "keyVaultId": z.string().nullish(),
  "identityClientId": z.string().nullish(),
  "encodedCertificate": z.string().nullish(),
  "certificatePassword": z.string().nullish(),
  "defaultSslBinding": z.boolean().nullish(),
  "negotiateClientCertificate": z.boolean().nullish(),
  "certificate": CertificateInformationUpdate.nullish(),
  "certificateSource": z.string().nullish(),
  "certificateStatus": z.string().nullish(),
});

const ConfigurationApiUpdate: z.ZodType = z.object({
  "legacyApi": z.string().nullish(),
});

const VirtualNetworkConfigurationUpdate: z.ZodType = z.object({
  "subnetResourceId": z.string().nullish(),
});

const ApiManagementServiceSkuPropertiesUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const AdditionalLocationUpdate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "sku": ApiManagementServiceSkuPropertiesUpdate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "publicIpAddressId": z.string().nullish(),
  "virtualNetworkConfiguration": VirtualNetworkConfigurationUpdate.nullish(),
  "natGatewayState": z.string().nullish(),
  "disableGateway": z.boolean().nullish(),
});

const CertificateConfigurationUpdate: z.ZodType = z.object({
  "encodedCertificate": z.string().nullish(),
  "certificatePassword": z.string().nullish(),
  "storeName": z.string().nullish(),
  "certificate": CertificateInformationUpdate.nullish(),
});

const ApiVersionConstraintUpdate: z.ZodType = z.object({
  "minApiVersion": z.string().nullish(),
});

const ArmIdWrapperUpdate: z.ZodType = z.object({});

const PrivateLinkServiceConnectionStateUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionWrapperPropertiesUpdate: z.ZodType = z.object({
  "privateEndpoint": ArmIdWrapperUpdate.nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateUpdate
    .nullish(),
});

const RemotePrivateEndpointConnectionWrapperUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "properties": PrivateEndpointConnectionWrapperPropertiesUpdate.nullish(),
});

const ApiManagementServiceUpdatePropertiesUpdate: z.ZodType = z.object({
  "notificationSenderEmail": z.string().nullish(),
  "hostnameConfigurations": z.array(HostnameConfigurationUpdate).nullish(),
  "publicIpAddressId": z.string().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "configurationApi": ConfigurationApiUpdate.nullish(),
  "virtualNetworkConfiguration": VirtualNetworkConfigurationUpdate.nullish(),
  "additionalLocations": z.array(AdditionalLocationUpdate).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "certificates": z.array(CertificateConfigurationUpdate).nullish(),
  "enableClientCertificate": z.boolean().nullish(),
  "natGatewayState": z.string().nullish(),
  "disableGateway": z.boolean().nullish(),
  "virtualNetworkType": z.string().nullish(),
  "apiVersionConstraint": ApiVersionConstraintUpdate.nullish(),
  "restore": z.boolean().nullish(),
  "privateEndpointConnections": z.array(
    RemotePrivateEndpointConnectionWrapperUpdate,
  ).nullish(),
  "legacyPortalStatus": z.string().nullish(),
  "developerPortalStatus": z.string().nullish(),
  "releaseChannel": z.string().nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "publisherEmail": z.string().nullish(),
  "publisherName": z.string().nullish(),
});

const UserIdentityPropertiesUpdate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const ApiManagementServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityPropertiesUpdate.nullable(),
  ).nullish(),
});

const ConnectivityCheckRequestSourceInput = z.object({
  "region": z.string().describe(
    "The API Management service region from where to start the connectivity check operation.",
  ),
  "instance": z.number().int().describe(
    "The particular VMSS instance from which to fire the request.",
  ).nullish(),
});

const ConnectivityCheckRequestDestinationInput = z.object({
  "address": z.string().describe(
    "Destination address. Can either be an IP address or a FQDN.",
  ),
  "port": z.number().int().describe("Destination port."),
});

const HttpHeaderInput = z.object({
  "name": z.string().describe("Header name."),
  "value": z.string().describe("Header value."),
});

const ConnectivityCheckRequestProtocolConfigurationHttpConfigurationInput = z
  .object({
    "method": z.string().describe(
      "The HTTP method to be used. Known values: GET, POST.",
    ).nullish(),
    "validStatusCodes": z.array(z.number().int()).describe(
      "List of HTTP status codes considered valid for the request response.",
    ).nullish(),
    "headers": z.array(HttpHeaderInput).describe(
      "List of headers to be included in the request.",
    ).nullish(),
  });

const ConnectivityCheckRequestProtocolConfigurationInput = z.object({
  "HTTPConfiguration":
    ConnectivityCheckRequestProtocolConfigurationHttpConfigurationInput
      .describe("Configuration for HTTP or HTTPS requests.").nullish(),
});

const QuotaCounterValueContractPropertiesInput = z.object({
  "callsCount": z.number().int().describe("Number of times Counter was called.")
    .nullish(),
  "kbTransferred": z.number().describe("Data Transferred in KiloBytes.")
    .nullish(),
});

const VirtualNetworkConfigurationInput2 = z.object({
  "subnetResourceId": z.string().describe(
    "The full resource ID of a subnet in a virtual network to deploy the API Management service in.",
  ).nullish(),
  "location": z.string().describe("The location of the virtual network.")
    .nullish(),
});

const AdditionalRegionInput = z.object({
  "location": z.string().describe(
    "The location name of the additional region among Azure Data center regions.",
  ),
  "skuType": z.enum(["Developer", "Standard", "Premium"]).describe(
    "The SKU type in the location.",
  ),
  "skuUnitCount": z.number().int().describe(
    "The SKU Unit count at the location. The maximum SKU Unit count depends on the SkuType. Maximum allowed for Developer SKU is 1, for Standard SKU is 4, and for Premium SKU is 10, at a location.",
  ).nullish(),
  "vpnconfiguration": VirtualNetworkConfigurationInput2.describe(
    "Virtual network configuration for the location.",
  ).nullish(),
});

const CertificateInformationInput2 = z.object({
  "expiry": z.string().describe(
    "Expiration date of the certificate. The date conforms to the following format: `yyyy-MM-ddTHH:mm:ssZ` as specified by the ISO 8601 standard.",
  ),
  "thumbprint": z.string().describe("Thumbprint of the certificate."),
  "subject": z.string().describe("Subject of the certificate."),
});

const HostnameConfigurationOldInput = z.object({
  "type": z.enum(["Proxy", "Portal", "Management", "Scm"]).describe(
    "Hostname type.",
  ),
  "hostname": z.string().describe("Hostname to configure."),
  "certificate": CertificateInformationInput2.describe(
    "Certificate information.",
  ),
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

const CertificateInformation = z.looseObject({
  "expiry": z.string().describe(
    "Expiration date of the certificate. The date conforms to the following format: `yyyy-MM-ddTHH:mm:ssZ` as specified by the ISO 8601 standard.",
  ).nullish(),
  "thumbprint": z.string().describe("Thumbprint of the certificate.").nullish(),
  "subject": z.string().describe("Subject of the certificate.").nullish(),
});

const HostnameConfiguration = z.looseObject({
  "type": z.string().describe("Hostname type.").nullish(),
  "hostName": z.string().describe(
    "Hostname to configure on the Api Management service.",
  ).nullish(),
  "keyVaultId": z.string().describe(
    "Url to the KeyVault Secret containing the Ssl Certificate. If absolute Url containing version is provided, auto-update of ssl certificate will not work. This requires Api Management service to be configured with aka.ms/apimmsi. The secret should be of type *application/x-pkcs12*",
  ).nullish(),
  "identityClientId": z.string().describe(
    "System or User Assigned Managed identity clientId as generated by Azure AD, which has GET access to the keyVault containing the SSL certificate.",
  ).nullish(),
  "encodedCertificate": z.string().describe("Base64 Encoded certificate.")
    .nullish(),
  "certificatePassword": z.string().meta({ sensitive: true }).describe(
    "Certificate Password.",
  ).nullish(),
  "defaultSslBinding": z.boolean().describe(
    "Specify true to setup the certificate associated with this Hostname as the Default SSL Certificate. If a client does not send the SNI header, then this will be the certificate that will be challenged. The property is useful if a service has multiple custom hostname enabled and it needs to decide on the default ssl certificate. The setting only applied to gateway Hostname Type.",
  ).nullish(),
  "negotiateClientCertificate": z.boolean().describe(
    "Specify true to always negotiate client certificate on the hostname. Default Value is false.",
  ).nullish(),
  "certificate": CertificateInformation.describe("Certificate information.")
    .nullish(),
  "certificateSource": z.string().describe("Certificate Source.").nullish(),
  "certificateStatus": z.string().describe("Certificate Status.").nullish(),
});

const ConfigurationApi = z.looseObject({
  "legacyApi": z.string().describe(
    "Indication whether or not the legacy Configuration API (v1) should be exposed on the API Management service. Value is optional but must be 'Enabled' or 'Disabled'. If 'Disabled', legacy Configuration API (v1) will not be available for self-hosted gateways. Default value is 'Enabled'",
  ).nullish(),
});

const VirtualNetworkConfiguration = z.looseObject({
  "vnetid": z.string().describe(
    "The virtual network ID. This is typically a GUID. Expect a null GUID by default.",
  ).nullish(),
  "subnetname": z.string().describe("The name of the subnet.").nullish(),
  "subnetResourceId": z.string().describe(
    "The full resource ID of a subnet in a virtual network to deploy the API Management service in.",
  ).nullish(),
});

const ApiManagementServiceSkuProperties = z.looseObject({
  "name": z.string().describe("Name of the Sku.").nullish(),
  "capacity": z.number().int().describe(
    "Capacity of the SKU (number of deployed units of the SKU). For Consumption SKU capacity must be specified as 0.",
  ).nullish(),
});

const AdditionalLocation = z.looseObject({
  "location": z.string().describe(
    "The location name of the additional region among Azure Data center regions.",
  ).nullish(),
  "sku": ApiManagementServiceSkuProperties.describe(
    "SKU properties of the API Management service.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting where the resource needs to come from.",
  ).nullish(),
  "publicIPAddresses": z.array(z.string()).describe(
    "Public Static Load Balanced IP addresses of the API Management service in the additional location. Available only for Basic, Standard, Premium and Isolated SKU.",
  ).nullish(),
  "privateIPAddresses": z.array(z.string()).describe(
    "Private Static Load Balanced IP addresses of the API Management service which is deployed in an Internal Virtual Network in a particular additional location. Available only for Basic, Standard, Premium and Isolated SKU.",
  ).nullish(),
  "publicIpAddressId": z.string().describe(
    "Public Standard SKU IP V4 based IP address to be associated with Virtual Network deployed service in the location. Supported only for Premium SKU being deployed in Virtual Network.",
  ).nullish(),
  "virtualNetworkConfiguration": VirtualNetworkConfiguration.describe(
    "Virtual network configuration for the location.",
  ).nullish(),
  "gatewayRegionalUrl": z.string().describe(
    "Gateway URL of the API Management service in the Region.",
  ).nullish(),
  "natGatewayState": z.string().describe(
    "Property can be used to enable NAT Gateway for this API Management service.",
  ).nullish(),
  "outboundPublicIPAddresses": z.array(z.string()).describe(
    "Outbound public IPV4 address prefixes associated with NAT Gateway deployed service. Available only for Premium SKU on stv2 platform.",
  ).nullish(),
  "disableGateway": z.boolean().describe(
    "Property only valid for an Api Management service deployed in multiple locations. This can be used to disable the gateway in this additional location.",
  ).nullish(),
  "platformVersion": z.string().describe(
    "Compute Platform Version running the service.",
  ).nullish(),
});

const CertificateConfiguration = z.looseObject({
  "encodedCertificate": z.string().describe("Base64 Encoded certificate.")
    .nullish(),
  "certificatePassword": z.string().meta({ sensitive: true }).describe(
    "Certificate Password.",
  ).nullish(),
  "storeName": z.string().describe(
    "The System.Security.Cryptography.x509certificates.StoreName certificate store location. Only Root and CertificateAuthority are valid locations.",
  ).nullish(),
  "certificate": CertificateInformation.describe("Certificate information.")
    .nullish(),
});

const ApiVersionConstraint = z.looseObject({
  "minApiVersion": z.string().describe(
    "Limit control plane API calls to API Management service with version equal to or newer than this value.",
  ).nullish(),
});

const ArmIdWrapper = z.looseObject({
  "id": z.string().nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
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

const PrivateEndpointConnectionWrapperProperties = z.looseObject({
  "privateEndpoint": ArmIdWrapper.describe("The resource of private end point.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
  "groupIds": z.array(z.string()).describe("All the Group ids.").nullish(),
});

const RemotePrivateEndpointConnectionWrapper = z.looseObject({
  "id": z.string().describe("Private Endpoint connection resource id")
    .nullish(),
  "name": z.string().describe("Private Endpoint Connection Name").nullish(),
  "type": z.string().describe("Private Endpoint Connection Resource Type")
    .nullish(),
  "properties": PrivateEndpointConnectionWrapperProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const ApiManagementServiceProperties = z.looseObject({
  "notificationSenderEmail": z.string().describe(
    "Email address from which the notification will be sent.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The current provisioning state of the API Management service which can be one of the following: Created/Activating/Succeeded/Updating/Failed/Stopped/Terminating/TerminationFailed/Deleted.",
  ).nullish(),
  "targetProvisioningState": z.string().describe(
    "The provisioning state of the API Management service, which is targeted by the long running operation started on the service.",
  ).nullish(),
  "createdAtUtc": z.string().describe(
    "Creation UTC date of the API Management service.The date conforms to the following format: `yyyy-MM-ddTHH:mm:ssZ` as specified by the ISO 8601 standard.",
  ).nullish(),
  "gatewayUrl": z.string().describe(
    "Gateway URL of the API Management service.",
  ).nullish(),
  "gatewayRegionalUrl": z.string().describe(
    "Gateway URL of the API Management service in the Default Region.",
  ).nullish(),
  "portalUrl": z.string().describe(
    "Publisher portal endpoint Url of the API Management service.",
  ).nullish(),
  "managementApiUrl": z.string().describe(
    "Management API endpoint URL of the API Management service.",
  ).nullish(),
  "scmUrl": z.string().describe(
    "SCM endpoint URL of the API Management service.",
  ).nullish(),
  "developerPortalUrl": z.string().describe(
    "DEveloper Portal endpoint URL of the API Management service.",
  ).nullish(),
  "hostnameConfigurations": z.array(HostnameConfiguration).describe(
    "Custom hostname configuration of the API Management service.",
  ).nullish(),
  "publicIPAddresses": z.array(z.string()).describe(
    "Public Static Load Balanced IP addresses of the API Management service in Primary region. Available only for Basic, Standard, Premium and Isolated SKU.",
  ).nullish(),
  "privateIPAddresses": z.array(z.string()).describe(
    "Private Static Load Balanced IP addresses of the API Management service in Primary region which is deployed in an Internal Virtual Network. Available only for Basic, Standard, Premium and Isolated SKU.",
  ).nullish(),
  "publicIpAddressId": z.string().describe(
    "Public Standard SKU IP V4 based IP address to be associated with Virtual Network deployed service in the region. Supported only for Developer and Premium SKU being deployed in Virtual Network.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Whether or not public endpoint access is allowed for this API Management service.  Value is optional but if passed in, must be 'Enabled' or 'Disabled'. If 'Disabled', private endpoints are the exclusive access method. Default value is 'Enabled'",
  ).nullish(),
  "configurationApi": ConfigurationApi.describe(
    "Configuration API configuration of the API Management service.",
  ).nullish(),
  "virtualNetworkConfiguration": VirtualNetworkConfiguration.describe(
    "Virtual network configuration of the API Management service.",
  ).nullish(),
  "additionalLocations": z.array(AdditionalLocation).describe(
    "Additional datacenter locations of the API Management service.",
  ).nullish(),
  "customProperties": z.record(z.string(), z.string().nullable()).describe(
    "Custom properties of the API Management service.</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Ciphers.TripleDes168` will disable the cipher TLS_RSA_WITH_3DES_EDE_CBC_SHA for all TLS(1.0, 1.1 and 1.2).</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Protocols.Tls11` can be used to disable just TLS 1.1.</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Protocols.Tls10` can be used to disable TLS 1.0 on an API Management service.</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Backend.Protocols.Tls11` can be used to disable just TLS 1.1 for communications with backends.</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Backend.Protocols.Tls10` can be used to disable TLS 1.0 for communications with backends.</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Protocols.Server.Http2` can be used to enable HTTP2 protocol on an API Management service.</br>Not specifying any of these properties on PATCH operation will reset omitted properties' values to their defaults. For all the settings except Http2 the default value is `True` if the service was created on or before April 1, 2018 and `False` otherwise. Http2 setting's default value is `False`.</br></br>You can disable any of the following ciphers by using settings `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Ciphers.[cipher_name]`: TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA, TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA, TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA, TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA, TLS_RSA_WITH_AES_128_GCM_SHA256, TLS_RSA_WITH_AES_256_CBC_SHA256, TLS_RSA_WITH_AES_128_CBC_SHA256, TLS_RSA_WITH_AES_256_CBC_SHA, TLS_RSA_WITH_AES_128_CBC_SHA. For example, `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Ciphers.TLS_RSA_WITH_AES_128_CBC_SHA256`:`false`. The default value is `true` for them.</br> Note: The following ciphers can't be disabled since they are required by internal platform components: TLS_AES_256_GCM_SHA384,TLS_AES_128_GCM_SHA256,TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384,TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256,TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384,TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256,TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384,TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256,TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384,TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256",
  ).nullish(),
  "certificates": z.array(CertificateConfiguration).describe(
    "List of Certificates that need to be installed in the API Management service. Max supported certificates that can be installed is 10.",
  ).nullish(),
  "enableClientCertificate": z.boolean().describe(
    "Property only meant to be used for Consumption SKU Service. This enforces a client certificate to be presented on each request to the gateway. This also enables the ability to authenticate the certificate in the policy on the gateway.",
  ).nullish(),
  "natGatewayState": z.string().describe(
    "Property can be used to enable NAT Gateway for this API Management service.",
  ).nullish(),
  "outboundPublicIPAddresses": z.array(z.string()).describe(
    "Outbound public IPV4 address prefixes associated with NAT Gateway deployed service. Available only for Premium SKU on stv2 platform.",
  ).nullish(),
  "disableGateway": z.boolean().describe(
    "Property only valid for an Api Management service deployed in multiple locations. This can be used to disable the gateway in master region.",
  ).nullish(),
  "virtualNetworkType": z.string().describe(
    "The type of VPN in which API Management service needs to be configured in. None (Default Value) means the API Management service is not part of any Virtual Network, External means the API Management deployment is set up inside a Virtual Network having an Internet Facing Endpoint, and Internal means that API Management deployment is setup inside a Virtual Network having an Intranet Facing Endpoint only.",
  ).nullish(),
  "apiVersionConstraint": ApiVersionConstraint.describe(
    "Control Plane Apis version constraint for the API Management service.",
  ).nullish(),
  "restore": z.boolean().describe(
    "Undelete Api Management Service if it was previously soft-deleted. If this flag is specified and set to True all other properties will be ignored.",
  ).nullish(),
  "privateEndpointConnections": z.array(RemotePrivateEndpointConnectionWrapper)
    .describe("List of Private Endpoint Connections of this service.")
    .nullish(),
  "platformVersion": z.string().describe(
    "Compute Platform Version running the service in this location.",
  ).nullish(),
  "legacyPortalStatus": z.string().describe(
    "Status of legacy portal in the API Management service.",
  ).nullish(),
  "developerPortalStatus": z.string().describe(
    "Status of developer portal in this API Management service.",
  ).nullish(),
  "releaseChannel": z.string().describe(
    "Release Channel of this API Management service.",
  ).nullish(),
  "zoneRedundant": z.boolean().describe(
    "Zone Redundant Requirement when creating StandardV2 and PremiumV2. If this flag is set to True, will return a APIM service with Zone redundant or fail the request if any underneath component cannot be zone redundant.",
  ).nullish(),
  "publisherEmail": z.string().describe("Publisher email.").nullish(),
  "publisherName": z.string().describe("Publisher name.").nullish(),
});

const UserIdentityProperties = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const ApiManagementServiceIdentity = z.looseObject({
  "type": z.string().describe(
    "The type of identity used for the resource. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the service.",
  ).nullish(),
  "principalId": z.string().describe("The principal id of the identity.")
    .nullish(),
  "tenantId": z.string().describe("The client tenant id of the identity.")
    .nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserIdentityProperties.nullable(),
  ).describe(
    "The list of user identities associated with the resource. The user identity\ndictionary key references will be ARM resource ids in the form:\n'/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/\nproviders/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ApiManagementServiceResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the API Management service.")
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
  "properties": ApiManagementServiceProperties.describe(
    "Properties of the API Management service.",
  ).nullish(),
  "sku": ApiManagementServiceSkuProperties.describe(
    "SKU properties of the API Management service.",
  ).nullish(),
  "identity": ApiManagementServiceIdentity.describe(
    "Managed service identity of the Api Management service.",
  ).nullish(),
  "etag": z.string().describe("ETag of the resource.").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ApiManagementServicePropertiesCreate.nullish(),
  "sku": ApiManagementServiceSkuPropertiesCreate.nullish(),
  "identity": ApiManagementServiceIdentityCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ApiManagementServiceUpdatePropertiesUpdate.nullish(),
  "sku": ApiManagementServiceSkuPropertiesUpdate.nullish(),
  "identity": ApiManagementServiceIdentityUpdate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const REQUIRED: string[] = ["location", "properties", "sku"];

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
    "Name of the service (path parameter serviceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "notificationSenderEmail": z.string().describe(
      "Email address from which the notification will be sent.",
    ).nullish(),
    "hostnameConfigurations": z.array(HostnameConfigurationInput).describe(
      "Custom hostname configuration of the API Management service.",
    ).nullish(),
    "publicIpAddressId": z.string().describe(
      "Public Standard SKU IP V4 based IP address to be associated with Virtual Network deployed service in the region. Supported only for Developer and Premium SKU being deployed in Virtual Network.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Whether or not public endpoint access is allowed for this API Management service.  Value is optional but if passed in, must be 'Enabled' or 'Disabled'. If 'Disabled', private endpoints are the exclusive access method. Default value is 'Enabled' Known values: Enabled, Disabled.",
    ).nullish(),
    "configurationApi": ConfigurationApiInput.describe(
      "Configuration API configuration of the API Management service.",
    ).nullish(),
    "virtualNetworkConfiguration": VirtualNetworkConfigurationInput.describe(
      "Virtual network configuration of the API Management service.",
    ).nullish(),
    "additionalLocations": z.array(AdditionalLocationInput).describe(
      "Additional datacenter locations of the API Management service.",
    ).nullish(),
    "customProperties": z.record(z.string(), z.string().nullable()).describe(
      "Custom properties of the API Management service.</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Ciphers.TripleDes168` will disable the cipher TLS_RSA_WITH_3DES_EDE_CBC_SHA for all TLS(1.0, 1.1 and 1.2).</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Protocols.Tls11` can be used to disable just TLS 1.1.</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Protocols.Tls10` can be used to disable TLS 1.0 on an API Management service.</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Backend.Protocols.Tls11` can be used to disable just TLS 1.1 for communications with backends.</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Backend.Protocols.Tls10` can be used to disable TLS 1.0 for communications with backends.</br>Setting `Microsoft.WindowsAzure.ApiManagement.Gateway.Protocols.Server.Http2` can be used to enable HTTP2 protocol on an API Management service.</br>Not specifying any of these properties on PATCH operation will reset omitted properties' values to their defaults. For all the settings except Http2 the default value is `True` if the service was created on or before April 1, 2018 and `False` otherwise. Http2 setting's default value is `False`.</br></br>You can disable any of the following ciphers by using settings `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Ciphers.[cipher_name]`: TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA, TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA, TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA, TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA, TLS_RSA_WITH_AES_128_GCM_SHA256, TLS_RSA_WITH_AES_256_CBC_SHA256, TLS_RSA_WITH_AES_128_CBC_SHA256, TLS_RSA_WITH_AES_256_CBC_SHA, TLS_RSA_WITH_AES_128_CBC_SHA. For example, `Microsoft.WindowsAzure.ApiManagement.Gateway.Security.Ciphers.TLS_RSA_WITH_AES_128_CBC_SHA256`:`false`. The default value is `true` for them.</br> Note: The following ciphers can't be disabled since they are required by internal platform components: TLS_AES_256_GCM_SHA384,TLS_AES_128_GCM_SHA256,TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384,TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256,TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384,TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256,TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384,TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256,TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384,TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256",
    ).nullish(),
    "certificates": z.array(CertificateConfigurationInput).describe(
      "List of Certificates that need to be installed in the API Management service. Max supported certificates that can be installed is 10.",
    ).nullish(),
    "enableClientCertificate": z.boolean().describe(
      "Property only meant to be used for Consumption SKU Service. This enforces a client certificate to be presented on each request to the gateway. This also enables the ability to authenticate the certificate in the policy on the gateway.",
    ).nullish(),
    "natGatewayState": z.string().describe(
      "Property can be used to enable NAT Gateway for this API Management service. Known values: Enabled, Disabled.",
    ).nullish(),
    "disableGateway": z.boolean().describe(
      "Property only valid for an Api Management service deployed in multiple locations. This can be used to disable the gateway in master region.",
    ).nullish(),
    "virtualNetworkType": z.string().describe(
      "The type of VPN in which API Management service needs to be configured in. None (Default Value) means the API Management service is not part of any Virtual Network, External means the API Management deployment is set up inside a Virtual Network having an Internet Facing Endpoint, and Internal means that API Management deployment is setup inside a Virtual Network having an Intranet Facing Endpoint only. Known values: None, External, Internal.",
    ).nullish(),
    "apiVersionConstraint": ApiVersionConstraintInput.describe(
      "Control Plane Apis version constraint for the API Management service.",
    ).nullish(),
    "restore": z.boolean().describe(
      "Undelete Api Management Service if it was previously soft-deleted. If this flag is specified and set to True all other properties will be ignored.",
    ).nullish(),
    "privateEndpointConnections": z.array(
      RemotePrivateEndpointConnectionWrapperInput,
    ).describe("List of Private Endpoint Connections of this service.")
      .nullish(),
    "legacyPortalStatus": z.string().describe(
      "Status of legacy portal in the API Management service. Known values: Enabled, Disabled.",
    ).nullish(),
    "developerPortalStatus": z.string().describe(
      "Status of developer portal in this API Management service. Known values: Enabled, Disabled.",
    ).nullish(),
    "releaseChannel": z.string().describe(
      "Release Channel of this API Management service. Known values: Preview, Default, Stable.",
    ).nullish(),
    "zoneRedundant": z.boolean().describe(
      "Zone Redundant Requirement when creating StandardV2 and PremiumV2. If this flag is set to True, will return a APIM service with Zone redundant or fail the request if any underneath component cannot be zone redundant.",
    ).nullish(),
    "publisherEmail": z.string().describe("Publisher email.").nullish(),
    "publisherName": z.string().describe("Publisher name.").nullish(),
  }).describe("Properties of the API Management service.").nullish(),
  "sku": ApiManagementServiceSkuPropertiesInput.describe(
    "SKU properties of the API Management service.",
  ).nullish(),
  "identity": ApiManagementServiceIdentityInput.describe(
    "Managed service identity of the Api Management service.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service. Registered at `@swamp/azure/apimanagement/service`. */
export const model = {
  type: "@swamp/azure/apimanagement/service",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, sku, identity, zones",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: apiManagementServicesGetSsoToken, getIdentity, manageDeployments, policySnippetListByService, uploadCertificate, updateHostname, apiManagementServiceUploadCertificate",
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
        "Methods added: tenantAccessGet, tenantAccessUpdate, tenantAccessGitGet, regeneratePrimaryKey, regenerateSecondaryKey, tenantAccessRegeneratePrimaryKey, tenantAccessRegenerateSecondaryKey, deploy, save, tenantConfigurationSyncStateGet, validate",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
      description: "Microsoft.ApiManagement/service as last read from Azure",
      schema: ApiManagementServiceResource,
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
      description: "A service found by list, named from its ARM ID",
      schema: ApiManagementServiceResource,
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
        "Create the service, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an API Management service resource description.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing API Management service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing API Management service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skipToken": z.string().describe(
          "Skip token for retrieving the next page of results.",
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
    "listByService": {
      description: "Status of all policies of API Management services.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByService"],
          "listByService",
          args,
          false,
        ),
    },
    "listByTags": {
      description: "Lists a collection of apis associated with tags.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| apiRevision | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| path | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| description | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| serviceUrl | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| isCurrent | filter | eq |     |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "includeNotTaggedApis": z.boolean().describe("Include not tagged APIs.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByTags"],
          "listByTags",
          args,
          false,
        ),
    },
    "performConnectivityCheckAsync": {
      description:
        "Performs a connectivity check between the API Management service and a given destination, and returns metrics for the connection, as well as errors encountered while trying to establish it.",
      arguments: z.object({
        "source": ConnectivityCheckRequestSourceInput.describe(
          "Definitions about the connectivity check origin.",
        ).nullish(),
        "destination": ConnectivityCheckRequestDestinationInput.describe(
          "The connectivity check operation destination.",
        ).nullish(),
        "preferredIPVersion": z.string().describe(
          "The IP version to be used. Only IPv4 is supported for now. Known values: IPv4.",
        ).nullish(),
        "protocol": z.string().describe(
          "The request's protocol. Specific protocol configuration can be available based on this selection. The specified destination address must be coherent with this value. Known values: TCP, HTTP, HTTPS.",
        ).nullish(),
        "protocolConfiguration":
          ConnectivityCheckRequestProtocolConfigurationInput.describe(
            "Protocol-specific configuration.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["performConnectivityCheckAsync"],
          "performConnectivityCheckAsync",
          args,
          true,
        ),
    },
    "listAvailableServiceSkus": {
      description: "Gets all available SKU for a given API Management service",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAvailableServiceSkus"],
          "listAvailableServiceSkus",
          args,
          false,
        ),
    },
    "restore": {
      description:
        "Restores a backup of an API Management service created using the ApiManagementService_Backup operation on the current service. This is a long running operation and could take several minutes to complete.",
      arguments: z.object({
        "storageAccount": z.string().describe(
          "The name of the Azure storage account (used to place/retrieve the backup).",
        ).nullish(),
        "containerName": z.string().describe(
          "The name of the blob container (used to place/retrieve the backup).",
        ).nullish(),
        "backupName": z.string().describe(
          "The name of the backup file to create/retrieve.",
        ).nullish(),
        "accessType": z.string().describe(
          "The type of access to be used for the storage account. Known values: AccessKey, SystemAssignedManagedIdentity, UserAssignedManagedIdentity.",
        ).nullish(),
        "accessKey": z.string().meta({ sensitive: true }).describe(
          "Storage account access key. Required only if `accessType` is set to `AccessKey`.",
        ).nullish(),
        "clientId": z.string().describe(
          "The Client ID of user assigned managed identity. Required only if `accessType` is set to `UserAssignedManagedIdentity`.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restore"],
          "restore",
          args,
          true,
          "secretResult",
        ),
    },
    "backup": {
      description:
        "Creates a backup of the API Management service to the given Azure Storage Account. This is long running operation and could take several minutes to complete.",
      arguments: z.object({
        "storageAccount": z.string().describe(
          "The name of the Azure storage account (used to place/retrieve the backup).",
        ).nullish(),
        "containerName": z.string().describe(
          "The name of the blob container (used to place/retrieve the backup).",
        ).nullish(),
        "backupName": z.string().describe(
          "The name of the backup file to create/retrieve.",
        ).nullish(),
        "accessType": z.string().describe(
          "The type of access to be used for the storage account. Known values: AccessKey, SystemAssignedManagedIdentity, UserAssignedManagedIdentity.",
        ).nullish(),
        "accessKey": z.string().meta({ sensitive: true }).describe(
          "Storage account access key. Required only if `accessType` is set to `AccessKey`.",
        ).nullish(),
        "clientId": z.string().describe(
          "The Client ID of user assigned managed identity. Required only if `accessType` is set to `UserAssignedManagedIdentity`.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["backup"],
          "backup",
          args,
          true,
          "secretResult",
        ),
    },
    "migrateToStv2": {
      description:
        "Upgrades an API Management service to the Stv2 platform. For details refer to https://aka.ms/apim-migrate-stv2. This change is not reversible. This is long running operation and could take several minutes to complete.",
      arguments: z.object({
        "mode": z.string().describe(
          "Mode of Migration to stv2. Default is PreserveIp. Known values: PreserveIp, NewIP.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateToStv2"],
          "migrateToStv2",
          args,
          true,
          "secretResult",
        ),
    },
    "getSsoToken": {
      description:
        "Gets the Single-Sign-On token for the API Management Service which is valid for 5 Minutes.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getSsoToken"],
          "getSsoToken",
          args,
          false,
          "secretResult",
        ),
    },
    "applyNetworkConfigurationUpdates": {
      description:
        "Updates the Microsoft.ApiManagement resource running in the Virtual network to pick the updated DNS changes.",
      arguments: z.object({
        "locationArg": z.string().describe(
          "Location of the Api Management service to update for a multi-region service. For a service deployed in a single region, this parameter is not required.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["applyNetworkConfigurationUpdates"],
          "applyNetworkConfigurationUpdates",
          args,
          true,
          "secretResult",
        ),
    },
    "refreshHostnames": {
      description:
        "Force Refresh the SSL certificate attached to the Custom Hostnames configured using secret from KeyVault on the Api Management service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["refreshHostnames"],
          "refreshHostnames",
          args,
          true,
          "secretResult",
        ),
    },
    "networkStatusListByService": {
      description:
        "Gets the Connectivity Status to the external resources on which the Api Management service depends from inside the Cloud Service. This also returns the DNS Servers as visible to the CloudService.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["networkStatusListByService"],
          "networkStatusListByService",
          args,
          false,
        ),
    },
    "listByLocation": {
      description:
        "Gets the Connectivity Status to the external resources on which the Api Management service depends from inside the Cloud Service. This also returns the DNS Servers as visible to the CloudService.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByLocation"],
          "listByLocation",
          args,
          false,
        ),
    },
    "outboundNetworkDependenciesEndpointsListByService": {
      description:
        "Gets the network endpoints of all outbound dependencies of a ApiManagement service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["outboundNetworkDependenciesEndpointsListByService"],
          "outboundNetworkDependenciesEndpointsListByService",
          args,
          false,
        ),
    },
    "policyDescriptionListByService": {
      description: "Lists all policy descriptions.",
      arguments: z.object({
        "scope": z.enum(["Tenant", "Product", "Api", "Operation", "All"])
          .describe("Policy scope.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["policyDescriptionListByService"],
          "policyDescriptionListByService",
          args,
          false,
        ),
    },
    "byService": {
      description: "Validate all policies of API Management services.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["byService"], "byService", args, true),
    },
    "portalSettingsListByService": {
      description:
        "Lists a collection of portalsettings defined within a service instance..",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["portalSettingsListByService"],
          "portalSettingsListByService",
          args,
          false,
          "secretResult",
        ),
    },
    "productListByTags": {
      description: "Lists a collection of products associated with tags.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| description | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| terms | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| state | filter | eq | substringof, contains, startswith, endswith |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "includeNotTaggedProducts": z.boolean().describe(
          "Include not tagged Products.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["productListByTags"],
          "productListByTags",
          args,
          false,
        ),
    },
    "quotaByCounterKeysListByService": {
      description:
        "Lists a collection of current quota counter periods associated with the counter-key configured in the policy on the specified service instance. The api does not support paging yet.",
      arguments: z.object({
        "quotaCounterKey": z.string().describe(
          "Path parameter quotaCounterKey.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["quotaByCounterKeysListByService"],
          "quotaByCounterKeysListByService",
          args,
          false,
        ),
    },
    "quotaByCounterKeysUpdate": {
      description:
        "Updates all the quota counter values specified with the existing quota counter key to a value in the specified service instance. This should be used for reset of the quota counter values.",
      arguments: z.object({
        "quotaCounterKey": z.string().describe(
          "Path parameter quotaCounterKey.",
        ),
        "propertiesArg": QuotaCounterValueContractPropertiesInput.describe(
          "Quota counter value details.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["quotaByCounterKeysUpdate"],
          "quotaByCounterKeysUpdate",
          args,
          true,
        ),
    },
    "quotaByPeriodKeysGet": {
      description:
        "Gets the value of the quota counter associated with the counter-key in the policy for the specific period in service instance.",
      arguments: z.object({
        "quotaCounterKey": z.string().describe(
          "Path parameter quotaCounterKey.",
        ),
        "quotaPeriodKey": z.string().describe("Path parameter quotaPeriodKey."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["quotaByPeriodKeysGet"],
          "quotaByPeriodKeysGet",
          args,
          false,
        ),
    },
    "quotaByPeriodKeysUpdate": {
      description:
        "Updates an existing quota counter value in the specified service instance.",
      arguments: z.object({
        "quotaCounterKey": z.string().describe(
          "Path parameter quotaCounterKey.",
        ),
        "quotaPeriodKey": z.string().describe("Path parameter quotaPeriodKey."),
        "propertiesArg": QuotaCounterValueContractPropertiesInput.describe(
          "Quota counter value details.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["quotaByPeriodKeysUpdate"],
          "quotaByPeriodKeysUpdate",
          args,
          true,
        ),
    },
    "regionListByService": {
      description: "Lists all azure regions in which the service exists.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regionListByService"],
          "regionListByService",
          args,
          false,
        ),
    },
    "listByApi": {
      description: "Lists report records by API.",
      arguments: z.object({
        "$filter": z.string().describe("The filter to apply on the operation."),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "$orderby": z.string().describe("OData order by query option.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByApi"],
          "listByApi",
          args,
          false,
        ),
    },
    "listByUser": {
      description: "Lists report records by User.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|   Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| timestamp | filter | ge, le |     | </br>| displayName | select, orderBy |     |     | </br>| userId | select, filter | eq |     | </br>| apiRegion | filter | eq |     | </br>| productId | filter | eq |     | </br>| subscriptionId | filter | eq |     | </br>| apiId | filter | eq |     | </br>| operationId | filter | eq |     | </br>| callCountSuccess | select, orderBy |     |     | </br>| callCountBlocked | select, orderBy |     |     | </br>| callCountFailed | select, orderBy |     |     | </br>| callCountOther | select, orderBy |     |     | </br>| callCountTotal | select, orderBy |     |     | </br>| bandwidth | select, orderBy |     |     | </br>| cacheHitsCount | select |     |     | </br>| cacheMissCount | select |     |     | </br>| apiTimeAvg | select, orderBy |     |     | </br>| apiTimeMin | select |     |     | </br>| apiTimeMax | select |     |     | </br>| serviceTimeAvg | select |     |     | </br>| serviceTimeMin | select |     |     | </br>| serviceTimeMax | select |     |     | </br>",
        ),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "$orderby": z.string().describe("OData order by query option.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByUser"],
          "listByUser",
          args,
          false,
        ),
    },
    "listByOperation": {
      description: "Lists report records by API Operations.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|   Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| timestamp | filter | ge, le |     | </br>| displayName | select, orderBy |     |     | </br>| apiRegion | filter | eq |     | </br>| userId | filter | eq |     | </br>| productId | filter | eq |     | </br>| subscriptionId | filter | eq |     | </br>| apiId | filter | eq |     | </br>| operationId | select, filter | eq |     | </br>| callCountSuccess | select, orderBy |     |     | </br>| callCountBlocked | select, orderBy |     |     | </br>| callCountFailed | select, orderBy |     |     | </br>| callCountOther | select, orderBy |     |     | </br>| callCountTotal | select, orderBy |     |     | </br>| bandwidth | select, orderBy |     |     | </br>| cacheHitsCount | select |     |     | </br>| cacheMissCount | select |     |     | </br>| apiTimeAvg | select, orderBy |     |     | </br>| apiTimeMin | select |     |     | </br>| apiTimeMax | select |     |     | </br>| serviceTimeAvg | select |     |     | </br>| serviceTimeMin | select |     |     | </br>| serviceTimeMax | select |     |     | </br>",
        ),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "$orderby": z.string().describe("OData order by query option.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByOperation"],
          "listByOperation",
          args,
          false,
        ),
    },
    "listByProduct": {
      description: "Lists report records by Product.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|   Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| timestamp | filter | ge, le |     | </br>| displayName | select, orderBy |     |     | </br>| apiRegion | filter | eq |     | </br>| userId | filter | eq |     | </br>| productId | select, filter | eq |     | </br>| subscriptionId | filter | eq |     | </br>| callCountSuccess | select, orderBy |     |     | </br>| callCountBlocked | select, orderBy |     |     | </br>| callCountFailed | select, orderBy |     |     | </br>| callCountOther | select, orderBy |     |     | </br>| callCountTotal | select, orderBy |     |     | </br>| bandwidth | select, orderBy |     |     | </br>| cacheHitsCount | select |     |     | </br>| cacheMissCount | select |     |     | </br>| apiTimeAvg | select, orderBy |     |     | </br>| apiTimeMin | select |     |     | </br>| apiTimeMax | select |     |     | </br>| serviceTimeAvg | select |     |     | </br>| serviceTimeMin | select |     |     | </br>| serviceTimeMax | select |     |     | </br>",
        ),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "$orderby": z.string().describe("OData order by query option.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByProduct"],
          "listByProduct",
          args,
          false,
        ),
    },
    "listByGeo": {
      description: "Lists report records by geography.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|   Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| timestamp | filter | ge, le |     | </br>| country | select |     |     | </br>| region | select |     |     | </br>| zip | select |     |     | </br>| apiRegion | filter | eq |     | </br>| userId | filter | eq |     | </br>| productId | filter | eq |     | </br>| subscriptionId | filter | eq |     | </br>| apiId | filter | eq |     | </br>| operationId | filter | eq |     | </br>| callCountSuccess | select |     |     | </br>| callCountBlocked | select |     |     | </br>| callCountFailed | select |     |     | </br>| callCountOther | select |     |     | </br>| bandwidth | select, orderBy |     |     | </br>| cacheHitsCount | select |     |     | </br>| cacheMissCount | select |     |     | </br>| apiTimeAvg | select |     |     | </br>| apiTimeMin | select |     |     | </br>| apiTimeMax | select |     |     | </br>| serviceTimeAvg | select |     |     | </br>| serviceTimeMin | select |     |     | </br>| serviceTimeMax | select |     |     | </br>",
        ),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByGeo"],
          "listByGeo",
          args,
          false,
        ),
    },
    "listBySubscription": {
      description: "Lists report records by subscription.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|   Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| timestamp | filter | ge, le |     | </br>| displayName | select, orderBy |     |     | </br>| apiRegion | filter | eq |     | </br>| userId | select, filter | eq |     | </br>| productId | select, filter | eq |     | </br>| subscriptionId | select, filter | eq |     | </br>| callCountSuccess | select, orderBy |     |     | </br>| callCountBlocked | select, orderBy |     |     | </br>| callCountFailed | select, orderBy |     |     | </br>| callCountOther | select, orderBy |     |     | </br>| callCountTotal | select, orderBy |     |     | </br>| bandwidth | select, orderBy |     |     | </br>| cacheHitsCount | select |     |     | </br>| cacheMissCount | select |     |     | </br>| apiTimeAvg | select, orderBy |     |     | </br>| apiTimeMin | select |     |     | </br>| apiTimeMax | select |     |     | </br>| serviceTimeAvg | select |     |     | </br>| serviceTimeMin | select |     |     | </br>| serviceTimeMax | select |     |     | </br>",
        ),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "$orderby": z.string().describe("OData order by query option.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listBySubscription"],
          "listBySubscription",
          args,
          false,
        ),
    },
    "listByTime": {
      description: "Lists report records by Time.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|   Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| timestamp | filter, select | ge, le |     | </br>| interval | select |     |     | </br>| apiRegion | filter | eq |     | </br>| userId | filter | eq |     | </br>| productId | filter | eq |     | </br>| subscriptionId | filter | eq |     | </br>| apiId | filter | eq |     | </br>| operationId | filter | eq |     | </br>| callCountSuccess | select |     |     | </br>| callCountBlocked | select |     |     | </br>| callCountFailed | select |     |     | </br>| callCountOther | select |     |     | </br>| bandwidth | select, orderBy |     |     | </br>| cacheHitsCount | select |     |     | </br>| cacheMissCount | select |     |     | </br>| apiTimeAvg | select |     |     | </br>| apiTimeMin | select |     |     | </br>| apiTimeMax | select |     |     | </br>| serviceTimeAvg | select |     |     | </br>| serviceTimeMin | select |     |     | </br>| serviceTimeMax | select |     |     | </br>",
        ),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "$orderby": z.string().describe("OData order by query option.")
          .optional(),
        "interval": z.string().describe(
          "By time interval. Interval must be multiple of 15 minutes and may not be zero. The value should be in ISO  8601 format (http://en.wikipedia.org/wiki/ISO_8601#Durations).This code can be used to convert TimeSpan to a valid interval string: XmlConvert.ToString(new TimeSpan(hours, minutes, seconds)).",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByTime"],
          "listByTime",
          args,
          false,
        ),
    },
    "listByRequest": {
      description: "Lists report records by Request.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|   Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| timestamp | filter | ge, le |     | </br>| apiId | filter | eq |     | </br>| operationId | filter | eq |     | </br>| productId | filter | eq |     | </br>| userId | filter | eq |     | </br>| apiRegion | filter | eq |     | </br>| subscriptionId | filter | eq |     | </br>",
        ),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByRequest"],
          "listByRequest",
          args,
          false,
        ),
    },
    "tagResourceListByService": {
      description: "Lists a collection of resources associated with tags.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| aid | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| apiName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| apiRevision | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| path | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| description | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| serviceUrl | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| method | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| urlTemplate | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| terms | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| state | filter | eq |     |</br>| isCurrent | filter | eq |     |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["tagResourceListByService"],
          "tagResourceListByService",
          args,
          false,
        ),
    },
    "apiManagementServicesGetSsoToken": {
      description:
        "Gets the Single-Sign-On token for the API Management Service which is valid for 5 Minutes.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["apiManagementServicesGetSsoToken"],
          "apiManagementServicesGetSsoToken",
          args,
          false,
          "secretResult",
        ),
    },
    "getIdentity": {
      description: "Returns calling user identity information.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getIdentity"],
          "getIdentity",
          args,
          false,
        ),
    },
    "manageDeployments": {
      description:
        "Manages deployments of an API Management service. This operation can be used to do the following: Change SKU, Change SKU Units, Change Service Tier (Developer/Standard/Premium) and Manage VPN Configuration. This is a long running operation and can take several minutes to complete.",
      arguments: z.object({
        "locationArg": z.string().describe(
          "Location of the API Management service Azure data center.",
        ).nullish(),
        "skuType": z.enum(["Developer", "Standard", "Premium"]).describe(
          "SKU type of the API Management service.",
        ).nullish(),
        "skuUnitCount": z.number().int().describe(
          "SKU Unit count of the API Management service. Default value is 1.",
        ).nullish(),
        "additionalLocations": z.array(AdditionalRegionInput).describe(
          "Additional data center locations for the API Management service.",
        ).nullish(),
        "vpnConfiguration": VirtualNetworkConfigurationInput2.describe(
          "Virtual network configuration.",
        ).nullish(),
        "vpnType": z.enum(["None", "External", "Internal"]).describe(
          "The type of VPN in which API Management service needs to be configured in. None (Default Value) means the API Management service is not part of any Virtual Network, External means the API Management deployment is set up inside a Virtual Network having an Internet Facing Endpoint, and Internal means that the API Management service deployment is set up inside a Virtual Network having an Intranet Facing Endpoint only. When vpnConfiguration is specified, vpnType must be specified.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["manageDeployments"],
          "manageDeployments",
          args,
          true,
        ),
    },
    "policySnippetListByService": {
      description: "Lists all policy snippets.",
      arguments: z.object({
        "scope": z.enum(["Tenant", "Product", "Api", "Operation", "All"])
          .describe("Policy scope.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["policySnippetListByService"],
          "policySnippetListByService",
          args,
          false,
        ),
    },
    "uploadCertificate": {
      description:
        "Upload Custom Domain SSL certificate for an API Management service. This operation will be deprecated in future releases.",
      arguments: z.object({
        "type": z.enum(["Proxy", "Portal", "Management", "Scm"]).describe(
          "Hostname type.",
        ).nullish(),
        "certificate": z.string().describe("Base64 Encoded certificate.")
          .nullish(),
        "certificate_password": z.string().meta({ sensitive: true }).describe(
          "Certificate password.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["uploadCertificate"],
          "uploadCertificate",
          args,
          true,
        ),
    },
    "updateHostname": {
      description:
        "Creates, updates, or deletes the custom hostnames for an API Management service. The custom hostname can be applied to the Proxy and Portal endpoint. This is a long running operation and could take several minutes to complete. This operation will be deprecated in the next version update.",
      arguments: z.object({
        "update": z.array(HostnameConfigurationOldInput).describe(
          "Hostnames to create or update.",
        ).nullish(),
        "delete": z.array(z.enum(["Proxy", "Portal", "Management", "Scm"]))
          .describe("Hostnames types to delete.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateHostname"],
          "updateHostname",
          args,
          true,
          "secretResult",
        ),
    },
    "apiManagementServiceUploadCertificate": {
      description:
        "Upload Custom Domain SSL certificate for an API Management service. This operation will be deprecated in future releases.",
      arguments: z.object({
        "type": z.enum(["Proxy", "Portal", "Management", "Scm"]).describe(
          "Hostname type.",
        ).nullish(),
        "certificate": z.string().describe("Base64 Encoded certificate.")
          .nullish(),
        "certificate_password": z.string().meta({ sensitive: true }).describe(
          "Certificate password.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["apiManagementServiceUploadCertificate"],
          "apiManagementServiceUploadCertificate",
          args,
          true,
        ),
    },
    "tenantAccessGet": {
      description: "Get tenant access information details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["tenantAccessGet"],
          "tenantAccessGet",
          args,
          false,
          "secretResult",
        ),
    },
    "tenantAccessUpdate": {
      description: "Update tenant access information details.",
      arguments: z.object({
        "If-Match": z.string().describe(
          'The entity state (Etag) version of the tenant access settings to update. A value of "*" can be used for If-Match to unconditionally apply the operation.',
        ),
        "enabled": z.boolean().describe(
          "Tenant access information of the API Management service.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["tenantAccessUpdate"],
          "tenantAccessUpdate",
          args,
          true,
        ),
    },
    "tenantAccessGitGet": {
      description: "Gets the Git access configuration for the tenant.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["tenantAccessGitGet"],
          "tenantAccessGitGet",
          args,
          false,
          "secretResult",
        ),
    },
    "regeneratePrimaryKey": {
      description: "Regenerate primary access key for GIT.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regeneratePrimaryKey"],
          "regeneratePrimaryKey",
          args,
          true,
        ),
    },
    "regenerateSecondaryKey": {
      description: "Regenerate secondary access key for GIT.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateSecondaryKey"],
          "regenerateSecondaryKey",
          args,
          true,
        ),
    },
    "tenantAccessRegeneratePrimaryKey": {
      description: "Regenerate primary access key.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["tenantAccessRegeneratePrimaryKey"],
          "tenantAccessRegeneratePrimaryKey",
          args,
          true,
        ),
    },
    "tenantAccessRegenerateSecondaryKey": {
      description: "Regenerate secondary access key.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["tenantAccessRegenerateSecondaryKey"],
          "tenantAccessRegenerateSecondaryKey",
          args,
          true,
        ),
    },
    "deploy": {
      description:
        "This operation applies changes from the specified Git branch to the configuration database. This is a long running operation and could take several minutes to complete.",
      arguments: z.object({
        "branch": z.string().describe(
          "The name of the Git branch from which the configuration is to be deployed to the configuration database.",
        ).nullish(),
        "force": z.boolean().describe(
          "The value enforcing deleting subscriptions to products that are deleted in this update.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["deploy"], "deploy", args, true),
    },
    "save": {
      description:
        "This operation creates a commit with the current configuration snapshot to the specified branch in the repository. This is a long running operation and could take several minutes to complete.",
      arguments: z.object({
        "branch": z.string().describe(
          "The name of the Git branch in which to commit the current configuration snapshot.",
        ).nullish(),
        "force": z.boolean().describe(
          "The value if true, the current configuration database is committed to the Git repository, even if the Git repository has newer changes that would be overwritten.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["save"], "save", args, true),
    },
    "tenantConfigurationSyncStateGet": {
      description:
        "Gets the status of the most recent synchronization between the configuration database and the Git repository.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["tenantConfigurationSyncStateGet"],
          "tenantConfigurationSyncStateGet",
          args,
          false,
        ),
    },
    "validate": {
      description:
        "This operation validates the changes in the specified Git branch. This is a long running operation and could take several minutes to complete.",
      arguments: z.object({
        "branch": z.string().describe(
          "The name of the Git branch from which the configuration is to be deployed to the configuration database.",
        ).nullish(),
        "force": z.boolean().describe(
          "The value enforcing deleting subscriptions to products that are deleted in this update.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
  },
};
