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

// Auto-generated extension model for @swamp/azure/kusto/cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Kusto/clusters.
 *
 * Class representing a Kusto cluster.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
      {
        "arg": "If-None-Match",
        "wire": "If-None-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Kusto/clusters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "migrate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/migrate",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "clusterResourceId",
        "wire": "clusterResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
    ],
  },
  "listFollowerDatabasesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/listFollowerDatabases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
    ],
  },
  "listFollowerDatabases": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/listFollowerDatabases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
    ],
  },
  "detachFollowerDatabases": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/detachFollowerDatabases",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "clusterResourceId",
        "wire": "clusterResourceId",
      },
      {
        "arg": "attachedDatabaseConfigurationName",
        "wire": "attachedDatabaseConfigurationName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
    ],
  },
  "diagnoseVirtualNetwork": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/diagnoseVirtualNetwork",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
    ],
  },
  "listSkusByResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "listOutboundNetworkDependenciesEndpoints": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/outboundNetworkDependenciesEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
    ],
  },
  "addCalloutPolicies": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/addCalloutPolicies",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
      {
        "arg": "nextLink",
        "wire": "nextLink",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
    ],
  },
  "removeCalloutPolicy": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/removeCalloutPolicy",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "calloutId",
        "wire": "calloutId",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
    ],
  },
  "listCalloutPolicies": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/listCalloutPolicies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
    ],
  },
  "listLanguageExtensions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/listLanguageExtensions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
    ],
  },
  "addLanguageExtensions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/addLanguageExtensions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
      {
        "arg": "nextLink",
        "wire": "nextLink",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
    ],
  },
  "removeLanguageExtensions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/removeLanguageExtensions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
      {
        "arg": "nextLink",
        "wire": "nextLink",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/checkPrincipalAssignmentNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
    ],
  },
  "databasesCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
  },
  "attachedDatabaseConfigurationsCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/attachedDatabaseConfigurationCheckNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
    ],
  },
  "managedPrivateEndpointsCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/managedPrivateEndpointsCheckNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
    ],
  },
  "sandboxCustomImagesCheckNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}/sandboxCustomImagesCheckNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Kusto",
    "resourceType": "clusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Kusto/clusters/{clusterName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "name",
    },
    "knownApiVersions": [
      "2025-02-14",
      "2024-04-13",
      "2023-08-15",
      "2023-05-02",
      "2022-12-29",
      "2022-11-11",
      "2022-07-07",
      "2022-02-01",
      "2021-08-27",
      "2021-01-01",
      "2020-09-18",
      "2020-06-14",
      "2020-02-15",
      "2019-11-09",
      "2019-09-07",
      "2019-05-15",
      "2019-01-21",
      "2018-09-07-preview",
      "2017-09-07-privatepreview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-02-14",
        null,
      ],
      [
        "tags",
        "2019-01-21",
        null,
      ],
      [
        "location",
        "2019-01-21",
        null,
      ],
      [
        "properties",
        "2019-01-21",
        null,
      ],
      [
        "properties.trustedExternalTenants",
        "2019-01-21",
        null,
      ],
      [
        "properties.trustedExternalTenants[].value",
        "2019-01-21",
        null,
      ],
      [
        "properties.optimizedAutoscale",
        "2019-05-15",
        null,
      ],
      [
        "properties.optimizedAutoscale.version",
        "2019-05-15",
        null,
      ],
      [
        "properties.optimizedAutoscale.isEnabled",
        "2019-05-15",
        null,
      ],
      [
        "properties.optimizedAutoscale.minimum",
        "2019-05-15",
        null,
      ],
      [
        "properties.optimizedAutoscale.maximum",
        "2019-05-15",
        null,
      ],
      [
        "properties.enableDiskEncryption",
        "2019-05-15",
        null,
      ],
      [
        "properties.enableStreamingIngest",
        "2019-05-15",
        null,
      ],
      [
        "properties.virtualNetworkConfiguration",
        "2019-05-15",
        null,
      ],
      [
        "properties.virtualNetworkConfiguration.subnetId",
        "2019-05-15",
        null,
      ],
      [
        "properties.virtualNetworkConfiguration.enginePublicIpId",
        "2019-05-15",
        null,
      ],
      [
        "properties.virtualNetworkConfiguration.dataManagementPublicIpId",
        "2019-05-15",
        null,
      ],
      [
        "properties.virtualNetworkConfiguration.state",
        "2023-08-15",
        null,
      ],
      [
        "properties.keyVaultProperties",
        "2019-09-07",
        null,
      ],
      [
        "properties.keyVaultProperties.keyName",
        "2019-09-07",
        null,
      ],
      [
        "properties.keyVaultProperties.keyVersion",
        "2019-09-07",
        null,
      ],
      [
        "properties.keyVaultProperties.keyVaultUri",
        "2019-09-07",
        null,
      ],
      [
        "properties.keyVaultProperties.userIdentity",
        "2020-09-18",
        null,
      ],
      [
        "properties.keyVaultProperties.federatedIdentityClientId",
        "2025-02-14",
        null,
      ],
      [
        "properties.enablePurge",
        "2020-02-15",
        null,
      ],
      [
        "properties.languageExtensions",
        "2020-02-15",
        null,
      ],
      [
        "properties.languageExtensions.value",
        "2020-02-15",
        null,
      ],
      [
        "properties.languageExtensions.value[].languageExtensionName",
        "2020-02-15",
        null,
      ],
      [
        "properties.languageExtensions.value[].languageExtensionImageName",
        "2022-11-11",
        null,
      ],
      [
        "properties.languageExtensions.value[].languageExtensionCustomImageName",
        "2023-08-15",
        null,
      ],
      [
        "properties.languageExtensions.nextLink",
        "2025-02-14",
        null,
      ],
      [
        "properties.enableDoubleEncryption",
        "2020-06-14",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2021-08-27",
        null,
      ],
      [
        "properties.allowedIpRangeList",
        "2021-08-27",
        null,
      ],
      [
        "properties.engineType",
        "2020-09-18",
        null,
      ],
      [
        "properties.acceptedAudiences",
        "2021-08-27",
        null,
      ],
      [
        "properties.acceptedAudiences[].value",
        "2021-08-27",
        null,
      ],
      [
        "properties.enableAutoStop",
        "2021-08-27",
        null,
      ],
      [
        "properties.restrictOutboundNetworkAccess",
        "2021-08-27",
        null,
      ],
      [
        "properties.allowedFqdnList",
        "2021-08-27",
        null,
      ],
      [
        "properties.calloutPolicies",
        "2024-04-13",
        null,
      ],
      [
        "properties.calloutPolicies[].calloutUriRegex",
        "2024-04-13",
        null,
      ],
      [
        "properties.calloutPolicies[].calloutType",
        "2024-04-13",
        null,
      ],
      [
        "properties.calloutPolicies[].outboundAccess",
        "2024-04-13",
        null,
      ],
      [
        "properties.publicIPType",
        "2022-02-01",
        null,
      ],
      [
        "properties.virtualClusterGraduationProperties",
        "2022-02-01",
        null,
      ],
      [
        "sku",
        "2019-01-21",
        null,
      ],
      [
        "sku.name",
        "2019-01-21",
        null,
      ],
      [
        "sku.capacity",
        "2019-01-21",
        null,
      ],
      [
        "sku.tier",
        "2019-01-21",
        null,
      ],
      [
        "zones",
        "2019-05-15",
        null,
      ],
      [
        "identity",
        "2019-09-07",
        null,
      ],
      [
        "identity.type",
        "2019-09-07",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2019-09-07",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TrustedExternalTenantInput = z.object({
  "value": z.string().describe("GUID representing an external tenant.")
    .nullish(),
});

const OptimizedAutoscaleInput = z.object({
  "version": z.number().int().describe(
    "The version of the template defined, for instance 1.",
  ),
  "isEnabled": z.boolean().describe(
    "A boolean value that indicate if the optimized autoscale feature is enabled or not.",
  ),
  "minimum": z.number().int().describe("Minimum allowed instances count."),
  "maximum": z.number().int().describe("Maximum allowed instances count."),
});

const VirtualNetworkConfigurationInput = z.object({
  "subnetId": z.string().describe(
    "The subnet resource id. Set at create; cannot change.",
  ),
  "enginePublicIpId": z.string().describe(
    "Engine service's public IP address resource id. Set at create; cannot change.",
  ),
  "dataManagementPublicIpId": z.string().describe(
    "Data management's service public IP address resource id. Set at create; cannot change.",
  ),
  "state": z.string().describe(
    "When enabled, the cluster is deployed into the configured subnet, when disabled it will be removed from the subnet. Known values: Enabled, Disabled.",
  ).nullish(),
});

const KeyVaultPropertiesInput = z.object({
  "keyName": z.string().describe("The name of the key vault key.").nullish(),
  "keyVersion": z.string().describe("The version of the key vault key.")
    .nullish(),
  "keyVaultUri": z.string().describe("The Uri of the key vault.").nullish(),
  "userIdentity": z.string().describe(
    "The user assigned identity (ARM resource id) that has access to the key. The identity must have 'Get', 'Wrap Key', and 'Unwrap Key' permissions on the Key Vault key, or be assigned the 'Key Vault Crypto Service Encryption User' role.",
  ).nullish(),
  "federatedIdentityClientId": z.string().describe(
    "The application (client) ID of the multi-tenant Microsoft Entra application. Used for cross-tenant customer-managed key scenarios where the encryption key is stored in a different tenant than the cluster. The application must be configured with the user-assigned managed identity as a federated identity credential.",
  ).nullish(),
});

const LanguageExtensionInput = z.object({
  "languageExtensionName": z.string().describe(
    "The language extension name. Known values: PYTHON, R.",
  ).nullish(),
  "languageExtensionImageName": z.string().describe(
    "The language extension image name. Known values: R, Python3_6_5, Python3_10_8, Python3_10_8_DL, PythonCustomImage, Python3_11_7, Python3_11_7_DL.",
  ).nullish(),
  "languageExtensionCustomImageName": z.string().describe(
    "The sandbox custom image name that should be enabled as the active language extension. Sandbox custom image is a cluster sub resource. When this property is set, LanguageExtensionImageName should be set to 'PythonCustomImage'.",
  ).nullish(),
});

const LanguageExtensionsListInput = z.object({
  "value": z.array(LanguageExtensionInput).describe(
    "The list of language extensions.",
  ).nullish(),
  "nextLink": z.string().describe("The link to the next page of resources.")
    .nullish(),
});

const AcceptedAudiencesInput = z.object({
  "value": z.string().describe(
    "GUID or valid URL representing an accepted audience.",
  ).nullish(),
});

const CalloutPolicyInput = z.object({
  "calloutUriRegex": z.string().describe(
    "Regular expression or FQDN pattern for the callout URI.",
  ).nullish(),
  "calloutType": z.string().describe(
    "Type of the callout service, specifying the kind of external resource or service being accessed. Known values: kusto, sql, cosmosdb, external_data, azure_digital_twins, sandbox_artifacts, webapi, mysql, postgresql, genevametrics, azure_openai.",
  ).nullish(),
  "outboundAccess": z.string().describe(
    "Indicates whether outbound access is permitted for the specified URI pattern. Known values: Allow, Deny.",
  ).nullish(),
});

const ClusterPropertiesInput = z.object({
  "trustedExternalTenants": z.array(TrustedExternalTenantInput).describe(
    "The cluster's external tenants.",
  ).nullish(),
  "optimizedAutoscale": OptimizedAutoscaleInput.describe(
    "Optimized auto scale definition.",
  ).nullish(),
  "enableDiskEncryption": z.boolean().describe(
    "A boolean value that indicates if the cluster's disks are encrypted.",
  ).nullish(),
  "enableStreamingIngest": z.boolean().describe(
    "A boolean value that indicates if the streaming ingest is enabled.",
  ).nullish(),
  "virtualNetworkConfiguration": VirtualNetworkConfigurationInput.describe(
    "Virtual network definition.",
  ).nullish(),
  "keyVaultProperties": KeyVaultPropertiesInput.describe(
    "KeyVault properties for the cluster encryption.",
  ).nullish(),
  "enablePurge": z.boolean().describe(
    "A boolean value that indicates if the purge operations are enabled.",
  ).nullish(),
  "languageExtensions": LanguageExtensionsListInput.describe(
    "List of the cluster's language extensions.",
  ).nullish(),
  "enableDoubleEncryption": z.boolean().describe(
    "A boolean value that indicates if double encryption is enabled.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Public network access to the cluster is enabled by default. When disabled, only private endpoint connection to the cluster is allowed Known values: Enabled, Disabled, SecuredByPerimeter.",
  ).nullish(),
  "allowedIpRangeList": z.array(z.string()).describe(
    "The list of ips in the format of CIDR allowed to connect to the cluster.",
  ).nullish(),
  "engineType": z.string().describe("The engine type Known values: V2, V3.")
    .nullish(),
  "acceptedAudiences": z.array(AcceptedAudiencesInput).describe(
    "The cluster's accepted audiences.",
  ).nullish(),
  "enableAutoStop": z.boolean().describe(
    "A boolean value that indicates if the cluster could be automatically stopped (due to lack of data or no activity for many days).",
  ).nullish(),
  "restrictOutboundNetworkAccess": z.string().describe(
    "Whether or not to restrict outbound network access.  Value is optional but if passed in, must be 'Enabled' or 'Disabled' Known values: Enabled, Disabled.",
  ).nullish(),
  "allowedFqdnList": z.array(z.string()).describe(
    "List of allowed FQDNs(Fully Qualified Domain Name) for egress from Cluster.",
  ).nullish(),
  "calloutPolicies": z.array(CalloutPolicyInput).describe(
    "List of callout policies for egress from Cluster.",
  ).nullish(),
  "publicIPType": z.string().describe(
    "Indicates what public IP type to create - IPv4 (default), or DualStack (both IPv4 and IPv6) Known values: IPv4, DualStack.",
  ).nullish(),
  "virtualClusterGraduationProperties": z.string().meta({ sensitive: true })
    .describe(
      "Virtual Cluster graduation properties Set at create; cannot change.",
    ).nullish(),
});

const AzureSkuInput = z.object({
  "name": z.string().describe(
    "SKU name. Known values: Dev(No SLA)_Standard_D11_v2, Dev(No SLA)_Standard_E2a_v4, Standard_D11_v2, Standard_D12_v2, Standard_D13_v2, Standard_D14_v2, Standard_D32d_v4, Standard_D16d_v5, Standard_D32d_v5, Standard_DS13_v2+1TB_PS, Standard_DS13_v2+2TB_PS, Standard_DS14_v2+3TB_PS, Standard_DS14_v2+4TB_PS, Standard_L4s, Standard_L8s, Standard_L16s, Standard_L8s_v2, Standard_L16s_v2, Standard_L8s_v3, Standard_L16s_v3, Standard_L32s_v3, Standard_L8as_v3, Standard_L16as_v3, Standard_L32as_v3, Standard_E64i_v3, Standard_E80ids_v4, Standard_E2a_v4, Standard_E4a_v4, Standard_E8a_v4, Standard_E16a_v4, Standard_E8as_v4+1TB_PS, Standard_E8as_v4+2TB_PS, Standard_E16as_v4+3TB_PS, Standard_E16as_v4+4TB_PS, Standard_E8as_v5+1TB_PS, Standard_E8as_v5+2TB_PS, Standard_E16as_v5+3TB_PS, Standard_E16as_v5+4TB_PS, Standard_E2ads_v5, Standard_E4ads_v5, Standard_E8ads_v5, Standard_E16ads_v5, Standard_EC8as_v5+1TB_PS, Standard_EC8as_v5+2TB_PS, Standard_EC16as_v5+3TB_PS, Standard_EC16as_v5+4TB_PS, Standard_EC8ads_v5, Standard_EC16ads_v5, Standard_E8s_v4+1TB_PS, Standard_E8s_v4+2TB_PS, Standard_E16s_v4+3TB_PS, Standard_E16s_v4+4TB_PS, Standard_E8s_v5+1TB_PS, Standard_E8s_v5+2TB_PS, Standard_E16s_v5+3TB_PS, Standard_E16s_v5+4TB_PS, Standard_E2d_v4, Standard_E4d_v4, Standard_E8d_v4, Standard_E16d_v4, Standard_E2d_v5, Standard_E4d_v5, Standard_E8d_v5, Standard_E16d_v5.",
  ),
  "capacity": z.number().int().describe(
    "The number of instances of the cluster.",
  ).nullish(),
  "tier": z.string().describe("SKU tier. Known values: Basic, Standard."),
});

const ComponentsSgqdofSchemasIdentityPropertiesUserassignedidentitiesAdditionalpropertiesInput =
  z.object({});

const IdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove all identities. Known values: None, SystemAssigned, UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    ComponentsSgqdofSchemasIdentityPropertiesUserassignedidentitiesAdditionalpropertiesInput
      .nullable(),
  ).describe(
    "The list of user identities associated with the Kusto cluster. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const TrustedExternalTenantCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const OptimizedAutoscaleCreate: z.ZodType = z.object({
  "version": z.number().int().nullish(),
  "isEnabled": z.boolean().nullish(),
  "minimum": z.number().int().nullish(),
  "maximum": z.number().int().nullish(),
});

const VirtualNetworkConfigurationCreate: z.ZodType = z.object({
  "subnetId": z.string().nullish(),
  "enginePublicIpId": z.string().nullish(),
  "dataManagementPublicIpId": z.string().nullish(),
  "state": z.string().nullish(),
});

const KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "userIdentity": z.string().nullish(),
  "federatedIdentityClientId": z.string().nullish(),
});

const LanguageExtensionCreate: z.ZodType = z.object({
  "languageExtensionName": z.string().nullish(),
  "languageExtensionImageName": z.string().nullish(),
  "languageExtensionCustomImageName": z.string().nullish(),
});

const LanguageExtensionsListCreate: z.ZodType = z.object({
  "value": z.array(LanguageExtensionCreate).nullish(),
  "nextLink": z.string().nullish(),
});

const AcceptedAudiencesCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const CalloutPolicyCreate: z.ZodType = z.object({
  "calloutUriRegex": z.string().nullish(),
  "calloutType": z.string().nullish(),
  "outboundAccess": z.string().nullish(),
});

const ClusterPropertiesCreate: z.ZodType = z.object({
  "trustedExternalTenants": z.array(TrustedExternalTenantCreate).nullish(),
  "optimizedAutoscale": OptimizedAutoscaleCreate.nullish(),
  "enableDiskEncryption": z.boolean().nullish(),
  "enableStreamingIngest": z.boolean().nullish(),
  "virtualNetworkConfiguration": VirtualNetworkConfigurationCreate.nullish(),
  "keyVaultProperties": KeyVaultPropertiesCreate.nullish(),
  "enablePurge": z.boolean().nullish(),
  "languageExtensions": LanguageExtensionsListCreate.nullish(),
  "enableDoubleEncryption": z.boolean().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "allowedIpRangeList": z.array(z.string()).nullish(),
  "engineType": z.string().nullish(),
  "acceptedAudiences": z.array(AcceptedAudiencesCreate).nullish(),
  "enableAutoStop": z.boolean().nullish(),
  "restrictOutboundNetworkAccess": z.string().nullish(),
  "allowedFqdnList": z.array(z.string()).nullish(),
  "calloutPolicies": z.array(CalloutPolicyCreate).nullish(),
  "publicIPType": z.string().nullish(),
  "virtualClusterGraduationProperties": z.string().nullish(),
});

const AzureSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "tier": z.string().nullish(),
});

const ComponentsSgqdofSchemasIdentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate:
  z.ZodType = z.object({});

const IdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ComponentsSgqdofSchemasIdentityPropertiesUserassignedidentitiesAdditionalpropertiesCreate
      .nullable(),
  ).nullish(),
});

const AzureSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "capacity": z.number().int().nullish(),
  "tier": z.string().nullish(),
});

const ComponentsSgqdofSchemasIdentityPropertiesUserassignedidentitiesAdditionalpropertiesUpdate:
  z.ZodType = z.object({});

const IdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ComponentsSgqdofSchemasIdentityPropertiesUserassignedidentitiesAdditionalpropertiesUpdate
      .nullable(),
  ).nullish(),
});

const TrustedExternalTenantUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const OptimizedAutoscaleUpdate: z.ZodType = z.object({
  "version": z.number().int().nullish(),
  "isEnabled": z.boolean().nullish(),
  "minimum": z.number().int().nullish(),
  "maximum": z.number().int().nullish(),
});

const VirtualNetworkConfigurationUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const KeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
  "keyVaultUri": z.string().nullish(),
  "userIdentity": z.string().nullish(),
  "federatedIdentityClientId": z.string().nullish(),
});

const LanguageExtensionUpdate: z.ZodType = z.object({
  "languageExtensionName": z.string().nullish(),
  "languageExtensionImageName": z.string().nullish(),
  "languageExtensionCustomImageName": z.string().nullish(),
});

const LanguageExtensionsListUpdate: z.ZodType = z.object({
  "value": z.array(LanguageExtensionUpdate).nullish(),
  "nextLink": z.string().nullish(),
});

const AcceptedAudiencesUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const CalloutPolicyUpdate: z.ZodType = z.object({
  "calloutUriRegex": z.string().nullish(),
  "calloutType": z.string().nullish(),
  "outboundAccess": z.string().nullish(),
});

const ClusterPropertiesUpdate: z.ZodType = z.object({
  "trustedExternalTenants": z.array(TrustedExternalTenantUpdate).nullish(),
  "optimizedAutoscale": OptimizedAutoscaleUpdate.nullish(),
  "enableDiskEncryption": z.boolean().nullish(),
  "enableStreamingIngest": z.boolean().nullish(),
  "virtualNetworkConfiguration": VirtualNetworkConfigurationUpdate.nullish(),
  "keyVaultProperties": KeyVaultPropertiesUpdate.nullish(),
  "enablePurge": z.boolean().nullish(),
  "languageExtensions": LanguageExtensionsListUpdate.nullish(),
  "enableDoubleEncryption": z.boolean().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "allowedIpRangeList": z.array(z.string()).nullish(),
  "engineType": z.string().nullish(),
  "acceptedAudiences": z.array(AcceptedAudiencesUpdate).nullish(),
  "enableAutoStop": z.boolean().nullish(),
  "restrictOutboundNetworkAccess": z.string().nullish(),
  "allowedFqdnList": z.array(z.string()).nullish(),
  "calloutPolicies": z.array(CalloutPolicyUpdate).nullish(),
  "publicIPType": z.string().nullish(),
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

const TrustedExternalTenant = z.looseObject({
  "value": z.string().describe("GUID representing an external tenant.")
    .nullish(),
});

const OptimizedAutoscale = z.looseObject({
  "version": z.number().int().describe(
    "The version of the template defined, for instance 1.",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "A boolean value that indicate if the optimized autoscale feature is enabled or not.",
  ).nullish(),
  "minimum": z.number().int().describe("Minimum allowed instances count.")
    .nullish(),
  "maximum": z.number().int().describe("Maximum allowed instances count.")
    .nullish(),
});

const VirtualNetworkConfiguration = z.looseObject({
  "subnetId": z.string().describe("The subnet resource id.").nullish(),
  "enginePublicIpId": z.string().describe(
    "Engine service's public IP address resource id.",
  ).nullish(),
  "dataManagementPublicIpId": z.string().describe(
    "Data management's service public IP address resource id.",
  ).nullish(),
  "state": z.string().describe(
    "When enabled, the cluster is deployed into the configured subnet, when disabled it will be removed from the subnet.",
  ).nullish(),
});

const KeyVaultProperties = z.looseObject({
  "keyName": z.string().describe("The name of the key vault key.").nullish(),
  "keyVersion": z.string().describe("The version of the key vault key.")
    .nullish(),
  "keyVaultUri": z.string().describe("The Uri of the key vault.").nullish(),
  "userIdentity": z.string().describe(
    "The user assigned identity (ARM resource id) that has access to the key. The identity must have 'Get', 'Wrap Key', and 'Unwrap Key' permissions on the Key Vault key, or be assigned the 'Key Vault Crypto Service Encryption User' role.",
  ).nullish(),
  "federatedIdentityClientId": z.string().describe(
    "The application (client) ID of the multi-tenant Microsoft Entra application. Used for cross-tenant customer-managed key scenarios where the encryption key is stored in a different tenant than the cluster. The application must be configured with the user-assigned managed identity as a federated identity credential.",
  ).nullish(),
});

const LanguageExtension = z.looseObject({
  "languageExtensionName": z.string().describe("The language extension name.")
    .nullish(),
  "languageExtensionImageName": z.string().describe(
    "The language extension image name.",
  ).nullish(),
  "languageExtensionCustomImageName": z.string().describe(
    "The sandbox custom image name that should be enabled as the active language extension. Sandbox custom image is a cluster sub resource. When this property is set, LanguageExtensionImageName should be set to 'PythonCustomImage'.",
  ).nullish(),
});

const LanguageExtensionsList = z.looseObject({
  "value": z.array(LanguageExtension).describe(
    "The list of language extensions.",
  ).nullish(),
  "nextLink": z.string().describe("The link to the next page of resources.")
    .nullish(),
});

const AcceptedAudiences = z.looseObject({
  "value": z.string().describe(
    "GUID or valid URL representing an accepted audience.",
  ).nullish(),
});

const CalloutPolicy = z.looseObject({
  "calloutUriRegex": z.string().describe(
    "Regular expression or FQDN pattern for the callout URI.",
  ).nullish(),
  "calloutType": z.string().describe(
    "Type of the callout service, specifying the kind of external resource or service being accessed.",
  ).nullish(),
  "outboundAccess": z.string().describe(
    "Indicates whether outbound access is permitted for the specified URI pattern.",
  ).nullish(),
  "calloutId": z.string().describe(
    "Unique identifier for the callout configuration.",
  ).nullish(),
});

const PrivateEndpointProperty = z.looseObject({
  "id": z.string().describe("Resource id of the private endpoint.").nullish(),
});

const PrivateLinkServiceConnectionStateProperty = z.looseObject({
  "status": z.string().describe("The private link service connection status.")
    .nullish(),
  "description": z.string().describe(
    "The private link service connection description.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "Any action that is required beyond basic workflow (approve/ reject/ disconnect)",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpointProperty.describe(
    "Private endpoint which the connection belongs to.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateProperty
    .describe("Connection State of the Private Endpoint Connection.").nullish(),
  "groupId": z.string().describe("Group id of the private endpoint.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the private endpoint.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the private endpoint connection.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "Resource properties.",
  ).nullish(),
});

const MigrationClusterProperties = z.looseObject({
  "id": z.string().describe("The resource ID of the cluster.").nullish(),
  "uri": z.string().describe("The public URL of the cluster.").nullish(),
  "dataIngestionUri": z.string().describe(
    "The public data ingestion URL of the cluster.",
  ).nullish(),
  "role": z.string().describe(
    "The role of the cluster in the migration process.",
  ).nullish(),
});

const ClusterProperties = z.looseObject({
  "state": z.string().describe("The state of the resource.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioned state of the resource.",
  ).nullish(),
  "uri": z.string().describe("The cluster URI.").nullish(),
  "dataIngestionUri": z.string().describe("The cluster data ingestion URI.")
    .nullish(),
  "stateReason": z.string().describe(
    "The reason for the cluster's current state.",
  ).nullish(),
  "trustedExternalTenants": z.array(TrustedExternalTenant).describe(
    "The cluster's external tenants.",
  ).nullish(),
  "optimizedAutoscale": OptimizedAutoscale.describe(
    "Optimized auto scale definition.",
  ).nullish(),
  "enableDiskEncryption": z.boolean().describe(
    "A boolean value that indicates if the cluster's disks are encrypted.",
  ).nullish(),
  "enableStreamingIngest": z.boolean().describe(
    "A boolean value that indicates if the streaming ingest is enabled.",
  ).nullish(),
  "virtualNetworkConfiguration": VirtualNetworkConfiguration.describe(
    "Virtual network definition.",
  ).nullish(),
  "keyVaultProperties": KeyVaultProperties.describe(
    "KeyVault properties for the cluster encryption.",
  ).nullish(),
  "enablePurge": z.boolean().describe(
    "A boolean value that indicates if the purge operations are enabled.",
  ).nullish(),
  "languageExtensions": LanguageExtensionsList.describe(
    "List of the cluster's language extensions.",
  ).nullish(),
  "enableDoubleEncryption": z.boolean().describe(
    "A boolean value that indicates if double encryption is enabled.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Public network access to the cluster is enabled by default. When disabled, only private endpoint connection to the cluster is allowed",
  ).nullish(),
  "allowedIpRangeList": z.array(z.string()).describe(
    "The list of ips in the format of CIDR allowed to connect to the cluster.",
  ).nullish(),
  "engineType": z.string().describe("The engine type").nullish(),
  "acceptedAudiences": z.array(AcceptedAudiences).describe(
    "The cluster's accepted audiences.",
  ).nullish(),
  "enableAutoStop": z.boolean().describe(
    "A boolean value that indicates if the cluster could be automatically stopped (due to lack of data or no activity for many days).",
  ).nullish(),
  "restrictOutboundNetworkAccess": z.string().describe(
    "Whether or not to restrict outbound network access.  Value is optional but if passed in, must be 'Enabled' or 'Disabled'",
  ).nullish(),
  "allowedFqdnList": z.array(z.string()).describe(
    "List of allowed FQDNs(Fully Qualified Domain Name) for egress from Cluster.",
  ).nullish(),
  "calloutPolicies": z.array(CalloutPolicy).describe(
    "List of callout policies for egress from Cluster.",
  ).nullish(),
  "publicIPType": z.string().describe(
    "Indicates what public IP type to create - IPv4 (default), or DualStack (both IPv4 and IPv6)",
  ).nullish(),
  "virtualClusterGraduationProperties": z.string().meta({ sensitive: true })
    .describe("Virtual Cluster graduation properties").nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "A list of private endpoint connections.",
  ).nullish(),
  "migrationCluster": MigrationClusterProperties.describe(
    "Properties of the peer cluster involved in a migration to/from this cluster.",
  ).nullish(),
  "zoneStatus": z.string().describe(
    "Indicates whether the cluster is zonal or non-zonal.",
  ).nullish(),
});

const AzureSku = z.looseObject({
  "name": z.string().describe("SKU name.").nullish(),
  "capacity": z.number().int().describe(
    "The number of instances of the cluster.",
  ).nullish(),
  "tier": z.string().describe("SKU tier.").nullish(),
});

const ComponentsSgqdofSchemasIdentityPropertiesUserassignedidentitiesAdditionalproperties =
  z.looseObject({
    "principalId": z.string().describe(
      "The principal id of user assigned identity.",
    ).nullish(),
    "clientId": z.string().describe("The client id of user assigned identity.")
      .nullish(),
  });

const Identity = z.looseObject({
  "principalId": z.string().describe("The principal ID of resource identity.")
    .nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe(
    "The type of managed identity used. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user-assigned identities. The type 'None' will remove all identities.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    ComponentsSgqdofSchemasIdentityPropertiesUserassignedidentitiesAdditionalproperties
      .nullable(),
  ).describe(
    "The list of user identities associated with the Kusto cluster. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const Cluster = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the Kusto cluster.").nullish(),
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
  "properties": ClusterProperties.describe("The cluster properties.").nullish(),
  "sku": AzureSku.describe("The SKU of the cluster.").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "identity": Identity.describe("The identity of the cluster, if configured.")
    .nullish(),
  "etag": z.string().describe(
    '"If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.")',
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ClusterPropertiesCreate.nullish(),
  "sku": AzureSkuCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "identity": IdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "sku": AzureSkuUpdate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "identity": IdentityUpdate.nullish(),
  "properties": ClusterPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "sku"];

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
    "Name of the cluster (path parameter clusterName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ClusterPropertiesInput.describe("The cluster properties.")
    .nullish(),
  "sku": AzureSkuInput.describe("The SKU of the cluster.").nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "identity": IdentityInput.describe(
    "The identity of the cluster, if configured.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Kusto/clusters. Registered at `@swamp/azure/kusto/cluster`. */
export const model = {
  type: "@swamp/azure/kusto/cluster",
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
      description: "Microsoft.Kusto/clusters as last read from Azure",
      schema: Cluster,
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
      description: "A cluster found by list, named from its ARM ID",
      schema: Cluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cluster, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the cluster. Omit this value to always overwrite the current cluster. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new cluster to be created, but to prevent updating an existing cluster. Other values will result in a 412 Pre-condition Failed response.",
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
      description: "Gets a Kusto cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Kusto cluster.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the cluster. Omit this value to always overwrite the current cluster. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a Kusto cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "stop": {
      description: "Stops a Kusto cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "start": {
      description: "Starts a Kusto cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "migrate": {
      description: "Migrate data from a Kusto cluster to another cluster.",
      arguments: z.object({
        "clusterResourceId": z.string().describe(
          "Resource ID of the destination cluster or kusto pool.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["migrate"], "migrate", args, true),
    },
    "listFollowerDatabasesGet": {
      description:
        "Returns a list of databases that are owned by this cluster and were followed by another cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listFollowerDatabasesGet"],
          "listFollowerDatabasesGet",
          args,
          false,
        ),
    },
    "listFollowerDatabases": {
      description:
        "Returns a list of databases that are owned by this cluster and were followed by another cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listFollowerDatabases"],
          "listFollowerDatabases",
          args,
          false,
        ),
    },
    "detachFollowerDatabases": {
      description:
        "Detaches all followers of a database owned by this cluster.",
      arguments: z.object({
        "clusterResourceId": z.string().describe(
          "Resource id of the cluster that follows a database owned by this cluster.",
        ).nullish(),
        "attachedDatabaseConfigurationName": z.string().describe(
          "Resource name of the attached database configuration in the follower cluster.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["detachFollowerDatabases"],
          "detachFollowerDatabases",
          args,
          true,
        ),
    },
    "diagnoseVirtualNetwork": {
      description:
        "Diagnoses network connectivity status for external resources on which the service is dependent on.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["diagnoseVirtualNetwork"],
          "diagnoseVirtualNetwork",
          args,
          true,
        ),
    },
    "listSkusByResource": {
      description: "Returns the SKUs available for the provided resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSkusByResource"],
          "listSkusByResource",
          args,
          false,
        ),
    },
    "listOutboundNetworkDependenciesEndpoints": {
      description:
        "Gets the network endpoints of all outbound dependencies of a Kusto cluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listOutboundNetworkDependenciesEndpoints"],
          "listOutboundNetworkDependenciesEndpoints",
          args,
          false,
        ),
    },
    "addCalloutPolicies": {
      description: "Adds a list of callout policies for engine services.",
      arguments: z.object({
        "value": z.array(CalloutPolicyInput).describe(
          "The CalloutPolicy items on this page",
        ).nullish(),
        "nextLink": z.string().describe("The link to the next page of items")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addCalloutPolicies"],
          "addCalloutPolicies",
          args,
          true,
        ),
    },
    "removeCalloutPolicy": {
      description: "Removes callout policy for engine services.",
      arguments: z.object({
        "calloutId": z.string().describe(
          "Unique identifier for the callout configuration.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removeCalloutPolicy"],
          "removeCalloutPolicy",
          args,
          true,
        ),
    },
    "listCalloutPolicies": {
      description:
        "Returns the allowed callout policies for the specified service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCalloutPolicies"],
          "listCalloutPolicies",
          args,
          false,
        ),
    },
    "listLanguageExtensions": {
      description:
        "Returns a list of language extensions that can run within KQL queries.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listLanguageExtensions"],
          "listLanguageExtensions",
          args,
          false,
        ),
    },
    "addLanguageExtensions": {
      description:
        "Add a list of language extensions that can run within KQL queries.",
      arguments: z.object({
        "value": z.array(LanguageExtensionInput).describe(
          "The list of language extensions.",
        ).nullish(),
        "nextLink": z.string().describe(
          "The link to the next page of resources.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addLanguageExtensions"],
          "addLanguageExtensions",
          args,
          true,
        ),
    },
    "removeLanguageExtensions": {
      description:
        "Remove a list of language extensions that can run within KQL queries.",
      arguments: z.object({
        "value": z.array(LanguageExtensionInput).describe(
          "The list of language extensions.",
        ).nullish(),
        "nextLink": z.string().describe(
          "The link to the next page of resources.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["removeLanguageExtensions"],
          "removeLanguageExtensions",
          args,
          true,
        ),
    },
    "checkNameAvailability": {
      description:
        "Checks that the principal assignment name is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Principal Assignment resource name.")
          .nullish(),
        "type": z.literal("Microsoft.Kusto/clusters/principalAssignments")
          .describe(
            "The type of resource, Microsoft.Kusto/clusters/principalAssignments.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          true,
        ),
    },
    "databasesCheckNameAvailability": {
      description:
        "Checks that the databases resource name is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Resource name.").nullish(),
        "type": z.enum([
          "Microsoft.Kusto/clusters/databases",
          "Microsoft.Kusto/clusters/attachedDatabaseConfigurations",
        ]).describe(
          "The type of resource, for instance Microsoft.Kusto/clusters/databases.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["databasesCheckNameAvailability"],
          "databasesCheckNameAvailability",
          args,
          true,
        ),
    },
    "attachedDatabaseConfigurationsCheckNameAvailability": {
      description:
        "Checks that the attached database configuration resource name is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Attached database resource name.")
          .nullish(),
        "type": z.literal(
          "Microsoft.Kusto/clusters/attachedDatabaseConfigurations",
        ).describe(
          "The type of resource, for instance Microsoft.Kusto/clusters/attachedDatabaseConfigurations.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["attachedDatabaseConfigurationsCheckNameAvailability"],
          "attachedDatabaseConfigurationsCheckNameAvailability",
          args,
          true,
        ),
    },
    "managedPrivateEndpointsCheckNameAvailability": {
      description:
        "Checks that the managed private endpoints resource name is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "Managed private endpoint resource name.",
        ).nullish(),
        "type": z.literal("Microsoft.Kusto/clusters/managedPrivateEndpoints")
          .describe(
            "The type of resource, for instance Microsoft.Kusto/clusters/managedPrivateEndpoints.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["managedPrivateEndpointsCheckNameAvailability"],
          "managedPrivateEndpointsCheckNameAvailability",
          args,
          true,
        ),
    },
    "sandboxCustomImagesCheckNameAvailability": {
      description:
        "Checks that the sandbox custom image resource name is valid and is not already in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Sandbox custom image resource name.")
          .nullish(),
        "type": z.literal("Microsoft.Kusto/clusters/sandboxCustomImages")
          .describe(
            "The type of resource, for instance Microsoft.Kusto/clusters/sandboxCustomImages.",
          ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["sandboxCustomImagesCheckNameAvailability"],
          "sandboxCustomImagesCheckNameAvailability",
          args,
          true,
        ),
    },
  },
};
