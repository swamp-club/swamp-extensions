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

// Auto-generated extension model for @swamp/azure/elastic/monitor
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Elastic/monitors.
 *
 * Monitor resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}",
    "lro": true,
    "query": [
      {
        "arg": "softDelete",
        "wire": "softDelete",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Elastic/monitors",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "monitoredResourcesList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/listMonitoredResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "deploymentInfoList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/listDeploymentInfo",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "createOrUpdate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/createOrUpdateExternalUser",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "userName",
        "wire": "userName",
      },
      {
        "arg": "fullName",
        "wire": "fullName",
      },
      {
        "arg": "password",
        "wire": "password",
      },
      {
        "arg": "emailId",
        "wire": "emailId",
      },
      {
        "arg": "roles",
        "wire": "roles",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
    ],
  },
  "billingInfoGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/getBillingInfo",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
    ],
  },
  "connectedPartnerResourcesList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/listConnectedPartnerResources",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
    ],
  },
  "vMHostList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/listVMHost",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "details": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/vmIngestionDetails",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "vMCollectionUpdate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/vmCollectionUpdate",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "vmResourceId",
        "wire": "vmResourceId",
      },
      {
        "arg": "operationName",
        "wire": "operationName",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
  },
  "upgradableVersionsDetails": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/listUpgradableVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
    ],
  },
  "upgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/upgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "version",
        "wire": "version",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
    ],
  },
  "allTrafficFiltersList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/listAllTrafficFilters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
    ],
  },
  "listAssociatedTrafficFiltersList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/listAssociatedTrafficFilters",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
    ],
  },
  "createAndAssociateIPFilterCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/createAndAssociateIPFilter",
    "lro": true,
    "query": [
      {
        "arg": "ips",
        "wire": "ips",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
    ],
  },
  "createAndAssociatePLFilterCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/createAndAssociatePLFilter",
    "lro": true,
    "query": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "privateEndpointGuid",
        "wire": "privateEndpointGuid",
      },
      {
        "arg": "privateEndpointName",
        "wire": "privateEndpointName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
    ],
  },
  "associate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/associateTrafficFilter",
    "lro": true,
    "query": [
      {
        "arg": "rulesetId",
        "wire": "rulesetId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
    ],
  },
  "detachAndDeleteTrafficFilterDelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/detachAndDeleteTrafficFilter",
    "lro": false,
    "query": [
      {
        "arg": "rulesetId",
        "wire": "rulesetId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
    ],
  },
  "detachTrafficFilterUpdate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/detachTrafficFilter",
    "lro": true,
    "query": [
      {
        "arg": "rulesetId",
        "wire": "rulesetId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
    ],
  },
  "trafficFiltersDelete": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/deleteTrafficFilter",
    "lro": false,
    "query": [
      {
        "arg": "rulesetId",
        "wire": "rulesetId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
    ],
  },
  "resubscribe": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}/resubscribe",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "planId",
        "wire": "planId",
      },
      {
        "arg": "term",
        "wire": "term",
      },
      {
        "arg": "subscriptionIdArg",
        "wire": "subscriptionId",
      },
      {
        "arg": "resourceGroup",
        "wire": "resourceGroup",
      },
      {
        "arg": "organizationId",
        "wire": "organizationId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Elastic",
    "resourceType": "monitors",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Elastic/monitors/{monitorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "monitorName": "name",
    },
    "knownApiVersions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
      "2022-09-01-preview",
      "2022-07-01-preview",
      "2022-05-05-preview",
      "2021-10-01-preview",
      "2021-09-01-preview",
      "2020-07-01-preview",
      "2020-07-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
      [
        "properties.planDetails",
        "2024-03-01",
        null,
      ],
      [
        "properties.planDetails.offerID",
        "2024-03-01",
        null,
      ],
      [
        "properties.planDetails.publisherID",
        "2024-03-01",
        null,
      ],
      [
        "properties.planDetails.termID",
        "2024-03-01",
        null,
      ],
      [
        "properties.planDetails.planID",
        "2024-03-01",
        null,
      ],
      [
        "properties.planDetails.planName",
        "2024-03-01",
        null,
      ],
      [
        "properties.version",
        "2023-06-01",
        null,
      ],
      [
        "properties.subscriptionState",
        "2024-03-01",
        null,
      ],
      [
        "properties.saaSAzureSubscriptionStatus",
        "2024-03-01",
        null,
      ],
      [
        "properties.sourceCampaignName",
        "2024-03-01",
        null,
      ],
      [
        "properties.sourceCampaignId",
        "2024-03-01",
        null,
      ],
      [
        "properties.generateApiKey",
        "2023-06-01",
        null,
      ],
      [
        "properties.hostingType",
        "2025-06-01",
        null,
      ],
      [
        "properties.projectDetails",
        "2025-06-01",
        null,
      ],
      [
        "properties.projectDetails.projectType",
        "2025-06-01",
        null,
      ],
      [
        "properties.projectDetails.configurationType",
        "2025-06-01",
        null,
      ],
      [
        "kind",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ElasticCloudUserInput = z.object({});

const ElasticCloudDeploymentInput = z.object({});

const ElasticPropertiesInput = z.object({
  "elasticCloudUser": ElasticCloudUserInput.describe(
    "Details of the user's elastic account.",
  ).nullish(),
  "elasticCloudDeployment": ElasticCloudDeploymentInput.describe(
    "Details of the elastic cloud deployment.",
  ).nullish(),
});

const CompanyInfoInput = z.object({
  "domain": z.string().describe("Domain of the company").nullish(),
  "business": z.string().describe("Business of the company").nullish(),
  "employeesNumber": z.string().describe("Number of employees in the company")
    .nullish(),
  "state": z.string().describe("State of the company location.").nullish(),
  "country": z.string().describe("Country of the company location.").nullish(),
});

const UserInfoInput = z.object({
  "firstName": z.string().describe("First name of the user").nullish(),
  "lastName": z.string().describe("Last name of the user").nullish(),
  "companyName": z.string().describe("Company name of the user").nullish(),
  "emailAddress": z.string().describe(
    "Email of the user used by Elastic for contacting them if needed",
  ).nullish(),
  "companyInfo": CompanyInfoInput.describe(
    "Company information of the user to be passed to partners.",
  ).nullish(),
});

const PlanDetailsInput = z.object({
  "offerID": z.string().describe("Offer ID of the plan").nullish(),
  "publisherID": z.string().describe("Publisher ID of the plan").nullish(),
  "termID": z.string().describe("Term ID of the plan").nullish(),
  "planID": z.string().describe("Plan ID").nullish(),
  "planName": z.string().describe("Plan Name").nullish(),
});

const ProjectDetailsInput = z.object({
  "projectType": z.string().describe(
    "Project type; ex: Elasticsearch / Observability / Security Known values: Elasticsearch, Observability, Security, NotApplicable.",
  ).nullish(),
  "configurationType": z.string().describe(
    "Configuration type of the Elasticsearch project Known values: GeneralPurpose, Vector, TimeSeries, NotApplicable.",
  ).nullish(),
});

const MonitorPropertiesInput = z.object({
  "monitoringStatus": z.string().describe(
    "Flag specifying if the resource monitoring is enabled or disabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "elasticProperties": ElasticPropertiesInput.describe(
    "Elastic cloud properties.",
  ).nullish(),
  "userInfo": UserInfoInput.describe(
    "User information. Set at create; cannot change.",
  ).nullish(),
  "planDetails": PlanDetailsInput.describe(
    "Plan details of the monitor resource.",
  ).nullish(),
  "version": z.string().describe("Version of elastic of the monitor resource")
    .nullish(),
  "subscriptionState": z.string().describe(
    "State of the Azure Subscription containing the monitor resource",
  ).nullish(),
  "saaSAzureSubscriptionStatus": z.string().describe(
    "Status of Azure Subscription where Marketplace SaaS is located.",
  ).nullish(),
  "sourceCampaignName": z.string().describe("Name of the marketing campaign.")
    .nullish(),
  "sourceCampaignId": z.string().describe(
    "A unique identifier associated with the campaign.",
  ).nullish(),
  "generateApiKey": z.boolean().describe(
    "Flag to determine if User API Key has to be generated and shared.",
  ).nullish(),
  "hostingType": z.string().describe(
    "Hosting type of the monitor resource - either Hosted deployments OR Serverless Projects. Known values: Hosted, Serverless.",
  ).nullish(),
  "projectDetails": ProjectDetailsInput.describe(
    "Project details of the monitor resource IF it belongs to Serverless offer kind.",
  ).nullish(),
});

const ResourceSkuInput = z.object({
  "name": z.string().describe("The name of the SKU."),
});

const IdentityPropertiesInput = z.object({
  "type": z.string().describe(
    "Managed identity type. Known values: SystemAssigned.",
  ).nullish(),
});

const ElasticCloudUserCreate: z.ZodType = z.object({});

const ElasticCloudDeploymentCreate: z.ZodType = z.object({});

const ElasticPropertiesCreate: z.ZodType = z.object({
  "elasticCloudUser": ElasticCloudUserCreate.nullish(),
  "elasticCloudDeployment": ElasticCloudDeploymentCreate.nullish(),
});

const CompanyInfoCreate: z.ZodType = z.object({
  "domain": z.string().nullish(),
  "business": z.string().nullish(),
  "employeesNumber": z.string().nullish(),
  "state": z.string().nullish(),
  "country": z.string().nullish(),
});

const UserInfoCreate: z.ZodType = z.object({
  "firstName": z.string().nullish(),
  "lastName": z.string().nullish(),
  "companyName": z.string().nullish(),
  "emailAddress": z.string().nullish(),
  "companyInfo": CompanyInfoCreate.nullish(),
});

const PlanDetailsCreate: z.ZodType = z.object({
  "offerID": z.string().nullish(),
  "publisherID": z.string().nullish(),
  "termID": z.string().nullish(),
  "planID": z.string().nullish(),
  "planName": z.string().nullish(),
});

const ProjectDetailsCreate: z.ZodType = z.object({
  "projectType": z.string().nullish(),
  "configurationType": z.string().nullish(),
});

const MonitorPropertiesCreate: z.ZodType = z.object({
  "monitoringStatus": z.string().nullish(),
  "elasticProperties": ElasticPropertiesCreate.nullish(),
  "userInfo": UserInfoCreate.nullish(),
  "planDetails": PlanDetailsCreate.nullish(),
  "version": z.string().nullish(),
  "subscriptionState": z.string().nullish(),
  "saaSAzureSubscriptionStatus": z.string().nullish(),
  "sourceCampaignName": z.string().nullish(),
  "sourceCampaignId": z.string().nullish(),
  "generateApiKey": z.boolean().nullish(),
  "hostingType": z.string().nullish(),
  "projectDetails": ProjectDetailsCreate.nullish(),
});

const ResourceSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const IdentityPropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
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

const ElasticCloudUser = z.looseObject({
  "emailAddress": z.string().describe("Email of the Elastic User Account.")
    .nullish(),
  "id": z.string().describe("User Id of the elastic account of the User.")
    .nullish(),
  "elasticCloudSsoDefaultUrl": z.string().describe(
    "Elastic cloud default dashboard sso URL of the Elastic user account.",
  ).nullish(),
});

const ElasticCloudDeployment = z.looseObject({
  "name": z.string().describe("Elastic deployment name").nullish(),
  "deploymentId": z.string().describe("Elastic deployment Id").nullish(),
  "azureSubscriptionId": z.string().describe(
    "Associated Azure subscription Id for the elastic deployment.",
  ).nullish(),
  "elasticsearchRegion": z.string().describe(
    "Region where Deployment at Elastic side took place.",
  ).nullish(),
  "elasticsearchServiceUrl": z.string().describe(
    "Elasticsearch ingestion endpoint of the Elastic deployment.",
  ).nullish(),
  "kibanaServiceUrl": z.string().describe(
    "Kibana endpoint of the Elastic deployment.",
  ).nullish(),
  "kibanaSsoUrl": z.string().describe(
    "Kibana dashboard sso URL of the Elastic deployment.",
  ).nullish(),
});

const ElasticProperties = z.looseObject({
  "elasticCloudUser": ElasticCloudUser.describe(
    "Details of the user's elastic account.",
  ).nullish(),
  "elasticCloudDeployment": ElasticCloudDeployment.describe(
    "Details of the elastic cloud deployment.",
  ).nullish(),
});

const CompanyInfo = z.looseObject({
  "domain": z.string().describe("Domain of the company").nullish(),
  "business": z.string().describe("Business of the company").nullish(),
  "employeesNumber": z.string().describe("Number of employees in the company")
    .nullish(),
  "state": z.string().describe("State of the company location.").nullish(),
  "country": z.string().describe("Country of the company location.").nullish(),
});

const UserInfo = z.looseObject({
  "firstName": z.string().describe("First name of the user").nullish(),
  "lastName": z.string().describe("Last name of the user").nullish(),
  "companyName": z.string().describe("Company name of the user").nullish(),
  "emailAddress": z.string().describe(
    "Email of the user used by Elastic for contacting them if needed",
  ).nullish(),
  "companyInfo": CompanyInfo.describe(
    "Company information of the user to be passed to partners.",
  ).nullish(),
});

const PlanDetails = z.looseObject({
  "offerID": z.string().describe("Offer ID of the plan").nullish(),
  "publisherID": z.string().describe("Publisher ID of the plan").nullish(),
  "termID": z.string().describe("Term ID of the plan").nullish(),
  "planID": z.string().describe("Plan ID").nullish(),
  "planName": z.string().describe("Plan Name").nullish(),
});

const ProjectDetails = z.looseObject({
  "projectType": z.string().describe(
    "Project type; ex: Elasticsearch / Observability / Security",
  ).nullish(),
  "configurationType": z.string().describe(
    "Configuration type of the Elasticsearch project",
  ).nullish(),
});

const MonitorProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the monitor resource.",
  ).nullish(),
  "monitoringStatus": z.string().describe(
    "Flag specifying if the resource monitoring is enabled or disabled.",
  ).nullish(),
  "elasticProperties": ElasticProperties.describe("Elastic cloud properties.")
    .nullish(),
  "userInfo": UserInfo.describe("User information.").nullish(),
  "planDetails": PlanDetails.describe("Plan details of the monitor resource.")
    .nullish(),
  "version": z.string().describe("Version of elastic of the monitor resource")
    .nullish(),
  "subscriptionState": z.string().describe(
    "State of the Azure Subscription containing the monitor resource",
  ).nullish(),
  "saaSAzureSubscriptionStatus": z.string().describe(
    "Status of Azure Subscription where Marketplace SaaS is located.",
  ).nullish(),
  "sourceCampaignName": z.string().describe("Name of the marketing campaign.")
    .nullish(),
  "sourceCampaignId": z.string().describe(
    "A unique identifier associated with the campaign.",
  ).nullish(),
  "liftrResourceCategory": z.string().nullish(),
  "liftrResourcePreference": z.number().int().describe(
    "The priority of the resource.",
  ).nullish(),
  "generateApiKey": z.boolean().describe(
    "Flag to determine if User API Key has to be generated and shared.",
  ).nullish(),
  "hostingType": z.string().describe(
    "Hosting type of the monitor resource - either Hosted deployments OR Serverless Projects.",
  ).nullish(),
  "projectDetails": ProjectDetails.describe(
    "Project details of the monitor resource IF it belongs to Serverless offer kind.",
  ).nullish(),
});

const ResourceSku = z.looseObject({
  "name": z.string().describe("The name of the SKU.").nullish(),
});

const IdentityProperties = z.looseObject({
  "principalId": z.string().describe("The identity ID.").nullish(),
  "tenantId": z.string().describe("The tenant ID of resource.").nullish(),
  "type": z.string().describe("Managed identity type.").nullish(),
});

const ElasticMonitorResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Monitor resource name").nullish(),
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
  "properties": MonitorProperties.describe(
    "Properties of the monitor resource.",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of the Elastic resource - observability, security, search etc.",
  ).nullish(),
  "sku": ResourceSku.describe("SKU of the monitor resource.").nullish(),
  "identity": IdentityProperties.describe(
    "Identity properties of the monitor resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MonitorPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
  "sku": ResourceSkuCreate.nullish(),
  "identity": IdentityPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
    "Name of the monitor (path parameter monitorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": MonitorPropertiesInput.describe(
    "Properties of the monitor resource.",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of the Elastic resource - observability, security, search etc.",
  ).nullish(),
  "sku": ResourceSkuInput.describe("SKU of the monitor resource.").nullish(),
  "identity": IdentityPropertiesInput.describe(
    "Identity properties of the monitor resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Elastic/monitors. Registered at `@swamp/azure/elastic/monitor`. */
export const model = {
  type: "@swamp/azure/elastic/monitor",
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
      description: "Microsoft.Elastic/monitors as last read from Azure",
      schema: ElasticMonitorResource,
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
      description: "A monitor found by list, named from its ARM ID",
      schema: ElasticMonitorResource,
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
        "Create the monitor, or converge it to the definition (PUT is idempotent).",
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
        "Get detailed properties of a specific Elastic monitor resource, helping you manage observability and performance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the monitor is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update an existing Elastic monitor resource in your Azure subscription, ensuring optimal observability and performance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Delete an existing Elastic monitor resource from your Azure subscription, removing its observability and monitoring capabilities.",
      arguments: z.object({
        "softDelete": z.boolean().describe(
          "Indicates whether to perform a soft delete. When set to true, the Azure resource (Liftr integration) only is deleted and not the Partner Cloud resource. When set to false (default), the resource is permanently deleted from both Azure and the Partner Cloud.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List monitor resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "monitoredResourcesList": {
      description:
        "List all resources currently being monitored by the Elastic monitor resource, helping you manage observability.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["monitoredResourcesList"],
          "monitoredResourcesList",
          args,
          true,
        ),
    },
    "deploymentInfoList": {
      description:
        "Fetch detailed information about Elastic cloud deployments corresponding to the Elastic monitor resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deploymentInfoList"],
          "deploymentInfoList",
          args,
          true,
        ),
    },
    "createOrUpdate": {
      description:
        "Create or update external user configurations for your Elastic monitor resource, enabling access and management by external users.",
      arguments: z.object({
        "userName": z.string().describe(
          "Username of the user to be created or updated",
        ).nullish(),
        "fullName": z.string().describe(
          "Full name of the user to be created or updated",
        ).nullish(),
        "password": z.string().meta({ sensitive: true }).describe(
          "Password of the user to be created or updated",
        ).nullish(),
        "emailId": z.string().describe(
          "Email id of the user to be created or updated",
        ).nullish(),
        "roles": z.array(z.string()).describe(
          "Roles to be assigned for  created or updated user",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createOrUpdate"],
          "createOrUpdate",
          args,
          true,
        ),
    },
    "billingInfoGet": {
      description:
        "Retrieve marketplace and organization billing information mapped to the given Elastic monitor resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["billingInfoGet"],
          "billingInfoGet",
          args,
          true,
        ),
    },
    "connectedPartnerResourcesList": {
      description:
        "List all active deployments associated with the marketplace subscription linked to the given Elastic monitor resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["connectedPartnerResourcesList"],
          "connectedPartnerResourcesList",
          args,
          true,
        ),
    },
    "vMHostList": {
      description:
        "List all VM resources currently being monitored by the Elastic monitor resource, helping you manage observability.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["vMHostList"],
          "vMHostList",
          args,
          true,
        ),
    },
    "details": {
      description:
        "List detailed information about VM ingestion that will be monitored by the Elastic monitor resource, ensuring optimal observability and performance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["details"],
          "details",
          args,
          true,
          "secretResult",
        ),
    },
    "vMCollectionUpdate": {
      description:
        "Update the VM details that will be monitored by the Elastic monitor resource, ensuring optimal observability and performance.",
      arguments: z.object({
        "vmResourceId": z.string().describe("ARM id of the VM resource.")
          .nullish(),
        "operationName": z.string().describe(
          "Operation to be performed for given VM. Known values: Add, Delete.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["vMCollectionUpdate"],
          "vMCollectionUpdate",
          args,
          true,
        ),
    },
    "upgradableVersionsDetails": {
      description:
        "List all upgradable versions for your Elastic monitor resource, helping you plan and execute upgrades.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgradableVersionsDetails"],
          "upgradableVersionsDetails",
          args,
          true,
        ),
    },
    "upgrade": {
      description:
        "Upgrade the Elastic monitor resource to a newer version, ensuring optimal observability and performance.",
      arguments: z.object({
        "version": z.string().describe(
          "Version to which the elastic monitor should be upgraded to",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["upgrade"], "upgrade", args, true),
    },
    "allTrafficFiltersList": {
      description:
        "List all traffic filters associated with your Elastic monitor resource, helping you manage network traffic control.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["allTrafficFiltersList"],
          "allTrafficFiltersList",
          args,
          true,
        ),
    },
    "listAssociatedTrafficFiltersList": {
      description:
        "List all traffic filters associated with your Elastic monitor resource, helping you manage network traffic control.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAssociatedTrafficFiltersList"],
          "listAssociatedTrafficFiltersList",
          args,
          false,
        ),
    },
    "createAndAssociateIPFilterCreate": {
      description:
        "Create and associate an IP filter with your Elastic monitor resource to control and manage network traffic.",
      arguments: z.object({
        "ips": z.string().describe("List of ips").optional(),
        "nameArg": z.string().describe("Name of the traffic filter").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createAndAssociateIPFilterCreate"],
          "createAndAssociateIPFilterCreate",
          args,
          true,
        ),
    },
    "createAndAssociatePLFilterCreate": {
      description:
        "Create and associate a PL filter with your Elastic monitor resource to control and manage network traffic.",
      arguments: z.object({
        "nameArg": z.string().describe("Name of the traffic filter").optional(),
        "privateEndpointGuid": z.string().describe(
          "Guid of the private endpoint",
        ).optional(),
        "privateEndpointName": z.string().describe(
          "Name of the private endpoint",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createAndAssociatePLFilterCreate"],
          "createAndAssociatePLFilterCreate",
          args,
          true,
        ),
    },
    "associate": {
      description:
        "Associate a traffic filter with your Elastic monitor resource to control and manage network traffic.",
      arguments: z.object({
        "rulesetId": z.string().describe("Ruleset Id of the filter").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["associate"], "associate", args, true),
    },
    "detachAndDeleteTrafficFilterDelete": {
      description:
        "Detach and delete an existing traffic filter from your Elastic monitor resource, removing its network traffic control capabilities.",
      arguments: z.object({
        "rulesetId": z.string().describe("Ruleset Id of the filter").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["detachAndDeleteTrafficFilterDelete"],
          "detachAndDeleteTrafficFilterDelete",
          args,
          true,
        ),
    },
    "detachTrafficFilterUpdate": {
      description:
        "Detach an existing traffic filter from your Elastic monitor resource, removing its network traffic control capabilities.",
      arguments: z.object({
        "rulesetId": z.string().describe("Ruleset Id of the filter").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["detachTrafficFilterUpdate"],
          "detachTrafficFilterUpdate",
          args,
          true,
        ),
    },
    "trafficFiltersDelete": {
      description:
        "Delete an existing traffic filter associated with your Elastic monitor resource, removing its network traffic control capabilities.",
      arguments: z.object({
        "rulesetId": z.string().describe("Ruleset Id of the filter").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["trafficFiltersDelete"],
          "trafficFiltersDelete",
          args,
          true,
        ),
    },
    "resubscribe": {
      description: "Resubscribe the Elasticsearch Organization.",
      arguments: z.object({
        "planId": z.string().describe(
          "Newly selected plan Id to create the new Marketplace subscription for Resubscribe",
        ).nullish(),
        "term": z.string().describe(
          "Newly selected term to create the new Marketplace subscription for Resubscribe",
        ).nullish(),
        "subscriptionIdArg": z.string().describe(
          "Newly selected Azure Subscription Id in which the new Marketplace subscription will be created for Resubscribe",
        ).nullish(),
        "resourceGroup": z.string().describe(
          "Newly selected Azure resource group in which the new Marketplace subscription will be created for Resubscribe",
        ).nullish(),
        "organizationId": z.string().describe(
          "Organization Id of the Elastic Organization that needs to be resubscribed",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resubscribe"],
          "resubscribe",
          args,
          true,
        ),
    },
  },
};
