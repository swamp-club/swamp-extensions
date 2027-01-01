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

// Auto-generated extension model for @swamp/azure/appplatform/spring-app-deployment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/apps/deployments.
 *
 * Get a Deployment and its properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments",
    "lro": false,
    "query": [
      {
        "arg": "version",
        "wire": "version",
      },
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "disableRemoteDebugging": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}/disableRemoteDebugging",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
    ],
  },
  "enableRemoteDebugging": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}/enableRemoteDebugging",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "port",
        "wire": "port",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
    ],
  },
  "generateHeapDump": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}/generateHeapDump",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "appInstance",
        "wire": "appInstance",
      },
      {
        "arg": "filePath",
        "wire": "filePath",
      },
      {
        "arg": "duration",
        "wire": "duration",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
    ],
  },
  "generateThreadDump": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}/generateThreadDump",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "appInstance",
        "wire": "appInstance",
      },
      {
        "arg": "filePath",
        "wire": "filePath",
      },
      {
        "arg": "duration",
        "wire": "duration",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
    ],
  },
  "getLogFileUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}/getLogFileUrl",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "getRemoteDebuggingConfig": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}/getRemoteDebuggingConfig",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
  "startJFR": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}/startJFR",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "appInstance",
        "wire": "appInstance",
      },
      {
        "arg": "filePath",
        "wire": "filePath",
      },
      {
        "arg": "duration",
        "wire": "duration",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring/apps/deployments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/apps/{appName}/deployments/{deploymentName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "appName": "appName",
      "deploymentName": "name",
    },
    "knownApiVersions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-04-01",
      "2022-03-01-preview",
      "2022-01-01-preview",
      "2021-09-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2020-07-01",
    ],
    "fieldVersions": [
      [
        "properties.deploymentSettings.resourceRequests",
        "2022-04-01",
        null,
      ],
      [
        "properties.deploymentSettings.resourceRequests.cpu",
        "2022-04-01",
        null,
      ],
      [
        "properties.deploymentSettings.resourceRequests.memory",
        "2022-04-01",
        null,
      ],
      [
        "properties.deploymentSettings.apms",
        "2023-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.apms[].resourceId",
        "2023-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.addonConfigs",
        "2022-04-01",
        null,
      ],
      [
        "properties.deploymentSettings.livenessProbe",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.livenessProbe.probeAction",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.livenessProbe.probeAction.type",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.livenessProbe.disableProbe",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.livenessProbe.initialDelaySeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.livenessProbe.periodSeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.livenessProbe.timeoutSeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.livenessProbe.failureThreshold",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.livenessProbe.successThreshold",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.readinessProbe",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.readinessProbe.probeAction",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.readinessProbe.probeAction.type",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.readinessProbe.disableProbe",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.readinessProbe.initialDelaySeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.readinessProbe.periodSeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.readinessProbe.timeoutSeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.readinessProbe.failureThreshold",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.readinessProbe.successThreshold",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.startupProbe",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.startupProbe.probeAction",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.startupProbe.probeAction.type",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.startupProbe.disableProbe",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.startupProbe.initialDelaySeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.startupProbe.periodSeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.startupProbe.timeoutSeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.startupProbe.failureThreshold",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.startupProbe.successThreshold",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.terminationGracePeriodSeconds",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.scale",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.minReplicas",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.maxReplicas",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].name",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].azureQueue",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].azureQueue.queueName",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].azureQueue.queueLength",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].azureQueue.auth",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].azureQueue.auth[].secretRef",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].azureQueue.auth[].triggerParameter",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].custom",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].custom.type",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].custom.metadata",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].custom.auth",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].custom.auth[].secretRef",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].custom.auth[].triggerParameter",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].http",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].http.metadata",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].http.auth",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].http.auth[].secretRef",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].http.auth[].triggerParameter",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].tcp",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].tcp.metadata",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].tcp.auth",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].tcp.auth[].secretRef",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.scale.rules[].tcp.auth[].triggerParameter",
        "2023-01-01-preview",
        null,
      ],
      [
        "properties.deploymentSettings.containerProbeSettings",
        "2022-12-01",
        null,
      ],
      [
        "properties.deploymentSettings.containerProbeSettings.disableProbe",
        "2022-12-01",
        null,
      ],
      [
        "properties.active",
        "2022-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const UserSourceInfoInput = z.looseObject({
  "type": z.string().describe("Type of the source uploaded"),
  "version": z.string().describe("Version of the source").nullish(),
});

const ResourceRequestsInput = z.object({
  "cpu": z.string().describe(
    "Required CPU. 1 core can be represented by 1 or 1000m. This should be 500m or 1 for Basic tier, and {500m, 1, 2, 3, 4} for Standard tier.",
  ).nullish(),
  "memory": z.string().describe(
    "Required memory. 1 GB can be represented by 1Gi or 1024Mi. This should be {512Mi, 1Gi, 2Gi} for Basic tier, and {512Mi, 1Gi, 2Gi, ..., 8Gi} for Standard tier.",
  ).nullish(),
});

const ApmReferenceInput = z.object({
  "resourceId": z.string().describe("Resource Id of the APM"),
});

const ProbeActionInput = z.looseObject({
  "type": z.string().describe(
    "The type of the action to take to perform the health check. Known values: HTTPGetAction, TCPSocketAction, ExecAction.",
  ),
});

const ProbeInput = z.object({
  "probeAction": ProbeActionInput.describe("The action of the probe.")
    .nullish(),
  "disableProbe": z.boolean().describe(
    "Indicate whether the probe is disabled.",
  ),
  "initialDelaySeconds": z.number().int().describe(
    "Number of seconds after the App Instance has started before probes are initiated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes",
  ).nullish(),
  "periodSeconds": z.number().int().describe(
    "How often (in seconds) to perform the probe. Minimum value is 1.",
  ).nullish(),
  "timeoutSeconds": z.number().int().describe(
    "Number of seconds after which the probe times out. Minimum value is 1.",
  ).nullish(),
  "failureThreshold": z.number().int().describe(
    "Minimum consecutive failures for the probe to be considered failed after having succeeded. Minimum value is 1.",
  ).nullish(),
  "successThreshold": z.number().int().describe(
    "Minimum consecutive successes for the probe to be considered successful after having failed. Must be 1 for liveness and startup. Minimum value is 1.",
  ).nullish(),
});

const ScaleRuleAuthInput = z.object({
  "secretRef": z.string().describe(
    "Name of the Azure Spring Apps App Instance secret from which to pull the auth params.",
  ).nullish(),
  "triggerParameter": z.string().describe(
    "Trigger Parameter that uses the secret",
  ).nullish(),
});

const QueueScaleRuleInput = z.object({
  "queueName": z.string().describe("Queue name.").nullish(),
  "queueLength": z.number().int().describe("Queue length.").nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the queue scale rule.",
  ).nullish(),
});

const CustomScaleRuleInput = z.object({
  "type": z.string().describe(
    "Type of the custom scale rule\neg: azure-servicebus, redis etc.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe custom scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
});

const HttpScaleRuleInput = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe http scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
});

const TcpScaleRuleInput = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe tcp scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuthInput).describe(
    "Authentication secrets for the tcp scale rule.",
  ).nullish(),
});

const ScaleRuleInput = z.object({
  "name": z.string().describe("Scale Rule Name").nullish(),
  "azureQueue": QueueScaleRuleInput.describe("Azure Queue based scaling.")
    .nullish(),
  "custom": CustomScaleRuleInput.describe("Custom scale rule.").nullish(),
  "http": HttpScaleRuleInput.describe("HTTP requests based scaling.").nullish(),
  "tcp": TcpScaleRuleInput.describe("Tcp requests based scaling.").nullish(),
});

const ScaleInput = z.object({
  "minReplicas": z.number().int().describe(
    "Optional. Minimum number of container replicas.",
  ).nullish(),
  "maxReplicas": z.number().int().describe(
    "Optional. Maximum number of container replicas. Defaults to 10 if not set.",
  ).nullish(),
  "rules": z.array(ScaleRuleInput).describe("Scaling rules.").nullish(),
});

const ContainerProbeSettingsInput = z.object({
  "disableProbe": z.boolean().describe(
    "Indicates whether disable the liveness and readiness probe",
  ).nullish(),
});

const DeploymentSettingsInput = z.object({
  "resourceRequests": ResourceRequestsInput.describe(
    "The requested resource quantity for required CPU and Memory. It is recommended that using this field to represent the required CPU and Memory, the old field cpu and memoryInGB will be deprecated later.",
  ).nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable()).describe(
    "Collection of environment variables",
  ).nullish(),
  "apms": z.array(ApmReferenceInput).describe("Collection of ApmReferences")
    .nullish(),
  "addonConfigs": z.record(z.string(), z.unknown().nullable()).describe(
    "Collection of addons",
  ).nullish(),
  "livenessProbe": ProbeInput.describe(
    "Periodic probe of App Instance liveness. App Instance will be restarted if the probe fails. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes",
  ).nullish(),
  "readinessProbe": ProbeInput.describe(
    "Periodic probe of App Instance service readiness. App Instance will be removed from service endpoints if the probe fails. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes",
  ).nullish(),
  "startupProbe": ProbeInput.describe(
    "StartupProbe indicates that the App Instance has successfully initialized. If specified, no other probes are executed until this completes successfully. If this probe fails, the Pod will be restarted, just as if the livenessProbe failed. This can be used to provide different probe parameters at the beginning of a App Instance's lifecycle, when it might take a long time to load data or warm a cache, than during steady-state operation. This cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes",
  ).nullish(),
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Optional duration in seconds the App Instance needs to terminate gracefully. May be decreased in delete request. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). If this value is nil, the default grace period will be used instead. The grace period is the duration in seconds after the processes running in the App Instance are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. Defaults to 90 seconds.",
  ).nullish(),
  "scale": ScaleInput.describe(
    "Scaling properties for the Azure Spring Apps App Instance.",
  ).nullish(),
  "containerProbeSettings": ContainerProbeSettingsInput.describe(
    "Container liveness and readiness probe settings",
  ).nullish(),
});

const DeploymentResourcePropertiesInput = z.object({
  "source": UserSourceInfoInput.describe(
    "Uploaded source information of the deployment.",
  ).nullish(),
  "deploymentSettings": DeploymentSettingsInput.describe(
    "Deployment settings of the Deployment",
  ).nullish(),
  "active": z.boolean().describe("Indicates whether the Deployment is active")
    .nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("Name of the Sku").nullish(),
  "tier": z.string().describe("Tier of the Sku").nullish(),
  "capacity": z.number().int().describe(
    "Current capacity of the target resource",
  ).nullish(),
});

const UploadedUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("UploadedUserSourceInfo"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
});

const JarUploadedUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("Jar"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
  "jvmOptions": z.string().nullish(),
});

const WarUploadedUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("War"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
  "jvmOptions": z.string().nullish(),
  "serverVersion": z.string().nullish(),
});

const SourceUploadedUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("Source"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "artifactSelector": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
});

const NetCoreZipUploadedUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("NetCoreZip"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "netCoreMainEntryPath": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
});

const BuildResultUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("BuildResult"),
  "version": z.string().nullish(),
  "buildResultId": z.string().nullish(),
});

const ImageRegistryCredentialCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const CustomContainerCreate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "containerImage": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "args": z.array(z.string()).nullish(),
  "imageRegistryCredential": ImageRegistryCredentialCreate.nullish(),
  "languageFramework": z.string().nullish(),
});

const CustomContainerUserSourceInfoCreate: z.ZodType = z.looseObject({
  "type": z.literal("Container"),
  "version": z.string().nullish(),
  "customContainer": CustomContainerCreate.nullish(),
});

const UserSourceInfoCreate: z.ZodType = z.union([
  UploadedUserSourceInfoCreate,
  JarUploadedUserSourceInfoCreate,
  WarUploadedUserSourceInfoCreate,
  SourceUploadedUserSourceInfoCreate,
  NetCoreZipUploadedUserSourceInfoCreate,
  BuildResultUserSourceInfoCreate,
  CustomContainerUserSourceInfoCreate,
  z.object({
    "type": z.string().nullish(),
    "version": z.string().nullish(),
  }),
]);

const ResourceRequestsCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
});

const ApmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const HTTPGetActionCreate: z.ZodType = z.looseObject({
  "type": z.literal("HTTPGetAction"),
  "path": z.string().nullish(),
  "scheme": z.string().nullish(),
});

const ExecActionCreate: z.ZodType = z.looseObject({
  "type": z.literal("ExecAction"),
  "command": z.array(z.string()).nullish(),
});

const TCPSocketActionCreate: z.ZodType = z.looseObject({
  "type": z.literal("TCPSocketAction"),
});

const ProbeActionCreate: z.ZodType = z.union([
  HTTPGetActionCreate,
  ExecActionCreate,
  TCPSocketActionCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const ProbeCreate: z.ZodType = z.object({
  "probeAction": ProbeActionCreate.nullish(),
  "disableProbe": z.boolean().nullish(),
  "initialDelaySeconds": z.number().int().nullish(),
  "periodSeconds": z.number().int().nullish(),
  "timeoutSeconds": z.number().int().nullish(),
  "failureThreshold": z.number().int().nullish(),
  "successThreshold": z.number().int().nullish(),
});

const ScaleRuleAuthCreate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
  "triggerParameter": z.string().nullish(),
});

const QueueScaleRuleCreate: z.ZodType = z.object({
  "queueName": z.string().nullish(),
  "queueLength": z.number().int().nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
});

const CustomScaleRuleCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
});

const HttpScaleRuleCreate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
});

const TcpScaleRuleCreate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthCreate).nullish(),
});

const ScaleRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "azureQueue": QueueScaleRuleCreate.nullish(),
  "custom": CustomScaleRuleCreate.nullish(),
  "http": HttpScaleRuleCreate.nullish(),
  "tcp": TcpScaleRuleCreate.nullish(),
});

const ScaleCreate: z.ZodType = z.object({
  "minReplicas": z.number().int().nullish(),
  "maxReplicas": z.number().int().nullish(),
  "rules": z.array(ScaleRuleCreate).nullish(),
});

const ContainerProbeSettingsCreate: z.ZodType = z.object({
  "disableProbe": z.boolean().nullish(),
});

const DeploymentSettingsCreate: z.ZodType = z.object({
  "resourceRequests": ResourceRequestsCreate.nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable()).nullish(),
  "apms": z.array(ApmReferenceCreate).nullish(),
  "addonConfigs": z.record(z.string(), z.unknown().nullable()).nullish(),
  "livenessProbe": ProbeCreate.nullish(),
  "readinessProbe": ProbeCreate.nullish(),
  "startupProbe": ProbeCreate.nullish(),
  "terminationGracePeriodSeconds": z.number().int().nullish(),
  "scale": ScaleCreate.nullish(),
  "containerProbeSettings": ContainerProbeSettingsCreate.nullish(),
});

const DeploymentResourcePropertiesCreate: z.ZodType = z.object({
  "source": UserSourceInfoCreate.nullish(),
  "deploymentSettings": DeploymentSettingsCreate.nullish(),
  "active": z.boolean().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UploadedUserSourceInfoUpdate: z.ZodType = z.looseObject({
  "type": z.literal("UploadedUserSourceInfo"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
});

const JarUploadedUserSourceInfoUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Jar"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
  "jvmOptions": z.string().nullish(),
});

const WarUploadedUserSourceInfoUpdate: z.ZodType = z.looseObject({
  "type": z.literal("War"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
  "jvmOptions": z.string().nullish(),
  "serverVersion": z.string().nullish(),
});

const SourceUploadedUserSourceInfoUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Source"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "artifactSelector": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
});

const NetCoreZipUploadedUserSourceInfoUpdate: z.ZodType = z.looseObject({
  "type": z.literal("NetCoreZip"),
  "version": z.string().nullish(),
  "relativePath": z.string().nullish(),
  "netCoreMainEntryPath": z.string().nullish(),
  "runtimeVersion": z.string().nullish(),
});

const BuildResultUserSourceInfoUpdate: z.ZodType = z.looseObject({
  "type": z.literal("BuildResult"),
  "version": z.string().nullish(),
  "buildResultId": z.string().nullish(),
});

const ImageRegistryCredentialUpdate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const CustomContainerUpdate: z.ZodType = z.object({
  "server": z.string().nullish(),
  "containerImage": z.string().nullish(),
  "command": z.array(z.string()).nullish(),
  "args": z.array(z.string()).nullish(),
  "imageRegistryCredential": ImageRegistryCredentialUpdate.nullish(),
  "languageFramework": z.string().nullish(),
});

const CustomContainerUserSourceInfoUpdate: z.ZodType = z.looseObject({
  "type": z.literal("Container"),
  "version": z.string().nullish(),
  "customContainer": CustomContainerUpdate.nullish(),
});

const UserSourceInfoUpdate: z.ZodType = z.union([
  UploadedUserSourceInfoUpdate,
  JarUploadedUserSourceInfoUpdate,
  WarUploadedUserSourceInfoUpdate,
  SourceUploadedUserSourceInfoUpdate,
  NetCoreZipUploadedUserSourceInfoUpdate,
  BuildResultUserSourceInfoUpdate,
  CustomContainerUserSourceInfoUpdate,
  z.object({
    "type": z.string().nullish(),
    "version": z.string().nullish(),
  }),
]);

const ResourceRequestsUpdate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
});

const ApmReferenceUpdate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const HTTPGetActionUpdate: z.ZodType = z.looseObject({
  "type": z.literal("HTTPGetAction"),
  "path": z.string().nullish(),
  "scheme": z.string().nullish(),
});

const ExecActionUpdate: z.ZodType = z.looseObject({
  "type": z.literal("ExecAction"),
  "command": z.array(z.string()).nullish(),
});

const TCPSocketActionUpdate: z.ZodType = z.looseObject({
  "type": z.literal("TCPSocketAction"),
});

const ProbeActionUpdate: z.ZodType = z.union([
  HTTPGetActionUpdate,
  ExecActionUpdate,
  TCPSocketActionUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const ProbeUpdate: z.ZodType = z.object({
  "probeAction": ProbeActionUpdate.nullish(),
  "disableProbe": z.boolean().nullish(),
  "initialDelaySeconds": z.number().int().nullish(),
  "periodSeconds": z.number().int().nullish(),
  "timeoutSeconds": z.number().int().nullish(),
  "failureThreshold": z.number().int().nullish(),
  "successThreshold": z.number().int().nullish(),
});

const ScaleRuleAuthUpdate: z.ZodType = z.object({
  "secretRef": z.string().nullish(),
  "triggerParameter": z.string().nullish(),
});

const QueueScaleRuleUpdate: z.ZodType = z.object({
  "queueName": z.string().nullish(),
  "queueLength": z.number().int().nullish(),
  "auth": z.array(ScaleRuleAuthUpdate).nullish(),
});

const CustomScaleRuleUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthUpdate).nullish(),
});

const HttpScaleRuleUpdate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthUpdate).nullish(),
});

const TcpScaleRuleUpdate: z.ZodType = z.object({
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "auth": z.array(ScaleRuleAuthUpdate).nullish(),
});

const ScaleRuleUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "azureQueue": QueueScaleRuleUpdate.nullish(),
  "custom": CustomScaleRuleUpdate.nullish(),
  "http": HttpScaleRuleUpdate.nullish(),
  "tcp": TcpScaleRuleUpdate.nullish(),
});

const ScaleUpdate: z.ZodType = z.object({
  "minReplicas": z.number().int().nullish(),
  "maxReplicas": z.number().int().nullish(),
  "rules": z.array(ScaleRuleUpdate).nullish(),
});

const ContainerProbeSettingsUpdate: z.ZodType = z.object({
  "disableProbe": z.boolean().nullish(),
});

const DeploymentSettingsUpdate: z.ZodType = z.object({
  "resourceRequests": ResourceRequestsUpdate.nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable()).nullish(),
  "apms": z.array(ApmReferenceUpdate).nullish(),
  "addonConfigs": z.record(z.string(), z.unknown().nullable()).nullish(),
  "livenessProbe": ProbeUpdate.nullish(),
  "readinessProbe": ProbeUpdate.nullish(),
  "startupProbe": ProbeUpdate.nullish(),
  "terminationGracePeriodSeconds": z.number().int().nullish(),
  "scale": ScaleUpdate.nullish(),
  "containerProbeSettings": ContainerProbeSettingsUpdate.nullish(),
});

const DeploymentResourcePropertiesUpdate: z.ZodType = z.object({
  "source": UserSourceInfoUpdate.nullish(),
  "deploymentSettings": DeploymentSettingsUpdate.nullish(),
  "active": z.boolean().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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
    "The timestamp of resource modification (UTC).",
  ).nullish(),
});

const UserSourceInfo = z.looseObject({
  "type": z.string().describe("Type of the source uploaded").nullish(),
  "version": z.string().describe("Version of the source").nullish(),
});

const ResourceRequests = z.looseObject({
  "cpu": z.string().describe(
    "Required CPU. 1 core can be represented by 1 or 1000m. This should be 500m or 1 for Basic tier, and {500m, 1, 2, 3, 4} for Standard tier.",
  ).nullish(),
  "memory": z.string().describe(
    "Required memory. 1 GB can be represented by 1Gi or 1024Mi. This should be {512Mi, 1Gi, 2Gi} for Basic tier, and {512Mi, 1Gi, 2Gi, ..., 8Gi} for Standard tier.",
  ).nullish(),
});

const ApmReference = z.looseObject({
  "resourceId": z.string().describe("Resource Id of the APM").nullish(),
});

const ProbeAction = z.looseObject({
  "type": z.string().describe(
    "The type of the action to take to perform the health check.",
  ).nullish(),
});

const Probe = z.looseObject({
  "probeAction": ProbeAction.describe("The action of the probe.").nullish(),
  "disableProbe": z.boolean().describe(
    "Indicate whether the probe is disabled.",
  ).nullish(),
  "initialDelaySeconds": z.number().int().describe(
    "Number of seconds after the App Instance has started before probes are initiated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes",
  ).nullish(),
  "periodSeconds": z.number().int().describe(
    "How often (in seconds) to perform the probe. Minimum value is 1.",
  ).nullish(),
  "timeoutSeconds": z.number().int().describe(
    "Number of seconds after which the probe times out. Minimum value is 1.",
  ).nullish(),
  "failureThreshold": z.number().int().describe(
    "Minimum consecutive failures for the probe to be considered failed after having succeeded. Minimum value is 1.",
  ).nullish(),
  "successThreshold": z.number().int().describe(
    "Minimum consecutive successes for the probe to be considered successful after having failed. Must be 1 for liveness and startup. Minimum value is 1.",
  ).nullish(),
});

const ScaleRuleAuth = z.looseObject({
  "secretRef": z.string().describe(
    "Name of the Azure Spring Apps App Instance secret from which to pull the auth params.",
  ).nullish(),
  "triggerParameter": z.string().describe(
    "Trigger Parameter that uses the secret",
  ).nullish(),
});

const QueueScaleRule = z.looseObject({
  "queueName": z.string().describe("Queue name.").nullish(),
  "queueLength": z.number().int().describe("Queue length.").nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the queue scale rule.",
  ).nullish(),
});

const CustomScaleRule = z.looseObject({
  "type": z.string().describe(
    "Type of the custom scale rule\neg: azure-servicebus, redis etc.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe custom scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
});

const HttpScaleRule = z.looseObject({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe http scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the custom scale rule.",
  ).nullish(),
});

const TcpScaleRule = z.looseObject({
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Metadata properties to describe tcp scale rule.",
  ).nullish(),
  "auth": z.array(ScaleRuleAuth).describe(
    "Authentication secrets for the tcp scale rule.",
  ).nullish(),
});

const ScaleRule = z.looseObject({
  "name": z.string().describe("Scale Rule Name").nullish(),
  "azureQueue": QueueScaleRule.describe("Azure Queue based scaling.").nullish(),
  "custom": CustomScaleRule.describe("Custom scale rule.").nullish(),
  "http": HttpScaleRule.describe("HTTP requests based scaling.").nullish(),
  "tcp": TcpScaleRule.describe("Tcp requests based scaling.").nullish(),
});

const Scale = z.looseObject({
  "minReplicas": z.number().int().describe(
    "Optional. Minimum number of container replicas.",
  ).nullish(),
  "maxReplicas": z.number().int().describe(
    "Optional. Maximum number of container replicas. Defaults to 10 if not set.",
  ).nullish(),
  "rules": z.array(ScaleRule).describe("Scaling rules.").nullish(),
});

const ContainerProbeSettings = z.looseObject({
  "disableProbe": z.boolean().describe(
    "Indicates whether disable the liveness and readiness probe",
  ).nullish(),
});

const DeploymentSettings = z.looseObject({
  "resourceRequests": ResourceRequests.describe(
    "The requested resource quantity for required CPU and Memory. It is recommended that using this field to represent the required CPU and Memory, the old field cpu and memoryInGB will be deprecated later.",
  ).nullish(),
  "environmentVariables": z.record(z.string(), z.string().nullable()).describe(
    "Collection of environment variables",
  ).nullish(),
  "apms": z.array(ApmReference).describe("Collection of ApmReferences")
    .nullish(),
  "addonConfigs": z.record(z.string(), z.unknown().nullable()).describe(
    "Collection of addons",
  ).nullish(),
  "livenessProbe": Probe.describe(
    "Periodic probe of App Instance liveness. App Instance will be restarted if the probe fails. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes",
  ).nullish(),
  "readinessProbe": Probe.describe(
    "Periodic probe of App Instance service readiness. App Instance will be removed from service endpoints if the probe fails. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes",
  ).nullish(),
  "startupProbe": Probe.describe(
    "StartupProbe indicates that the App Instance has successfully initialized. If specified, no other probes are executed until this completes successfully. If this probe fails, the Pod will be restarted, just as if the livenessProbe failed. This can be used to provide different probe parameters at the beginning of a App Instance's lifecycle, when it might take a long time to load data or warm a cache, than during steady-state operation. This cannot be updated. More info: https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle#container-probes",
  ).nullish(),
  "terminationGracePeriodSeconds": z.number().int().describe(
    "Optional duration in seconds the App Instance needs to terminate gracefully. May be decreased in delete request. Value must be non-negative integer. The value zero indicates stop immediately via the kill signal (no opportunity to shut down). If this value is nil, the default grace period will be used instead. The grace period is the duration in seconds after the processes running in the App Instance are sent a termination signal and the time when the processes are forcibly halted with a kill signal. Set this value longer than the expected cleanup time for your process. Defaults to 90 seconds.",
  ).nullish(),
  "scale": Scale.describe(
    "Scaling properties for the Azure Spring Apps App Instance.",
  ).nullish(),
  "containerProbeSettings": ContainerProbeSettings.describe(
    "Container liveness and readiness probe settings",
  ).nullish(),
});

const DeploymentInstance = z.looseObject({
  "name": z.string().describe("Name of the deployment instance").nullish(),
  "status": z.string().describe("Status of the deployment instance").nullish(),
  "reason": z.string().describe("Failed reason of the deployment instance")
    .nullish(),
  "discoveryStatus": z.string().describe(
    "Discovery status of the deployment instance",
  ).nullish(),
  "startTime": z.string().describe("Start time of the deployment instance")
    .nullish(),
  "zone": z.string().describe(
    "Availability zone information of the deployment instance",
  ).nullish(),
});

const DeploymentResourceProperties = z.looseObject({
  "source": UserSourceInfo.describe(
    "Uploaded source information of the deployment.",
  ).nullish(),
  "deploymentSettings": DeploymentSettings.describe(
    "Deployment settings of the Deployment",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Deployment",
  ).nullish(),
  "status": z.string().describe("Status of the Deployment").nullish(),
  "active": z.boolean().describe("Indicates whether the Deployment is active")
    .nullish(),
  "instances": z.array(DeploymentInstance).describe(
    "Collection of instances belong to the Deployment",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the Sku").nullish(),
  "tier": z.string().describe("Tier of the Sku").nullish(),
  "capacity": z.number().int().describe(
    "Current capacity of the target resource",
  ).nullish(),
});

const DeploymentResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": DeploymentResourceProperties.describe(
    "Properties of the Deployment resource",
  ).nullish(),
  "sku": Sku.describe("Sku of the Deployment resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DeploymentResourcePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DeploymentResourcePropertiesUpdate.nullish(),
  "sku": SkuUpdate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "appName": z.string().describe("Path parameter appName.").optional(),
  "name": z.string().describe(
    "Name of the spring-app-deployment (path parameter deploymentName).",
  ).optional(),
  "properties": DeploymentResourcePropertiesInput.describe(
    "Properties of the Deployment resource",
  ).nullish(),
  "sku": SkuInput.describe("Sku of the Deployment resource").nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/apps/deployments. Registered at `@swamp/azure/appplatform/spring-app-deployment`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-app-deployment",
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
      description:
        "Microsoft.AppPlatform/Spring/apps/deployments as last read from Azure",
      schema: DeploymentResource,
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
        "A spring-app-deployment found by list, named from its ARM ID",
      schema: DeploymentResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the spring-app-deployment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Deployment and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-app-deployment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Operation to update an exiting Deployment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Operation to delete a Deployment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-app-deployment resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "version": z.array(z.string()).describe(
          "Version of the deployments to be listed",
        ).optional(),
        "$expand": z.string().describe(
          "The expand expression to apply on the operation.",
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
    "disableRemoteDebugging": {
      description: "Disable remote debugging.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableRemoteDebugging"],
          "disableRemoteDebugging",
          args,
          true,
        ),
    },
    "enableRemoteDebugging": {
      description: "Enable remote debugging.",
      arguments: z.object({
        "port": z.number().int().describe("Application debugging port.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["enableRemoteDebugging"],
          "enableRemoteDebugging",
          args,
          true,
        ),
    },
    "generateHeapDump": {
      description: "Generate Heap Dump",
      arguments: z.object({
        "appInstance": z.string().describe("App instance name").nullish(),
        "filePath": z.string().describe(
          "Your target file path in your own BYOS",
        ).nullish(),
        "duration": z.string().describe(
          "Duration of your JFR. 1 min can be represented by 1m or 60s.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateHeapDump"],
          "generateHeapDump",
          args,
          true,
        ),
    },
    "generateThreadDump": {
      description: "Generate Thread Dump",
      arguments: z.object({
        "appInstance": z.string().describe("App instance name").nullish(),
        "filePath": z.string().describe(
          "Your target file path in your own BYOS",
        ).nullish(),
        "duration": z.string().describe(
          "Duration of your JFR. 1 min can be represented by 1m or 60s.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateThreadDump"],
          "generateThreadDump",
          args,
          true,
        ),
    },
    "getLogFileUrl": {
      description: "Get deployment log file URL",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getLogFileUrl"],
          "getLogFileUrl",
          args,
          false,
        ),
    },
    "getRemoteDebuggingConfig": {
      description: "Get remote debugging config.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getRemoteDebuggingConfig"],
          "getRemoteDebuggingConfig",
          args,
          false,
        ),
    },
    "restart": {
      description: "Restart the deployment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "start": {
      description: "Start the deployment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "startJFR": {
      description: "Start JFR",
      arguments: z.object({
        "appInstance": z.string().describe("App instance name").nullish(),
        "filePath": z.string().describe(
          "Your target file path in your own BYOS",
        ).nullish(),
        "duration": z.string().describe(
          "Duration of your JFR. 1 min can be represented by 1m or 60s.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["startJFR"], "startJFR", args, true),
    },
    "stop": {
      description: "Stop the deployment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
  },
};
