// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/desktopvirtualization/host-pool
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DesktopVirtualization/hostPools.
 *
 * Represents a HostPool definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}",
    "lro": false,
    "query": [
      {
        "arg": "force",
        "wire": "force",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools",
    "lro": false,
    "query": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "isDescending",
        "wire": "isDescending",
      },
      {
        "arg": "initialSkip",
        "wire": "initialSkip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DesktopVirtualization/hostPools",
    "lro": false,
    "query": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "isDescending",
        "wire": "isDescending",
      },
      {
        "arg": "initialSkip",
        "wire": "initialSkip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
  "import": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/importAppAttachPackageInfo",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "path",
        "wire": "path",
      },
      {
        "arg": "packageArchitecture",
        "wire": "packageArchitecture",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
    ],
  },
  "expand": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/expandMsixImage",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "uri",
        "wire": "uri",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
    ],
  },
  "listByHostPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/privateLinkResources",
    "lro": false,
    "query": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "isDescending",
        "wire": "isDescending",
      },
      {
        "arg": "initialSkip",
        "wire": "initialSkip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-04-01-preview",
    ],
  },
  "listRegistrationTokens": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/listRegistrationTokens",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
    ],
  },
  "retrieveRegistrationToken": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/retrieveRegistrationToken",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
    ],
  },
  "scalingPlansListByHostPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/scalingPlans",
    "lro": false,
    "query": [
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "isDescending",
        "wire": "isDescending",
      },
      {
        "arg": "initialSkip",
        "wire": "initialSkip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
    ],
  },
  "userSessionsListByHostPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/userSessions",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "pageSize",
        "wire": "pageSize",
      },
      {
        "arg": "isDescending",
        "wire": "isDescending",
      },
      {
        "arg": "initialSkip",
        "wire": "initialSkip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
  },
  "activeSessionHostConfigurationsListByHostPool": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}/activeSessionHostConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DesktopVirtualization",
    "resourceType": "hostPools",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DesktopVirtualization/hostPools/{hostPoolName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "hostPoolName": "name",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-04-16",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01-preview",
      "2025-10-10",
      "2025-09-01-preview",
      "2025-08-01-preview",
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-08-08-preview",
      "2024-04-08-preview",
      "2024-04-03",
      "2024-03-06-preview",
      "2024-01-16-preview",
      "2023-11-01-preview",
      "2023-10-04-preview",
      "2023-09-05",
      "2022-10-14-preview",
      "2022-09-09",
      "2022-04-01-preview",
      "2022-02-10-preview",
      "2021-09-03-preview",
      "2021-07-12",
      "2021-04-01-preview",
      "2021-03-09-preview",
      "2021-02-01-preview",
      "2021-01-14-preview",
      "2020-11-10-preview",
      "2020-11-02-preview",
      "2020-10-19-preview",
      "2020-09-21-preview",
      "2019-12-10-preview",
      "2019-09-24-preview",
      "2019-01-23-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-04-16",
        null,
      ],
      [
        "tags",
        "2021-07-12",
        null,
      ],
      [
        "location",
        "2021-07-12",
        null,
      ],
      [
        "properties",
        "2021-07-12",
        null,
      ],
      [
        "properties.friendlyName",
        "2021-07-12",
        null,
      ],
      [
        "properties.description",
        "2021-07-12",
        null,
      ],
      [
        "properties.hostPoolType",
        "2021-07-12",
        null,
      ],
      [
        "properties.personalDesktopAssignmentType",
        "2021-07-12",
        null,
      ],
      [
        "properties.customRdpProperty",
        "2021-07-12",
        null,
      ],
      [
        "properties.maxSessionLimit",
        "2021-07-12",
        null,
      ],
      [
        "properties.loadBalancerType",
        "2021-07-12",
        null,
      ],
      [
        "properties.ring",
        "2021-07-12",
        null,
      ],
      [
        "properties.validationEnvironment",
        "2021-07-12",
        null,
      ],
      [
        "properties.registrationInfo",
        "2021-07-12",
        null,
      ],
      [
        "properties.registrationInfo.expirationTime",
        "2021-07-12",
        null,
      ],
      [
        "properties.registrationInfo.token",
        "2021-07-12",
        null,
      ],
      [
        "properties.registrationInfo.registrationTokenOperation",
        "2021-07-12",
        null,
      ],
      [
        "properties.vmTemplate",
        "2021-07-12",
        null,
      ],
      [
        "properties.ssoadfsAuthority",
        "2021-07-12",
        null,
      ],
      [
        "properties.ssoClientId",
        "2021-07-12",
        null,
      ],
      [
        "properties.ssoClientSecretKeyVaultPath",
        "2021-07-12",
        null,
      ],
      [
        "properties.ssoSecretType",
        "2021-07-12",
        null,
      ],
      [
        "properties.preferredAppGroupType",
        "2021-07-12",
        null,
      ],
      [
        "properties.startVMOnConnect",
        "2021-07-12",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2023-09-05",
        null,
      ],
      [
        "properties.agentUpdate",
        "2022-09-09",
        null,
      ],
      [
        "properties.agentUpdate.type",
        "2022-09-09",
        null,
      ],
      [
        "properties.agentUpdate.useSessionHostLocalTime",
        "2022-09-09",
        null,
      ],
      [
        "properties.agentUpdate.maintenanceWindowTimeZone",
        "2022-09-09",
        null,
      ],
      [
        "properties.agentUpdate.maintenanceWindows",
        "2022-09-09",
        null,
      ],
      [
        "properties.agentUpdate.maintenanceWindows[].hour",
        "2022-09-09",
        null,
      ],
      [
        "properties.agentUpdate.maintenanceWindows[].dayOfWeek",
        "2022-09-09",
        null,
      ],
      [
        "properties.managedPrivateUDP",
        "2026-04-16",
        null,
      ],
      [
        "properties.directUDP",
        "2026-04-16",
        null,
      ],
      [
        "properties.publicUDP",
        "2026-04-16",
        null,
      ],
      [
        "properties.relayUDP",
        "2026-04-16",
        null,
      ],
      [
        "properties.managementType",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.deploymentScope",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.oboTenantId",
        "2026-09-01-preview",
        null,
      ],
      [
        "properties.allowRDPShortPathWithPrivateLink",
        "2026-04-16",
        null,
      ],
      [
        "properties.conditionalRdpProperty",
        "2026-09-01-preview",
        null,
      ],
      [
        "identity",
        "2021-07-12",
        null,
      ],
      [
        "identity.type",
        "2021-07-12",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2026-04-16",
        null,
      ],
      [
        "kind",
        "2021-07-12",
        null,
      ],
      [
        "managedBy",
        "2021-07-12",
        null,
      ],
      [
        "plan",
        "2021-07-12",
        null,
      ],
      [
        "plan.name",
        "2021-07-12",
        null,
      ],
      [
        "plan.publisher",
        "2021-07-12",
        null,
      ],
      [
        "plan.product",
        "2021-07-12",
        null,
      ],
      [
        "plan.promotionCode",
        "2021-07-12",
        null,
      ],
      [
        "plan.version",
        "2021-07-12",
        null,
      ],
      [
        "sku",
        "2021-07-12",
        null,
      ],
      [
        "sku.name",
        "2021-07-12",
        null,
      ],
      [
        "sku.tier",
        "2021-07-12",
        null,
      ],
      [
        "sku.size",
        "2021-07-12",
        null,
      ],
      [
        "sku.family",
        "2021-07-12",
        null,
      ],
      [
        "sku.capacity",
        "2021-07-12",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const RegistrationInfoInput = z.object({
  "expirationTime": z.string().describe(
    "Expiration time of registration token.",
  ).nullish(),
  "token": z.string().meta({ sensitive: true }).describe(
    "The registration token base64 encoded string.",
  ).nullish(),
  "registrationTokenOperation": z.string().describe(
    "The type of resetting the token. Known values: Delete, None, Update.",
  ).nullish(),
});

const MaintenanceWindowPropertiesInput = z.object({
  "hour": z.number().int().describe(
    "The update start hour of the day. (0 - 23)",
  ).nullish(),
  "dayOfWeek": z.enum([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]).describe("Day of the week.").nullish(),
});

const AgentUpdatePropertiesInput = z.object({
  "type": z.string().describe(
    "The type of maintenance for session host components. Known values: Default, Scheduled.",
  ).nullish(),
  "useSessionHostLocalTime": z.boolean().describe(
    "Whether to use localTime of the virtual machine.",
  ).nullish(),
  "maintenanceWindowTimeZone": z.string().describe(
    "Time zone for maintenance as defined in https://docs.microsoft.com/en-us/dotnet/api/system.timezoneinfo.findsystemtimezonebyid?view=net-5.0. Must be set if useLocalTime is true.",
  ).nullish(),
  "maintenanceWindows": z.array(MaintenanceWindowPropertiesInput).describe(
    "List of maintenance windows. Maintenance windows are 2 hours long.",
  ).nullish(),
});

const HostPoolPropertiesInput = z.object({
  "friendlyName": z.string().describe("Friendly name of HostPool.").nullish(),
  "description": z.string().describe("Description of HostPool.").nullish(),
  "hostPoolType": z.string().describe(
    "HostPool type for desktop. Known values: Personal, Pooled, BYODesktop.",
  ),
  "personalDesktopAssignmentType": z.string().describe(
    "PersonalDesktopAssignment type for HostPool. Known values: Automatic, Direct.",
  ).nullish(),
  "customRdpProperty": z.string().describe("Custom rdp property of HostPool.")
    .nullish(),
  "maxSessionLimit": z.number().int().describe(
    "The max session limit of HostPool.",
  ).nullish(),
  "loadBalancerType": z.string().describe(
    "The type of the load balancer. Known values: BreadthFirst, DepthFirst, Persistent, MultiplePersistent.",
  ),
  "ring": z.number().int().describe("The ring number of HostPool.").nullish(),
  "validationEnvironment": z.boolean().describe("Is validation environment.")
    .nullish(),
  "registrationInfo": RegistrationInfoInput.describe(
    "The registration info of HostPool.",
  ).nullish(),
  "vmTemplate": z.string().describe(
    "VM template for sessionhosts configuration within hostpool.",
  ).nullish(),
  "ssoadfsAuthority": z.string().describe(
    "URL to customer ADFS server for signing WVD SSO certificates.",
  ).nullish(),
  "ssoClientId": z.string().describe(
    "ClientId for the registered Relying Party used to issue WVD SSO certificates.",
  ).nullish(),
  "ssoClientSecretKeyVaultPath": z.string().describe(
    "Path to Azure KeyVault storing the secret used for communication to ADFS.",
  ).nullish(),
  "ssoSecretType": z.string().describe(
    "The type of single sign on Secret Type. Known values: SharedKey, Certificate, SharedKeyInKeyVault, CertificateInKeyVault.",
  ).nullish(),
  "preferredAppGroupType": z.string().describe(
    "The type of preferred application group type, default to Desktop Application Group Known values: None, Desktop, RailApplications.",
  ),
  "startVMOnConnect": z.boolean().describe(
    "The flag to turn on/off StartVMOnConnect feature.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Enabled allows this resource to be accessed from both public and private networks, Disabled allows this resource to only be accessed via private endpoints Known values: Enabled, Disabled, EnabledForSessionHostsOnly, EnabledForClientsOnly.",
  ).nullish(),
  "agentUpdate": AgentUpdatePropertiesInput.describe(
    "The session host configuration for updating agent, monitoring agent, and stack component.",
  ).nullish(),
  "managedPrivateUDP": z.string().describe(
    "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections Known values: Default, Enabled, Disabled.",
  ).nullish(),
  "directUDP": z.string().describe(
    "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections Known values: Default, Enabled, Disabled.",
  ).nullish(),
  "publicUDP": z.string().describe(
    "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections Known values: Default, Enabled, Disabled.",
  ).nullish(),
  "relayUDP": z.string().describe(
    "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections Known values: Default, Enabled, Disabled.",
  ).nullish(),
  "managementType": z.string().describe(
    "The type of management for this hostpool, Automated or Standard. The default value is Automated. Known values: Automated, Standard.",
  ).nullish(),
  "deploymentScope": z.string().describe(
    "DeploymentScope type for HostPool. Known values: Geographical, Regional.",
  ).nullish(),
  "oboTenantId": z.string().describe(
    "Tenant that the resource is being requested on behalf of.",
  ).nullish(),
  "allowRDPShortPathWithPrivateLink": z.string().describe(
    "Controls if the use of RDPShortPath transport is allowed, possibly bypassing Private Link routes. Known values: Disabled, Enabled.",
  ).nullish(),
  "conditionalRdpProperty": z.string().describe(
    "The conditional RDP properties of the host pool, serialized as a string in the format of `<rdpPropertyName>:<type>:<value>:<conditionType>:<conditionValue>`.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const PlanInput = z.object({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const MaintenanceWindowPatchPropertiesInput = z.object({
  "hour": z.number().int().describe(
    "The update start hour of the day. (0 - 23)",
  ).nullish(),
  "dayOfWeek": z.enum([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]).describe("Day of the week.").nullish(),
});

const RegistrationInfoCreate: z.ZodType = z.object({
  "expirationTime": z.string().nullish(),
  "token": z.string().nullish(),
  "registrationTokenOperation": z.string().nullish(),
});

const MaintenanceWindowPropertiesCreate: z.ZodType = z.object({
  "hour": z.number().int().nullish(),
  "dayOfWeek": z.string().nullish(),
});

const AgentUpdatePropertiesCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "useSessionHostLocalTime": z.boolean().nullish(),
  "maintenanceWindowTimeZone": z.string().nullish(),
  "maintenanceWindows": z.array(MaintenanceWindowPropertiesCreate).nullish(),
});

const HostPoolPropertiesCreate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "description": z.string().nullish(),
  "hostPoolType": z.string().nullish(),
  "personalDesktopAssignmentType": z.string().nullish(),
  "customRdpProperty": z.string().nullish(),
  "maxSessionLimit": z.number().int().nullish(),
  "loadBalancerType": z.string().nullish(),
  "ring": z.number().int().nullish(),
  "validationEnvironment": z.boolean().nullish(),
  "registrationInfo": RegistrationInfoCreate.nullish(),
  "vmTemplate": z.string().nullish(),
  "ssoadfsAuthority": z.string().nullish(),
  "ssoClientId": z.string().nullish(),
  "ssoClientSecretKeyVaultPath": z.string().nullish(),
  "ssoSecretType": z.string().nullish(),
  "preferredAppGroupType": z.string().nullish(),
  "startVMOnConnect": z.boolean().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "agentUpdate": AgentUpdatePropertiesCreate.nullish(),
  "managedPrivateUDP": z.string().nullish(),
  "directUDP": z.string().nullish(),
  "publicUDP": z.string().nullish(),
  "relayUDP": z.string().nullish(),
  "managementType": z.string().nullish(),
  "deploymentScope": z.string().nullish(),
  "oboTenantId": z.string().nullish(),
  "allowRDPShortPathWithPrivateLink": z.string().nullish(),
  "conditionalRdpProperty": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
  "version": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const RegistrationInfoPatchUpdate: z.ZodType = z.object({
  "expirationTime": z.string().nullish(),
  "registrationTokenOperation": z.string().nullish(),
});

const MaintenanceWindowPatchPropertiesUpdate: z.ZodType = z.object({
  "hour": z.number().int().nullish(),
  "dayOfWeek": z.string().nullish(),
});

const AgentUpdatePatchPropertiesUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "useSessionHostLocalTime": z.boolean().nullish(),
  "maintenanceWindowTimeZone": z.string().nullish(),
  "maintenanceWindows": z.array(MaintenanceWindowPatchPropertiesUpdate)
    .nullish(),
});

const HostPoolPatchPropertiesUpdate: z.ZodType = z.object({
  "friendlyName": z.string().nullish(),
  "description": z.string().nullish(),
  "customRdpProperty": z.string().nullish(),
  "maxSessionLimit": z.number().int().nullish(),
  "personalDesktopAssignmentType": z.string().nullish(),
  "loadBalancerType": z.string().nullish(),
  "ring": z.number().int().nullish(),
  "validationEnvironment": z.boolean().nullish(),
  "registrationInfo": RegistrationInfoPatchUpdate.nullish(),
  "vmTemplate": z.string().nullish(),
  "ssoadfsAuthority": z.string().nullish(),
  "ssoClientId": z.string().nullish(),
  "ssoClientSecretKeyVaultPath": z.string().nullish(),
  "ssoSecretType": z.string().nullish(),
  "preferredAppGroupType": z.string().nullish(),
  "startVMOnConnect": z.boolean().nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "agentUpdate": AgentUpdatePatchPropertiesUpdate.nullish(),
  "managedPrivateUDP": z.string().nullish(),
  "directUDP": z.string().nullish(),
  "publicUDP": z.string().nullish(),
  "relayUDP": z.string().nullish(),
  "allowRDPShortPathWithPrivateLink": z.string().nullish(),
  "conditionalRdpProperty": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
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

const RegistrationInfo = z.looseObject({
  "expirationTime": z.string().describe(
    "Expiration time of registration token.",
  ).nullish(),
  "token": z.string().meta({ sensitive: true }).describe(
    "The registration token base64 encoded string.",
  ).nullish(),
  "registrationTokenOperation": z.string().describe(
    "The type of resetting the token.",
  ).nullish(),
});

const MaintenanceWindowProperties = z.looseObject({
  "hour": z.number().int().describe(
    "The update start hour of the day. (0 - 23)",
  ).nullish(),
  "dayOfWeek": z.string().describe("Day of the week.").nullish(),
});

const AgentUpdateProperties = z.looseObject({
  "type": z.string().describe(
    "The type of maintenance for session host components.",
  ).nullish(),
  "useSessionHostLocalTime": z.boolean().describe(
    "Whether to use localTime of the virtual machine.",
  ).nullish(),
  "maintenanceWindowTimeZone": z.string().describe(
    "Time zone for maintenance as defined in https://docs.microsoft.com/en-us/dotnet/api/system.timezoneinfo.findsystemtimezonebyid?view=net-5.0. Must be set if useLocalTime is true.",
  ).nullish(),
  "maintenanceWindows": z.array(MaintenanceWindowProperties).describe(
    "List of maintenance windows. Maintenance windows are 2 hours long.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The ARM identifier for private endpoint.")
    .nullish(),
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

const PrivateEndpointConnectionProperties = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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

const HostPoolProperties = z.looseObject({
  "objectId": z.string().describe("ObjectId of HostPool. (internal use)")
    .nullish(),
  "friendlyName": z.string().describe("Friendly name of HostPool.").nullish(),
  "description": z.string().describe("Description of HostPool.").nullish(),
  "hostPoolType": z.string().describe("HostPool type for desktop.").nullish(),
  "personalDesktopAssignmentType": z.string().describe(
    "PersonalDesktopAssignment type for HostPool.",
  ).nullish(),
  "customRdpProperty": z.string().describe("Custom rdp property of HostPool.")
    .nullish(),
  "maxSessionLimit": z.number().int().describe(
    "The max session limit of HostPool.",
  ).nullish(),
  "loadBalancerType": z.string().describe("The type of the load balancer.")
    .nullish(),
  "ring": z.number().int().describe("The ring number of HostPool.").nullish(),
  "validationEnvironment": z.boolean().describe("Is validation environment.")
    .nullish(),
  "registrationInfo": RegistrationInfo.describe(
    "The registration info of HostPool.",
  ).nullish(),
  "vmTemplate": z.string().describe(
    "VM template for sessionhosts configuration within hostpool.",
  ).nullish(),
  "applicationGroupReferences": z.array(z.string()).describe(
    "List of applicationGroup links.",
  ).nullish(),
  "appAttachPackageReferences": z.array(z.string()).describe(
    "List of App Attach Package links.",
  ).nullish(),
  "ssoadfsAuthority": z.string().describe(
    "URL to customer ADFS server for signing WVD SSO certificates.",
  ).nullish(),
  "ssoClientId": z.string().describe(
    "ClientId for the registered Relying Party used to issue WVD SSO certificates.",
  ).nullish(),
  "ssoClientSecretKeyVaultPath": z.string().describe(
    "Path to Azure KeyVault storing the secret used for communication to ADFS.",
  ).nullish(),
  "ssoSecretType": z.string().describe(
    "The type of single sign on Secret Type.",
  ).nullish(),
  "preferredAppGroupType": z.string().describe(
    "The type of preferred application group type, default to Desktop Application Group",
  ).nullish(),
  "startVMOnConnect": z.boolean().describe(
    "The flag to turn on/off StartVMOnConnect feature.",
  ).nullish(),
  "cloudPcResource": z.boolean().describe("Is cloud pc resource.").nullish(),
  "publicNetworkAccess": z.string().describe(
    "Enabled allows this resource to be accessed from both public and private networks, Disabled allows this resource to only be accessed via private endpoints",
  ).nullish(),
  "agentUpdate": AgentUpdateProperties.describe(
    "The session host configuration for updating agent, monitoring agent, and stack component.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connection associated with the specified resource",
  ).nullish(),
  "managedPrivateUDP": z.string().describe(
    "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections",
  ).nullish(),
  "directUDP": z.string().describe(
    "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections",
  ).nullish(),
  "publicUDP": z.string().describe(
    "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections",
  ).nullish(),
  "relayUDP": z.string().describe(
    "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections",
  ).nullish(),
  "managementType": z.string().describe(
    "The type of management for this hostpool, Automated or Standard. The default value is Automated.",
  ).nullish(),
  "deploymentScope": z.string().describe("DeploymentScope type for HostPool.")
    .nullish(),
  "oboTenantId": z.string().describe(
    "Tenant that the resource is being requested on behalf of.",
  ).nullish(),
  "allowRDPShortPathWithPrivateLink": z.string().describe(
    "Controls if the use of RDPShortPath transport is allowed, possibly bypassing Private Link routes.",
  ).nullish(),
  "conditionalRdpProperty": z.string().describe(
    "The conditional RDP properties of the host pool, serialized as a string in the format of `<rdpPropertyName>:<type>:<value>:<conditionType>:<conditionValue>`.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const Plan = z.looseObject({
  "name": z.string().describe(
    "A user defined name of the 3rd Party Artifact that is being procured.",
  ).nullish(),
  "publisher": z.string().describe(
    "The publisher of the 3rd Party Artifact that is being bought. E.g. NewRelic",
  ).nullish(),
  "product": z.string().describe(
    "The 3rd Party artifact that is being procured. E.g. NewRelic. Product maps to the OfferID specified for the artifact at the time of Data Market onboarding.",
  ).nullish(),
  "promotionCode": z.string().describe(
    "A publisher provided promotion code as provisioned in Data Market for the said product/artifact.",
  ).nullish(),
  "version": z.string().describe("The version of the desired product/artifact.")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. Ex - P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const HostPool = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the host pool within the specified resource group",
  ).nullish(),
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
  "properties": HostPoolProperties.describe("Detailed properties for HostPool")
    .nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "etag": z.string().describe(
    "If etag is provided in the response body, it may also be provided as a header per the normal etag convention.  Entity tags are used for comparing two or more entities from the same requested resource. HTTP/1.1 uses entity tags in the etag (section 14.19), If-Match (section 14.24), If-None-Match (section 14.26), and If-Range (section 14.27) header fields.",
  ).nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value.",
  ).nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource.",
  ).nullish(),
  "plan": Plan.describe("Details of the resource plan.").nullish(),
  "sku": Sku.describe("The SKU (Stock Keeping Unit) assigned to this resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": HostPoolPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
  "managedBy": z.string().nullish(),
  "plan": PlanCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": HostPoolPatchPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityUpdate.nullable().nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the host-pool (path parameter hostPoolName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "friendlyName": z.string().describe("Friendly name of HostPool.").nullish(),
    "description": z.string().describe("Description of HostPool.").nullish(),
    "hostPoolType": z.string().describe(
      "HostPool type for desktop. Known values: Personal, Pooled, BYODesktop.",
    ).nullish(),
    "personalDesktopAssignmentType": z.string().describe(
      "PersonalDesktopAssignment type for HostPool. Known values: Automatic, Direct.",
    ).nullish(),
    "customRdpProperty": z.string().describe("Custom rdp property of HostPool.")
      .nullish(),
    "maxSessionLimit": z.number().int().describe(
      "The max session limit of HostPool.",
    ).nullish(),
    "loadBalancerType": z.string().describe(
      "The type of the load balancer. Known values: BreadthFirst, DepthFirst, Persistent, MultiplePersistent.",
    ).nullish(),
    "ring": z.number().int().describe("The ring number of HostPool.").nullish(),
    "validationEnvironment": z.boolean().describe("Is validation environment.")
      .nullish(),
    "registrationInfo": z.object({
      "expirationTime": z.string().describe(
        "Expiration time of registration token.",
      ).nullish(),
      "token": z.string().meta({ sensitive: true }).describe(
        "The registration token base64 encoded string.",
      ).nullish(),
      "registrationTokenOperation": z.string().describe(
        "The type of resetting the token. Known values: Delete, None, Update.",
      ).nullish(),
    }).describe("The registration info of HostPool.").nullish(),
    "vmTemplate": z.string().describe(
      "VM template for sessionhosts configuration within hostpool.",
    ).nullish(),
    "ssoadfsAuthority": z.string().describe(
      "URL to customer ADFS server for signing WVD SSO certificates.",
    ).nullish(),
    "ssoClientId": z.string().describe(
      "ClientId for the registered Relying Party used to issue WVD SSO certificates.",
    ).nullish(),
    "ssoClientSecretKeyVaultPath": z.string().describe(
      "Path to Azure KeyVault storing the secret used for communication to ADFS.",
    ).nullish(),
    "ssoSecretType": z.string().describe(
      "The type of single sign on Secret Type. Known values: SharedKey, Certificate, SharedKeyInKeyVault, CertificateInKeyVault.",
    ).nullish(),
    "preferredAppGroupType": z.string().describe(
      "The type of preferred application group type, default to Desktop Application Group Known values: None, Desktop, RailApplications.",
    ).nullish(),
    "startVMOnConnect": z.boolean().describe(
      "The flag to turn on/off StartVMOnConnect feature.",
    ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Enabled allows this resource to be accessed from both public and private networks, Disabled allows this resource to only be accessed via private endpoints Known values: Enabled, Disabled, EnabledForSessionHostsOnly, EnabledForClientsOnly.",
    ).nullish(),
    "agentUpdate": z.object({
      "type": z.string().describe(
        "The type of maintenance for session host components. Known values: Default, Scheduled.",
      ).nullish(),
      "useSessionHostLocalTime": z.boolean().describe(
        "Whether to use localTime of the virtual machine.",
      ).nullish(),
      "maintenanceWindowTimeZone": z.string().describe(
        "Time zone for maintenance as defined in https://docs.microsoft.com/en-us/dotnet/api/system.timezoneinfo.findsystemtimezonebyid?view=net-5.0. Must be set if useLocalTime is true.",
      ).nullish(),
      "maintenanceWindows": z.union([
        z.array(MaintenanceWindowPropertiesInput),
        z.array(MaintenanceWindowPatchPropertiesInput),
      ]).describe(
        "List of maintenance windows. Maintenance windows are 2 hours long.",
      ).nullish(),
    }).describe(
      "The session host configuration for updating agent, monitoring agent, and stack component.",
    ).nullish(),
    "managedPrivateUDP": z.string().describe(
      "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections Known values: Default, Enabled, Disabled.",
    ).nullish(),
    "directUDP": z.string().describe(
      "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections Known values: Default, Enabled, Disabled.",
    ).nullish(),
    "publicUDP": z.string().describe(
      "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections Known values: Default, Enabled, Disabled.",
    ).nullish(),
    "relayUDP": z.string().describe(
      "Default: AVD-wide settings are used to determine connection availability, Enabled: UDP will attempt this connection type when making connections. This means that this connection is possible, but is not guaranteed, as there are other factors that may prevent this connection type, Disabled: UDP will not attempt this connection type when making connections Known values: Default, Enabled, Disabled.",
    ).nullish(),
    "managementType": z.string().describe(
      "The type of management for this hostpool, Automated or Standard. The default value is Automated. Known values: Automated, Standard.",
    ).nullish(),
    "deploymentScope": z.string().describe(
      "DeploymentScope type for HostPool. Known values: Geographical, Regional.",
    ).nullish(),
    "oboTenantId": z.string().describe(
      "Tenant that the resource is being requested on behalf of.",
    ).nullish(),
    "allowRDPShortPathWithPrivateLink": z.string().describe(
      "Controls if the use of RDPShortPath transport is allowed, possibly bypassing Private Link routes. Known values: Disabled, Enabled.",
    ).nullish(),
    "conditionalRdpProperty": z.string().describe(
      "The conditional RDP properties of the host pool, serialized as a string in the format of `<rdpPropertyName>:<type>:<value>:<conditionType>:<conditionValue>`.",
    ).nullish(),
  }).describe("Detailed properties for HostPool").nullish(),
  "identity": z.union([
    ManagedServiceIdentityInput,
    ManagedServiceIdentityInput.nullable(),
  ]).describe("The managed service identities assigned to this resource.")
    .nullish(),
  "kind": z.string().describe(
    "Metadata used by portal/tooling/etc to render different UX experiences for resources of the same type; e.g. ApiApps are a kind of Microsoft.Web/sites type.  If supported, the resource provider must validate and persist this value. Set at create; cannot change.",
  ).nullish(),
  "managedBy": z.string().describe(
    "The fully qualified resource ID of the resource that manages this resource. Indicates if this resource is managed by another Azure resource. If this is present, complete mode deployment will not delete the resource if it is removed from the template since it is managed by another resource.",
  ).nullish(),
  "plan": PlanInput.describe("Details of the resource plan.").nullish(),
  "sku": SkuInput.describe(
    "The SKU (Stock Keeping Unit) assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DesktopVirtualization/hostPools. Registered at `@swamp/azure/desktopvirtualization/host-pool`. */
export const model = {
  type: "@swamp/azure/desktopvirtualization/host-pool",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DesktopVirtualization/hostPools as last read from Azure",
      schema: HostPool,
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
      description: "A host-pool found by list, named from its ARM ID",
      schema: HostPool,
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
        "Create the host-pool, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a host pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the host-pool is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a host pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Remove a host pool.",
      arguments: z.object({
        "force": z.boolean().describe("Force flag to delete sessionHost.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List host-pool resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
          .describe("Which list operation to call"),
        "pageSize": z.number().int().describe("Number of items per page.")
          .optional(),
        "isDescending": z.boolean().describe(
          "Indicates whether the collection is descending.",
        ).optional(),
        "initialSkip": z.number().int().describe(
          "Initial number of items to skip.",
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
    "import": {
      description:
        "Gets information from a package given the path to the package.",
      arguments: z.object({
        "path": z.string().describe("URI to Image").nullish(),
        "packageArchitecture": z.string().describe(
          "Possible device architectures that an app attach package can be configured for Known values: ARM, ARM64, x86, x64, Neutral, x86a64, ALL.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["import"], "import", args, true),
    },
    "expand": {
      description:
        "Expands and Lists MSIX packages in an Image, given the Image Path.",
      arguments: z.object({
        "uri": z.string().describe("URI to Image").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["expand"], "expand", args, true),
    },
    "listByHostPool": {
      description:
        "List the private link resources available for this hostpool.",
      arguments: z.object({
        "pageSize": z.number().int().describe("Number of items per page.")
          .optional(),
        "isDescending": z.boolean().describe(
          "Indicates whether the collection is descending.",
        ).optional(),
        "initialSkip": z.number().int().describe(
          "Initial number of items to skip.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByHostPool"],
          "listByHostPool",
          args,
          false,
        ),
    },
    "listRegistrationTokens": {
      description:
        "Operation to list the RegistrationTokens associated with the HostPool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listRegistrationTokens"],
          "listRegistrationTokens",
          args,
          false,
          "secretResult",
        ),
    },
    "retrieveRegistrationToken": {
      description: "Registration token of the host pool.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["retrieveRegistrationToken"],
          "retrieveRegistrationToken",
          args,
          false,
          "secretResult",
        ),
    },
    "scalingPlansListByHostPool": {
      description: "List scaling plan associated with hostpool.",
      arguments: z.object({
        "pageSize": z.number().int().describe("Number of items per page.")
          .optional(),
        "isDescending": z.boolean().describe(
          "Indicates whether the collection is descending.",
        ).optional(),
        "initialSkip": z.number().int().describe(
          "Initial number of items to skip.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["scalingPlansListByHostPool"],
          "scalingPlansListByHostPool",
          args,
          false,
        ),
    },
    "userSessionsListByHostPool": {
      description: "A synchronous resource action.",
      arguments: z.object({
        "$filter": z.string().describe(
          "OData filter expression. Valid properties for filtering are userprincipalname and sessionstate.",
        ).optional(),
        "pageSize": z.number().int().describe("Number of items per page.")
          .optional(),
        "isDescending": z.boolean().describe(
          "Indicates whether the collection is descending.",
        ).optional(),
        "initialSkip": z.number().int().describe(
          "Initial number of items to skip.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["userSessionsListByHostPool"],
          "userSessionsListByHostPool",
          args,
          false,
        ),
    },
    "activeSessionHostConfigurationsListByHostPool": {
      description:
        "Operation to list the ActiveSessionHostConfigurations associated with the HostPool",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["activeSessionHostConfigurationsListByHostPool"],
          "activeSessionHostConfigurationsListByHostPool",
          args,
          false,
        ),
    },
  },
};
