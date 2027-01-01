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

// Auto-generated extension model for @swamp/azure/web/hosting-environment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/hostingEnvironments.
 *
 * App Service Environment ARM resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}",
    "lro": true,
    "query": [
      {
        "arg": "forceDelete",
        "wire": "forceDelete",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/hostingEnvironments",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "listCapacities": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/capacities/compute",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "changeVnet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/changeVirtualNetwork",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "subnet",
        "wire": "subnet",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
    ],
  },
  "listDiagnostics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/diagnostics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "getDiagnosticsItem": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/diagnostics/{diagnosticsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
    "pathArgs": {
      "diagnosticsName": "diagnosticsName",
    },
  },
  "getInboundNetworkDependenciesEndpoints": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/inboundNetworkDependenciesEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
    ],
  },
  "testUpgradeAvailableNotification": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/testUpgradeAvailableNotification",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
    ],
  },
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
    ],
  },
  "listOperations": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/operations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "getOutboundNetworkDependenciesEndpoints": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/outboundNetworkDependenciesEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
    ],
  },
  "getPrivateLinkResources": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/privateLinkResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
    ],
  },
  "reboot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/reboot",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "resume": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/resume",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "listAppServicePlans": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/serverfarms",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "listWebApps": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/sites",
    "lro": false,
    "query": [
      {
        "arg": "propertiesToInclude",
        "wire": "propertiesToInclude",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "suspend": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/suspend",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "listUsages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/usages",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "listHistoryForHostingEnvironment": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendationHistory",
    "lro": false,
    "query": [
      {
        "arg": "expiredOnly",
        "wire": "expiredOnly",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
    ],
  },
  "listRecommendedRulesForHostingEnvironment": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendations",
    "lro": false,
    "query": [
      {
        "arg": "featured",
        "wire": "featured",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
    ],
  },
  "disableAllForHostingEnvironment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendations/disable",
    "lro": false,
    "query": [
      {
        "arg": "environmentName",
        "wire": "environmentName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
    ],
  },
  "resetAllFiltersForHostingEnvironment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/recommendations/reset",
    "lro": false,
    "query": [
      {
        "arg": "environmentName",
        "wire": "environmentName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
    ],
  },
  "listMetricDefinitions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/metricdefinitions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "listMetrics": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/metrics",
    "lro": false,
    "query": [
      {
        "arg": "details",
        "wire": "details",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
  "getHostingEnvironmentWebHostingPlans": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/webhostingplans",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "hostingEnvironments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
    "fieldVersions": [
      [
        "properties.frontEndScaleFactor",
        "2016-09-01",
        null,
      ],
      [
        "properties.userWhitelistedIpRanges",
        "2016-09-01",
        null,
      ],
      [
        "properties.upgradePreference",
        "2022-03-01",
        null,
      ],
      [
        "properties.dedicatedHostCount",
        "2021-02-01",
        null,
      ],
      [
        "properties.zoneRedundant",
        "2021-02-01",
        null,
      ],
      [
        "properties.customDnsSuffixConfiguration",
        "2022-03-01",
        null,
      ],
      [
        "properties.customDnsSuffixConfiguration.name",
        "2025-03-01",
        null,
      ],
      [
        "properties.customDnsSuffixConfiguration.properties",
        "2022-03-01",
        null,
      ],
      [
        "properties.customDnsSuffixConfiguration.properties.dnsSuffix",
        "2022-03-01",
        null,
      ],
      [
        "properties.customDnsSuffixConfiguration.properties.certificateUrl",
        "2022-03-01",
        null,
      ],
      [
        "properties.customDnsSuffixConfiguration.properties.keyVaultReferenceIdentity",
        "2022-03-01",
        null,
      ],
      [
        "properties.customDnsSuffixConfiguration.kind",
        "2022-03-01",
        null,
      ],
      [
        "properties.networkingConfiguration",
        "2022-03-01",
        null,
      ],
      [
        "properties.networkingConfiguration.name",
        "2025-03-01",
        null,
      ],
      [
        "properties.networkingConfiguration.properties",
        "2022-03-01",
        null,
      ],
      [
        "properties.networkingConfiguration.properties.allowNewPrivateEndpointConnections",
        "2022-03-01",
        null,
      ],
      [
        "properties.networkingConfiguration.properties.ftpEnabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.networkingConfiguration.properties.remoteDebugEnabled",
        "2022-03-01",
        null,
      ],
      [
        "properties.networkingConfiguration.properties.inboundIpAddressOverride",
        "2022-03-01",
        null,
      ],
      [
        "properties.networkingConfiguration.kind",
        "2022-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualNetworkProfileInput = z.object({
  "id": z.string().describe("Resource id of the Virtual Network."),
  "subnet": z.string().describe("Subnet within the Virtual Network.").nullish(),
});

const NameValuePairInput = z.object({
  "name": z.string().describe("Pair name.").nullish(),
  "value": z.string().describe("Pair value.").nullish(),
});

const CustomDnsSuffixConfigurationPropertiesInput = z.object({
  "dnsSuffix": z.string().describe(
    "The default custom domain suffix to use for all sites deployed on the ASE.",
  ).nullish(),
  "certificateUrl": z.string().describe(
    "The URL referencing the Azure Key Vault certificate secret that should be used as the default SSL/TLS certificate for sites with the custom domain suffix.",
  ).nullish(),
  "keyVaultReferenceIdentity": z.string().describe(
    "The user-assigned identity to use for resolving the key vault certificate reference. If not specified, the system-assigned ASE identity will be used if available.",
  ).nullish(),
});

const CustomDnsSuffixConfigurationInput = z.object({
  "name": z.string().nullish(),
  "properties": CustomDnsSuffixConfigurationPropertiesInput.describe(
    "CustomDnsSuffixConfiguration resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const AseV3NetworkingConfigurationPropertiesInput = z.object({
  "allowNewPrivateEndpointConnections": z.boolean().describe(
    "Property to enable and disable new private endpoint connection creation on ASE",
  ).nullish(),
  "ftpEnabled": z.boolean().describe(
    "Property to enable and disable FTP on ASEV3",
  ).nullish(),
  "remoteDebugEnabled": z.boolean().describe(
    "Property to enable and disable Remote Debug on ASEV3",
  ).nullish(),
  "inboundIpAddressOverride": z.string().describe(
    "Customer provided Inbound IP Address. Only able to be set on Ase create.",
  ).nullish(),
});

const AseV3NetworkingConfigurationInput = z.object({
  "name": z.string().nullish(),
  "properties": AseV3NetworkingConfigurationPropertiesInput.describe(
    "AseV3NetworkingConfiguration resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const AppServiceEnvironmentInput = z.object({
  "virtualNetwork": VirtualNetworkProfileInput.describe(
    "Description of the Virtual Network.",
  ),
  "internalLoadBalancingMode": z.string().describe(
    "Specifies which endpoints to serve internally in the Virtual Network for the App Service Environment. Known values: None, Web, Publishing, Web, Publishing.",
  ).nullish(),
  "multiSize": z.string().describe('Front-end VM size, e.g. "Medium", "Large".')
    .nullish(),
  "ipsslAddressCount": z.number().int().describe(
    "Number of IP SSL addresses reserved for the App Service Environment.",
  ).nullish(),
  "dnsSuffix": z.string().describe("DNS suffix of the App Service Environment.")
    .nullish(),
  "frontEndScaleFactor": z.number().int().describe(
    "Scale factor for front-ends.",
  ).nullish(),
  "clusterSettings": z.array(NameValuePairInput).describe(
    "Custom settings for changing the behavior of the App Service Environment.",
  ).nullish(),
  "userWhitelistedIpRanges": z.array(z.string()).describe(
    "User added ip ranges to whitelist on ASE db",
  ).nullish(),
  "upgradePreference": z.string().describe(
    "Upgrade Preference Known values: None, Early, Late, Manual.",
  ).nullish(),
  "dedicatedHostCount": z.number().int().describe("Dedicated Host Count")
    .nullish(),
  "zoneRedundant": z.boolean().describe(
    "Whether or not this App Service Environment is zone-redundant.",
  ).nullish(),
  "customDnsSuffixConfiguration": CustomDnsSuffixConfigurationInput.describe(
    "Full view of the custom domain suffix configuration for ASEv3.",
  ).nullish(),
  "networkingConfiguration": AseV3NetworkingConfigurationInput.describe(
    "Full view of networking configuration for an ASE.",
  ).nullish(),
});

const VirtualNetworkProfileCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "subnet": z.string().nullish(),
});

const NameValuePairCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const CustomDnsSuffixConfigurationPropertiesCreate: z.ZodType = z.object({
  "dnsSuffix": z.string().nullish(),
  "certificateUrl": z.string().nullish(),
  "keyVaultReferenceIdentity": z.string().nullish(),
});

const CustomDnsSuffixConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": CustomDnsSuffixConfigurationPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
});

const AseV3NetworkingConfigurationPropertiesCreate: z.ZodType = z.object({
  "allowNewPrivateEndpointConnections": z.boolean().nullish(),
  "ftpEnabled": z.boolean().nullish(),
  "remoteDebugEnabled": z.boolean().nullish(),
  "inboundIpAddressOverride": z.string().nullish(),
});

const AseV3NetworkingConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": AseV3NetworkingConfigurationPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
});

const AppServiceEnvironmentCreate: z.ZodType = z.object({
  "virtualNetwork": VirtualNetworkProfileCreate.nullish(),
  "internalLoadBalancingMode": z.string().nullish(),
  "multiSize": z.string().nullish(),
  "ipsslAddressCount": z.number().int().nullish(),
  "dnsSuffix": z.string().nullish(),
  "frontEndScaleFactor": z.number().int().nullish(),
  "clusterSettings": z.array(NameValuePairCreate).nullish(),
  "userWhitelistedIpRanges": z.array(z.string()).nullish(),
  "upgradePreference": z.string().nullish(),
  "dedicatedHostCount": z.number().int().nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "customDnsSuffixConfiguration": CustomDnsSuffixConfigurationCreate.nullish(),
  "networkingConfiguration": AseV3NetworkingConfigurationCreate.nullish(),
});

const VirtualNetworkProfileUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "subnet": z.string().nullish(),
});

const NameValuePairUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const CustomDnsSuffixConfigurationPropertiesUpdate: z.ZodType = z.object({
  "dnsSuffix": z.string().nullish(),
  "certificateUrl": z.string().nullish(),
  "keyVaultReferenceIdentity": z.string().nullish(),
});

const CustomDnsSuffixConfigurationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": CustomDnsSuffixConfigurationPropertiesUpdate.nullish(),
  "kind": z.string().nullish(),
});

const AseV3NetworkingConfigurationPropertiesUpdate: z.ZodType = z.object({
  "allowNewPrivateEndpointConnections": z.boolean().nullish(),
  "ftpEnabled": z.boolean().nullish(),
  "remoteDebugEnabled": z.boolean().nullish(),
  "inboundIpAddressOverride": z.string().nullish(),
});

const AseV3NetworkingConfigurationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": AseV3NetworkingConfigurationPropertiesUpdate.nullish(),
  "kind": z.string().nullish(),
});

const AppServiceEnvironmentUpdate: z.ZodType = z.object({
  "virtualNetwork": VirtualNetworkProfileUpdate.nullish(),
  "internalLoadBalancingMode": z.string().nullish(),
  "multiSize": z.string().nullish(),
  "ipsslAddressCount": z.number().int().nullish(),
  "dnsSuffix": z.string().nullish(),
  "frontEndScaleFactor": z.number().int().nullish(),
  "clusterSettings": z.array(NameValuePairUpdate).nullish(),
  "userWhitelistedIpRanges": z.array(z.string()).nullish(),
  "upgradePreference": z.string().nullish(),
  "dedicatedHostCount": z.number().int().nullish(),
  "zoneRedundant": z.boolean().nullish(),
  "customDnsSuffixConfiguration": CustomDnsSuffixConfigurationUpdate.nullish(),
  "networkingConfiguration": AseV3NetworkingConfigurationUpdate.nullish(),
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

const VirtualNetworkProfile = z.looseObject({
  "id": z.string().describe("Resource id of the Virtual Network.").nullish(),
  "name": z.string().describe("Name of the Virtual Network (read-only).")
    .nullish(),
  "type": z.string().describe(
    "Resource type of the Virtual Network (read-only).",
  ).nullish(),
  "subnet": z.string().describe("Subnet within the Virtual Network.").nullish(),
});

const NameValuePair = z.looseObject({
  "name": z.string().describe("Pair name.").nullish(),
  "value": z.string().describe("Pair value.").nullish(),
});

const CustomDnsSuffixConfigurationProperties = z.looseObject({
  "provisioningState": z.string().nullish(),
  "provisioningDetails": z.string().nullish(),
  "dnsSuffix": z.string().describe(
    "The default custom domain suffix to use for all sites deployed on the ASE.",
  ).nullish(),
  "certificateUrl": z.string().describe(
    "The URL referencing the Azure Key Vault certificate secret that should be used as the default SSL/TLS certificate for sites with the custom domain suffix.",
  ).nullish(),
  "keyVaultReferenceIdentity": z.string().describe(
    "The user-assigned identity to use for resolving the key vault certificate reference. If not specified, the system-assigned ASE identity will be used if available.",
  ).nullish(),
});

const CustomDnsSuffixConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": CustomDnsSuffixConfigurationProperties.describe(
    "CustomDnsSuffixConfiguration resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const AseV3NetworkingConfigurationProperties = z.looseObject({
  "windowsOutboundIpAddresses": z.array(z.string()).nullish(),
  "linuxOutboundIpAddresses": z.array(z.string()).nullish(),
  "externalInboundIpAddresses": z.array(z.string()).nullish(),
  "internalInboundIpAddresses": z.array(z.string()).nullish(),
  "allowNewPrivateEndpointConnections": z.boolean().describe(
    "Property to enable and disable new private endpoint connection creation on ASE",
  ).nullish(),
  "ftpEnabled": z.boolean().describe(
    "Property to enable and disable FTP on ASEV3",
  ).nullish(),
  "remoteDebugEnabled": z.boolean().describe(
    "Property to enable and disable Remote Debug on ASEV3",
  ).nullish(),
  "inboundIpAddressOverride": z.string().describe(
    "Customer provided Inbound IP Address. Only able to be set on Ase create.",
  ).nullish(),
});

const AseV3NetworkingConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AseV3NetworkingConfigurationProperties.describe(
    "AseV3NetworkingConfiguration resource specific properties",
  ).nullish(),
  "kind": z.string().describe("Kind of resource.").nullish(),
});

const AppServiceEnvironment = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the App Service Environment.",
  ).nullish(),
  "status": z.string().describe(
    "Current status of the App Service Environment.",
  ).nullish(),
  "virtualNetwork": VirtualNetworkProfile.describe(
    "Description of the Virtual Network.",
  ).nullish(),
  "internalLoadBalancingMode": z.string().describe(
    "Specifies which endpoints to serve internally in the Virtual Network for the App Service Environment.",
  ).nullish(),
  "multiSize": z.string().describe('Front-end VM size, e.g. "Medium", "Large".')
    .nullish(),
  "multiRoleCount": z.number().int().describe("Number of front-end instances.")
    .nullish(),
  "ipsslAddressCount": z.number().int().describe(
    "Number of IP SSL addresses reserved for the App Service Environment.",
  ).nullish(),
  "dnsSuffix": z.string().describe("DNS suffix of the App Service Environment.")
    .nullish(),
  "maximumNumberOfMachines": z.number().int().describe(
    "Maximum number of VMs in the App Service Environment.",
  ).nullish(),
  "frontEndScaleFactor": z.number().int().describe(
    "Scale factor for front-ends.",
  ).nullish(),
  "suspended": z.boolean().describe(
    "<code>true</code> if the App Service Environment is suspended; otherwise, <code>false</code>. The environment can be suspended, e.g. when the management endpoint is no longer available\n(most likely because NSG blocked the incoming traffic).",
  ).nullish(),
  "clusterSettings": z.array(NameValuePair).describe(
    "Custom settings for changing the behavior of the App Service Environment.",
  ).nullish(),
  "userWhitelistedIpRanges": z.array(z.string()).describe(
    "User added ip ranges to whitelist on ASE db",
  ).nullish(),
  "hasLinuxWorkers": z.boolean().describe(
    "Flag that displays whether an ASE has linux workers or not",
  ).nullish(),
  "upgradePreference": z.string().describe("Upgrade Preference").nullish(),
  "dedicatedHostCount": z.number().int().describe("Dedicated Host Count")
    .nullish(),
  "zoneRedundant": z.boolean().describe(
    "Whether or not this App Service Environment is zone-redundant.",
  ).nullish(),
  "customDnsSuffixConfiguration": CustomDnsSuffixConfiguration.describe(
    "Full view of the custom domain suffix configuration for ASEv3.",
  ).nullish(),
  "networkingConfiguration": AseV3NetworkingConfiguration.describe(
    "Full view of networking configuration for an ASE.",
  ).nullish(),
  "upgradeAvailability": z.string().describe(
    "Whether an upgrade is available for this App Service Environment.",
  ).nullish(),
});

const AppServiceEnvironmentResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the App Service Environment.").nullish(),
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
  "properties": AppServiceEnvironment.describe("Core resource properties")
    .nullish(),
  "kind": z.string().describe(
    "Kind of resource. If the resource is an app, you can refer to https://github.com/Azure/app-service-linux-docs/blob/master/Things_You_Should_Know/kind_property.md#app-service-resource-kind-reference for details supported values for kind.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AppServiceEnvironmentCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "kind": z.string().nullish(),
  "properties": AppServiceEnvironmentUpdate.nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the hosting-environment (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": AppServiceEnvironmentInput.describe("Core resource properties")
    .nullish(),
  "kind": z.string().describe(
    "Kind of resource. If the resource is an app, you can refer to https://github.com/Azure/app-service-linux-docs/blob/master/Things_You_Should_Know/kind_property.md#app-service-resource-kind-reference for details supported values for kind.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Web/hostingEnvironments. Registered at `@swamp/azure/web/hosting-environment`. */
export const model = {
  type: "@swamp/azure/web/hosting-environment",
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
        "Methods added: listMetricDefinitions, listMetrics, getHostingEnvironmentWebHostingPlans",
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
      description: "Microsoft.Web/hostingEnvironments as last read from Azure",
      schema: AppServiceEnvironmentResource,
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
      description: "A hosting-environment found by list, named from its ARM ID",
      schema: AppServiceEnvironmentResource,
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
        "Create the hosting-environment, or converge it to the definition (PUT is idempotent).",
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
        "Description for Get the properties of an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hosting-environment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Description for Create or update an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Description for Delete an App Service Environment.",
      arguments: z.object({
        "forceDelete": z.boolean().describe(
          "Specify <code>true</code> to force the deletion even if the App Service Environment contains resources. The default is <code>false</code>.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List hosting-environment resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "listCapacities": {
      description:
        "Description for Get the used, available, and total worker capacity an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listCapacities"],
          "listCapacities",
          args,
          false,
        ),
    },
    "changeVnet": {
      description:
        "Description for Move an App Service Environment to a different VNET.",
      arguments: z.object({
        "id": z.string().describe("Resource id of the Virtual Network.")
          .nullish(),
        "subnet": z.string().describe("Subnet within the Virtual Network.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["changeVnet"],
          "changeVnet",
          args,
          true,
          "secretResult",
        ),
    },
    "listDiagnostics": {
      description:
        "Description for Get diagnostic information for an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listDiagnostics"],
          "listDiagnostics",
          args,
          false,
        ),
    },
    "getDiagnosticsItem": {
      description:
        "Description for Get a diagnostics item for an App Service Environment.",
      arguments: z.object({
        "diagnosticsName": z.string().describe(
          "Path parameter diagnosticsName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getDiagnosticsItem"],
          "getDiagnosticsItem",
          args,
          false,
        ),
    },
    "getInboundNetworkDependenciesEndpoints": {
      description:
        "Description for Get the network endpoints of all inbound dependencies of an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getInboundNetworkDependenciesEndpoints"],
          "getInboundNetworkDependenciesEndpoints",
          args,
          false,
        ),
    },
    "testUpgradeAvailableNotification": {
      description:
        "Send a test notification that an upgrade is available for this App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["testUpgradeAvailableNotification"],
          "testUpgradeAvailableNotification",
          args,
          true,
        ),
    },
    "upgrade": {
      description:
        "Description for Initiate an upgrade of an App Service Environment if one is available.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upgrade"], "upgrade", args, true),
    },
    "listOperations": {
      description:
        "Description for List all currently running operations on the App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listOperations"],
          "listOperations",
          args,
          false,
        ),
    },
    "getOutboundNetworkDependenciesEndpoints": {
      description:
        "Description for Get the network endpoints of all outbound dependencies of an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getOutboundNetworkDependenciesEndpoints"],
          "getOutboundNetworkDependenciesEndpoints",
          args,
          false,
        ),
    },
    "getPrivateLinkResources": {
      description: "Description for Gets the private link resources",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getPrivateLinkResources"],
          "getPrivateLinkResources",
          args,
          false,
        ),
    },
    "reboot": {
      description:
        "Description for Reboot all machines in an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reboot"], "reboot", args, true),
    },
    "resume": {
      description: "Description for Resume an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resume"],
          "resume",
          args,
          true,
          "secretResult",
        ),
    },
    "listAppServicePlans": {
      description:
        "Description for Get all App Service plans in an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAppServicePlans"],
          "listAppServicePlans",
          args,
          false,
        ),
    },
    "listWebApps": {
      description:
        "Description for Get all apps in an App Service Environment.",
      arguments: z.object({
        "propertiesToInclude": z.string().describe(
          "Comma separated list of app properties to include.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listWebApps"],
          "listWebApps",
          args,
          false,
          "secretResult",
        ),
    },
    "suspend": {
      description: "Description for Suspend an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["suspend"],
          "suspend",
          args,
          true,
          "secretResult",
        ),
    },
    "listUsages": {
      description:
        "Description for Get global usage metrics of an App Service Environment.",
      arguments: z.object({
        "$filter": z.string().describe(
          "Return only usages/metrics specified in the filter. Filter conforms to odata syntax. Example: $filter=(name.value eq 'Metric1' or name.value eq 'Metric2') and startTime eq 2014-01-01T00:00:00Z and endTime eq 2014-12-31T23:59:59Z and timeGrain eq duration'[Hour|Minute|Day]'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listUsages"],
          "listUsages",
          args,
          false,
        ),
    },
    "listHistoryForHostingEnvironment": {
      description:
        "Description for Get past recommendations for an app, optionally specified by the time range.",
      arguments: z.object({
        "expiredOnly": z.boolean().describe(
          "Specify <code>false</code> to return all recommendations. The default is <code>true</code>, which returns only expired recommendations.",
        ).optional(),
        "$filter": z.string().describe(
          "Filter is specified by using OData syntax. Example: $filter=channel eq 'Api' or channel eq 'Notification' and startTime eq 2014-01-01T00:00:00Z and endTime eq 2014-12-31T23:59:59Z and timeGrain eq duration'[PT1H|PT1M|P1D]",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listHistoryForHostingEnvironment"],
          "listHistoryForHostingEnvironment",
          args,
          false,
        ),
    },
    "listRecommendedRulesForHostingEnvironment": {
      description:
        "Description for Get all recommendations for a hosting environment.",
      arguments: z.object({
        "featured": z.boolean().describe(
          "Specify <code>true</code> to return only the most critical recommendations. The default is <code>false</code>, which returns all recommendations.",
        ).optional(),
        "$filter": z.string().describe(
          "Return only channels specified in the filter. Filter is specified by using OData syntax. Example: $filter=channel eq 'Api' or channel eq 'Notification'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRecommendedRulesForHostingEnvironment"],
          "listRecommendedRulesForHostingEnvironment",
          args,
          false,
        ),
    },
    "disableAllForHostingEnvironment": {
      description: "Description for Disable all recommendations for an app.",
      arguments: z.object({
        "environmentName": z.string().describe("Name of the app."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["disableAllForHostingEnvironment"],
          "disableAllForHostingEnvironment",
          args,
          true,
        ),
    },
    "resetAllFiltersForHostingEnvironment": {
      description:
        "Description for Reset all recommendation opt-out settings for an app.",
      arguments: z.object({
        "environmentName": z.string().describe("Name of the app."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resetAllFiltersForHostingEnvironment"],
          "resetAllFiltersForHostingEnvironment",
          args,
          true,
        ),
    },
    "listMetricDefinitions": {
      description:
        "Get global metric definitions of an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetricDefinitions"],
          "listMetricDefinitions",
          args,
          false,
        ),
    },
    "listMetrics": {
      description: "Get global metrics of an App Service Environment.",
      arguments: z.object({
        "details": z.boolean().describe(
          "Specify <code>true</code> to include instance details. The default is <code>false</code>.",
        ).optional(),
        "$filter": z.string().describe(
          "Return only usages/metrics specified in the filter. Filter conforms to odata syntax. Example: $filter=(name.value eq 'Metric1' or name.value eq 'Metric2') and startTime eq 2014-01-01T00:00:00Z and endTime eq 2014-12-31T23:59:59Z and timeGrain eq duration'[Hour|Minute|Day]'.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listMetrics"],
          "listMetrics",
          args,
          false,
        ),
    },
    "getHostingEnvironmentWebHostingPlans": {
      description:
        "Get all serverfarms (App Service Plans) on the hostingEnvironment (App Service Environment).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getHostingEnvironmentWebHostingPlans"],
          "getHostingEnvironmentWebHostingPlans",
          args,
          false,
        ),
    },
  },
};
