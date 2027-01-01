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

// Auto-generated extension model for @swamp/azure/compute/virtual-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/virtualMachines.
 *
 * Describes a Virtual Machine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}",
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
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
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
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}",
    "lro": true,
    "query": [
      {
        "arg": "forceDeletion",
        "wire": "forceDeletion",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/virtualMachines",
    "lro": false,
    "query": [
      {
        "arg": "statusOnly",
        "wire": "statusOnly",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "assessPatches": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/assessPatches",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
    ],
  },
  "attachDetachDataDisks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/attachDetachDataDisks",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "dataDisksToAttach",
        "wire": "dataDisksToAttach",
      },
      {
        "arg": "dataDisksToDetach",
        "wire": "dataDisksToDetach",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
    ],
  },
  "capture": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/capture",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "vhdPrefix",
        "wire": "vhdPrefix",
      },
      {
        "arg": "destinationContainerName",
        "wire": "destinationContainerName",
      },
      {
        "arg": "overwriteVhds",
        "wire": "overwriteVhds",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "convertToManagedDisks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/convertToManagedDisks",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "deallocate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/deallocate",
    "lro": true,
    "query": [
      {
        "arg": "hibernate",
        "wire": "hibernate",
      },
      {
        "arg": "forceDeallocate",
        "wire": "forceDeallocate",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "generalize": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/generalize",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "installPatches": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/installPatches",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "maximumDuration",
        "wire": "maximumDuration",
      },
      {
        "arg": "rebootSetting",
        "wire": "rebootSetting",
      },
      {
        "arg": "windowsParameters",
        "wire": "windowsParameters",
      },
      {
        "arg": "linuxParameters",
        "wire": "linuxParameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
    ],
  },
  "instanceView": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/instanceView",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
    ],
  },
  "performMaintenance": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/performMaintenance",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
    ],
  },
  "powerOff": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/powerOff",
    "lro": true,
    "query": [
      {
        "arg": "skipShutdown",
        "wire": "skipShutdown",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "reapply": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/reapply",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
    ],
  },
  "redeploy": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/redeploy",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "reimage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/reimage",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "tempDisk",
        "wire": "tempDisk",
      },
      {
        "arg": "exactVersion",
        "wire": "exactVersion",
      },
      {
        "arg": "osProfile",
        "wire": "osProfile",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "retrieveBootDiagnosticsData": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/retrieveBootDiagnosticsData",
    "lro": false,
    "query": [
      {
        "arg": "sasUriExpirationTimeInMinutes",
        "wire": "sasUriExpirationTimeInMinutes",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
    ],
  },
  "simulateEviction": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/simulateEviction",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "listAvailableSizes": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/vmSizes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "runCommand": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/runCommand",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "commandId",
        "wire": "commandId",
      },
      {
        "arg": "script",
        "wire": "script",
      },
      {
        "arg": "parameters",
        "wire": "parameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
    ],
  },
  "migrateToVMScaleSet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}/migrateToVirtualMachineScaleSet",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetZone",
        "wire": "targetZone",
      },
      {
        "arg": "targetFaultDomain",
        "wire": "targetFaultDomain",
      },
      {
        "arg": "targetVMSize",
        "wire": "targetVMSize",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "virtualMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachines/{vmName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vmName": "name",
    },
    "knownApiVersions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
      "2024-11-01",
      "2024-07-01",
      "2024-03-01",
      "2023-09-01",
      "2023-07-01",
      "2023-03-01",
      "2022-11-01",
      "2022-08-01",
      "2022-03-01",
      "2021-11-01",
      "2021-07-01",
      "2021-04-01",
      "2021-03-01",
      "2020-12-01",
      "2020-06-01",
      "2019-12-01",
      "2019-07-01",
      "2019-03-01",
      "2018-10-01",
      "2018-06-01",
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-11-01",
        null,
      ],
      [
        "properties.hardwareProfile.vmSizeProperties",
        "2021-07-01",
        null,
      ],
      [
        "properties.hardwareProfile.vmSizeProperties.vCPUsAvailable",
        "2021-07-01",
        null,
      ],
      [
        "properties.hardwareProfile.vmSizeProperties.vCPUsPerCore",
        "2021-07-01",
        null,
      ],
      [
        "properties.hardwareProfile.processorMode",
        "2026-04-01",
        null,
      ],
      [
        "properties.flexProfile",
        "2026-04-01",
        null,
      ],
      [
        "properties.flexProfile.preferredVMSize",
        "2024-11-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy",
        "2024-03-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.userInitiatedRedeploy",
        "2024-03-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.userInitiatedRedeploy.automaticallyApprove",
        "2024-03-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.userInitiatedReboot",
        "2024-03-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.userInitiatedReboot.automaticallyApprove",
        "2024-03-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.scheduledEventsAdditionalPublishingTargets",
        "2024-03-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.scheduledEventsAdditionalPublishingTargets.eventGridAndResourceGraph",
        "2024-03-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.scheduledEventsAdditionalPublishingTargets.eventGridAndResourceGraph.enable",
        "2024-03-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.scheduledEventsAdditionalPublishingTargets.eventGridAndResourceGraph.scheduledEventsApiVersion",
        "2025-04-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.allInstancesDown",
        "2025-04-01",
        null,
      ],
      [
        "properties.scheduledEventsPolicy.allInstancesDown.automaticallyApprove",
        "2025-04-01",
        null,
      ],
      [
        "properties.storageProfile.imageReference.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.imageReference.sharedGalleryImageId",
        "2021-07-01",
        null,
      ],
      [
        "properties.storageProfile.imageReference.communityGalleryImageId",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.writeAcceleratorEnabled",
        "2017-12-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.diffDiskSettings",
        "2018-06-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.diffDiskSettings.option",
        "2018-06-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.diffDiskSettings.placement",
        "2019-12-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.diffDiskSettings.enableFullCaching",
        "2025-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.storageFaultDomainAlignment",
        "2025-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.storageAccountType",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.diskEncryptionSet",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.diskEncryptionSet.id",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.securityProfile",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.securityProfile.securityEncryptionType",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.securityProfile.diskEncryptionSet",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.securityProfile.diskEncryptionSet.id",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties",
        "2026-04-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.tier",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.burstingEnabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.performancePlus",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.optimizedForFrequentAttach",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy.actionOnDiskDelay",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.maxShares",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.networkAccessPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.diskAccessId",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.diskIOPSReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.diskMBpsReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.logicalSectorSize",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.osDisk.deleteOption",
        "2021-03-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].writeAcceleratorEnabled",
        "2017-12-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].storageFaultDomainAlignment",
        "2025-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.storageAccountType",
        "2017-03-30",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.diskEncryptionSet",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.diskEncryptionSet.id",
        "2019-07-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.securityProfile",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.securityProfile.securityEncryptionType",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.securityProfile.diskEncryptionSet",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.securityProfile.diskEncryptionSet.id",
        "2021-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties",
        "2026-04-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.tier",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.burstingEnabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.performancePlus",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.optimizedForFrequentAttach",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy.actionOnDiskDelay",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.maxShares",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.networkAccessPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.diskAccessId",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.diskIOPSReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.diskMBpsReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.logicalSectorSize",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].sourceResource",
        "2024-03-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].sourceResource.id",
        "2024-03-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].toBeDetached",
        "2019-03-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].diskIOPSReadWrite",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].diskMBpsReadWrite",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].detachOption",
        "2020-12-01",
        null,
      ],
      [
        "properties.storageProfile.dataDisks[].deleteOption",
        "2021-03-01",
        null,
      ],
      [
        "properties.storageProfile.diskControllerType",
        "2022-08-01",
        null,
      ],
      [
        "properties.storageProfile.alignRegionalDisksToVMZone",
        "2024-11-01",
        null,
      ],
      [
        "properties.storageProfile.diskApiVersion",
        "2026-04-01",
        null,
      ],
      [
        "properties.additionalCapabilities",
        "2018-06-01",
        null,
      ],
      [
        "properties.additionalCapabilities.ultraSSDEnabled",
        "2018-06-01",
        null,
      ],
      [
        "properties.additionalCapabilities.hibernationEnabled",
        "2021-07-01",
        null,
      ],
      [
        "properties.additionalCapabilities.enableFips1403Encryption",
        "2025-04-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings",
        "2020-06-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings.patchMode",
        "2020-06-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings.enableHotpatching",
        "2020-12-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings.assessmentMode",
        "2021-03-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings.automaticByPlatformSettings",
        "2022-03-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings.automaticByPlatformSettings.rebootSetting",
        "2022-03-01",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings.automaticByPlatformSettings.bypassPlatformSafetyChecksOnUserSchedule",
        "2023-03-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.provisionVMAgent",
        "2018-06-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings",
        "2020-12-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings.patchMode",
        "2020-12-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings.assessmentMode",
        "2021-03-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings.automaticByPlatformSettings",
        "2022-03-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings.automaticByPlatformSettings.rebootSetting",
        "2022-03-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings.automaticByPlatformSettings.bypassPlatformSafetyChecksOnUserSchedule",
        "2023-03-01",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.enableVMAgentPlatformUpdates",
        "2022-08-01",
        null,
      ],
      [
        "properties.osProfile.allowExtensionOperations",
        "2018-06-01",
        null,
      ],
      [
        "properties.osProfile.requireGuestProvisionSignal",
        "2019-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaces[].properties.deleteOption",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkApiVersion",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].name",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.primary",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.deleteOption",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.enableAcceleratedNetworking",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.disableTcpStateTracking",
        "2022-08-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.enableFpga",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.enableIPForwarding",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.networkSecurityGroup",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.networkSecurityGroup.id",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.dnsSettings",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.dnsSettings.dnsServers",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].name",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.subnet",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.subnet.id",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.primary",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.name",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.properties",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.properties.idleTimeoutInMinutes",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.properties.deleteOption",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.properties.dnsSettings",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.properties.ipTags",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.properties.publicIPPrefix",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.properties.publicIPAddressVersion",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.properties.publicIPAllocationMethod",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.sku",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.sku.name",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.sku.tier",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.tags",
        "2025-04-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.privateIPAddressVersion",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.privateIPAddressPrefixLength",
        "2026-04-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.applicationSecurityGroups",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.applicationSecurityGroups[].id",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.applicationGatewayBackendAddressPools",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.applicationGatewayBackendAddressPools[].id",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.loadBalancerBackendAddressPools",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.loadBalancerBackendAddressPools[].id",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.dscpConfiguration",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.dscpConfiguration.id",
        "2021-03-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.auxiliaryMode",
        "2023-07-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].properties.auxiliarySku",
        "2023-07-01",
        null,
      ],
      [
        "properties.networkProfile.networkInterfaceConfigurations[].tags",
        "2025-04-01",
        null,
      ],
      [
        "properties.networkProfile.interconnectGroupProfile",
        "2026-03-01",
        null,
      ],
      [
        "properties.networkProfile.interconnectGroupProfile.interconnectGroup",
        "2024-11-01",
        null,
      ],
      [
        "properties.networkProfile.interconnectGroupProfile.interconnectGroup.id",
        "2024-11-01",
        null,
      ],
      [
        "properties.networkProfile.interconnectGroupProfile.subgroups",
        "2024-11-01",
        null,
      ],
      [
        "properties.networkProfile.interconnectGroupProfile.subgroups[].id",
        "2024-11-01",
        null,
      ],
      [
        "properties.securityProfile",
        "2020-06-01",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings",
        "2020-12-01",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.secureBootEnabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.securityProfile.uefiSettings.vTpmEnabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.securityProfile.encryptionAtHost",
        "2020-06-01",
        null,
      ],
      [
        "properties.securityProfile.securityType",
        "2020-12-01",
        null,
      ],
      [
        "properties.securityProfile.encryptionIdentity",
        "2023-09-01",
        null,
      ],
      [
        "properties.securityProfile.encryptionIdentity.userAssignedIdentityResourceId",
        "2023-09-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings",
        "2023-09-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.enabled",
        "2023-09-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.mode",
        "2023-09-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.keyIncarnationId",
        "2023-09-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.wireServer",
        "2024-11-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.wireServer.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.wireServer.inVMAccessControlProfileReferenceId",
        "2024-11-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.wireServer.useLocalFileRules",
        "2026-04-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.imds",
        "2024-11-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.imds.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.imds.inVMAccessControlProfileReferenceId",
        "2024-11-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.imds.useLocalFileRules",
        "2026-04-01",
        null,
      ],
      [
        "properties.securityProfile.proxyAgentSettings.addProxyAgentExtension",
        "2025-04-01",
        null,
      ],
      [
        "properties.virtualMachineScaleSet",
        "2019-03-01",
        null,
      ],
      [
        "properties.virtualMachineScaleSet.id",
        "2019-03-01",
        null,
      ],
      [
        "properties.proximityPlacementGroup",
        "2018-04-01",
        null,
      ],
      [
        "properties.proximityPlacementGroup.id",
        "2018-04-01",
        null,
      ],
      [
        "properties.priority",
        "2019-03-01",
        null,
      ],
      [
        "properties.evictionPolicy",
        "2019-03-01",
        null,
      ],
      [
        "properties.billingProfile",
        "2019-03-01",
        null,
      ],
      [
        "properties.billingProfile.maxPrice",
        "2019-03-01",
        null,
      ],
      [
        "properties.host",
        "2019-03-01",
        null,
      ],
      [
        "properties.host.id",
        "2019-03-01",
        null,
      ],
      [
        "properties.hostGroup",
        "2020-06-01",
        null,
      ],
      [
        "properties.hostGroup.id",
        "2020-06-01",
        null,
      ],
      [
        "properties.extensionsTimeBudget",
        "2020-06-01",
        null,
      ],
      [
        "properties.platformFaultDomain",
        "2020-12-01",
        null,
      ],
      [
        "properties.scheduledEventsProfile",
        "2021-03-01",
        null,
      ],
      [
        "properties.scheduledEventsProfile.terminateNotificationProfile",
        "2021-03-01",
        null,
      ],
      [
        "properties.scheduledEventsProfile.terminateNotificationProfile.notBeforeTimeout",
        "2021-03-01",
        null,
      ],
      [
        "properties.scheduledEventsProfile.terminateNotificationProfile.enable",
        "2021-03-01",
        null,
      ],
      [
        "properties.scheduledEventsProfile.osImageNotificationProfile",
        "2022-11-01",
        null,
      ],
      [
        "properties.scheduledEventsProfile.osImageNotificationProfile.notBeforeTimeout",
        "2022-11-01",
        null,
      ],
      [
        "properties.scheduledEventsProfile.osImageNotificationProfile.enable",
        "2022-11-01",
        null,
      ],
      [
        "properties.userData",
        "2021-03-01",
        null,
      ],
      [
        "properties.capacityReservation",
        "2021-04-01",
        null,
      ],
      [
        "properties.capacityReservation.capacityReservationGroup",
        "2021-04-01",
        null,
      ],
      [
        "properties.capacityReservation.capacityReservationGroup.id",
        "2021-04-01",
        null,
      ],
      [
        "properties.capacityReservation.disableCapacityReservationAssignment",
        "2026-04-01",
        null,
      ],
      [
        "properties.interconnectBlockProfile",
        "2026-03-01",
        null,
      ],
      [
        "properties.interconnectBlockProfile.interconnectBlock",
        "2024-11-01",
        null,
      ],
      [
        "properties.interconnectBlockProfile.interconnectBlock.id",
        "2024-11-01",
        null,
      ],
      [
        "properties.applicationProfile",
        "2021-07-01",
        null,
      ],
      [
        "properties.applicationProfile.galleryApplications",
        "2021-07-01",
        null,
      ],
      [
        "properties.applicationProfile.galleryApplications[].tags",
        "2021-07-01",
        null,
      ],
      [
        "properties.applicationProfile.galleryApplications[].order",
        "2021-07-01",
        null,
      ],
      [
        "properties.applicationProfile.galleryApplications[].packageReferenceId",
        "2021-07-01",
        null,
      ],
      [
        "properties.applicationProfile.galleryApplications[].configurationReference",
        "2021-07-01",
        null,
      ],
      [
        "properties.applicationProfile.galleryApplications[].treatFailureAsDeploymentFailure",
        "2022-03-01",
        null,
      ],
      [
        "properties.applicationProfile.galleryApplications[].enableAutomaticUpgrade",
        "2022-03-01",
        null,
      ],
      [
        "properties.resiliencyProfile",
        "2025-11-01",
        null,
      ],
      [
        "properties.resiliencyProfile.zoneMovement",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyProfile.zoneMovement.isEnabled",
        "2024-11-01",
        null,
      ],
      [
        "identity",
        "2016-03-30",
        null,
      ],
      [
        "identity.type",
        "2016-03-30",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2018-06-01",
        null,
      ],
      [
        "zones",
        "2017-03-30",
        null,
      ],
      [
        "extendedLocation",
        "2020-12-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2020-12-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2020-12-01",
        null,
      ],
      [
        "placement",
        "2024-11-01",
        null,
      ],
      [
        "placement.zonePlacementPolicy",
        "2024-11-01",
        null,
      ],
      [
        "placement.includeZones",
        "2024-11-01",
        null,
      ],
      [
        "placement.excludeZones",
        "2024-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VMSizePropertiesInput = z.object({
  "vCPUsAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list).",
  ).nullish(),
  "vCPUsPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list). **Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const HardwareProfileInput = z.object({
  "vmSize": z.string().describe(
    "Specifies the size of the virtual machine. The enum data type is currently deprecated and will be removed by December 23rd 2023. The recommended way to get the list of available sizes is using these APIs: [List all available virtual machine sizes in an availability set](https://docs.microsoft.com/rest/api/compute/availabilitysets/listavailablesizes), [List all available virtual machine sizes in a region]( https://docs.microsoft.com/rest/api/compute/resourceskus/list), [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes). For more information about virtual machine sizes, see [Sizes for virtual machines](https://docs.microsoft.com/azure/virtual-machines/sizes). The available VM sizes depend on region and availability set. Known values: Basic_A0, Basic_A1, Basic_A2, Basic_A3, Basic_A4, Standard_A0, Standard_A1, Standard_A2, Standard_A3, Standard_A4, Standard_A5, Standard_A6, Standard_A7, Standard_A8, Standard_A9, Standard_A10, Standard_A11, Standard_A1_v2, Standard_A2_v2, Standard_A4_v2, Standard_A8_v2, Standard_A2m_v2, Standard_A4m_v2, Standard_A8m_v2, Standard_B1s, Standard_B1ms, Standard_B2s, Standard_B2ms, Standard_B4ms, Standard_B8ms, Standard_D1, Standard_D2, Standard_D3, Standard_D4, Standard_D11, Standard_D12, Standard_D13, Standard_D14, Standard_D1_v2, Standard_D2_v2, Standard_D3_v2, Standard_D4_v2, Standard_D5_v2, Standard_D2_v3, Standard_D4_v3, Standard_D8_v3, Standard_D16_v3, Standard_D32_v3, Standard_D64_v3, Standard_D2s_v3, Standard_D4s_v3, Standard_D8s_v3, Standard_D16s_v3, Standard_D32s_v3, Standard_D64s_v3, Standard_D11_v2, Standard_D12_v2, Standard_D13_v2, Standard_D14_v2, Standard_D15_v2, Standard_DS1, Standard_DS2, Standard_DS3, Standard_DS4, Standard_DS11, Standard_DS12, Standard_DS13, Standard_DS14, Standard_DS1_v2, Standard_DS2_v2, Standard_DS3_v2, Standard_DS4_v2, Standard_DS5_v2, Standard_DS11_v2, Standard_DS12_v2, Standard_DS13_v2, Standard_DS14_v2, Standard_DS15_v2, Standard_DS13-4_v2, Standard_DS13-2_v2, Standard_DS14-8_v2, Standard_DS14-4_v2, Standard_E2_v3, Standard_E4_v3, Standard_E8_v3, Standard_E16_v3, Standard_E32_v3, Standard_E64_v3, Standard_E2s_v3, Standard_E4s_v3, Standard_E8s_v3, Standard_E16s_v3, Standard_E32s_v3, Standard_E64s_v3, Standard_E32-16_v3, Standard_E32-8s_v3, Standard_E64-32s_v3, Standard_E64-16s_v3, Standard_F1, Standard_F2, Standard_F4, Standard_F8, Standard_F16, Standard_F1s, Standard_F2s, Standard_F4s, Standard_F8s, Standard_F16s, Standard_F2s_v2, Standard_F4s_v2, Standard_F8s_v2, Standard_F16s_v2, Standard_F32s_v2, Standard_F64s_v2, Standard_F72s_v2, Standard_G1, Standard_G2, Standard_G3, Standard_G4, Standard_G5, Standard_GS1, Standard_GS2, Standard_GS3, Standard_GS4, Standard_GS5, Standard_GS4-8, Standard_GS4-4, Standard_GS5-16, Standard_GS5-8, Standard_H8, Standard_H16, Standard_H8m, Standard_H16m, Standard_H16r, Standard_H16mr, Standard_L4s, Standard_L8s, Standard_L16s, Standard_L32s, Standard_M64s, Standard_M64ms, Standard_M128s, Standard_M128ms, Standard_M64-32ms, Standard_M64-16ms, Standard_M128-64ms, Standard_M128-32ms, Standard_NC6, Standard_NC12, Standard_NC24, Standard_NC24r, Standard_NC6s_v2, Standard_NC12s_v2, Standard_NC24s_v2, Standard_NC24rs_v2, Standard_NC6s_v3, Standard_NC12s_v3, Standard_NC24s_v3, Standard_NC24rs_v3, Standard_ND6s, Standard_ND12s, Standard_ND24s, Standard_ND24rs, Standard_NV6, Standard_NV12, Standard_NV24.",
  ).nullish(),
  "vmSizeProperties": VMSizePropertiesInput.describe(
    "Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2021-07-01. This feature is still in preview mode and is not supported for VirtualMachineScaleSet. Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.",
  ).nullish(),
  "processorMode": z.string().describe(
    "Specifies the processor mode for the virtual machine or virtual machine scale set. Optional; if omitted, the platform default applies (currently Deterministic). This property can be updated on a running VM or VMSS without deallocation or reboot. Minimum api-version: 2026-04-01. Known values: Deterministic, Opportunistic.",
  ).nullish(),
});

const FlexProfileInput = z.object({
  "preferredVMSize": z.string().describe(
    "Specifies the preferred VM size, for example Standard_D4s_v5. Azure may deploy a compatible alternative size based on capacity and placement considerations. Supported VM families for FlexProfile may vary by region. The recommended way to get the list of available sizes is using these APIs: [List all available virtual machine sizes in a region](https://docs.microsoft.com/rest/api/compute/resourceskus/list), [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes).",
  ),
});

const UserInitiatedRedeployInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Redeploy Scheduled Event related configurations.",
  ).nullish(),
});

const UserInitiatedRebootInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Reboot Scheduled Event related configurations.",
  ).nullish(),
});

const EventGridAndResourceGraphInput = z.object({
  "enable": z.boolean().describe(
    "Specifies if event grid and resource graph is enabled for Scheduled event related configurations.",
  ).nullish(),
  "scheduledEventsApiVersion": z.string().describe(
    "Specifies the api-version to determine which Scheduled Events configuration schema version will be delivered.",
  ).nullish(),
});

const ScheduledEventsAdditionalPublishingTargetsInput = z.object({
  "eventGridAndResourceGraph": EventGridAndResourceGraphInput.describe(
    "The configuration parameters used while creating eventGridAndResourceGraph Scheduled Event setting.",
  ).nullish(),
});

const AllInstancesDownInput = z.object({
  "automaticallyApprove": z.boolean().describe(
    "Specifies if Scheduled Events should be auto-approved when all instances are down.\nits default value is true",
  ).nullish(),
});

const ScheduledEventsPolicyInput = z.object({
  "userInitiatedRedeploy": UserInitiatedRedeployInput.describe(
    "The configuration parameters used while creating userInitiatedRedeploy scheduled event setting creation.",
  ).nullish(),
  "userInitiatedReboot": UserInitiatedRebootInput.describe(
    "The configuration parameters used while creating userInitiatedReboot scheduled event setting creation.",
  ).nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargetsInput.describe(
      "The configuration parameters used while publishing scheduledEventsAdditionalPublishingTargets.",
    ).nullish(),
  "allInstancesDown": AllInstancesDownInput.describe(
    "The configuration parameters used while creating AllInstancesDown scheduled event setting creation.",
  ).nullish(),
});

const ImageReferenceInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
  "publisher": z.string().describe("The image publisher.").nullish(),
  "offer": z.string().describe(
    "Specifies the offer of the platform image or marketplace image used to create the virtual machine.",
  ).nullish(),
  "sku": z.string().describe("The image SKU.").nullish(),
  "version": z.string().describe(
    "Specifies the version of the platform image or marketplace image used to create the virtual machine. The allowed formats are Major.Minor.Build or 'latest'. Major, Minor, and Build are decimal numbers. Specify 'latest' to use the latest version of an image available at deploy time. Even if you use 'latest', the VM image will not automatically update after deploy time even if a new version becomes available. Please do not use field 'version' for gallery image deployment, gallery image should always use 'id' field for deployment, to use 'latest' version of gallery image, just set '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{imageName}' in the 'id' field without version input.",
  ).nullish(),
  "sharedGalleryImageId": z.string().describe(
    "Specified the shared gallery image unique id for vm deployment. This can be fetched from shared gallery image GET call.",
  ).nullish(),
  "communityGalleryImageId": z.string().describe(
    "Specified the community gallery image unique id for vm deployment. This can be fetched from community gallery image GET call.",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const KeyVaultSecretReferenceInput = z.object({
  "secretUrl": z.string().describe(
    "The URL referencing a secret in a Key Vault.",
  ),
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing the secret.",
  ),
});

const KeyVaultKeyReferenceInput = z.object({
  "keyUrl": z.string().describe(
    "The URL referencing a key encryption key in Key Vault.",
  ),
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing the key.",
  ),
});

const DiskEncryptionSettingsInput = z.object({
  "diskEncryptionKey": KeyVaultSecretReferenceInput.describe(
    "Specifies the location of the disk encryption key, which is a Key Vault Secret.",
  ).nullish(),
  "keyEncryptionKey": KeyVaultKeyReferenceInput.describe(
    "Specifies the location of the key encryption key in Key Vault.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specifies whether disk encryption should be enabled on the virtual machine.",
  ).nullish(),
});

const VirtualHardDiskInput = z.object({
  "uri": z.string().describe("Specifies the virtual hard disk's uri.")
    .nullish(),
});

const DiffDiskSettingsInput = z.object({
  "option": z.string().describe(
    "Specifies the ephemeral disk settings for operating system disk. Known values: Local.",
  ).nullish(),
  "placement": z.string().describe(
    "Specifies the ephemeral disk placement for operating system disk. Possible values are: **CacheDisk,** **ResourceDisk,** **NvmeDisk.** The defaulting behavior is: **CacheDisk** if one is configured for the VM size otherwise **ResourceDisk** or **NvmeDisk** is used. Refer to the VM size documentation for Windows VM at https://docs.microsoft.com/azure/virtual-machines/windows/sizes and Linux VM at https://docs.microsoft.com/azure/virtual-machines/linux/sizes to check which VM sizes exposes a cache disk. Minimum api-version for NvmeDisk: 2024-03-01. Known values: CacheDisk, ResourceDisk, NvmeDisk.",
  ).nullish(),
  "enableFullCaching": z.boolean().describe(
    "Specifies whether or not to enable full caching for this VM which will cache the OS disk locally on the host and make this VM more resilient to storage outages",
  ).nullish(),
});

const DiskEncryptionSetParametersInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
});

const VMDiskSecurityProfileInput = z.object({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob, VMGuestStateOnly for encryption of just the VMGuestState blob, and NonPersistedTPM for not persisting firmware state in the VMGuestState blob.. **Note:** It can be set for only Confidential VMs. Known values: VMGuestStateOnly, DiskWithVMGuestState, NonPersistedTPM.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob.",
  ).nullish(),
});

const DiskAvailabilityPolicyInput = z.object({
  "actionOnDiskDelay": z.string().describe(
    "Determines how to handle disks with slow I/O. Known values: None, AutomaticReattach.",
  ).nullish(),
});

const ManagedDiskPropertiesInput = z.object({
  "tier": z.string().describe(
    "Performance tier of the disk (e.g., P4, S10) as described here: https://azure.microsoft.com/en-us/pricing/details/managed-disks/. Does not apply to Ultra disks.",
  ).nullish(),
  "burstingEnabled": z.boolean().describe(
    "Set to true to enable bursting beyond the provisioned performance target of the disk. Bursting is disabled by default. Does not apply to Ultra disks.",
  ).nullish(),
  "performancePlus": z.boolean().describe(
    "Set this flag to true to get a boost on the performance target of the disk deployed. This flag can only be set on disk creation time and cannot be disabled after enabled.",
  ).nullish(),
  "optimizedForFrequentAttach": z.boolean().describe(
    "Setting this property to true improves reliability and performance of data disks that are frequently (more than 5 times a day) detached from one virtual machine and attached to another. This property should not be set for disks that are not detached and attached frequently as it causes the disks to not align with the fault domain of the virtual machine.",
  ).nullish(),
  "availabilityPolicy": DiskAvailabilityPolicyInput.describe(
    "In the case of an availability or connectivity issue with the disk, specify the behavior of your VM.",
  ).nullish(),
  "maxShares": z.number().int().describe(
    "The maximum number of VMs that can attach to the disk at the same time. Value greater than one indicates a disk that can be mounted on multiple VMs at the same time. Applies to data disks only.",
  ).nullish(),
  "networkAccessPolicy": z.string().describe(
    "Policy for accessing the disk via network. Known values: AllowAll, AllowPrivate, DenyAll.",
  ).nullish(),
  "diskAccessId": z.string().describe(
    "Azure resource Id of the DiskAccess resource for using private endpoints on disks.",
  ).nullish(),
  "diskIOPSReadOnly": z.number().int().describe(
    "The total number of IOPS that will be allowed across all VMs mounting the shared disk as ReadOnly. One operation can transfer between 4k and 256k bytes.",
  ).nullish(),
  "diskMBpsReadOnly": z.number().int().describe(
    "The total throughput (MBps) that will be allowed across all VMs mounting the shared disk as ReadOnly. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.",
  ).nullish(),
  "logicalSectorSize": z.number().int().describe(
    "Logical sector size in bytes for Ultra Disks. Supported values are 512 and 4096. 4096 is the default.",
  ).nullish(),
});

const AdditionalDiskPropertiesInput = z.object({
  "managedDiskProperties": ManagedDiskPropertiesInput.describe(
    "Specifies the managed disk properties that can be set at the time of implicit creation of the disk.",
  ).nullish(),
});

const ManagedDiskParametersInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk. Known values: Standard_LRS, Premium_LRS, StandardSSD_LRS, UltraSSD_LRS, Premium_ZRS, StandardSSD_ZRS, PremiumV2_LRS.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk.",
  ).nullish(),
  "securityProfile": VMDiskSecurityProfileInput.describe(
    "Specifies the security profile for the managed disk.",
  ).nullish(),
  "additionalDiskProperties": AdditionalDiskPropertiesInput.describe(
    "Specifies additional properties for the managed disk that can be set at the time of implicit creation of the disk. This property is not captured for Restore Points.",
  ).nullish(),
});

const OSDiskInput = z.object({
  "osType": z.enum(["Windows", "Linux"]).describe(
    "This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. Possible values are: **Windows,** **Linux.**",
  ).nullish(),
  "encryptionSettings": DiskEncryptionSettingsInput.describe(
    "Specifies the encryption settings for the OS Disk. Minimum api-version: 2015-06-15.",
  ).nullish(),
  "name": z.string().describe("The disk name.").nullish(),
  "vhd": VirtualHardDiskInput.describe("The virtual hard disk.").nullish(),
  "image": VirtualHardDiskInput.describe(
    "The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.",
  ).nullish(),
  "caching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The defaulting behavior is: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "diffDiskSettings": DiffDiskSettingsInput.describe(
    "Specifies the ephemeral Disk Settings for the operating system disk used by the virtual machine.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machine disk should be created. Possible values are **Attach:** This value is used when you are using a specialized disk to create the virtual machine. **FromImage:** This value is used when you are using an image to create the virtual machine. If you are using a platform image, you should also use the imageReference element described above. If you are using a marketplace image, you should also use the plan element previously described. Known values: FromImage, Empty, Attach, Copy, Restore.",
  ),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "storageFaultDomainAlignment": z.string().describe(
    "Specifies the storage fault domain alignment type for the disk. Known values: Aligned, BestEffortAligned.",
  ).nullish(),
  "managedDisk": ManagedDiskParametersInput.describe(
    "The managed disk parameters.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether OS Disk should be deleted or detached upon VM deletion. Possible values are: **Delete.** If this value is used, the OS disk is deleted when VM is deleted. **Detach.** If this value is used, the os disk is retained after VM is deleted. The default value is set to **Detach**. For an ephemeral OS Disk, the default value is set to **Delete**. The user cannot change the delete option for an ephemeral OS Disk. Known values: Delete, Detach.",
  ).nullish(),
});

const ApiEntityReferenceInput = z.object({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const DataDiskInput = z.object({
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.",
  ),
  "name": z.string().describe("The disk name.").nullish(),
  "vhd": VirtualHardDiskInput.describe("The virtual hard disk.").nullish(),
  "image": VirtualHardDiskInput.describe(
    "The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.",
  ).nullish(),
  "caching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The defaulting behavior is: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machine disk should be created. Possible values are **Attach:** This value is used when you are using a specialized disk to create the virtual machine. **FromImage:** This value is used when you are using an image to create the virtual machine data disk. If you are using a platform image, you should also use the imageReference element described above. If you are using a marketplace image, you should also use the plan element previously described. **Empty:** This value is used when creating an empty data disk. **Copy:** This value is used to create a data disk from a snapshot or another disk. **Restore:** This value is used to create a data disk from a disk restore point. Known values: FromImage, Empty, Attach, Copy, Restore.",
  ),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "storageFaultDomainAlignment": z.string().describe(
    "Specifies the storage fault domain alignment type for the disk. Known values: Aligned, BestEffortAligned.",
  ).nullish(),
  "managedDisk": ManagedDiskParametersInput.describe(
    "The managed disk parameters.",
  ).nullish(),
  "sourceResource": ApiEntityReferenceInput.describe(
    "The source resource identifier. It can be a snapshot, or disk restore point from which to create a disk.",
  ).nullish(),
  "toBeDetached": z.boolean().describe(
    "Specifies whether the data disk is in process of detachment from the VirtualMachine/VirtualMachineScaleset",
  ).nullish(),
  "diskIOPSReadWrite": z.number().int().describe(
    "Specifies the Read-Write IOPS for the managed disk when StorageAccountType is UltraSSD_LRS.",
  ).nullish(),
  "diskMBpsReadWrite": z.number().int().describe(
    "Specifies the bandwidth in MB per second for the managed disk when StorageAccountType is UltraSSD_LRS.",
  ).nullish(),
  "detachOption": z.string().describe(
    "Specifies the detach behavior to be used while detaching a disk or which is already in the process of detachment from the virtual machine. Supported values: **ForceDetach.** detachOption: **ForceDetach** is applicable only for managed data disks. If a previous detachment attempt of the data disk did not complete due to an unexpected failure from the virtual machine and the disk is still not released then use force-detach as a last resort option to detach the disk forcibly from the VM. All writes might not have been flushed when using this detach behavior. **This feature is still in preview**. To force-detach a data disk update toBeDetached to 'true' along with setting detachOption: 'ForceDetach'. Known values: ForceDetach.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether data disk should be deleted or detached upon VM deletion. Possible values are: **Delete.** If this value is used, the data disk is deleted when VM is deleted. **Detach.** If this value is used, the data disk is retained after VM is deleted. The default value is set to **Detach**. Known values: Delete, Detach.",
  ).nullish(),
});

const StorageProfileInput = z.object({
  "imageReference": ImageReferenceInput.describe(
    "Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.",
  ).nullish(),
  "osDisk": OSDiskInput.describe(
    "Specifies information about the operating system disk used by the virtual machine. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "dataDisks": z.array(DataDiskInput).describe(
    "Specifies the parameters that are used to add a data disk to a virtual machine. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "diskControllerType": z.string().describe(
    "Specifies the disk controller type configured for the VM. **Note:** This property will be set to the default disk controller type if not specified provided virtual machine is being created with 'hyperVGeneration' set to V2 based on the capabilities of the operating system disk and VM size from the the specified minimum api version. You need to deallocate the VM before updating its disk controller type unless you are updating the VM size in the VM configuration which implicitly deallocates and reallocates the VM. Minimum api-version: 2022-08-01. Known values: SCSI, NVMe.",
  ).nullish(),
  "alignRegionalDisksToVMZone": z.boolean().describe(
    "Specifies whether the regional disks should be aligned/moved to the VM zone. This is applicable **only** for VMs with placement.zonePlacementPolicy set to **Any**. Please note that this change is irreversible. Minimum api-version: 2024-11-01.",
  ).nullish(),
  "diskApiVersion": z.string().describe(
    'Specifies the Disk API version used when applying additionalDiskProperties to managed disks. The value must be in the format YYYY-MM-DD (e.g., "2026-03-02"). Known values: 2025-01-02, 2026-03-02.',
  ).nullish(),
});

const AdditionalCapabilitiesInput = z.object({
  "ultraSSDEnabled": z.boolean().describe(
    "The flag that enables or disables a capability to have one or more managed data disks with UltraSSD_LRS storage account type on the VM or VMSS. Managed disks with storage account type UltraSSD_LRS can be added to a virtual machine or virtual machine scale set only if this property is enabled.",
  ).nullish(),
  "hibernationEnabled": z.boolean().describe(
    "The flag that enables or disables hibernation capability on the VM.",
  ).nullish(),
  "enableFips1403Encryption": z.boolean().describe(
    "The flag enables the usage of FIPS 140-3 compliant cryptography on the protectedSettings of an extension. Learn more at: https://aka.ms/linuxagentfipssupport.",
  ).nullish(),
});

const AdditionalUnattendContentInput = z.object({
  "passName": z.enum(["OobeSystem"]).describe(
    "The pass name. Currently, the only allowable value is OobeSystem.",
  ).nullish(),
  "componentName": z.enum(["Microsoft-Windows-Shell-Setup"]).describe(
    "The component name. Currently, the only allowable value is Microsoft-Windows-Shell-Setup.",
  ).nullish(),
  "settingName": z.enum(["AutoLogon", "FirstLogonCommands"]).describe(
    "Specifies the name of the setting to which the content applies. Possible values are: FirstLogonCommands and AutoLogon.",
  ).nullish(),
  "content": z.string().describe(
    "Specifies the XML formatted content that is added to the unattend.xml file for the specified path and component. The XML must be less than 4KB and must include the root element for the setting or feature that is being inserted.",
  ).nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettingsInput = z.object({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation operations. Known values: Unknown, IfRequired, Never, Always.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const PatchSettingsInput = z.object({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **Manual** - You  control the application of patches to a virtual machine. You do this by applying patches manually inside the VM. In this mode, automatic updates are disabled; the property WindowsConfiguration.enableAutomaticUpdates must be false<br /><br /> **AutomaticByOS** - The virtual machine will automatically be updated by the OS. The property WindowsConfiguration.enableAutomaticUpdates must be true. <br /><br /> **AutomaticByPlatform** - the virtual machine will automatically updated by the platform. The properties provisionVMAgent and WindowsConfiguration.enableAutomaticUpdates must be true Known values: Manual, AutomaticByOS, AutomaticByPlatform.",
  ).nullish(),
  "enableHotpatching": z.boolean().describe(
    "Enables customers to patch their Azure VMs without requiring a reboot. For enableHotpatching, the 'provisionVMAgent' must be set to true and 'patchMode' must be set to 'AutomaticByPlatform'.",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest patch assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine.<br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true. Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "automaticByPlatformSettings":
    WindowsVMGuestPatchAutomaticByPlatformSettingsInput.describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Windows.",
    ).nullish(),
});

const WinRMListenerInput = z.object({
  "protocol": z.enum(["Http", "Https"]).describe(
    "Specifies the protocol of WinRM listener. Possible values are: **http,** **https.**",
  ).nullish(),
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  "data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>  "password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
});

const WinRMConfigurationInput = z.object({
  "listeners": z.array(WinRMListenerInput).describe(
    "The list of Windows Remote Management listeners",
  ).nullish(),
});

const WindowsConfigurationInput = z.object({
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual machine. When this property is not specified in the request body, it is set to true by default. This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.",
  ).nullish(),
  "enableAutomaticUpdates": z.boolean().describe(
    "Indicates whether Automatic Updates is enabled for the Windows virtual machine. Default value is true. For virtual machine scale sets, this property can be updated and updates will take effect on OS reprovisioning.",
  ).nullish(),
  "timeZone": z.string().describe(
    'Specifies the time zone of the virtual machine. e.g. "Pacific Standard Time". Possible values can be [TimeZoneInfo.Id](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.id?#System_TimeZoneInfo_Id) value from time zones returned by [TimeZoneInfo.GetSystemTimeZones](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.getsystemtimezones).',
  ).nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContentInput).describe(
    "Specifies additional base-64 encoded XML formatted information that can be included in the Unattend.xml file, which is used by Windows Setup.",
  ).nullish(),
  "patchSettings": PatchSettingsInput.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Windows.",
  ).nullish(),
  "winRM": WinRMConfigurationInput.describe(
    "Specifies the Windows Remote Management listeners. This enables remote Windows PowerShell.",
  ).nullish(),
});

const SshPublicKeyInput = z.object({
  "path": z.string().describe(
    "Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
  ).nullish(),
  "keyData": z.string().describe(
    "SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. For creating ssh keys, see [Create SSH keys on Linux and Mac for Linux VMs in Azure]https://docs.microsoft.com/azure/virtual-machines/linux/create-ssh-keys-detailed).",
  ).nullish(),
});

const SshConfigurationInput = z.object({
  "publicKeys": z.array(SshPublicKeyInput).describe(
    "The list of SSH public keys used to authenticate with linux based VMs.",
  ).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettingsInput = z.object({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation operations. Known values: Unknown, IfRequired, Never, Always.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const LinuxPatchSettingsInput = z.object({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - The virtual machine's default patching configuration is used. <br /><br /> **AutomaticByPlatform** - The virtual machine will be automatically updated by the platform. The property provisionVMAgent must be true Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest Patch Assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine. <br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true. Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "automaticByPlatformSettings":
    LinuxVMGuestPatchAutomaticByPlatformSettingsInput.describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Linux.",
    ).nullish(),
});

const LinuxConfigurationInput = z.object({
  "disablePasswordAuthentication": z.boolean().describe(
    "Specifies whether password authentication should be disabled.",
  ).nullish(),
  "ssh": SshConfigurationInput.describe(
    "Specifies the ssh key configuration for a Linux OS.",
  ).nullish(),
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual machine. When this property is not specified in the request body, default behavior is to set it to true. This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.",
  ).nullish(),
  "patchSettings": LinuxPatchSettingsInput.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Linux.",
  ).nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().describe(
    "Indicates whether VMAgent Platform Updates is enabled for the Linux virtual machine. Default value is false.\nThis property is planned for deprecation and is managed by the platform. Customers cannot modify it through the API.",
  ).nullish(),
});

const VaultCertificateInput = z.object({
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be It is the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  "data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>  "password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
  "certificateStore": z.string().describe(
    "For Windows VMs, specifies the certificate store on the Virtual Machine to which the certificate should be added. The specified certificate store is implicitly in the LocalMachine account. For Linux VMs, the certificate file is placed under the /var/lib/waagent directory, with the file name &lt;UppercaseThumbprint&gt;.crt for the X509 certificate file and &lt;UppercaseThumbprint&gt;.prv for private key. Both of these files are .pem formatted.",
  ).nullish(),
});

const VaultSecretGroupInput = z.object({
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing all of the certificates in VaultCertificates.",
  ).nullish(),
  "vaultCertificates": z.array(VaultCertificateInput).describe(
    "The list of key vault references in SourceVault which contain certificates.",
  ).nullish(),
});

const OSProfileInput = z.object({
  "computerName": z.string().describe(
    "Specifies the host OS name of the virtual machine. This name cannot be updated after the VM is created. **Max-length (Windows):** 15 characters. **Max-length (Linux):** 64 characters. For naming conventions and restrictions see [Azure infrastructure services implementation guidelines](https://docs.microsoft.com/azure/azure-resource-manager/management/resource-name-rules).",
  ).nullish(),
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> This property cannot be updated after the VM is created. <br><br> **Windows-only restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters.',
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
  ).nullish(),
  "customData": z.string().describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. **Note: Do not pass any secrets or passwords in customData property.** This property cannot be updated after the VM is created. The property 'customData' is passed to the VM to be saved as a file, for more information see [Custom Data on Azure VMs](https://azure.microsoft.com/blog/custom-data-and-cloud-init-on-windows-azure/). For using cloud-init for your Linux VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init).",
  ).nullish(),
  "windowsConfiguration": WindowsConfigurationInput.describe(
    "Specifies Windows operating system settings on the virtual machine.",
  ).nullish(),
  "linuxConfiguration": LinuxConfigurationInput.describe(
    "Specifies the Linux operating system settings on the virtual machine. For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/linux/endorsed-distros).",
  ).nullish(),
  "secrets": z.array(VaultSecretGroupInput).describe(
    "Specifies set of certificates that should be installed onto the virtual machine. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "allowExtensionOperations": z.boolean().describe(
    "Specifies whether extension operations should be allowed on the virtual machine. This may only be set to False when no extensions are present on the virtual machine.",
  ).nullish(),
  "requireGuestProvisionSignal": z.boolean().describe(
    "Optional property which must either be set to True or omitted.",
  ).nullish(),
});

const NetworkInterfaceReferencePropertiesInput = z.object({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted Known values: Delete, Detach.",
  ).nullish(),
});

const NetworkInterfaceReferenceInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
  "properties": NetworkInterfaceReferencePropertiesInput.describe(
    "Describes a network interface reference properties.",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceDnsSettingsConfigurationInput = z.object({
  "dnsServers": z.array(z.string()).describe("List of DNS servers IP addresses")
    .nullish(),
});

const VirtualMachinePublicIPAddressDnsSettingsConfigurationInput = z.object({
  "domainNameLabel": z.string().describe(
    "The Domain name label prefix of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the domain name label and vm network profile unique ID.",
  ),
  "domainNameLabelScope": z.string().describe(
    "The Domain name label scope of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the hashed domain name label with policy according to the domain name label scope and vm network profile unique ID. Known values: TenantReuse, SubscriptionReuse, ResourceGroupReuse, NoReuse.",
  ).nullish(),
});

const VirtualMachineIpTagInput = z.object({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ).nullish(),
  "firstPartyServiceTagId": z.string().describe(
    "The first party service tag resource identifier associated with the public IP address.",
  ).nullish(),
});

const VirtualMachinePublicIPAddressConfigurationPropertiesInput = z.object({
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the public IP address.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the public IP address when the VM is deleted Known values: Delete, Detach.",
  ).nullish(),
  "dnsSettings": VirtualMachinePublicIPAddressDnsSettingsConfigurationInput
    .describe("The dns settings to be applied on the publicIP addresses .")
    .nullish(),
  "ipTags": z.array(VirtualMachineIpTagInput).describe(
    "The list of IP tags associated with the public IP address.",
  ).nullish(),
  "publicIPPrefix": SubResourceInput.describe(
    "The PublicIPPrefix from which to allocate publicIP addresses.",
  ).nullish(),
  "publicIPAddressVersion": z.string().describe(
    "Available from Api-Version 2019-07-01 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Possible values are: 'IPv4' and 'IPv6'. Known values: IPv4, IPv6.",
  ).nullish(),
  "publicIPAllocationMethod": z.string().describe(
    "Specify the public IP allocation type Known values: Dynamic, Static.",
  ).nullish(),
});

const PublicIPAddressSkuInput = z.object({
  "name": z.string().describe(
    "Specify public IP sku name Known values: Basic, Standard.",
  ).nullish(),
  "tier": z.string().describe(
    "Specify public IP sku tier Known values: Regional, Global.",
  ).nullish(),
});

const VirtualMachinePublicIPAddressConfigurationInput = z.object({
  "name": z.string().describe("The publicIP address configuration name."),
  "properties": VirtualMachinePublicIPAddressConfigurationPropertiesInput
    .describe(
      "Describes a virtual machines IP Configuration's PublicIPAddress configuration",
    ).nullish(),
  "sku": PublicIPAddressSkuInput.describe(
    "Describes the public IP Sku. It can only be set with OrchestrationMode as Flexible.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the publicIP address created by this PublicIPAddressConfiguration",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfigurationPropertiesInput = z.object({
  "subnet": SubResourceInput.describe("Specifies the identifier of the subnet.")
    .nullish(),
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "publicIPAddressConfiguration":
    VirtualMachinePublicIPAddressConfigurationInput.describe(
      "The publicIPAddressConfiguration.",
    ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Available from Api-Version 2017-03-30 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible values are: 'IPv4' and 'IPv6'. Known values: IPv4, IPv6.",
  ).nullish(),
  "privateIPAddressPrefixLength": z.number().int().describe(
    "The private IP address prefix length. If specified and the allocation method is dynamic, the service will allocate a CIDR block instead of a single IP address.",
  ).nullish(),
  "applicationSecurityGroups": z.array(SubResourceInput).describe(
    "Specifies an array of references to application security group.",
  ).nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of application gateways. A virtual machine can reference backend address pools of multiple application gateways. Multiple virtual machines cannot use the same application gateway.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of load balancers. A virtual machine can reference backend address pools of one public and one internal load balancer. [Multiple virtual machines cannot use the same basic sku load balancer].",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfigurationInput = z.object({
  "name": z.string().describe("The IP configuration name."),
  "properties": VirtualMachineNetworkInterfaceIPConfigurationPropertiesInput
    .describe(
      "Describes a virtual machine network interface IP configuration properties.",
    ).nullish(),
});

const VirtualMachineNetworkInterfaceConfigurationPropertiesInput = z.object({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted Known values: Delete, Detach.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Specifies whether the network interface is accelerated networking-enabled.",
  ).nullish(),
  "disableTcpStateTracking": z.boolean().describe(
    "Specifies whether the network interface is disabled for tcp state tracking.",
  ).nullish(),
  "enableFpga": z.boolean().describe(
    "Specifies whether the network interface is FPGA networking-enabled.",
  ).nullish(),
  "enableIPForwarding": z.boolean().describe(
    "Whether IP forwarding enabled on this NIC.",
  ).nullish(),
  "networkSecurityGroup": SubResourceInput.describe(
    "The network security group.",
  ).nullish(),
  "dnsSettings": VirtualMachineNetworkInterfaceDnsSettingsConfigurationInput
    .describe("The dns settings to be applied on the network interfaces.")
    .nullish(),
  "ipConfigurations": z.array(
    VirtualMachineNetworkInterfaceIPConfigurationInput,
  ).describe("Specifies the IP configurations of the network interface."),
  "dscpConfiguration": SubResourceInput.nullish(),
  "auxiliaryMode": z.string().describe(
    "Specifies whether the Auxiliary mode is enabled for the Network Interface resource. Known values: None, AcceleratedConnections, Floating.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Specifies whether the Auxiliary sku is enabled for the Network Interface resource. Known values: None, A1, A2, A4, A8.",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceConfigurationInput = z.object({
  "name": z.string().describe("The network interface configuration name."),
  "properties": VirtualMachineNetworkInterfaceConfigurationPropertiesInput
    .describe("Describes a virtual machine network profile's IP configuration.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the networkInterface address created by this NetworkInterfaceConfiguration",
  ).nullish(),
});

const InterconnectGroupProfileInput = z.object({
  "interconnectGroup": SubResourceInput.describe(
    "Reference to the interconnect group resource.",
  ).nullish(),
  "subgroups": z.array(SubResourceInput).describe(
    "The list of subgroup references within the interconnect group.",
  ).nullish(),
});

const NetworkProfileInput = z.object({
  "networkInterfaces": z.array(NetworkInterfaceReferenceInput).describe(
    "Specifies the list of resource Ids for the network interfaces associated with the virtual machine.",
  ).nullish(),
  "networkApiVersion": z.string().describe(
    "specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations Known values: 2020-11-01, 2022-11-01.",
  ).nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineNetworkInterfaceConfigurationInput,
  ).describe(
    "Specifies the networking configurations that will be used to create the virtual machine networking resources.",
  ).nullish(),
  "interconnectGroupProfile": InterconnectGroupProfileInput.describe(
    "Specifies the interconnect group profile to associate with the virtual machine. Minimum api-version: 2026-03-01.",
  ).nullish(),
});

const UefiSettingsInput = z.object({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine. Minimum api-version: 2020-12-01.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Specifies whether vTPM should be enabled on the virtual machine. Minimum api-version: 2020-12-01.",
  ).nullish(),
});

const EncryptionIdentityInput = z.object({
  "userAssignedIdentityResourceId": z.string().describe(
    "Specifies ARM Resource ID of one of the user identities associated with the VM.",
  ).nullish(),
});

const HostEndpointSettingsInput = z.object({
  "mode": z.string().describe(
    "Specifies the execution mode. In Audit mode, the system acts as if it is enforcing the access control policy, including emitting access denial entries in the logs but it does not actually deny any requests to host endpoints. In Enforce mode, the system will enforce the access control and it is the recommended mode of operation. Known values: Audit, Enforce, Disabled.",
  ).nullish(),
  "inVMAccessControlProfileReferenceId": z.string().describe(
    "Specifies the InVMAccessControlProfileVersion resource id in the format of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{profile}/versions/{version}",
  ).nullish(),
  "useLocalFileRules": z.boolean().describe(
    "When set to true, instructs the GuestProxyAgent inside the VM to load additional access control rules defined in a local file on the VM.",
  ).nullish(),
});

const ProxyAgentSettingsInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether ProxyAgent feature should be enabled on the virtual machine or virtual machine scale set.",
  ).nullish(),
  "mode": z.string().describe(
    "Specifies the mode that ProxyAgent will execute on. Warning: this property has been deprecated, please specify 'mode' under particular hostendpoint setting. Known values: Audit, Enforce.",
  ).nullish(),
  "keyIncarnationId": z.number().int().describe(
    "Increase the value of this property allows users to reset the key used for securing communication channel between guest and host.",
  ).nullish(),
  "wireServer": HostEndpointSettingsInput.describe(
    "Specifies the Wire Server endpoint settings while creating the virtual machine or virtual machine scale set. Minimum api-version: 2024-03-01.",
  ).nullish(),
  "imds": HostEndpointSettingsInput.describe(
    "Specifies the IMDS endpoint settings while creating the virtual machine or virtual machine scale set. Minimum api-version: 2024-03-01.",
  ).nullish(),
  "addProxyAgentExtension": z.boolean().describe(
    "Specify whether to implicitly install the ProxyAgent Extension. This option is currently applicable only for Linux Os.",
  ).nullish(),
});

const SecurityProfileInput = z.object({
  "uefiSettings": UefiSettingsInput.describe(
    "Specifies the security settings like secure boot and vTPM used while creating the virtual machine. Minimum api-version: 2020-12-01.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "This property can be used by user in the request to enable or disable the Host Encryption for the virtual machine or virtual machine scale set. This will enable the encryption for all the disks including Resource/Temp disk at host itself. The default behavior is: The Encryption at host will be disabled unless this property is set to true for the resource.",
  ).nullish(),
  "securityType": z.string().describe(
    "Specifies the SecurityType of the virtual machine. It has to be set to any specified value to enable UefiSettings. The default behavior is: UefiSettings will not be enabled unless this property is set and is not Standard. If not specified, Standard will be returned starting api version 2025-11-01. Known values: Standard, TrustedLaunch, ConfidentialVM.",
  ).nullish(),
  "encryptionIdentity": EncryptionIdentityInput.describe(
    "Specifies the Managed Identity used by ADE to get access token for keyvault operations.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettingsInput.describe(
    "Specifies ProxyAgent settings while creating the virtual machine. Minimum api-version: 2023-09-01.",
  ).nullish(),
});

const BootDiagnosticsInput = z.object({
  "enabled": z.boolean().describe(
    "Whether boot diagnostics should be enabled on the Virtual Machine.",
  ).nullish(),
  "storageUri": z.string().describe(
    "Uri of the storage account to use for placing the console output and screenshot. If storageUri is not specified while enabling boot diagnostics, managed storage will be used.",
  ).nullish(),
});

const DiagnosticsProfileInput = z.object({
  "bootDiagnostics": BootDiagnosticsInput.describe(
    "Boot Diagnostics is a debugging feature which allows you to view Console Output and Screenshot to diagnose VM status. **NOTE**: If storageUri is being specified then ensure that the storage account is in the same region and subscription as the VM. You can easily view the output of your console log. Azure also enables you to see a screenshot of the VM from the hypervisor.",
  ).nullish(),
});

const BillingProfileInput = z.object({
  "maxPrice": z.number().describe(
    "Specifies the maximum price you are willing to pay for a Azure Spot VM/VMSS. This price is in US Dollars. <br><br> This price will be compared with the current Azure Spot price for the VM size. Also, the prices are compared at the time of create/update of Azure Spot VM/VMSS and the operation will only succeed if  the maxPrice is greater than the current Azure Spot price. <br><br> The maxPrice will also be used for evicting a Azure Spot VM/VMSS if the current Azure Spot price goes beyond the maxPrice after creation of VM/VMSS. <br><br> Possible values are: <br><br> - Any decimal value greater than zero. Example: 0.01538 <br><br> -1 – indicates default price to be up-to on-demand. <br><br> You can set the maxPrice to -1 to indicate that the Azure Spot VM/VMSS should not be evicted for price reasons. Also, the default max price is -1 if it is not provided by you. <br><br>Minimum api-version: 2019-03-01.",
  ).nullish(),
});

const TerminateNotificationProfileInput = z.object({
  "notBeforeTimeout": z.string().describe(
    "Configurable length of time a Virtual Machine being deleted will have to potentially approve the Terminate Scheduled Event before the event is auto approved (timed out). The configuration must be specified in ISO 8601 format, the default value is 5 minutes (PT5M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the Terminate Scheduled event is enabled or disabled.",
  ).nullish(),
});

const OSImageNotificationProfileInput = z.object({
  "notBeforeTimeout": z.string().describe(
    "Length of time a Virtual Machine being reimaged or having its OS upgraded will have to potentially approve the OS Image Scheduled Event before the event is auto approved (timed out). The configuration is specified in ISO 8601 format, and the value must be 15 minutes (PT15M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the OS Image Scheduled event is enabled or disabled.",
  ).nullish(),
});

const ScheduledEventsProfileInput = z.object({
  "terminateNotificationProfile": TerminateNotificationProfileInput.describe(
    "Specifies Terminate Scheduled Event related configurations.",
  ).nullish(),
  "osImageNotificationProfile": OSImageNotificationProfileInput.describe(
    "Specifies OS Image Scheduled Event related configurations.",
  ).nullish(),
});

const CapacityReservationProfileInput = z.object({
  "capacityReservationGroup": SubResourceInput.describe(
    "Specifies the capacity reservation group resource id that should be used for allocating the virtual machine or scaleset vm instances provided enough capacity has been reserved. Please refer to https://aka.ms/CapacityReservation for more details.",
  ).nullish(),
  "disableCapacityReservationAssignment": z.boolean().describe(
    "Specifies whether the virtual machine is explicitly opted out from being associated with any capacity reservation. When set to true, the virtual machine will not be allowed to implicitly or explicitly associate with any type of capacity reservation and will consume capacity from the publicly available capacity. Minimum api-version: 2026-04-01.",
  ).nullish(),
});

const InterconnectBlockProfileInput = z.object({
  "interconnectBlock": ApiEntityReferenceInput.describe(
    "Specifies the Interconnect Block resource ID that should be used for allocating the Virtual Machine or Scale Set VM instances provided enough capacity has been reserved.",
  ).nullish(),
});

const VMGalleryApplicationInput = z.object({
  "tags": z.string().describe(
    "Optional, Specifies a passthrough value for more generic context.",
  ).nullish(),
  "order": z.number().int().describe(
    "Optional, Specifies the order in which the packages have to be installed",
  ).nullish(),
  "packageReferenceId": z.string().describe(
    "Specifies the GalleryApplicationVersion resource id on the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}",
  ),
  "configurationReference": z.string().describe(
    "Optional, Specifies the uri to an azure blob that will replace the default configuration for the package if provided",
  ).nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().describe(
    "Optional, If true, any failure for any operation in the VmApplication will fail the deployment",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "If set to true, when a new Gallery Application version is available in PIR/SIG, it will be automatically updated for the VM/VMSS",
  ).nullish(),
});

const ApplicationProfileInput = z.object({
  "galleryApplications": z.array(VMGalleryApplicationInput).describe(
    "Specifies the gallery applications that should be made available to the VM/VMSS",
  ).nullish(),
});

const ZoneMovementInput = z.object({
  "isEnabled": z.boolean().describe(
    "Indicates if zone movement is enabled. By default isEnabled is set to false i.e VM can't be moved from one zone to another.",
  ).nullish(),
});

const ResiliencyProfileInput = z.object({
  "zoneMovement": ZoneMovementInput.describe("Zone movement configuration.")
    .nullish(),
});

const VirtualMachinePropertiesInput = z.object({
  "hardwareProfile": HardwareProfileInput.describe(
    "Specifies the hardware settings for the virtual machine.",
  ).nullish(),
  "flexProfile": FlexProfileInput.describe(
    "[Preview Feature] Specifies a FlexProfile for VM size. Azure may deploy a compatible alternative VM size based on capacity and placement considerations, and returns the deployed size in hardwareProfile.vmSize. A request that adds flexProfile must omit hardwareProfile.vmSize. For a virtual machine that uses FlexProfile, a hardwareProfile.vmSize equal to the deployed size is ignored, so a GET response can be sent back unchanged. A PATCH request that omits flexProfile keeps it. A PUT request that omits flexProfile and sets hardwareProfile.vmSize clears it. This property cannot exist along with a non-null properties.availabilitySet, properties.capacityReservation, properties.host, properties.hostGroup, properties.proximityPlacementGroup or properties.virtualMachineScaleSet.",
  ).nullish(),
  "scheduledEventsPolicy": ScheduledEventsPolicyInput.describe(
    "Specifies Redeploy, Reboot and ScheduledEventsAdditionalPublishingTargets Scheduled Event related configurations for the virtual machine.",
  ).nullish(),
  "storageProfile": StorageProfileInput.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "additionalCapabilities": AdditionalCapabilitiesInput.describe(
    "Specifies additional capabilities enabled or disabled on the virtual machine.",
  ).nullish(),
  "osProfile": OSProfileInput.describe(
    "Specifies the operating system settings used while creating the virtual machine. Some of the settings cannot be changed once VM is provisioned.",
  ).nullish(),
  "networkProfile": NetworkProfileInput.describe(
    "Specifies the network interfaces of the virtual machine.",
  ).nullish(),
  "securityProfile": SecurityProfileInput.describe(
    "Specifies the Security related profile settings for the virtual machine.",
  ).nullish(),
  "diagnosticsProfile": DiagnosticsProfileInput.describe(
    "Specifies the boot diagnostic settings state. Minimum api-version: 2015-06-15.",
  ).nullish(),
  "availabilitySet": SubResourceInput.describe(
    "Specifies information about the availability set that the virtual machine should be assigned to. Virtual machines specified in the same availability set are allocated to different nodes to maximize availability. For more information about availability sets, see [Availability sets overview](https://docs.microsoft.com/azure/virtual-machines/availability-set-overview). For more information on Azure planned maintenance, see [Maintenance and updates for Virtual Machines in Azure](https://docs.microsoft.com/azure/virtual-machines/maintenance-and-updates). Currently, a VM can only be added to availability set at creation time. The availability set to which the VM is being added should be under the same resource group as the availability set resource. An existing VM cannot be added to an availability set. This property cannot exist along with a non-null properties.virtualMachineScaleSet reference.",
  ).nullish(),
  "virtualMachineScaleSet": SubResourceInput.describe(
    "Specifies information about the virtual machine scale set that the virtual machine should be assigned to. Virtual machines specified in the same virtual machine scale set are allocated to different nodes to maximize availability. Currently, a VM can only be added to virtual machine scale set at creation time. An existing VM cannot be added to a virtual machine scale set. This property cannot exist along with a non-null properties.availabilitySet reference. Minimum api‐version: 2019‐03‐01.",
  ).nullish(),
  "proximityPlacementGroup": SubResourceInput.describe(
    "Specifies information about the proximity placement group that the virtual machine should be assigned to. Minimum api-version: 2018-04-01.",
  ).nullish(),
  "priority": z.string().describe(
    "Specifies the priority for the virtual machine. Minimum api-version: 2019-03-01 Known values: Regular, Low, Spot, SpotPlus.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Specifies the eviction policy for the Azure Spot virtual machine and Azure Spot scale set. For Azure Spot virtual machines, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2019-03-01. For Azure Spot scale sets, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2017-10-30-preview. Known values: Deallocate, Delete.",
  ).nullish(),
  "billingProfile": BillingProfileInput.describe(
    "Specifies the billing related details of a Azure Spot virtual machine. Minimum api-version: 2019-03-01.",
  ).nullish(),
  "host": SubResourceInput.describe(
    "Specifies information about the dedicated host that the virtual machine resides in. Minimum api-version: 2018-10-01.",
  ).nullish(),
  "hostGroup": SubResourceInput.describe(
    "Specifies information about the dedicated host group that the virtual machine resides in. **Note:** User cannot specify both host and hostGroup properties. Minimum api-version: 2020-06-01.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Specifies that the image or disk that is being used was licensed on-premises. <br><br> Possible values for Windows Server operating system are: <br><br> Windows_Client <br><br> Windows_Server <br><br> Possible values for Linux Server operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS (for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) <br><br> [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) <br><br> Minimum api-version: 2015-06-15",
  ).nullish(),
  "extensionsTimeBudget": z.string().describe(
    "Specifies the time alloted for all extensions to start. The time duration should be between 15 minutes and 120 minutes (inclusive) and should be specified in ISO 8601 format. The default value is 90 minutes (PT1H30M). Minimum api-version: 2020-06-01.",
  ).nullish(),
  "platformFaultDomain": z.number().int().describe(
    "Specifies the scale set logical fault domain into which the Virtual Machine will be created. By default, the Virtual Machine will by automatically assigned to a fault domain that best maintains balance across available fault domains. This is applicable only if the 'virtualMachineScaleSet' property of this Virtual Machine is set. The Virtual Machine Scale Set that is referenced, must have 'platformFaultDomainCount' greater than 1. This property cannot be updated once the Virtual Machine is created. Fault domain assignment can be viewed in the Virtual Machine Instance View. Minimum api‐version: 2020‐12‐01.",
  ).nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileInput.describe(
    "Specifies Scheduled Event related configurations.",
  ).nullish(),
  "userData": z.string().describe(
    "UserData for the VM, which must be base-64 encoded. Customer should not pass any secrets in here. Minimum api-version: 2021-03-01.",
  ).nullish(),
  "capacityReservation": CapacityReservationProfileInput.describe(
    "Specifies information about the capacity reservation that is used to allocate virtual machine. Minimum api-version: 2021-04-01.",
  ).nullish(),
  "interconnectBlockProfile": InterconnectBlockProfileInput.describe(
    "Specifies information about the Interconnect Block that is used to allocate the Virtual Machine. Minimum api-version: 2026-03-01.",
  ).nullish(),
  "applicationProfile": ApplicationProfileInput.describe(
    "Specifies the gallery applications that should be made available to the VM/VMSS.",
  ).nullish(),
  "resiliencyProfile": ResiliencyProfileInput.describe(
    "Resiliency profile for the virtual machine.",
  ).nullish(),
});

const PlanInput = z.object({
  "name": z.string().describe("The plan ID.").nullish(),
  "publisher": z.string().describe("The publisher ID.").nullish(),
  "product": z.string().describe(
    "Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.",
  ).nullish(),
  "promotionCode": z.string().describe("The promotion code.").nullish(),
});

const UserAssignedIdentitiesValueInput = z.object({});

const VirtualMachineIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the virtual machine. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueInput.nullable(),
  ).describe(
    "The list of user identities associated with the Virtual Machine. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone.",
  ).nullish(),
});

const PlacementInput = z.object({
  "zonePlacementPolicy": z.string().describe(
    "Specifies the policy for the resource's placement in an availability zone. Use **Auto** for Virtual Machines and Virtual Machine Scale Sets to let the system automatically select an availability zone during resource creation. **Any** remains supported for Virtual Machines for backward compatibility. Known values: Any, Auto.",
  ).nullish(),
  "includeZones": z.array(z.string()).describe(
    "This property supplements the 'zonePlacementPolicy' property. If 'zonePlacementPolicy' is set to 'Any'/'Auto', availability zone selected by the system must be present in the list of availability zones passed with 'includeZones'. If 'includeZones' is not provided, all availability zones in region will be considered for selection.",
  ).nullish(),
  "excludeZones": z.array(z.string()).describe(
    "This property supplements the 'zonePlacementPolicy' property. If 'zonePlacementPolicy' is set to 'Any'/'Auto', availability zone selected by the system must not be present in the list of availability zones passed with 'excludeZones'. If 'excludeZones' is not provided, all availability zones in region will be considered for selection.",
  ).nullish(),
});

const VMSizePropertiesCreate: z.ZodType = z.object({
  "vCPUsAvailable": z.number().int().nullish(),
  "vCPUsPerCore": z.number().int().nullish(),
});

const HardwareProfileCreate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "vmSizeProperties": VMSizePropertiesCreate.nullish(),
  "processorMode": z.string().nullish(),
});

const FlexProfileCreate: z.ZodType = z.object({
  "preferredVMSize": z.string().nullish(),
});

const UserInitiatedRedeployCreate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const UserInitiatedRebootCreate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const EventGridAndResourceGraphCreate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
  "scheduledEventsApiVersion": z.string().nullish(),
});

const ScheduledEventsAdditionalPublishingTargetsCreate: z.ZodType = z.object({
  "eventGridAndResourceGraph": EventGridAndResourceGraphCreate.nullish(),
});

const AllInstancesDownCreate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const ScheduledEventsPolicyCreate: z.ZodType = z.object({
  "userInitiatedRedeploy": UserInitiatedRedeployCreate.nullish(),
  "userInitiatedReboot": UserInitiatedRebootCreate.nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargetsCreate.nullish(),
  "allInstancesDown": AllInstancesDownCreate.nullish(),
});

const ImageReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
  "sharedGalleryImageId": z.string().nullish(),
  "communityGalleryImageId": z.string().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultSecretReferenceCreate: z.ZodType = z.object({
  "secretUrl": z.string().nullish(),
  "sourceVault": SubResourceCreate.nullish(),
});

const KeyVaultKeyReferenceCreate: z.ZodType = z.object({
  "keyUrl": z.string().nullish(),
  "sourceVault": SubResourceCreate.nullish(),
});

const DiskEncryptionSettingsCreate: z.ZodType = z.object({
  "diskEncryptionKey": KeyVaultSecretReferenceCreate.nullish(),
  "keyEncryptionKey": KeyVaultKeyReferenceCreate.nullish(),
  "enabled": z.boolean().nullish(),
});

const VirtualHardDiskCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const DiffDiskSettingsCreate: z.ZodType = z.object({
  "option": z.string().nullish(),
  "placement": z.string().nullish(),
  "enableFullCaching": z.boolean().nullish(),
});

const DiskEncryptionSetParametersCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VMDiskSecurityProfileCreate: z.ZodType = z.object({
  "securityEncryptionType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
});

const DiskAvailabilityPolicyCreate: z.ZodType = z.object({
  "actionOnDiskDelay": z.string().nullish(),
});

const ManagedDiskPropertiesCreate: z.ZodType = z.object({
  "tier": z.string().nullish(),
  "burstingEnabled": z.boolean().nullish(),
  "performancePlus": z.boolean().nullish(),
  "optimizedForFrequentAttach": z.boolean().nullish(),
  "availabilityPolicy": DiskAvailabilityPolicyCreate.nullish(),
  "maxShares": z.number().int().nullish(),
  "networkAccessPolicy": z.string().nullish(),
  "diskAccessId": z.string().nullish(),
  "diskIOPSReadOnly": z.number().int().nullish(),
  "diskMBpsReadOnly": z.number().int().nullish(),
  "logicalSectorSize": z.number().int().nullish(),
});

const AdditionalDiskPropertiesCreate: z.ZodType = z.object({
  "managedDiskProperties": ManagedDiskPropertiesCreate.nullish(),
});

const ManagedDiskParametersCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
  "securityProfile": VMDiskSecurityProfileCreate.nullish(),
  "additionalDiskProperties": AdditionalDiskPropertiesCreate.nullish(),
});

const OSDiskCreate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "encryptionSettings": DiskEncryptionSettingsCreate.nullish(),
  "name": z.string().nullish(),
  "vhd": VirtualHardDiskCreate.nullish(),
  "image": VirtualHardDiskCreate.nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "diffDiskSettings": DiffDiskSettingsCreate.nullish(),
  "createOption": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageFaultDomainAlignment": z.string().nullish(),
  "managedDisk": ManagedDiskParametersCreate.nullish(),
  "deleteOption": z.string().nullish(),
});

const ApiEntityReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DataDiskCreate: z.ZodType = z.object({
  "lun": z.number().int().nullish(),
  "name": z.string().nullish(),
  "vhd": VirtualHardDiskCreate.nullish(),
  "image": VirtualHardDiskCreate.nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "createOption": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageFaultDomainAlignment": z.string().nullish(),
  "managedDisk": ManagedDiskParametersCreate.nullish(),
  "sourceResource": ApiEntityReferenceCreate.nullish(),
  "toBeDetached": z.boolean().nullish(),
  "diskIOPSReadWrite": z.number().int().nullish(),
  "diskMBpsReadWrite": z.number().int().nullish(),
  "detachOption": z.string().nullish(),
  "deleteOption": z.string().nullish(),
});

const StorageProfileCreate: z.ZodType = z.object({
  "imageReference": ImageReferenceCreate.nullish(),
  "osDisk": OSDiskCreate.nullish(),
  "dataDisks": z.array(DataDiskCreate).nullish(),
  "diskControllerType": z.string().nullish(),
  "alignRegionalDisksToVMZone": z.boolean().nullish(),
  "diskApiVersion": z.string().nullish(),
});

const AdditionalCapabilitiesCreate: z.ZodType = z.object({
  "ultraSSDEnabled": z.boolean().nullish(),
  "hibernationEnabled": z.boolean().nullish(),
  "enableFips1403Encryption": z.boolean().nullish(),
});

const AdditionalUnattendContentCreate: z.ZodType = z.object({
  "passName": z.string().nullish(),
  "componentName": z.string().nullish(),
  "settingName": z.string().nullish(),
  "content": z.string().nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettingsCreate: z.ZodType = z
  .object({
    "rebootSetting": z.string().nullish(),
    "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().nullish(),
  });

const PatchSettingsCreate: z.ZodType = z.object({
  "patchMode": z.string().nullish(),
  "enableHotpatching": z.boolean().nullish(),
  "assessmentMode": z.string().nullish(),
  "automaticByPlatformSettings":
    WindowsVMGuestPatchAutomaticByPlatformSettingsCreate.nullish(),
});

const WinRMListenerCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "certificateUrl": z.string().nullish(),
});

const WinRMConfigurationCreate: z.ZodType = z.object({
  "listeners": z.array(WinRMListenerCreate).nullish(),
});

const WindowsConfigurationCreate: z.ZodType = z.object({
  "provisionVMAgent": z.boolean().nullish(),
  "enableAutomaticUpdates": z.boolean().nullish(),
  "timeZone": z.string().nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContentCreate)
    .nullish(),
  "patchSettings": PatchSettingsCreate.nullish(),
  "winRM": WinRMConfigurationCreate.nullish(),
});

const SshPublicKeyCreate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "keyData": z.string().nullish(),
});

const SshConfigurationCreate: z.ZodType = z.object({
  "publicKeys": z.array(SshPublicKeyCreate).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettingsCreate: z.ZodType = z.object({
  "rebootSetting": z.string().nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().nullish(),
});

const LinuxPatchSettingsCreate: z.ZodType = z.object({
  "patchMode": z.string().nullish(),
  "assessmentMode": z.string().nullish(),
  "automaticByPlatformSettings":
    LinuxVMGuestPatchAutomaticByPlatformSettingsCreate.nullish(),
});

const LinuxConfigurationCreate: z.ZodType = z.object({
  "disablePasswordAuthentication": z.boolean().nullish(),
  "ssh": SshConfigurationCreate.nullish(),
  "provisionVMAgent": z.boolean().nullish(),
  "patchSettings": LinuxPatchSettingsCreate.nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().nullish(),
});

const VaultCertificateCreate: z.ZodType = z.object({
  "certificateUrl": z.string().nullish(),
  "certificateStore": z.string().nullish(),
});

const VaultSecretGroupCreate: z.ZodType = z.object({
  "sourceVault": SubResourceCreate.nullish(),
  "vaultCertificates": z.array(VaultCertificateCreate).nullish(),
});

const OSProfileCreate: z.ZodType = z.object({
  "computerName": z.string().nullish(),
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "customData": z.string().nullish(),
  "windowsConfiguration": WindowsConfigurationCreate.nullish(),
  "linuxConfiguration": LinuxConfigurationCreate.nullish(),
  "secrets": z.array(VaultSecretGroupCreate).nullish(),
  "allowExtensionOperations": z.boolean().nullish(),
  "requireGuestProvisionSignal": z.boolean().nullish(),
});

const NetworkInterfaceReferencePropertiesCreate: z.ZodType = z.object({
  "primary": z.boolean().nullish(),
  "deleteOption": z.string().nullish(),
});

const NetworkInterfaceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": NetworkInterfaceReferencePropertiesCreate.nullish(),
});

const VirtualMachineNetworkInterfaceDnsSettingsConfigurationCreate: z.ZodType =
  z.object({
    "dnsServers": z.array(z.string()).nullish(),
  });

const VirtualMachinePublicIPAddressDnsSettingsConfigurationCreate: z.ZodType = z
  .object({
    "domainNameLabel": z.string().nullish(),
    "domainNameLabelScope": z.string().nullish(),
  });

const VirtualMachineIpTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
  "firstPartyServiceTagId": z.string().nullish(),
});

const VirtualMachinePublicIPAddressConfigurationPropertiesCreate: z.ZodType = z
  .object({
    "idleTimeoutInMinutes": z.number().int().nullish(),
    "deleteOption": z.string().nullish(),
    "dnsSettings": VirtualMachinePublicIPAddressDnsSettingsConfigurationCreate
      .nullish(),
    "ipTags": z.array(VirtualMachineIpTagCreate).nullish(),
    "publicIPPrefix": SubResourceCreate.nullish(),
    "publicIPAddressVersion": z.string().nullish(),
    "publicIPAllocationMethod": z.string().nullish(),
  });

const PublicIPAddressSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const VirtualMachinePublicIPAddressConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachinePublicIPAddressConfigurationPropertiesCreate
    .nullish(),
  "sku": PublicIPAddressSkuCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfigurationPropertiesCreate: z.ZodType =
  z.object({
    "subnet": SubResourceCreate.nullish(),
    "primary": z.boolean().nullish(),
    "publicIPAddressConfiguration":
      VirtualMachinePublicIPAddressConfigurationCreate.nullish(),
    "privateIPAddressVersion": z.string().nullish(),
    "privateIPAddressPrefixLength": z.number().int().nullish(),
    "applicationSecurityGroups": z.array(SubResourceCreate).nullish(),
    "applicationGatewayBackendAddressPools": z.array(SubResourceCreate)
      .nullish(),
    "loadBalancerBackendAddressPools": z.array(SubResourceCreate).nullish(),
  });

const VirtualMachineNetworkInterfaceIPConfigurationCreate: z.ZodType = z.object(
  {
    "name": z.string().nullish(),
    "properties": VirtualMachineNetworkInterfaceIPConfigurationPropertiesCreate
      .nullish(),
  },
);

const VirtualMachineNetworkInterfaceConfigurationPropertiesCreate: z.ZodType = z
  .object({
    "primary": z.boolean().nullish(),
    "deleteOption": z.string().nullish(),
    "enableAcceleratedNetworking": z.boolean().nullish(),
    "disableTcpStateTracking": z.boolean().nullish(),
    "enableFpga": z.boolean().nullish(),
    "enableIPForwarding": z.boolean().nullish(),
    "networkSecurityGroup": SubResourceCreate.nullish(),
    "dnsSettings": VirtualMachineNetworkInterfaceDnsSettingsConfigurationCreate
      .nullish(),
    "ipConfigurations": z.array(
      VirtualMachineNetworkInterfaceIPConfigurationCreate,
    ).nullish(),
    "dscpConfiguration": SubResourceCreate.nullish(),
    "auxiliaryMode": z.string().nullish(),
    "auxiliarySku": z.string().nullish(),
  });

const VirtualMachineNetworkInterfaceConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineNetworkInterfaceConfigurationPropertiesCreate
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const InterconnectGroupProfileCreate: z.ZodType = z.object({
  "interconnectGroup": SubResourceCreate.nullish(),
  "subgroups": z.array(SubResourceCreate).nullish(),
});

const NetworkProfileCreate: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfaceReferenceCreate).nullish(),
  "networkApiVersion": z.string().nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineNetworkInterfaceConfigurationCreate,
  ).nullish(),
  "interconnectGroupProfile": InterconnectGroupProfileCreate.nullish(),
});

const UefiSettingsCreate: z.ZodType = z.object({
  "secureBootEnabled": z.boolean().nullish(),
  "vTpmEnabled": z.boolean().nullish(),
});

const EncryptionIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const HostEndpointSettingsCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "inVMAccessControlProfileReferenceId": z.string().nullish(),
  "useLocalFileRules": z.boolean().nullish(),
});

const ProxyAgentSettingsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "mode": z.string().nullish(),
  "keyIncarnationId": z.number().int().nullish(),
  "wireServer": HostEndpointSettingsCreate.nullish(),
  "imds": HostEndpointSettingsCreate.nullish(),
  "addProxyAgentExtension": z.boolean().nullish(),
});

const SecurityProfileCreate: z.ZodType = z.object({
  "uefiSettings": UefiSettingsCreate.nullish(),
  "encryptionAtHost": z.boolean().nullish(),
  "securityType": z.string().nullish(),
  "encryptionIdentity": EncryptionIdentityCreate.nullish(),
  "proxyAgentSettings": ProxyAgentSettingsCreate.nullish(),
});

const BootDiagnosticsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "storageUri": z.string().nullish(),
});

const DiagnosticsProfileCreate: z.ZodType = z.object({
  "bootDiagnostics": BootDiagnosticsCreate.nullish(),
});

const BillingProfileCreate: z.ZodType = z.object({
  "maxPrice": z.number().nullish(),
});

const TerminateNotificationProfileCreate: z.ZodType = z.object({
  "notBeforeTimeout": z.string().nullish(),
  "enable": z.boolean().nullish(),
});

const OSImageNotificationProfileCreate: z.ZodType = z.object({
  "notBeforeTimeout": z.string().nullish(),
  "enable": z.boolean().nullish(),
});

const ScheduledEventsProfileCreate: z.ZodType = z.object({
  "terminateNotificationProfile": TerminateNotificationProfileCreate.nullish(),
  "osImageNotificationProfile": OSImageNotificationProfileCreate.nullish(),
});

const CapacityReservationProfileCreate: z.ZodType = z.object({
  "capacityReservationGroup": SubResourceCreate.nullish(),
  "disableCapacityReservationAssignment": z.boolean().nullish(),
});

const InterconnectBlockProfileCreate: z.ZodType = z.object({
  "interconnectBlock": ApiEntityReferenceCreate.nullish(),
});

const VMGalleryApplicationCreate: z.ZodType = z.object({
  "tags": z.string().nullish(),
  "order": z.number().int().nullish(),
  "packageReferenceId": z.string().nullish(),
  "configurationReference": z.string().nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
});

const ApplicationProfileCreate: z.ZodType = z.object({
  "galleryApplications": z.array(VMGalleryApplicationCreate).nullish(),
});

const ZoneMovementCreate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
});

const ResiliencyProfileCreate: z.ZodType = z.object({
  "zoneMovement": ZoneMovementCreate.nullish(),
});

const VirtualMachinePropertiesCreate: z.ZodType = z.object({
  "hardwareProfile": HardwareProfileCreate.nullish(),
  "flexProfile": FlexProfileCreate.nullish(),
  "scheduledEventsPolicy": ScheduledEventsPolicyCreate.nullish(),
  "storageProfile": StorageProfileCreate.nullish(),
  "additionalCapabilities": AdditionalCapabilitiesCreate.nullish(),
  "osProfile": OSProfileCreate.nullish(),
  "networkProfile": NetworkProfileCreate.nullish(),
  "securityProfile": SecurityProfileCreate.nullish(),
  "diagnosticsProfile": DiagnosticsProfileCreate.nullish(),
  "availabilitySet": SubResourceCreate.nullish(),
  "virtualMachineScaleSet": SubResourceCreate.nullish(),
  "proximityPlacementGroup": SubResourceCreate.nullish(),
  "priority": z.string().nullish(),
  "evictionPolicy": z.string().nullish(),
  "billingProfile": BillingProfileCreate.nullish(),
  "host": SubResourceCreate.nullish(),
  "hostGroup": SubResourceCreate.nullish(),
  "licenseType": z.string().nullish(),
  "extensionsTimeBudget": z.string().nullish(),
  "platformFaultDomain": z.number().int().nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileCreate.nullish(),
  "userData": z.string().nullish(),
  "capacityReservation": CapacityReservationProfileCreate.nullish(),
  "interconnectBlockProfile": InterconnectBlockProfileCreate.nullish(),
  "applicationProfile": ApplicationProfileCreate.nullish(),
  "resiliencyProfile": ResiliencyProfileCreate.nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
});

const UserAssignedIdentitiesValueCreate: z.ZodType = z.object({});

const VirtualMachineIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueCreate.nullable(),
  ).nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const PlacementCreate: z.ZodType = z.object({
  "zonePlacementPolicy": z.string().nullish(),
  "includeZones": z.array(z.string()).nullish(),
  "excludeZones": z.array(z.string()).nullish(),
});

const PlanUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
});

const VMSizePropertiesUpdate: z.ZodType = z.object({
  "vCPUsAvailable": z.number().int().nullish(),
  "vCPUsPerCore": z.number().int().nullish(),
});

const HardwareProfileUpdate: z.ZodType = z.object({
  "vmSize": z.string().nullish(),
  "vmSizeProperties": VMSizePropertiesUpdate.nullish(),
  "processorMode": z.string().nullish(),
});

const FlexProfileUpdate: z.ZodType = z.object({
  "preferredVMSize": z.string().nullish(),
});

const UserInitiatedRedeployUpdate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const UserInitiatedRebootUpdate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const EventGridAndResourceGraphUpdate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
  "scheduledEventsApiVersion": z.string().nullish(),
});

const ScheduledEventsAdditionalPublishingTargetsUpdate: z.ZodType = z.object({
  "eventGridAndResourceGraph": EventGridAndResourceGraphUpdate.nullish(),
});

const AllInstancesDownUpdate: z.ZodType = z.object({
  "automaticallyApprove": z.boolean().nullish(),
});

const ScheduledEventsPolicyUpdate: z.ZodType = z.object({
  "userInitiatedRedeploy": UserInitiatedRedeployUpdate.nullish(),
  "userInitiatedReboot": UserInitiatedRebootUpdate.nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargetsUpdate.nullish(),
  "allInstancesDown": AllInstancesDownUpdate.nullish(),
});

const ImageReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "publisher": z.string().nullish(),
  "offer": z.string().nullish(),
  "sku": z.string().nullish(),
  "version": z.string().nullish(),
  "sharedGalleryImageId": z.string().nullish(),
  "communityGalleryImageId": z.string().nullish(),
});

const SubResourceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const KeyVaultSecretReferenceUpdate: z.ZodType = z.object({
  "secretUrl": z.string().nullish(),
  "sourceVault": SubResourceUpdate.nullish(),
});

const KeyVaultKeyReferenceUpdate: z.ZodType = z.object({
  "keyUrl": z.string().nullish(),
  "sourceVault": SubResourceUpdate.nullish(),
});

const DiskEncryptionSettingsUpdate: z.ZodType = z.object({
  "diskEncryptionKey": KeyVaultSecretReferenceUpdate.nullish(),
  "keyEncryptionKey": KeyVaultKeyReferenceUpdate.nullish(),
  "enabled": z.boolean().nullish(),
});

const VirtualHardDiskUpdate: z.ZodType = z.object({
  "uri": z.string().nullish(),
});

const DiffDiskSettingsUpdate: z.ZodType = z.object({
  "option": z.string().nullish(),
  "placement": z.string().nullish(),
  "enableFullCaching": z.boolean().nullish(),
});

const DiskEncryptionSetParametersUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VMDiskSecurityProfileUpdate: z.ZodType = z.object({
  "securityEncryptionType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersUpdate.nullish(),
});

const DiskAvailabilityPolicyUpdate: z.ZodType = z.object({
  "actionOnDiskDelay": z.string().nullish(),
});

const ManagedDiskPropertiesUpdate: z.ZodType = z.object({
  "tier": z.string().nullish(),
  "burstingEnabled": z.boolean().nullish(),
  "performancePlus": z.boolean().nullish(),
  "optimizedForFrequentAttach": z.boolean().nullish(),
  "availabilityPolicy": DiskAvailabilityPolicyUpdate.nullish(),
  "maxShares": z.number().int().nullish(),
  "networkAccessPolicy": z.string().nullish(),
  "diskAccessId": z.string().nullish(),
  "diskIOPSReadOnly": z.number().int().nullish(),
  "diskMBpsReadOnly": z.number().int().nullish(),
  "logicalSectorSize": z.number().int().nullish(),
});

const AdditionalDiskPropertiesUpdate: z.ZodType = z.object({
  "managedDiskProperties": ManagedDiskPropertiesUpdate.nullish(),
});

const ManagedDiskParametersUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersUpdate.nullish(),
  "securityProfile": VMDiskSecurityProfileUpdate.nullish(),
  "additionalDiskProperties": AdditionalDiskPropertiesUpdate.nullish(),
});

const OSDiskUpdate: z.ZodType = z.object({
  "osType": z.string().nullish(),
  "encryptionSettings": DiskEncryptionSettingsUpdate.nullish(),
  "name": z.string().nullish(),
  "vhd": VirtualHardDiskUpdate.nullish(),
  "image": VirtualHardDiskUpdate.nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "diffDiskSettings": DiffDiskSettingsUpdate.nullish(),
  "createOption": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageFaultDomainAlignment": z.string().nullish(),
  "managedDisk": ManagedDiskParametersUpdate.nullish(),
  "deleteOption": z.string().nullish(),
});

const ApiEntityReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DataDiskUpdate: z.ZodType = z.object({
  "lun": z.number().int().nullish(),
  "name": z.string().nullish(),
  "vhd": VirtualHardDiskUpdate.nullish(),
  "image": VirtualHardDiskUpdate.nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "createOption": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageFaultDomainAlignment": z.string().nullish(),
  "managedDisk": ManagedDiskParametersUpdate.nullish(),
  "sourceResource": ApiEntityReferenceUpdate.nullish(),
  "toBeDetached": z.boolean().nullish(),
  "diskIOPSReadWrite": z.number().int().nullish(),
  "diskMBpsReadWrite": z.number().int().nullish(),
  "detachOption": z.string().nullish(),
  "deleteOption": z.string().nullish(),
});

const StorageProfileUpdate: z.ZodType = z.object({
  "imageReference": ImageReferenceUpdate.nullish(),
  "osDisk": OSDiskUpdate.nullish(),
  "dataDisks": z.array(DataDiskUpdate).nullish(),
  "diskControllerType": z.string().nullish(),
  "alignRegionalDisksToVMZone": z.boolean().nullish(),
  "diskApiVersion": z.string().nullish(),
});

const AdditionalCapabilitiesUpdate: z.ZodType = z.object({
  "ultraSSDEnabled": z.boolean().nullish(),
  "hibernationEnabled": z.boolean().nullish(),
  "enableFips1403Encryption": z.boolean().nullish(),
});

const AdditionalUnattendContentUpdate: z.ZodType = z.object({
  "passName": z.string().nullish(),
  "componentName": z.string().nullish(),
  "settingName": z.string().nullish(),
  "content": z.string().nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettingsUpdate: z.ZodType = z
  .object({
    "rebootSetting": z.string().nullish(),
    "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().nullish(),
  });

const PatchSettingsUpdate: z.ZodType = z.object({
  "patchMode": z.string().nullish(),
  "enableHotpatching": z.boolean().nullish(),
  "assessmentMode": z.string().nullish(),
  "automaticByPlatformSettings":
    WindowsVMGuestPatchAutomaticByPlatformSettingsUpdate.nullish(),
});

const WinRMListenerUpdate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "certificateUrl": z.string().nullish(),
});

const WinRMConfigurationUpdate: z.ZodType = z.object({
  "listeners": z.array(WinRMListenerUpdate).nullish(),
});

const WindowsConfigurationUpdate: z.ZodType = z.object({
  "provisionVMAgent": z.boolean().nullish(),
  "enableAutomaticUpdates": z.boolean().nullish(),
  "timeZone": z.string().nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContentUpdate)
    .nullish(),
  "patchSettings": PatchSettingsUpdate.nullish(),
  "winRM": WinRMConfigurationUpdate.nullish(),
});

const SshPublicKeyUpdate: z.ZodType = z.object({
  "path": z.string().nullish(),
  "keyData": z.string().nullish(),
});

const SshConfigurationUpdate: z.ZodType = z.object({
  "publicKeys": z.array(SshPublicKeyUpdate).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettingsUpdate: z.ZodType = z.object({
  "rebootSetting": z.string().nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().nullish(),
});

const LinuxPatchSettingsUpdate: z.ZodType = z.object({
  "patchMode": z.string().nullish(),
  "assessmentMode": z.string().nullish(),
  "automaticByPlatformSettings":
    LinuxVMGuestPatchAutomaticByPlatformSettingsUpdate.nullish(),
});

const LinuxConfigurationUpdate: z.ZodType = z.object({
  "disablePasswordAuthentication": z.boolean().nullish(),
  "ssh": SshConfigurationUpdate.nullish(),
  "provisionVMAgent": z.boolean().nullish(),
  "patchSettings": LinuxPatchSettingsUpdate.nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().nullish(),
});

const VaultCertificateUpdate: z.ZodType = z.object({
  "certificateUrl": z.string().nullish(),
  "certificateStore": z.string().nullish(),
});

const VaultSecretGroupUpdate: z.ZodType = z.object({
  "sourceVault": SubResourceUpdate.nullish(),
  "vaultCertificates": z.array(VaultCertificateUpdate).nullish(),
});

const OSProfileUpdate: z.ZodType = z.object({
  "computerName": z.string().nullish(),
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "customData": z.string().nullish(),
  "windowsConfiguration": WindowsConfigurationUpdate.nullish(),
  "linuxConfiguration": LinuxConfigurationUpdate.nullish(),
  "secrets": z.array(VaultSecretGroupUpdate).nullish(),
  "allowExtensionOperations": z.boolean().nullish(),
  "requireGuestProvisionSignal": z.boolean().nullish(),
});

const NetworkInterfaceReferencePropertiesUpdate: z.ZodType = z.object({
  "primary": z.boolean().nullish(),
  "deleteOption": z.string().nullish(),
});

const NetworkInterfaceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": NetworkInterfaceReferencePropertiesUpdate.nullish(),
});

const VirtualMachineNetworkInterfaceDnsSettingsConfigurationUpdate: z.ZodType =
  z.object({
    "dnsServers": z.array(z.string()).nullish(),
  });

const VirtualMachinePublicIPAddressDnsSettingsConfigurationUpdate: z.ZodType = z
  .object({
    "domainNameLabel": z.string().nullish(),
    "domainNameLabelScope": z.string().nullish(),
  });

const VirtualMachineIpTagUpdate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
  "firstPartyServiceTagId": z.string().nullish(),
});

const VirtualMachinePublicIPAddressConfigurationPropertiesUpdate: z.ZodType = z
  .object({
    "idleTimeoutInMinutes": z.number().int().nullish(),
    "deleteOption": z.string().nullish(),
    "dnsSettings": VirtualMachinePublicIPAddressDnsSettingsConfigurationUpdate
      .nullish(),
    "ipTags": z.array(VirtualMachineIpTagUpdate).nullish(),
    "publicIPPrefix": SubResourceUpdate.nullish(),
    "publicIPAddressVersion": z.string().nullish(),
    "publicIPAllocationMethod": z.string().nullish(),
  });

const PublicIPAddressSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const VirtualMachinePublicIPAddressConfigurationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachinePublicIPAddressConfigurationPropertiesUpdate
    .nullish(),
  "sku": PublicIPAddressSkuUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfigurationPropertiesUpdate: z.ZodType =
  z.object({
    "subnet": SubResourceUpdate.nullish(),
    "primary": z.boolean().nullish(),
    "publicIPAddressConfiguration":
      VirtualMachinePublicIPAddressConfigurationUpdate.nullish(),
    "privateIPAddressVersion": z.string().nullish(),
    "privateIPAddressPrefixLength": z.number().int().nullish(),
    "applicationSecurityGroups": z.array(SubResourceUpdate).nullish(),
    "applicationGatewayBackendAddressPools": z.array(SubResourceUpdate)
      .nullish(),
    "loadBalancerBackendAddressPools": z.array(SubResourceUpdate).nullish(),
  });

const VirtualMachineNetworkInterfaceIPConfigurationUpdate: z.ZodType = z.object(
  {
    "name": z.string().nullish(),
    "properties": VirtualMachineNetworkInterfaceIPConfigurationPropertiesUpdate
      .nullish(),
  },
);

const VirtualMachineNetworkInterfaceConfigurationPropertiesUpdate: z.ZodType = z
  .object({
    "primary": z.boolean().nullish(),
    "deleteOption": z.string().nullish(),
    "enableAcceleratedNetworking": z.boolean().nullish(),
    "disableTcpStateTracking": z.boolean().nullish(),
    "enableFpga": z.boolean().nullish(),
    "enableIPForwarding": z.boolean().nullish(),
    "networkSecurityGroup": SubResourceUpdate.nullish(),
    "dnsSettings": VirtualMachineNetworkInterfaceDnsSettingsConfigurationUpdate
      .nullish(),
    "ipConfigurations": z.array(
      VirtualMachineNetworkInterfaceIPConfigurationUpdate,
    ).nullish(),
    "dscpConfiguration": SubResourceUpdate.nullish(),
    "auxiliaryMode": z.string().nullish(),
    "auxiliarySku": z.string().nullish(),
  });

const VirtualMachineNetworkInterfaceConfigurationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineNetworkInterfaceConfigurationPropertiesUpdate
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const InterconnectGroupProfileUpdate: z.ZodType = z.object({
  "interconnectGroup": SubResourceUpdate.nullish(),
  "subgroups": z.array(SubResourceUpdate).nullish(),
});

const NetworkProfileUpdate: z.ZodType = z.object({
  "networkInterfaces": z.array(NetworkInterfaceReferenceUpdate).nullish(),
  "networkApiVersion": z.string().nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineNetworkInterfaceConfigurationUpdate,
  ).nullish(),
  "interconnectGroupProfile": InterconnectGroupProfileUpdate.nullish(),
});

const UefiSettingsUpdate: z.ZodType = z.object({
  "secureBootEnabled": z.boolean().nullish(),
  "vTpmEnabled": z.boolean().nullish(),
});

const EncryptionIdentityUpdate: z.ZodType = z.object({
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const HostEndpointSettingsUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "inVMAccessControlProfileReferenceId": z.string().nullish(),
  "useLocalFileRules": z.boolean().nullish(),
});

const ProxyAgentSettingsUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "mode": z.string().nullish(),
  "keyIncarnationId": z.number().int().nullish(),
  "wireServer": HostEndpointSettingsUpdate.nullish(),
  "imds": HostEndpointSettingsUpdate.nullish(),
  "addProxyAgentExtension": z.boolean().nullish(),
});

const SecurityProfileUpdate: z.ZodType = z.object({
  "uefiSettings": UefiSettingsUpdate.nullish(),
  "encryptionAtHost": z.boolean().nullish(),
  "securityType": z.string().nullish(),
  "encryptionIdentity": EncryptionIdentityUpdate.nullish(),
  "proxyAgentSettings": ProxyAgentSettingsUpdate.nullish(),
});

const BootDiagnosticsUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "storageUri": z.string().nullish(),
});

const DiagnosticsProfileUpdate: z.ZodType = z.object({
  "bootDiagnostics": BootDiagnosticsUpdate.nullish(),
});

const BillingProfileUpdate: z.ZodType = z.object({
  "maxPrice": z.number().nullish(),
});

const TerminateNotificationProfileUpdate: z.ZodType = z.object({
  "notBeforeTimeout": z.string().nullish(),
  "enable": z.boolean().nullish(),
});

const OSImageNotificationProfileUpdate: z.ZodType = z.object({
  "notBeforeTimeout": z.string().nullish(),
  "enable": z.boolean().nullish(),
});

const ScheduledEventsProfileUpdate: z.ZodType = z.object({
  "terminateNotificationProfile": TerminateNotificationProfileUpdate.nullish(),
  "osImageNotificationProfile": OSImageNotificationProfileUpdate.nullish(),
});

const CapacityReservationProfileUpdate: z.ZodType = z.object({
  "capacityReservationGroup": SubResourceUpdate.nullish(),
  "disableCapacityReservationAssignment": z.boolean().nullish(),
});

const InterconnectBlockProfileUpdate: z.ZodType = z.object({
  "interconnectBlock": ApiEntityReferenceUpdate.nullish(),
});

const VMGalleryApplicationUpdate: z.ZodType = z.object({
  "tags": z.string().nullish(),
  "order": z.number().int().nullish(),
  "packageReferenceId": z.string().nullish(),
  "configurationReference": z.string().nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
});

const ApplicationProfileUpdate: z.ZodType = z.object({
  "galleryApplications": z.array(VMGalleryApplicationUpdate).nullish(),
});

const ZoneMovementUpdate: z.ZodType = z.object({
  "isEnabled": z.boolean().nullish(),
});

const ResiliencyProfileUpdate: z.ZodType = z.object({
  "zoneMovement": ZoneMovementUpdate.nullish(),
});

const VirtualMachinePropertiesUpdate: z.ZodType = z.object({
  "hardwareProfile": HardwareProfileUpdate.nullish(),
  "flexProfile": FlexProfileUpdate.nullish(),
  "scheduledEventsPolicy": ScheduledEventsPolicyUpdate.nullish(),
  "storageProfile": StorageProfileUpdate.nullish(),
  "additionalCapabilities": AdditionalCapabilitiesUpdate.nullish(),
  "osProfile": OSProfileUpdate.nullish(),
  "networkProfile": NetworkProfileUpdate.nullish(),
  "securityProfile": SecurityProfileUpdate.nullish(),
  "diagnosticsProfile": DiagnosticsProfileUpdate.nullish(),
  "availabilitySet": SubResourceUpdate.nullish(),
  "virtualMachineScaleSet": SubResourceUpdate.nullish(),
  "proximityPlacementGroup": SubResourceUpdate.nullish(),
  "priority": z.string().nullish(),
  "evictionPolicy": z.string().nullish(),
  "billingProfile": BillingProfileUpdate.nullish(),
  "host": SubResourceUpdate.nullish(),
  "hostGroup": SubResourceUpdate.nullish(),
  "licenseType": z.string().nullish(),
  "extensionsTimeBudget": z.string().nullish(),
  "platformFaultDomain": z.number().int().nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileUpdate.nullish(),
  "userData": z.string().nullish(),
  "capacityReservation": CapacityReservationProfileUpdate.nullish(),
  "interconnectBlockProfile": InterconnectBlockProfileUpdate.nullish(),
  "applicationProfile": ApplicationProfileUpdate.nullish(),
  "resiliencyProfile": ResiliencyProfileUpdate.nullish(),
});

const UserAssignedIdentitiesValueUpdate: z.ZodType = z.object({});

const VirtualMachineIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueUpdate.nullable(),
  ).nullish(),
});

const DataDisksToAttachInput = z.object({
  "diskId": z.string().describe("ID of the managed data disk."),
  "lun": z.number().int().describe(
    "The logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM. If not specified, lun would be auto assigned.",
  ).nullish(),
  "caching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The defaulting behavior is: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether data disk should be deleted or detached upon VM deletion. Possible values are: **Delete.** If this value is used, the data disk is deleted when VM is deleted. **Detach.** If this value is used, the data disk is retained after VM is deleted. The default value is set to **Detach**. Known values: Delete, Detach.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersInput.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk.",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
});

const DataDisksToDetachInput = z.object({
  "diskId": z.string().describe("ID of the managed data disk."),
  "detachOption": z.string().describe(
    "Supported options available for Detach of a disk from a VM. Refer to DetachOption object reference for more details. Known values: ForceDetach.",
  ).nullish(),
});

const WindowsParametersInput = z.object({
  "classificationsToInclude": z.array(z.string()).describe(
    "The update classifications to select when installing patches for Windows.",
  ).nullish(),
  "kbNumbersToInclude": z.array(z.string()).describe(
    "Kbs to include in the patch operation",
  ).nullish(),
  "kbNumbersToExclude": z.array(z.string()).describe(
    "Kbs to exclude in the patch operation",
  ).nullish(),
  "excludeKbsRequiringReboot": z.boolean().describe(
    "Filters out Kbs that don't have an InstallationRebootBehavior of 'NeverReboots' when this is set to true.",
  ).nullish(),
  "maxPatchPublishDate": z.string().describe(
    "This is used to install patches that were published on or before this given max published date.",
  ).nullish(),
  "patchNameMasksToInclude": z.array(z.string()).describe(
    "This is used to include patches that match the given patch name masks. Alphanumeric strings and wildcard expressions consisting of * and ? are only supported as input values in the list. Null, empty and only whitespaces strings as inputs values are not supported.",
  ).nullish(),
  "patchNameMasksToExclude": z.array(z.string()).describe(
    "This is used to exclude patches that match the given patch name masks. Alphanumeric strings and wildcard expressions consisting of * and ? are only supported as input values in the list. Null, empty and only whitespaces strings as inputs values are not supported.",
  ).nullish(),
});

const LinuxParametersInput = z.object({
  "classificationsToInclude": z.array(z.string()).describe(
    "The update classifications to select when installing patches for Linux.",
  ).nullish(),
  "packageNameMasksToInclude": z.array(z.string()).describe(
    "packages to include in the patch operation. Format: packageName_packageVersion",
  ).nullish(),
  "packageNameMasksToExclude": z.array(z.string()).describe(
    "packages to exclude in the patch operation. Format: packageName_packageVersion",
  ).nullish(),
  "maintenanceRunId": z.string().describe(
    "This is used as a maintenance run identifier for Auto VM Guest Patching in Linux.",
  ).nullish(),
});

const OSProfileProvisioningDataInput = z.object({
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
  ).nullish(),
  "customData": z.string().describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. **Note: Do not pass any secrets or passwords in customData property.** This property cannot be updated after the VM is created. The property customData is passed to the VM to be saved as a file, for more information see [Custom Data on Azure VMs](https://azure.microsoft.com/blog/custom-data-and-cloud-init-on-windows-azure/). If using cloud-init for your Linux VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init).",
  ).nullish(),
});

const RunCommandInputParameterInput = z.object({
  "name": z.string().describe("The run command parameter name."),
  "value": z.string().describe("The run command parameter value."),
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

const VMSizeProperties = z.looseObject({
  "vCPUsAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list).",
  ).nullish(),
  "vCPUsPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list). **Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const HardwareProfile = z.looseObject({
  "vmSize": z.string().describe(
    "Specifies the size of the virtual machine. The enum data type is currently deprecated and will be removed by December 23rd 2023. The recommended way to get the list of available sizes is using these APIs: [List all available virtual machine sizes in an availability set](https://docs.microsoft.com/rest/api/compute/availabilitysets/listavailablesizes), [List all available virtual machine sizes in a region]( https://docs.microsoft.com/rest/api/compute/resourceskus/list), [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes). For more information about virtual machine sizes, see [Sizes for virtual machines](https://docs.microsoft.com/azure/virtual-machines/sizes). The available VM sizes depend on region and availability set.",
  ).nullish(),
  "vmSizeProperties": VMSizeProperties.describe(
    "Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2021-07-01. This feature is still in preview mode and is not supported for VirtualMachineScaleSet. Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.",
  ).nullish(),
  "processorMode": z.string().describe(
    "Specifies the processor mode for the virtual machine or virtual machine scale set. Optional; if omitted, the platform default applies (currently Deterministic). This property can be updated on a running VM or VMSS without deallocation or reboot. Minimum api-version: 2026-04-01.",
  ).nullish(),
});

const FlexProfile = z.looseObject({
  "preferredVMSize": z.string().describe(
    "Specifies the preferred VM size, for example Standard_D4s_v5. Azure may deploy a compatible alternative size based on capacity and placement considerations. Supported VM families for FlexProfile may vary by region. The recommended way to get the list of available sizes is using these APIs: [List all available virtual machine sizes in a region](https://docs.microsoft.com/rest/api/compute/resourceskus/list), [List all available virtual machine sizes for resizing](https://docs.microsoft.com/rest/api/compute/virtualmachines/listavailablesizes).",
  ).nullish(),
});

const UserInitiatedRedeploy = z.looseObject({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Redeploy Scheduled Event related configurations.",
  ).nullish(),
});

const UserInitiatedReboot = z.looseObject({
  "automaticallyApprove": z.boolean().describe(
    "Specifies Reboot Scheduled Event related configurations.",
  ).nullish(),
});

const EventGridAndResourceGraph = z.looseObject({
  "enable": z.boolean().describe(
    "Specifies if event grid and resource graph is enabled for Scheduled event related configurations.",
  ).nullish(),
  "scheduledEventsApiVersion": z.string().describe(
    "Specifies the api-version to determine which Scheduled Events configuration schema version will be delivered.",
  ).nullish(),
});

const ScheduledEventsAdditionalPublishingTargets = z.looseObject({
  "eventGridAndResourceGraph": EventGridAndResourceGraph.describe(
    "The configuration parameters used while creating eventGridAndResourceGraph Scheduled Event setting.",
  ).nullish(),
});

const AllInstancesDown = z.looseObject({
  "automaticallyApprove": z.boolean().describe(
    "Specifies if Scheduled Events should be auto-approved when all instances are down.\nits default value is true",
  ).nullish(),
});

const ScheduledEventsPolicy = z.looseObject({
  "userInitiatedRedeploy": UserInitiatedRedeploy.describe(
    "The configuration parameters used while creating userInitiatedRedeploy scheduled event setting creation.",
  ).nullish(),
  "userInitiatedReboot": UserInitiatedReboot.describe(
    "The configuration parameters used while creating userInitiatedReboot scheduled event setting creation.",
  ).nullish(),
  "scheduledEventsAdditionalPublishingTargets":
    ScheduledEventsAdditionalPublishingTargets.describe(
      "The configuration parameters used while publishing scheduledEventsAdditionalPublishingTargets.",
    ).nullish(),
  "allInstancesDown": AllInstancesDown.describe(
    "The configuration parameters used while creating AllInstancesDown scheduled event setting creation.",
  ).nullish(),
});

const ImageReference = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "publisher": z.string().describe("The image publisher.").nullish(),
  "offer": z.string().describe(
    "Specifies the offer of the platform image or marketplace image used to create the virtual machine.",
  ).nullish(),
  "sku": z.string().describe("The image SKU.").nullish(),
  "version": z.string().describe(
    "Specifies the version of the platform image or marketplace image used to create the virtual machine. The allowed formats are Major.Minor.Build or 'latest'. Major, Minor, and Build are decimal numbers. Specify 'latest' to use the latest version of an image available at deploy time. Even if you use 'latest', the VM image will not automatically update after deploy time even if a new version becomes available. Please do not use field 'version' for gallery image deployment, gallery image should always use 'id' field for deployment, to use 'latest' version of gallery image, just set '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/images/{imageName}' in the 'id' field without version input.",
  ).nullish(),
  "exactVersion": z.string().describe(
    "Specifies in decimal numbers, the version of platform image or marketplace image used to create the virtual machine. This readonly field differs from 'version', only if the value specified in 'version' field is 'latest'.",
  ).nullish(),
  "sharedGalleryImageId": z.string().describe(
    "Specified the shared gallery image unique id for vm deployment. This can be fetched from shared gallery image GET call.",
  ).nullish(),
  "communityGalleryImageId": z.string().describe(
    "Specified the community gallery image unique id for vm deployment. This can be fetched from community gallery image GET call.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const KeyVaultSecretReference = z.looseObject({
  "secretUrl": z.string().describe(
    "The URL referencing a secret in a Key Vault.",
  ).nullish(),
  "sourceVault": SubResource.describe(
    "The relative URL of the Key Vault containing the secret.",
  ).nullish(),
});

const KeyVaultKeyReference = z.looseObject({
  "keyUrl": z.string().describe(
    "The URL referencing a key encryption key in Key Vault.",
  ).nullish(),
  "sourceVault": SubResource.describe(
    "The relative URL of the Key Vault containing the key.",
  ).nullish(),
});

const DiskEncryptionSettings = z.looseObject({
  "diskEncryptionKey": KeyVaultSecretReference.describe(
    "Specifies the location of the disk encryption key, which is a Key Vault Secret.",
  ).nullish(),
  "keyEncryptionKey": KeyVaultKeyReference.describe(
    "Specifies the location of the key encryption key in Key Vault.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specifies whether disk encryption should be enabled on the virtual machine.",
  ).nullish(),
});

const VirtualHardDisk = z.looseObject({
  "uri": z.string().describe("Specifies the virtual hard disk's uri.")
    .nullish(),
});

const DiffDiskSettings = z.looseObject({
  "option": z.string().describe(
    "Specifies the ephemeral disk settings for operating system disk.",
  ).nullish(),
  "placement": z.string().describe(
    "Specifies the ephemeral disk placement for operating system disk. Possible values are: **CacheDisk,** **ResourceDisk,** **NvmeDisk.** The defaulting behavior is: **CacheDisk** if one is configured for the VM size otherwise **ResourceDisk** or **NvmeDisk** is used. Refer to the VM size documentation for Windows VM at https://docs.microsoft.com/azure/virtual-machines/windows/sizes and Linux VM at https://docs.microsoft.com/azure/virtual-machines/linux/sizes to check which VM sizes exposes a cache disk. Minimum api-version for NvmeDisk: 2024-03-01.",
  ).nullish(),
  "enableFullCaching": z.boolean().describe(
    "Specifies whether or not to enable full caching for this VM which will cache the OS disk locally on the host and make this VM more resilient to storage outages",
  ).nullish(),
});

const DiskEncryptionSetParameters = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
});

const VMDiskSecurityProfile = z.looseObject({
  "securityEncryptionType": z.string().describe(
    "Specifies the EncryptionType of the managed disk. It is set to DiskWithVMGuestState for encryption of the managed disk along with VMGuestState blob, VMGuestStateOnly for encryption of just the VMGuestState blob, and NonPersistedTPM for not persisting firmware state in the VMGuestState blob.. **Note:** It can be set for only Confidential VMs.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk that is used for Customer Managed Key encrypted ConfidentialVM OS Disk and VMGuest blob.",
  ).nullish(),
});

const DiskAvailabilityPolicy = z.looseObject({
  "actionOnDiskDelay": z.string().describe(
    "Determines how to handle disks with slow I/O.",
  ).nullish(),
});

const ManagedDiskProperties = z.looseObject({
  "tier": z.string().describe(
    "Performance tier of the disk (e.g., P4, S10) as described here: https://azure.microsoft.com/en-us/pricing/details/managed-disks/. Does not apply to Ultra disks.",
  ).nullish(),
  "burstingEnabled": z.boolean().describe(
    "Set to true to enable bursting beyond the provisioned performance target of the disk. Bursting is disabled by default. Does not apply to Ultra disks.",
  ).nullish(),
  "performancePlus": z.boolean().describe(
    "Set this flag to true to get a boost on the performance target of the disk deployed. This flag can only be set on disk creation time and cannot be disabled after enabled.",
  ).nullish(),
  "optimizedForFrequentAttach": z.boolean().describe(
    "Setting this property to true improves reliability and performance of data disks that are frequently (more than 5 times a day) detached from one virtual machine and attached to another. This property should not be set for disks that are not detached and attached frequently as it causes the disks to not align with the fault domain of the virtual machine.",
  ).nullish(),
  "availabilityPolicy": DiskAvailabilityPolicy.describe(
    "In the case of an availability or connectivity issue with the disk, specify the behavior of your VM.",
  ).nullish(),
  "maxShares": z.number().int().describe(
    "The maximum number of VMs that can attach to the disk at the same time. Value greater than one indicates a disk that can be mounted on multiple VMs at the same time. Applies to data disks only.",
  ).nullish(),
  "networkAccessPolicy": z.string().describe(
    "Policy for accessing the disk via network.",
  ).nullish(),
  "diskAccessId": z.string().describe(
    "Azure resource Id of the DiskAccess resource for using private endpoints on disks.",
  ).nullish(),
  "diskIOPSReadOnly": z.number().int().describe(
    "The total number of IOPS that will be allowed across all VMs mounting the shared disk as ReadOnly. One operation can transfer between 4k and 256k bytes.",
  ).nullish(),
  "diskMBpsReadOnly": z.number().int().describe(
    "The total throughput (MBps) that will be allowed across all VMs mounting the shared disk as ReadOnly. MBps means millions of bytes per second - MB here uses the ISO notation, of powers of 10.",
  ).nullish(),
  "logicalSectorSize": z.number().int().describe(
    "Logical sector size in bytes for Ultra Disks. Supported values are 512 and 4096. 4096 is the default.",
  ).nullish(),
});

const AdditionalDiskProperties = z.looseObject({
  "managedDiskProperties": ManagedDiskProperties.describe(
    "Specifies the managed disk properties that can be set at the time of implicit creation of the disk.",
  ).nullish(),
});

const ManagedDiskParameters = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "storageAccountType": z.string().describe(
    "Specifies the storage account type for the managed disk. NOTE: UltraSSD_LRS can only be used with data disks, it cannot be used with OS Disk.",
  ).nullish(),
  "diskEncryptionSet": DiskEncryptionSetParameters.describe(
    "Specifies the customer managed disk encryption set resource id for the managed disk.",
  ).nullish(),
  "securityProfile": VMDiskSecurityProfile.describe(
    "Specifies the security profile for the managed disk.",
  ).nullish(),
  "additionalDiskProperties": AdditionalDiskProperties.describe(
    "Specifies additional properties for the managed disk that can be set at the time of implicit creation of the disk. This property is not captured for Restore Points.",
  ).nullish(),
});

const OSDisk = z.looseObject({
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. Possible values are: **Windows,** **Linux.**",
  ).nullish(),
  "encryptionSettings": DiskEncryptionSettings.describe(
    "Specifies the encryption settings for the OS Disk. Minimum api-version: 2015-06-15.",
  ).nullish(),
  "name": z.string().describe("The disk name.").nullish(),
  "vhd": VirtualHardDisk.describe("The virtual hard disk.").nullish(),
  "image": VirtualHardDisk.describe(
    "The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.",
  ).nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The defaulting behavior is: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "diffDiskSettings": DiffDiskSettings.describe(
    "Specifies the ephemeral Disk Settings for the operating system disk used by the virtual machine.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machine disk should be created. Possible values are **Attach:** This value is used when you are using a specialized disk to create the virtual machine. **FromImage:** This value is used when you are using an image to create the virtual machine. If you are using a platform image, you should also use the imageReference element described above. If you are using a marketplace image, you should also use the plan element previously described.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "storageFaultDomainAlignment": z.string().describe(
    "Specifies the storage fault domain alignment type for the disk.",
  ).nullish(),
  "managedDisk": ManagedDiskParameters.describe("The managed disk parameters.")
    .nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether OS Disk should be deleted or detached upon VM deletion. Possible values are: **Delete.** If this value is used, the OS disk is deleted when VM is deleted. **Detach.** If this value is used, the os disk is retained after VM is deleted. The default value is set to **Detach**. For an ephemeral OS Disk, the default value is set to **Delete**. The user cannot change the delete option for an ephemeral OS Disk.",
  ).nullish(),
});

const ApiEntityReference = z.looseObject({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const DataDisk = z.looseObject({
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.",
  ).nullish(),
  "name": z.string().describe("The disk name.").nullish(),
  "vhd": VirtualHardDisk.describe("The virtual hard disk.").nullish(),
  "image": VirtualHardDisk.describe(
    "The source user image virtual hard disk. The virtual hard disk will be copied before being attached to the virtual machine. If SourceImage is provided, the destination virtual hard drive must not exist.",
  ).nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The defaulting behavior is: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machine disk should be created. Possible values are **Attach:** This value is used when you are using a specialized disk to create the virtual machine. **FromImage:** This value is used when you are using an image to create the virtual machine data disk. If you are using a platform image, you should also use the imageReference element described above. If you are using a marketplace image, you should also use the plan element previously described. **Empty:** This value is used when creating an empty data disk. **Copy:** This value is used to create a data disk from a snapshot or another disk. **Restore:** This value is used to create a data disk from a disk restore point.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "storageFaultDomainAlignment": z.string().describe(
    "Specifies the storage fault domain alignment type for the disk.",
  ).nullish(),
  "managedDisk": ManagedDiskParameters.describe("The managed disk parameters.")
    .nullish(),
  "sourceResource": ApiEntityReference.describe(
    "The source resource identifier. It can be a snapshot, or disk restore point from which to create a disk.",
  ).nullish(),
  "toBeDetached": z.boolean().describe(
    "Specifies whether the data disk is in process of detachment from the VirtualMachine/VirtualMachineScaleset",
  ).nullish(),
  "diskIOPSReadWrite": z.number().int().describe(
    "Specifies the Read-Write IOPS for the managed disk when StorageAccountType is UltraSSD_LRS.",
  ).nullish(),
  "diskMBpsReadWrite": z.number().int().describe(
    "Specifies the bandwidth in MB per second for the managed disk when StorageAccountType is UltraSSD_LRS.",
  ).nullish(),
  "detachOption": z.string().describe(
    "Specifies the detach behavior to be used while detaching a disk or which is already in the process of detachment from the virtual machine. Supported values: **ForceDetach.** detachOption: **ForceDetach** is applicable only for managed data disks. If a previous detachment attempt of the data disk did not complete due to an unexpected failure from the virtual machine and the disk is still not released then use force-detach as a last resort option to detach the disk forcibly from the VM. All writes might not have been flushed when using this detach behavior. **This feature is still in preview**. To force-detach a data disk update toBeDetached to 'true' along with setting detachOption: 'ForceDetach'.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether data disk should be deleted or detached upon VM deletion. Possible values are: **Delete.** If this value is used, the data disk is deleted when VM is deleted. **Detach.** If this value is used, the data disk is retained after VM is deleted. The default value is set to **Detach**.",
  ).nullish(),
});

const StorageProfile = z.looseObject({
  "imageReference": ImageReference.describe(
    "Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.",
  ).nullish(),
  "osDisk": OSDisk.describe(
    "Specifies information about the operating system disk used by the virtual machine. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "dataDisks": z.array(DataDisk).describe(
    "Specifies the parameters that are used to add a data disk to a virtual machine. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "diskControllerType": z.string().describe(
    "Specifies the disk controller type configured for the VM. **Note:** This property will be set to the default disk controller type if not specified provided virtual machine is being created with 'hyperVGeneration' set to V2 based on the capabilities of the operating system disk and VM size from the the specified minimum api version. You need to deallocate the VM before updating its disk controller type unless you are updating the VM size in the VM configuration which implicitly deallocates and reallocates the VM. Minimum api-version: 2022-08-01.",
  ).nullish(),
  "alignRegionalDisksToVMZone": z.boolean().describe(
    "Specifies whether the regional disks should be aligned/moved to the VM zone. This is applicable **only** for VMs with placement.zonePlacementPolicy set to **Any**. Please note that this change is irreversible. Minimum api-version: 2024-11-01.",
  ).nullish(),
  "diskApiVersion": z.string().describe(
    'Specifies the Disk API version used when applying additionalDiskProperties to managed disks. The value must be in the format YYYY-MM-DD (e.g., "2026-03-02").',
  ).nullish(),
});

const AdditionalCapabilities = z.looseObject({
  "ultraSSDEnabled": z.boolean().describe(
    "The flag that enables or disables a capability to have one or more managed data disks with UltraSSD_LRS storage account type on the VM or VMSS. Managed disks with storage account type UltraSSD_LRS can be added to a virtual machine or virtual machine scale set only if this property is enabled.",
  ).nullish(),
  "hibernationEnabled": z.boolean().describe(
    "The flag that enables or disables hibernation capability on the VM.",
  ).nullish(),
  "enableFips1403Encryption": z.boolean().describe(
    "The flag enables the usage of FIPS 140-3 compliant cryptography on the protectedSettings of an extension. Learn more at: https://aka.ms/linuxagentfipssupport.",
  ).nullish(),
});

const AdditionalUnattendContent = z.looseObject({
  "passName": z.string().describe(
    "The pass name. Currently, the only allowable value is OobeSystem.",
  ).nullish(),
  "componentName": z.string().describe(
    "The component name. Currently, the only allowable value is Microsoft-Windows-Shell-Setup.",
  ).nullish(),
  "settingName": z.string().describe(
    "Specifies the name of the setting to which the content applies. Possible values are: FirstLogonCommands and AutoLogon.",
  ).nullish(),
  "content": z.string().describe(
    "Specifies the XML formatted content that is added to the unattend.xml file for the specified path and component. The XML must be less than 4KB and must include the root element for the setting or feature that is being inserted.",
  ).nullish(),
});

const WindowsVMGuestPatchAutomaticByPlatformSettings = z.looseObject({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation operations.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const PatchSettings = z.looseObject({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **Manual** - You  control the application of patches to a virtual machine. You do this by applying patches manually inside the VM. In this mode, automatic updates are disabled; the property WindowsConfiguration.enableAutomaticUpdates must be false<br /><br /> **AutomaticByOS** - The virtual machine will automatically be updated by the OS. The property WindowsConfiguration.enableAutomaticUpdates must be true. <br /><br /> **AutomaticByPlatform** - the virtual machine will automatically updated by the platform. The properties provisionVMAgent and WindowsConfiguration.enableAutomaticUpdates must be true",
  ).nullish(),
  "enableHotpatching": z.boolean().describe(
    "Enables customers to patch their Azure VMs without requiring a reboot. For enableHotpatching, the 'provisionVMAgent' must be set to true and 'patchMode' must be set to 'AutomaticByPlatform'.",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest patch assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine.<br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true.",
  ).nullish(),
  "automaticByPlatformSettings": WindowsVMGuestPatchAutomaticByPlatformSettings
    .describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Windows.",
    ).nullish(),
});

const WinRMListener = z.looseObject({
  "protocol": z.string().describe(
    "Specifies the protocol of WinRM listener. Possible values are: **http,** **https.**",
  ).nullish(),
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  "data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>  "password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
});

const WinRMConfiguration = z.looseObject({
  "listeners": z.array(WinRMListener).describe(
    "The list of Windows Remote Management listeners",
  ).nullish(),
});

const WindowsConfiguration = z.looseObject({
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual machine. When this property is not specified in the request body, it is set to true by default. This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.",
  ).nullish(),
  "enableAutomaticUpdates": z.boolean().describe(
    "Indicates whether Automatic Updates is enabled for the Windows virtual machine. Default value is true. For virtual machine scale sets, this property can be updated and updates will take effect on OS reprovisioning.",
  ).nullish(),
  "timeZone": z.string().describe(
    'Specifies the time zone of the virtual machine. e.g. "Pacific Standard Time". Possible values can be [TimeZoneInfo.Id](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.id?#System_TimeZoneInfo_Id) value from time zones returned by [TimeZoneInfo.GetSystemTimeZones](https://docs.microsoft.com/dotnet/api/system.timezoneinfo.getsystemtimezones).',
  ).nullish(),
  "additionalUnattendContent": z.array(AdditionalUnattendContent).describe(
    "Specifies additional base-64 encoded XML formatted information that can be included in the Unattend.xml file, which is used by Windows Setup.",
  ).nullish(),
  "patchSettings": PatchSettings.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Windows.",
  ).nullish(),
  "winRM": WinRMConfiguration.describe(
    "Specifies the Windows Remote Management listeners. This enables remote Windows PowerShell.",
  ).nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().describe(
    "Indicates whether VMAgent Platform Updates are enabled for the Windows Virtual Machine.\nThis property is planned for deprecation and is managed by the platform. Customers cannot modify it through the API.",
  ).nullish(),
});

const SshPublicKey = z.looseObject({
  "path": z.string().describe(
    "Specifies the full path on the created VM where ssh public key is stored. If the file already exists, the specified key is appended to the file. Example: /home/user/.ssh/authorized_keys",
  ).nullish(),
  "keyData": z.string().describe(
    "SSH public key certificate used to authenticate with the VM through ssh. The key needs to be at least 2048-bit and in ssh-rsa format. For creating ssh keys, see [Create SSH keys on Linux and Mac for Linux VMs in Azure]https://docs.microsoft.com/azure/virtual-machines/linux/create-ssh-keys-detailed).",
  ).nullish(),
});

const SshConfiguration = z.looseObject({
  "publicKeys": z.array(SshPublicKey).describe(
    "The list of SSH public keys used to authenticate with linux based VMs.",
  ).nullish(),
});

const LinuxVMGuestPatchAutomaticByPlatformSettings = z.looseObject({
  "rebootSetting": z.string().describe(
    "Specifies the reboot setting for all AutomaticByPlatform patch installation operations.",
  ).nullish(),
  "bypassPlatformSafetyChecksOnUserSchedule": z.boolean().describe(
    "Enables customer to schedule patching without accidental upgrades",
  ).nullish(),
});

const LinuxPatchSettings = z.looseObject({
  "patchMode": z.string().describe(
    "Specifies the mode of VM Guest Patching to IaaS virtual machine or virtual machines associated to virtual machine scale set with OrchestrationMode as Flexible.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - The virtual machine's default patching configuration is used. <br /><br /> **AutomaticByPlatform** - The virtual machine will be automatically updated by the platform. The property provisionVMAgent must be true",
  ).nullish(),
  "assessmentMode": z.string().describe(
    "Specifies the mode of VM Guest Patch Assessment for the IaaS virtual machine.<br /><br /> Possible values are:<br /><br /> **ImageDefault** - You control the timing of patch assessments on a virtual machine. <br /><br /> **AutomaticByPlatform** - The platform will trigger periodic patch assessments. The property provisionVMAgent must be true.",
  ).nullish(),
  "automaticByPlatformSettings": LinuxVMGuestPatchAutomaticByPlatformSettings
    .describe(
      "Specifies additional settings for patch mode AutomaticByPlatform in VM Guest Patching on Linux.",
    ).nullish(),
});

const LinuxConfiguration = z.looseObject({
  "disablePasswordAuthentication": z.boolean().describe(
    "Specifies whether password authentication should be disabled.",
  ).nullish(),
  "ssh": SshConfiguration.describe(
    "Specifies the ssh key configuration for a Linux OS.",
  ).nullish(),
  "provisionVMAgent": z.boolean().describe(
    "Indicates whether virtual machine agent should be provisioned on the virtual machine. When this property is not specified in the request body, default behavior is to set it to true. This will ensure that VM Agent is installed on the VM so that extensions can be added to the VM later.",
  ).nullish(),
  "patchSettings": LinuxPatchSettings.describe(
    "[Preview Feature] Specifies settings related to VM Guest Patching on Linux.",
  ).nullish(),
  "enableVMAgentPlatformUpdates": z.boolean().describe(
    "Indicates whether VMAgent Platform Updates is enabled for the Linux virtual machine. Default value is false.\nThis property is planned for deprecation and is managed by the platform. Customers cannot modify it through the API.",
  ).nullish(),
});

const VaultCertificate = z.looseObject({
  "certificateUrl": z.string().describe(
    'This is the URL of a certificate that has been uploaded to Key Vault as a secret. For adding a secret to the Key Vault, see [Add a key or secret to the key vault](https://docs.microsoft.com/azure/key-vault/key-vault-get-started/#add). In this case, your certificate needs to be It is the Base64 encoding of the following JSON Object which is encoded in UTF-8: <br><br> {<br>  "data":"<Base64-encoded-certificate>",<br>  "dataType":"pfx",<br>  "password":"<pfx-file-password>"<br>} <br> To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).',
  ).nullish(),
  "certificateStore": z.string().describe(
    "For Windows VMs, specifies the certificate store on the Virtual Machine to which the certificate should be added. The specified certificate store is implicitly in the LocalMachine account. For Linux VMs, the certificate file is placed under the /var/lib/waagent directory, with the file name &lt;UppercaseThumbprint&gt;.crt for the X509 certificate file and &lt;UppercaseThumbprint&gt;.prv for private key. Both of these files are .pem formatted.",
  ).nullish(),
});

const VaultSecretGroup = z.looseObject({
  "sourceVault": SubResource.describe(
    "The relative URL of the Key Vault containing all of the certificates in VaultCertificates.",
  ).nullish(),
  "vaultCertificates": z.array(VaultCertificate).describe(
    "The list of key vault references in SourceVault which contain certificates.",
  ).nullish(),
});

const OSProfile = z.looseObject({
  "computerName": z.string().describe(
    "Specifies the host OS name of the virtual machine. This name cannot be updated after the VM is created. **Max-length (Windows):** 15 characters. **Max-length (Linux):** 64 characters. For naming conventions and restrictions see [Azure infrastructure services implementation guidelines](https://docs.microsoft.com/azure/azure-resource-manager/management/resource-name-rules).",
  ).nullish(),
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> This property cannot be updated after the VM is created. <br><br> **Windows-only restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters.',
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
  ).nullish(),
  "customData": z.string().describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. **Note: Do not pass any secrets or passwords in customData property.** This property cannot be updated after the VM is created. The property 'customData' is passed to the VM to be saved as a file, for more information see [Custom Data on Azure VMs](https://azure.microsoft.com/blog/custom-data-and-cloud-init-on-windows-azure/). For using cloud-init for your Linux VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init).",
  ).nullish(),
  "windowsConfiguration": WindowsConfiguration.describe(
    "Specifies Windows operating system settings on the virtual machine.",
  ).nullish(),
  "linuxConfiguration": LinuxConfiguration.describe(
    "Specifies the Linux operating system settings on the virtual machine. For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/linux/endorsed-distros).",
  ).nullish(),
  "secrets": z.array(VaultSecretGroup).describe(
    "Specifies set of certificates that should be installed onto the virtual machine. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "allowExtensionOperations": z.boolean().describe(
    "Specifies whether extension operations should be allowed on the virtual machine. This may only be set to False when no extensions are present on the virtual machine.",
  ).nullish(),
  "requireGuestProvisionSignal": z.boolean().describe(
    "Optional property which must either be set to True or omitted.",
  ).nullish(),
});

const NetworkInterfaceReferenceProperties = z.looseObject({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted",
  ).nullish(),
});

const NetworkInterfaceReference = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "properties": NetworkInterfaceReferenceProperties.describe(
    "Describes a network interface reference properties.",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceDnsSettingsConfiguration = z.looseObject({
  "dnsServers": z.array(z.string()).describe("List of DNS servers IP addresses")
    .nullish(),
});

const VirtualMachinePublicIPAddressDnsSettingsConfiguration = z.looseObject({
  "domainNameLabel": z.string().describe(
    "The Domain name label prefix of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the domain name label and vm network profile unique ID.",
  ).nullish(),
  "domainNameLabelScope": z.string().describe(
    "The Domain name label scope of the PublicIPAddress resources that will be created. The generated name label is the concatenation of the hashed domain name label with policy according to the domain name label scope and vm network profile unique ID.",
  ).nullish(),
});

const VirtualMachineIpTag = z.looseObject({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ).nullish(),
  "firstPartyServiceTagId": z.string().describe(
    "The first party service tag resource identifier associated with the public IP address.",
  ).nullish(),
});

const VirtualMachinePublicIPAddressConfigurationProperties = z.looseObject({
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the public IP address.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the public IP address when the VM is deleted",
  ).nullish(),
  "dnsSettings": VirtualMachinePublicIPAddressDnsSettingsConfiguration.describe(
    "The dns settings to be applied on the publicIP addresses .",
  ).nullish(),
  "ipTags": z.array(VirtualMachineIpTag).describe(
    "The list of IP tags associated with the public IP address.",
  ).nullish(),
  "publicIPPrefix": SubResource.describe(
    "The PublicIPPrefix from which to allocate publicIP addresses.",
  ).nullish(),
  "publicIPAddressVersion": z.string().describe(
    "Available from Api-Version 2019-07-01 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Possible values are: 'IPv4' and 'IPv6'.",
  ).nullish(),
  "publicIPAllocationMethod": z.string().describe(
    "Specify the public IP allocation type",
  ).nullish(),
});

const PublicIPAddressSku = z.looseObject({
  "name": z.string().describe("Specify public IP sku name").nullish(),
  "tier": z.string().describe("Specify public IP sku tier").nullish(),
});

const VirtualMachinePublicIPAddressConfiguration = z.looseObject({
  "name": z.string().describe("The publicIP address configuration name.")
    .nullish(),
  "properties": VirtualMachinePublicIPAddressConfigurationProperties.describe(
    "Describes a virtual machines IP Configuration's PublicIPAddress configuration",
  ).nullish(),
  "sku": PublicIPAddressSku.describe(
    "Describes the public IP Sku. It can only be set with OrchestrationMode as Flexible.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the publicIP address created by this PublicIPAddressConfiguration",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfigurationProperties = z.looseObject({
  "subnet": SubResource.describe("Specifies the identifier of the subnet.")
    .nullish(),
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "publicIPAddressConfiguration": VirtualMachinePublicIPAddressConfiguration
    .describe("The publicIPAddressConfiguration.").nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Available from Api-Version 2017-03-30 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible values are: 'IPv4' and 'IPv6'.",
  ).nullish(),
  "privateIPAddressPrefixLength": z.number().int().describe(
    "The private IP address prefix length. If specified and the allocation method is dynamic, the service will allocate a CIDR block instead of a single IP address.",
  ).nullish(),
  "applicationSecurityGroups": z.array(SubResource).describe(
    "Specifies an array of references to application security group.",
  ).nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResource).describe(
    "Specifies an array of references to backend address pools of application gateways. A virtual machine can reference backend address pools of multiple application gateways. Multiple virtual machines cannot use the same application gateway.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResource).describe(
    "Specifies an array of references to backend address pools of load balancers. A virtual machine can reference backend address pools of one public and one internal load balancer. [Multiple virtual machines cannot use the same basic sku load balancer].",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceIPConfiguration = z.looseObject({
  "name": z.string().describe("The IP configuration name.").nullish(),
  "properties": VirtualMachineNetworkInterfaceIPConfigurationProperties
    .describe(
      "Describes a virtual machine network interface IP configuration properties.",
    ).nullish(),
});

const VirtualMachineNetworkInterfaceConfigurationProperties = z.looseObject({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "Specifies whether the network interface is accelerated networking-enabled.",
  ).nullish(),
  "disableTcpStateTracking": z.boolean().describe(
    "Specifies whether the network interface is disabled for tcp state tracking.",
  ).nullish(),
  "enableFpga": z.boolean().describe(
    "Specifies whether the network interface is FPGA networking-enabled.",
  ).nullish(),
  "enableIPForwarding": z.boolean().describe(
    "Whether IP forwarding enabled on this NIC.",
  ).nullish(),
  "networkSecurityGroup": SubResource.describe("The network security group.")
    .nullish(),
  "dnsSettings": VirtualMachineNetworkInterfaceDnsSettingsConfiguration
    .describe("The dns settings to be applied on the network interfaces.")
    .nullish(),
  "ipConfigurations": z.array(VirtualMachineNetworkInterfaceIPConfiguration)
    .describe("Specifies the IP configurations of the network interface.")
    .nullish(),
  "dscpConfiguration": SubResource.nullish(),
  "auxiliaryMode": z.string().describe(
    "Specifies whether the Auxiliary mode is enabled for the Network Interface resource.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Specifies whether the Auxiliary sku is enabled for the Network Interface resource.",
  ).nullish(),
});

const VirtualMachineNetworkInterfaceConfiguration = z.looseObject({
  "name": z.string().describe("The network interface configuration name.")
    .nullish(),
  "properties": VirtualMachineNetworkInterfaceConfigurationProperties.describe(
    "Describes a virtual machine network profile's IP configuration.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the networkInterface address created by this NetworkInterfaceConfiguration",
  ).nullish(),
});

const InterconnectGroupProfile = z.looseObject({
  "interconnectGroup": SubResource.describe(
    "Reference to the interconnect group resource.",
  ).nullish(),
  "subgroups": z.array(SubResource).describe(
    "The list of subgroup references within the interconnect group.",
  ).nullish(),
});

const NetworkProfile = z.looseObject({
  "networkInterfaces": z.array(NetworkInterfaceReference).describe(
    "Specifies the list of resource Ids for the network interfaces associated with the virtual machine.",
  ).nullish(),
  "networkApiVersion": z.string().describe(
    "specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations",
  ).nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineNetworkInterfaceConfiguration,
  ).describe(
    "Specifies the networking configurations that will be used to create the virtual machine networking resources.",
  ).nullish(),
  "interconnectGroupProfile": InterconnectGroupProfile.describe(
    "Specifies the interconnect group profile to associate with the virtual machine. Minimum api-version: 2026-03-01.",
  ).nullish(),
});

const UefiSettings = z.looseObject({
  "secureBootEnabled": z.boolean().describe(
    "Specifies whether secure boot should be enabled on the virtual machine. Minimum api-version: 2020-12-01.",
  ).nullish(),
  "vTpmEnabled": z.boolean().describe(
    "Specifies whether vTPM should be enabled on the virtual machine. Minimum api-version: 2020-12-01.",
  ).nullish(),
});

const EncryptionIdentity = z.looseObject({
  "userAssignedIdentityResourceId": z.string().describe(
    "Specifies ARM Resource ID of one of the user identities associated with the VM.",
  ).nullish(),
});

const HostEndpointSettings = z.looseObject({
  "mode": z.string().describe(
    "Specifies the execution mode. In Audit mode, the system acts as if it is enforcing the access control policy, including emitting access denial entries in the logs but it does not actually deny any requests to host endpoints. In Enforce mode, the system will enforce the access control and it is the recommended mode of operation.",
  ).nullish(),
  "inVMAccessControlProfileReferenceId": z.string().describe(
    "Specifies the InVMAccessControlProfileVersion resource id in the format of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/inVMAccessControlProfiles/{profile}/versions/{version}",
  ).nullish(),
  "useLocalFileRules": z.boolean().describe(
    "When set to true, instructs the GuestProxyAgent inside the VM to load additional access control rules defined in a local file on the VM.",
  ).nullish(),
});

const ProxyAgentSettings = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether ProxyAgent feature should be enabled on the virtual machine or virtual machine scale set.",
  ).nullish(),
  "mode": z.string().describe(
    "Specifies the mode that ProxyAgent will execute on. Warning: this property has been deprecated, please specify 'mode' under particular hostendpoint setting.",
  ).nullish(),
  "keyIncarnationId": z.number().int().describe(
    "Increase the value of this property allows users to reset the key used for securing communication channel between guest and host.",
  ).nullish(),
  "wireServer": HostEndpointSettings.describe(
    "Specifies the Wire Server endpoint settings while creating the virtual machine or virtual machine scale set. Minimum api-version: 2024-03-01.",
  ).nullish(),
  "imds": HostEndpointSettings.describe(
    "Specifies the IMDS endpoint settings while creating the virtual machine or virtual machine scale set. Minimum api-version: 2024-03-01.",
  ).nullish(),
  "addProxyAgentExtension": z.boolean().describe(
    "Specify whether to implicitly install the ProxyAgent Extension. This option is currently applicable only for Linux Os.",
  ).nullish(),
});

const SecurityProfile = z.looseObject({
  "uefiSettings": UefiSettings.describe(
    "Specifies the security settings like secure boot and vTPM used while creating the virtual machine. Minimum api-version: 2020-12-01.",
  ).nullish(),
  "encryptionAtHost": z.boolean().describe(
    "This property can be used by user in the request to enable or disable the Host Encryption for the virtual machine or virtual machine scale set. This will enable the encryption for all the disks including Resource/Temp disk at host itself. The default behavior is: The Encryption at host will be disabled unless this property is set to true for the resource.",
  ).nullish(),
  "securityType": z.string().describe(
    "Specifies the SecurityType of the virtual machine. It has to be set to any specified value to enable UefiSettings. The default behavior is: UefiSettings will not be enabled unless this property is set and is not Standard. If not specified, Standard will be returned starting api version 2025-11-01.",
  ).nullish(),
  "encryptionIdentity": EncryptionIdentity.describe(
    "Specifies the Managed Identity used by ADE to get access token for keyvault operations.",
  ).nullish(),
  "proxyAgentSettings": ProxyAgentSettings.describe(
    "Specifies ProxyAgent settings while creating the virtual machine. Minimum api-version: 2023-09-01.",
  ).nullish(),
});

const BootDiagnostics = z.looseObject({
  "enabled": z.boolean().describe(
    "Whether boot diagnostics should be enabled on the Virtual Machine.",
  ).nullish(),
  "storageUri": z.string().describe(
    "Uri of the storage account to use for placing the console output and screenshot. If storageUri is not specified while enabling boot diagnostics, managed storage will be used.",
  ).nullish(),
});

const DiagnosticsProfile = z.looseObject({
  "bootDiagnostics": BootDiagnostics.describe(
    "Boot Diagnostics is a debugging feature which allows you to view Console Output and Screenshot to diagnose VM status. **NOTE**: If storageUri is being specified then ensure that the storage account is in the same region and subscription as the VM. You can easily view the output of your console log. Azure also enables you to see a screenshot of the VM from the hypervisor.",
  ).nullish(),
});

const BillingProfile = z.looseObject({
  "maxPrice": z.number().describe(
    "Specifies the maximum price you are willing to pay for a Azure Spot VM/VMSS. This price is in US Dollars. <br><br> This price will be compared with the current Azure Spot price for the VM size. Also, the prices are compared at the time of create/update of Azure Spot VM/VMSS and the operation will only succeed if  the maxPrice is greater than the current Azure Spot price. <br><br> The maxPrice will also be used for evicting a Azure Spot VM/VMSS if the current Azure Spot price goes beyond the maxPrice after creation of VM/VMSS. <br><br> Possible values are: <br><br> - Any decimal value greater than zero. Example: 0.01538 <br><br> -1 – indicates default price to be up-to on-demand. <br><br> You can set the maxPrice to -1 to indicate that the Azure Spot VM/VMSS should not be evicted for price reasons. Also, the default max price is -1 if it is not provided by you. <br><br>Minimum api-version: 2019-03-01.",
  ).nullish(),
});

const InstanceViewStatus = z.looseObject({
  "code": z.string().describe("The status code.").nullish(),
  "level": z.string().describe("The level code.").nullish(),
  "displayStatus": z.string().describe(
    "The short localizable label for the status.",
  ).nullish(),
  "message": z.string().describe(
    "The detailed status message, including for alerts and error messages.",
  ).nullish(),
  "time": z.string().describe("The time of the status.").nullish(),
});

const VirtualMachineExtensionHandlerInstanceView = z.looseObject({
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the Major.Minor.Patch.Hotfix version of the script handler. Azure platform will deliver the latest Patch.Hotfix version in the Major.Minor series.",
  ).nullish(),
  "status": InstanceViewStatus.describe("The extension handler status.")
    .nullish(),
});

const VirtualMachineAgentInstanceView = z.looseObject({
  "vmAgentVersion": z.string().describe("The VM Agent full version.").nullish(),
  "extensionHandlers": z.array(VirtualMachineExtensionHandlerInstanceView)
    .describe("The virtual machine extension handler instance view.").nullish(),
  "statuses": z.array(InstanceViewStatus).describe(
    "The resource status information.",
  ).nullish(),
});

const MaintenanceRedeployStatus = z.looseObject({
  "isCustomerInitiatedMaintenanceAllowed": z.boolean().describe(
    "True, if customer is allowed to perform Maintenance.",
  ).nullish(),
  "preMaintenanceWindowStartTime": z.string().describe(
    "Start Time for the Pre Maintenance Window.",
  ).nullish(),
  "preMaintenanceWindowEndTime": z.string().describe(
    "End Time for the Pre Maintenance Window.",
  ).nullish(),
  "maintenanceWindowStartTime": z.string().describe(
    "Start Time for the Maintenance Window.",
  ).nullish(),
  "maintenanceWindowEndTime": z.string().describe(
    "End Time for the Maintenance Window.",
  ).nullish(),
  "lastOperationResultCode": z.string().describe(
    "The Last Maintenance Operation Result Code.",
  ).nullish(),
  "lastOperationMessage": z.string().describe(
    "Message returned for the last Maintenance Operation.",
  ).nullish(),
});

const DiskInstanceView = z.looseObject({
  "name": z.string().describe("The disk name.").nullish(),
  "encryptionSettings": z.array(DiskEncryptionSettings).describe(
    "Specifies the encryption settings for the OS Disk. <br><br> Minimum api-version: 2015-06-15",
  ).nullish(),
  "statuses": z.array(InstanceViewStatus).describe(
    "The resource status information.",
  ).nullish(),
  "storageAlignmentStatus": z.string().describe(
    "Specifies the storage alignment status for the disk.",
  ).nullish(),
});

const VirtualMachineExtensionInstanceView = z.looseObject({
  "name": z.string().describe("The virtual machine extension name.").nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the Major.Minor.Patch.Hotfix version of the script handler. Azure platform will deliver the latest Patch.Hotfix version in the Major.Minor series.",
  ).nullish(),
  "substatuses": z.array(InstanceViewStatus).describe(
    "The resource status information.",
  ).nullish(),
  "statuses": z.array(InstanceViewStatus).describe(
    "The resource status information.",
  ).nullish(),
});

const VirtualMachineHealthStatus = z.looseObject({
  "status": InstanceViewStatus.describe(
    "The health status information for the VM.",
  ).nullish(),
});

const BootDiagnosticsInstanceView = z.looseObject({
  "consoleScreenshotBlobUri": z.string().describe(
    "The console screenshot blob URI. **Note:** This will **not** be set if boot diagnostics is currently enabled with managed storage.",
  ).nullish(),
  "serialConsoleLogBlobUri": z.string().describe(
    "The serial console log blob Uri. **Note:** This will **not** be set if boot diagnostics is currently enabled with managed storage.",
  ).nullish(),
  "status": InstanceViewStatus.describe(
    "The boot diagnostics status information for the VM. **Note:** It will be set only if there are errors encountered in enabling boot diagnostics.",
  ).nullish(),
});

const ApiErrorBase = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "target": z.string().describe("The target of the particular error.")
    .nullish(),
  "message": z.string().describe("The error message.").nullish(),
});

const InnerError = z.looseObject({
  "exceptiontype": z.string().describe("The exception type.").nullish(),
  "errordetail": z.string().describe(
    "The internal error message or exception dump.",
  ).nullish(),
});

const ApiError = z.looseObject({
  "details": z.array(ApiErrorBase).describe("The Api error details").nullish(),
  "innererror": InnerError.describe("The Api inner error").nullish(),
  "code": z.string().describe("The error code.").nullish(),
  "target": z.string().describe("The target of the particular error.")
    .nullish(),
  "message": z.string().describe("The error message.").nullish(),
});

const AvailablePatchSummary = z.looseObject({
  "status": z.string().describe(
    'The overall success or failure status of the operation. It remains "InProgress" until the operation completes. At that point it will become "Unknown", "Failed", "Succeeded", or "CompletedWithWarnings."',
  ).nullish(),
  "assessmentActivityId": z.string().describe(
    "The activity ID of the operation that produced this result. It is used to correlate across CRP and extension logs.",
  ).nullish(),
  "rebootPending": z.boolean().describe(
    "The overall reboot status of the VM. It will be true when partially installed patches require a reboot to complete installation but the reboot has not yet occurred.",
  ).nullish(),
  "criticalAndSecurityPatchCount": z.number().int().describe(
    "The number of critical or security patches that have been detected as available and not yet installed.",
  ).nullish(),
  "otherPatchCount": z.number().int().describe(
    "The number of all available patches excluding critical and security.",
  ).nullish(),
  "startTime": z.string().describe(
    "The UTC timestamp when the operation began.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "The UTC timestamp when the operation began.",
  ).nullish(),
  "error": ApiError.describe(
    "The errors that were encountered during execution of the operation. The details array contains the list of them.",
  ).nullish(),
});

const LastPatchInstallationSummary = z.looseObject({
  "status": z.string().describe(
    'The overall success or failure status of the operation. It remains "InProgress" until the operation completes. At that point it will become "Unknown", "Failed", "Succeeded", or "CompletedWithWarnings."',
  ).nullish(),
  "installationActivityId": z.string().describe(
    "The activity ID of the operation that produced this result. It is used to correlate across CRP and extension logs.",
  ).nullish(),
  "maintenanceWindowExceeded": z.boolean().describe(
    "Describes whether the operation ran out of time before it completed all its intended actions",
  ).nullish(),
  "notSelectedPatchCount": z.number().int().describe(
    "The number of all available patches but not going to be installed because it didn't match a classification or inclusion list entry.",
  ).nullish(),
  "excludedPatchCount": z.number().int().describe(
    "The number of all available patches but excluded explicitly by a customer-specified exclusion list match.",
  ).nullish(),
  "pendingPatchCount": z.number().int().describe(
    "The number of all available patches expected to be installed over the course of the patch installation operation.",
  ).nullish(),
  "installedPatchCount": z.number().int().describe(
    "The count of patches that successfully installed.",
  ).nullish(),
  "failedPatchCount": z.number().int().describe(
    "The count of patches that failed installation.",
  ).nullish(),
  "startTime": z.string().describe(
    "The UTC timestamp when the operation began.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "The UTC timestamp when the operation began.",
  ).nullish(),
  "error": ApiError.describe(
    "The errors that were encountered during execution of the operation. The details array contains the list of them.",
  ).nullish(),
});

const VirtualMachinePatchStatus = z.looseObject({
  "availablePatchSummary": AvailablePatchSummary.describe(
    "The available patch summary of the latest assessment operation for the virtual machine.",
  ).nullish(),
  "lastPatchInstallationSummary": LastPatchInstallationSummary.describe(
    "The installation summary of the latest installation operation for the virtual machine.",
  ).nullish(),
  "configurationStatuses": z.array(InstanceViewStatus).describe(
    "The enablement status of the specified patchMode",
  ).nullish(),
});

const InterconnectInstanceView = z.looseObject({
  "interconnectSubgroupId": z.string().describe(
    "The ID (GUID) of the Interconnect subgroup in which the Virtual Machine was placed.",
  ).nullish(),
});

const VirtualMachineInstanceView = z.looseObject({
  "platformUpdateDomain": z.number().int().describe(
    "Specifies the update domain of the virtual machine.",
  ).nullish(),
  "platformFaultDomain": z.number().int().describe(
    "Specifies the fault domain of the virtual machine.",
  ).nullish(),
  "computerName": z.string().describe(
    "The computer name assigned to the virtual machine.",
  ).nullish(),
  "osName": z.string().describe(
    "The Operating System running on the virtual machine.",
  ).nullish(),
  "osVersion": z.string().describe(
    "The version of Operating System running on the virtual machine.",
  ).nullish(),
  "hyperVGeneration": z.string().describe(
    "Specifies the HyperVGeneration Type associated with a resource",
  ).nullish(),
  "rdpThumbPrint": z.string().describe(
    "The Remote desktop certificate thumbprint.",
  ).nullish(),
  "vmAgent": VirtualMachineAgentInstanceView.describe(
    "The VM Agent running on the virtual machine.",
  ).nullish(),
  "maintenanceRedeployStatus": MaintenanceRedeployStatus.describe(
    "The Maintenance Operation status on the virtual machine.",
  ).nullish(),
  "disks": z.array(DiskInstanceView).describe(
    "The virtual machine disk information.",
  ).nullish(),
  "extensions": z.array(VirtualMachineExtensionInstanceView).describe(
    "The extensions information.",
  ).nullish(),
  "vmHealth": VirtualMachineHealthStatus.describe(
    "The health status for the VM.",
  ).nullish(),
  "bootDiagnostics": BootDiagnosticsInstanceView.describe(
    "Boot Diagnostics is a debugging feature which allows you to view Console Output and Screenshot to diagnose VM status. You can easily view the output of your console log. Azure also enables you to see a screenshot of the VM from the hypervisor.",
  ).nullish(),
  "assignedHost": z.string().describe(
    "Resource id of the dedicated host, on which the virtual machine is allocated through automatic placement, when the virtual machine is associated with a dedicated host group that has automatic placement enabled. Minimum api-version: 2020-06-01.",
  ).nullish(),
  "statuses": z.array(InstanceViewStatus).describe(
    "The resource status information.",
  ).nullish(),
  "patchStatus": VirtualMachinePatchStatus.describe(
    "[Preview Feature] The status of virtual machine patch operations.",
  ).nullish(),
  "isVMInStandbyPool": z.boolean().describe(
    "[Preview Feature] Specifies whether the VM is currently in or out of the Standby Pool.",
  ).nullish(),
  "interconnectInstanceView": InterconnectInstanceView.describe(
    "The Interconnect runtime view of the Virtual Machine. Minimum api-version: 2026-03-01.",
  ).nullish(),
  "capacityReservationType": z.string().describe(
    "Specifies which type of capacity reservation the virtual machine will consume capacity from if eligible or whether it is explicitly opted out from being associated and consuming capacity from any reserved capacity available in the subscription. Minimum api-version: 2026-04-01.",
  ).nullish(),
});

const TerminateNotificationProfile = z.looseObject({
  "notBeforeTimeout": z.string().describe(
    "Configurable length of time a Virtual Machine being deleted will have to potentially approve the Terminate Scheduled Event before the event is auto approved (timed out). The configuration must be specified in ISO 8601 format, the default value is 5 minutes (PT5M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the Terminate Scheduled event is enabled or disabled.",
  ).nullish(),
});

const OSImageNotificationProfile = z.looseObject({
  "notBeforeTimeout": z.string().describe(
    "Length of time a Virtual Machine being reimaged or having its OS upgraded will have to potentially approve the OS Image Scheduled Event before the event is auto approved (timed out). The configuration is specified in ISO 8601 format, and the value must be 15 minutes (PT15M)",
  ).nullish(),
  "enable": z.boolean().describe(
    "Specifies whether the OS Image Scheduled event is enabled or disabled.",
  ).nullish(),
});

const ScheduledEventsProfile = z.looseObject({
  "terminateNotificationProfile": TerminateNotificationProfile.describe(
    "Specifies Terminate Scheduled Event related configurations.",
  ).nullish(),
  "osImageNotificationProfile": OSImageNotificationProfile.describe(
    "Specifies OS Image Scheduled Event related configurations.",
  ).nullish(),
});

const CapacityReservationProfile = z.looseObject({
  "capacityReservationGroup": SubResource.describe(
    "Specifies the capacity reservation group resource id that should be used for allocating the virtual machine or scaleset vm instances provided enough capacity has been reserved. Please refer to https://aka.ms/CapacityReservation for more details.",
  ).nullish(),
  "disableCapacityReservationAssignment": z.boolean().describe(
    "Specifies whether the virtual machine is explicitly opted out from being associated with any capacity reservation. When set to true, the virtual machine will not be allowed to implicitly or explicitly associate with any type of capacity reservation and will consume capacity from the publicly available capacity. Minimum api-version: 2026-04-01.",
  ).nullish(),
});

const InterconnectBlockProfile = z.looseObject({
  "interconnectBlock": ApiEntityReference.describe(
    "Specifies the Interconnect Block resource ID that should be used for allocating the Virtual Machine or Scale Set VM instances provided enough capacity has been reserved.",
  ).nullish(),
});

const VMGalleryApplication = z.looseObject({
  "tags": z.string().describe(
    "Optional, Specifies a passthrough value for more generic context.",
  ).nullish(),
  "order": z.number().int().describe(
    "Optional, Specifies the order in which the packages have to be installed",
  ).nullish(),
  "packageReferenceId": z.string().describe(
    "Specifies the GalleryApplicationVersion resource id on the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/providers/Microsoft.Compute/galleries/{galleryName}/applications/{application}/versions/{version}",
  ).nullish(),
  "configurationReference": z.string().describe(
    "Optional, Specifies the uri to an azure blob that will replace the default configuration for the package if provided",
  ).nullish(),
  "treatFailureAsDeploymentFailure": z.boolean().describe(
    "Optional, If true, any failure for any operation in the VmApplication will fail the deployment",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "If set to true, when a new Gallery Application version is available in PIR/SIG, it will be automatically updated for the VM/VMSS",
  ).nullish(),
});

const ApplicationProfile = z.looseObject({
  "galleryApplications": z.array(VMGalleryApplication).describe(
    "Specifies the gallery applications that should be made available to the VM/VMSS",
  ).nullish(),
});

const ZoneMovement = z.looseObject({
  "isEnabled": z.boolean().describe(
    "Indicates if zone movement is enabled. By default isEnabled is set to false i.e VM can't be moved from one zone to another.",
  ).nullish(),
});

const ResiliencyProfile = z.looseObject({
  "zoneMovement": ZoneMovement.describe("Zone movement configuration.")
    .nullish(),
});

const VirtualMachineProperties = z.looseObject({
  "hardwareProfile": HardwareProfile.describe(
    "Specifies the hardware settings for the virtual machine.",
  ).nullish(),
  "flexProfile": FlexProfile.describe(
    "[Preview Feature] Specifies a FlexProfile for VM size. Azure may deploy a compatible alternative VM size based on capacity and placement considerations, and returns the deployed size in hardwareProfile.vmSize. A request that adds flexProfile must omit hardwareProfile.vmSize. For a virtual machine that uses FlexProfile, a hardwareProfile.vmSize equal to the deployed size is ignored, so a GET response can be sent back unchanged. A PATCH request that omits flexProfile keeps it. A PUT request that omits flexProfile and sets hardwareProfile.vmSize clears it. This property cannot exist along with a non-null properties.availabilitySet, properties.capacityReservation, properties.host, properties.hostGroup, properties.proximityPlacementGroup or properties.virtualMachineScaleSet.",
  ).nullish(),
  "scheduledEventsPolicy": ScheduledEventsPolicy.describe(
    "Specifies Redeploy, Reboot and ScheduledEventsAdditionalPublishingTargets Scheduled Event related configurations for the virtual machine.",
  ).nullish(),
  "storageProfile": StorageProfile.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "additionalCapabilities": AdditionalCapabilities.describe(
    "Specifies additional capabilities enabled or disabled on the virtual machine.",
  ).nullish(),
  "osProfile": OSProfile.describe(
    "Specifies the operating system settings used while creating the virtual machine. Some of the settings cannot be changed once VM is provisioned.",
  ).nullish(),
  "networkProfile": NetworkProfile.describe(
    "Specifies the network interfaces of the virtual machine.",
  ).nullish(),
  "securityProfile": SecurityProfile.describe(
    "Specifies the Security related profile settings for the virtual machine.",
  ).nullish(),
  "diagnosticsProfile": DiagnosticsProfile.describe(
    "Specifies the boot diagnostic settings state. Minimum api-version: 2015-06-15.",
  ).nullish(),
  "availabilitySet": SubResource.describe(
    "Specifies information about the availability set that the virtual machine should be assigned to. Virtual machines specified in the same availability set are allocated to different nodes to maximize availability. For more information about availability sets, see [Availability sets overview](https://docs.microsoft.com/azure/virtual-machines/availability-set-overview). For more information on Azure planned maintenance, see [Maintenance and updates for Virtual Machines in Azure](https://docs.microsoft.com/azure/virtual-machines/maintenance-and-updates). Currently, a VM can only be added to availability set at creation time. The availability set to which the VM is being added should be under the same resource group as the availability set resource. An existing VM cannot be added to an availability set. This property cannot exist along with a non-null properties.virtualMachineScaleSet reference.",
  ).nullish(),
  "virtualMachineScaleSet": SubResource.describe(
    "Specifies information about the virtual machine scale set that the virtual machine should be assigned to. Virtual machines specified in the same virtual machine scale set are allocated to different nodes to maximize availability. Currently, a VM can only be added to virtual machine scale set at creation time. An existing VM cannot be added to a virtual machine scale set. This property cannot exist along with a non-null properties.availabilitySet reference. Minimum api‐version: 2019‐03‐01.",
  ).nullish(),
  "proximityPlacementGroup": SubResource.describe(
    "Specifies information about the proximity placement group that the virtual machine should be assigned to. Minimum api-version: 2018-04-01.",
  ).nullish(),
  "priority": z.string().describe(
    "Specifies the priority for the virtual machine. Minimum api-version: 2019-03-01",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Specifies the eviction policy for the Azure Spot virtual machine and Azure Spot scale set. For Azure Spot virtual machines, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2019-03-01. For Azure Spot scale sets, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2017-10-30-preview.",
  ).nullish(),
  "billingProfile": BillingProfile.describe(
    "Specifies the billing related details of a Azure Spot virtual machine. Minimum api-version: 2019-03-01.",
  ).nullish(),
  "host": SubResource.describe(
    "Specifies information about the dedicated host that the virtual machine resides in. Minimum api-version: 2018-10-01.",
  ).nullish(),
  "hostGroup": SubResource.describe(
    "Specifies information about the dedicated host group that the virtual machine resides in. **Note:** User cannot specify both host and hostGroup properties. Minimum api-version: 2020-06-01.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "instanceView": VirtualMachineInstanceView.describe(
    "The virtual machine instance view.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Specifies that the image or disk that is being used was licensed on-premises. <br><br> Possible values for Windows Server operating system are: <br><br> Windows_Client <br><br> Windows_Server <br><br> Possible values for Linux Server operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS (for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) <br><br> [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) <br><br> Minimum api-version: 2015-06-15",
  ).nullish(),
  "vmId": z.string().describe(
    "Specifies the VM unique ID which is a 128-bits identifier that is encoded and stored in all Azure IaaS VMs SMBIOS and can be read using platform BIOS commands.",
  ).nullish(),
  "extensionsTimeBudget": z.string().describe(
    "Specifies the time alloted for all extensions to start. The time duration should be between 15 minutes and 120 minutes (inclusive) and should be specified in ISO 8601 format. The default value is 90 minutes (PT1H30M). Minimum api-version: 2020-06-01.",
  ).nullish(),
  "platformFaultDomain": z.number().int().describe(
    "Specifies the scale set logical fault domain into which the Virtual Machine will be created. By default, the Virtual Machine will by automatically assigned to a fault domain that best maintains balance across available fault domains. This is applicable only if the 'virtualMachineScaleSet' property of this Virtual Machine is set. The Virtual Machine Scale Set that is referenced, must have 'platformFaultDomainCount' greater than 1. This property cannot be updated once the Virtual Machine is created. Fault domain assignment can be viewed in the Virtual Machine Instance View. Minimum api‐version: 2020‐12‐01.",
  ).nullish(),
  "scheduledEventsProfile": ScheduledEventsProfile.describe(
    "Specifies Scheduled Event related configurations.",
  ).nullish(),
  "userData": z.string().describe(
    "UserData for the VM, which must be base-64 encoded. Customer should not pass any secrets in here. Minimum api-version: 2021-03-01.",
  ).nullish(),
  "capacityReservation": CapacityReservationProfile.describe(
    "Specifies information about the capacity reservation that is used to allocate virtual machine. Minimum api-version: 2021-04-01.",
  ).nullish(),
  "interconnectBlockProfile": InterconnectBlockProfile.describe(
    "Specifies information about the Interconnect Block that is used to allocate the Virtual Machine. Minimum api-version: 2026-03-01.",
  ).nullish(),
  "applicationProfile": ApplicationProfile.describe(
    "Specifies the gallery applications that should be made available to the VM/VMSS.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "Specifies the time at which the Virtual Machine resource was created. Minimum api-version: 2021-11-01.",
  ).nullish(),
  "resiliencyProfile": ResiliencyProfile.describe(
    "Resiliency profile for the virtual machine.",
  ).nullish(),
});

const Plan = z.looseObject({
  "name": z.string().describe("The plan ID.").nullish(),
  "publisher": z.string().describe("The publisher ID.").nullish(),
  "product": z.string().describe(
    "Specifies the product of the image from the marketplace. This is the same value as Offer under the imageReference element.",
  ).nullish(),
  "promotionCode": z.string().describe("The promotion code.").nullish(),
});

const VirtualMachineExtensionProperties = z.looseObject({
  "forceUpdateTag": z.string().describe(
    "How the extension handler should be forced to update even if the extension configuration has not changed.",
  ).nullish(),
  "publisher": z.string().describe(
    "The name of the extension handler publisher.",
  ).nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the Major.Minor version of the script handler. Customer is able to specify only the Major.Minor version of an extension, Azure platform will deliver the latest Patch.Hotfix version in the Major.Minor series.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version of the extension available.",
  ).nullish(),
  "settings": z.unknown().describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.unknown().describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "instanceView": VirtualMachineExtensionInstanceView.describe(
    "The virtual machine extension instance view.",
  ).nullish(),
  "suppressFailures": z.boolean().describe(
    "Indicates whether failures stemming from the extension will be suppressed (Operational failures such as not connecting to the VM will not be suppressed regardless of this value). The default is false.",
  ).nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReference.describe(
    "The extensions protected settings that are passed by reference, and consumed from key vault",
  ).nullish(),
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be provisioned.",
  ).nullish(),
});

const VirtualMachineExtension = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the virtual machine extension.")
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
  "properties": VirtualMachineExtensionProperties.describe(
    "Describes the properties of a Virtual Machine Extension.",
  ).nullish(),
});

const UserAssignedIdentitiesValue = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const VirtualMachineIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of virtual machine identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id associated with the virtual machine. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the virtual machine. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValue.nullable(),
  ).describe(
    "The list of user identities associated with the Virtual Machine. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const Placement = z.looseObject({
  "zonePlacementPolicy": z.string().describe(
    "Specifies the policy for the resource's placement in an availability zone. Use **Auto** for Virtual Machines and Virtual Machine Scale Sets to let the system automatically select an availability zone during resource creation. **Any** remains supported for Virtual Machines for backward compatibility.",
  ).nullish(),
  "includeZones": z.array(z.string()).describe(
    "This property supplements the 'zonePlacementPolicy' property. If 'zonePlacementPolicy' is set to 'Any'/'Auto', availability zone selected by the system must be present in the list of availability zones passed with 'includeZones'. If 'includeZones' is not provided, all availability zones in region will be considered for selection.",
  ).nullish(),
  "excludeZones": z.array(z.string()).describe(
    "This property supplements the 'zonePlacementPolicy' property. If 'zonePlacementPolicy' is set to 'Any'/'Auto', availability zone selected by the system must not be present in the list of availability zones passed with 'excludeZones'. If 'excludeZones' is not provided, all availability zones in region will be considered for selection.",
  ).nullish(),
});

const VirtualMachine = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the virtual machine.").nullish(),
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
  "properties": VirtualMachineProperties.describe(
    "Describes the properties of a Virtual Machine.",
  ).nullish(),
  "plan": Plan.describe(
    "Specifies information about the marketplace image used to create the virtual machine. This element is only used for marketplace images. Before you can use a marketplace image from an API, you must enable the image for programmatic use.  In the Azure portal, find the marketplace image that you want to use and then click **Want to deploy programmatically, Get Started ->**. Enter any required information and then click **Save**.",
  ).nullish(),
  "resources": z.array(VirtualMachineExtension).describe(
    "The virtual machine child extension resources.",
  ).nullish(),
  "identity": VirtualMachineIdentity.describe(
    "The identity of the virtual machine, if configured.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the Virtual Machine.",
  ).nullish(),
  "managedBy": z.string().describe(
    "ManagedBy is set to Virtual Machine Scale Set(VMSS) flex ARM resourceID, if the VM is part of the VMSS. This property is used by platform for internal resource group delete optimization.",
  ).nullish(),
  "etag": z.string().describe(
    "Etag is property returned in Create/Update/Get response of the VM, so that customer can supply it in the header to ensure optimistic updates.",
  ).nullish(),
  "placement": Placement.describe(
    "Placement section specifies the user-defined constraints for virtual machine hardware placement. This property cannot be changed once VM is provisioned. Minimum api-version: 2024-11-01.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": VirtualMachinePropertiesCreate.nullish(),
  "plan": PlanCreate.nullish(),
  "identity": VirtualMachineIdentityCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "placement": PlacementCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "plan": PlanUpdate.nullish(),
  "properties": VirtualMachinePropertiesUpdate.nullish(),
  "identity": VirtualMachineIdentityUpdate.nullish(),
  "zones": z.array(z.string()).nullish(),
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
    "Name of the virtual-machine (path parameter vmName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": VirtualMachinePropertiesInput.describe(
    "Describes the properties of a Virtual Machine.",
  ).nullish(),
  "plan": PlanInput.describe(
    "Specifies information about the marketplace image used to create the virtual machine. This element is only used for marketplace images. Before you can use a marketplace image from an API, you must enable the image for programmatic use.  In the Azure portal, find the marketplace image that you want to use and then click **Want to deploy programmatically, Get Started ->**. Enter any required information and then click **Save**.",
  ).nullish(),
  "identity": VirtualMachineIdentityInput.describe(
    "The identity of the virtual machine, if configured.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the Virtual Machine.",
  ).nullish(),
  "placement": PlacementInput.describe(
    "Placement section specifies the user-defined constraints for virtual machine hardware placement. This property cannot be changed once VM is provisioned. Minimum api-version: 2024-11-01.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/virtualMachines. Registered at `@swamp/azure/compute/virtual-machine`. */
export const model = {
  type: "@swamp/azure/compute/virtual-machine",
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
      description: "Microsoft.Compute/virtualMachines as last read from Azure",
      schema: VirtualMachine,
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
      description: "A virtual-machine found by list, named from its ARM ID",
      schema: VirtualMachine,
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
        "Create the virtual-machine, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing record set. Other values will result in error from server as they are not supported.",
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
      description:
        "Retrieves information about the model view or the instance view of a virtual machine.",
      arguments: z.object({
        "$expand": z.enum(["instanceView", "userData", "resiliencyView"])
          .describe(
            "The expand expression to apply on the operation. 'InstanceView' retrieves a snapshot of the runtime properties of the virtual machine that is managed by the platform and can change outside of control plane operations. 'UserData' retrieves the UserData property as part of the VM model view that was provided by the user during the VM Create/Update operation.",
          ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-machine is gone.",
      arguments: z.object({
        "$expand": z.enum(["instanceView", "userData", "resiliencyView"])
          .describe(
            "The expand expression to apply on the operation. 'InstanceView' retrieves a snapshot of the runtime properties of the virtual machine that is managed by the platform and can change outside of control plane operations. 'UserData' retrieves the UserData property as part of the VM model view that was provided by the user during the VM Create/Update operation.",
          ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a virtual machine.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "The ETag of the transformation. Omit this value to always overwrite the current resource. Specify the last-seen ETag value to prevent accidentally overwriting concurrent changes.",
        ).optional(),
        "If-None-Match": z.string().describe(
          "Set to '*' to allow a new record set to be created, but to prevent updating an existing record set. Other values will result in error from server as they are not supported.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a virtual machine.",
      arguments: z.object({
        "forceDeletion": z.boolean().describe(
          "Optional parameter to force delete virtual machines.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-machine resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
      arguments: z.object({
        listOperation: z.enum(["list", "listAll"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The system query option to filter VMs returned in the response. Allowed value is 'virtualMachineScaleSet/id' eq /subscriptions/{subId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmssName}'",
        ).optional(),
        "$expand": z.string().describe(
          "The expand expression to apply on operation. 'instanceView' enables fetching run time status of all Virtual Machines, this can only be specified if a valid $filter option is specified Known values: instanceView.",
        ).optional(),
        "statusOnly": z.string().describe(
          "statusOnly=true enables fetching run time status of all Virtual Machines in the subscription.",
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
    "assessPatches": {
      description: "Assess patches on the VM.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["assessPatches"],
          "assessPatches",
          args,
          true,
        ),
    },
    "attachDetachDataDisks": {
      description:
        "[Preview Feature] Attach and detach data disks to/from the virtual machine.",
      arguments: z.object({
        "dataDisksToAttach": z.array(DataDisksToAttachInput).describe(
          "The list of managed data disks to be attached.",
        ).nullish(),
        "dataDisksToDetach": z.array(DataDisksToDetachInput).describe(
          "The list of managed data disks to be detached.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["attachDetachDataDisks"],
          "attachDetachDataDisks",
          args,
          true,
        ),
    },
    "capture": {
      description:
        "Captures the VM by copying virtual hard disks of the VM and outputs a template that can be used to create similar VMs.",
      arguments: z.object({
        "vhdPrefix": z.string().describe(
          "The captured virtual hard disk's name prefix.",
        ).nullish(),
        "destinationContainerName": z.string().describe(
          "The destination container name.",
        ).nullish(),
        "overwriteVhds": z.boolean().describe(
          "Specifies whether to overwrite the destination virtual hard disk, in case of conflict.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["capture"], "capture", args, true),
    },
    "convertToManagedDisks": {
      description:
        "Converts virtual machine disks from blob-based to managed disks. Virtual machine must be stop-deallocated before invoking this operation.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["convertToManagedDisks"],
          "convertToManagedDisks",
          args,
          true,
        ),
    },
    "deallocate": {
      description:
        "Shuts down the virtual machine and releases the compute resources. You are not billed for the compute resources that this virtual machine uses.",
      arguments: z.object({
        "hibernate": z.boolean().describe(
          "Optional parameter to hibernate a virtual machine.",
        ).optional(),
        "forceDeallocate": z.boolean().describe(
          "Optional parameter to force deallocate a virtual machine. Default is false.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deallocate"],
          "deallocate",
          args,
          true,
        ),
    },
    "generalize": {
      description:
        "Sets the OS state of the virtual machine to generalized. It is recommended to sysprep the virtual machine before performing this operation. For Windows, please refer to [Create a managed image of a generalized VM in Azure](https://docs.microsoft.com/azure/virtual-machines/windows/capture-image-resource). For Linux, please refer to [How to create an image of a virtual machine or VHD](https://docs.microsoft.com/azure/virtual-machines/linux/capture-image).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generalize"],
          "generalize",
          args,
          true,
        ),
    },
    "installPatches": {
      description: "Installs patches on the VM.",
      arguments: z.object({
        "maximumDuration": z.string().describe(
          "Specifies the maximum amount of time that the operation will run. It must be an ISO 8601-compliant duration string such as PT4H (4 hours)",
        ).nullish(),
        "rebootSetting": z.string().describe(
          "Defines when it is acceptable to reboot a VM during a software update operation. Known values: IfRequired, Never, Always.",
        ).nullish(),
        "windowsParameters": WindowsParametersInput.describe(
          "Input for InstallPatches on a Windows VM, as directly received by the API",
        ).nullish(),
        "linuxParameters": LinuxParametersInput.describe(
          "Input for InstallPatches on a Linux VM, as directly received by the API",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["installPatches"],
          "installPatches",
          args,
          true,
        ),
    },
    "instanceView": {
      description:
        "Retrieves information about the run-time state of a virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["instanceView"],
          "instanceView",
          args,
          false,
          "secretResult",
        ),
    },
    "performMaintenance": {
      description: "The operation to perform maintenance on a virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["performMaintenance"],
          "performMaintenance",
          args,
          true,
        ),
    },
    "powerOff": {
      description:
        "The operation to power off (stop) a virtual machine. The virtual machine can be restarted with the same provisioned resources. You are still charged for this virtual machine.",
      arguments: z.object({
        "skipShutdown": z.boolean().describe(
          "The parameter to request non-graceful VM shutdown. True value for this flag indicates non-graceful shutdown whereas false indicates otherwise. Default value for this flag is false if not specified",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["powerOff"], "powerOff", args, true),
    },
    "reapply": {
      description: "The operation to reapply a virtual machine's state.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reapply"], "reapply", args, true),
    },
    "redeploy": {
      description:
        "Shuts down the virtual machine, moves it to a new node, and powers it back on.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["redeploy"], "redeploy", args, true),
    },
    "reimage": {
      description:
        "Reimages (upgrade the operating system) a virtual machine which don't have a ephemeral OS disk, for virtual machines who have a ephemeral OS disk the virtual machine is reset to initial state. NOTE: The retaining of old OS disk depends on the value of deleteOption of OS disk. If deleteOption is detach, the old OS disk will be preserved after reimage. If deleteOption is delete, the old OS disk will be deleted after reimage. The deleteOption of the OS disk should be updated accordingly before performing the reimage.",
      arguments: z.object({
        "tempDisk": z.boolean().describe(
          "Specifies whether to reimage temp disk. Default value: false. Note: This temp disk reimage parameter is only supported for VM/VMSS with Ephemeral OS disk.",
        ).nullish(),
        "exactVersion": z.string().describe(
          "Specifies in decimal number, the version the OS disk should be reimaged to. If exact version is not provided, the OS disk is reimaged to the existing version of OS Disk.",
        ).nullish(),
        "osProfile": OSProfileProvisioningDataInput.describe(
          "Specifies information required for reimaging the non-ephemeral OS disk.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reimage"], "reimage", args, true),
    },
    "restart": {
      description: "The operation to restart a virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "retrieveBootDiagnosticsData": {
      description:
        "The operation to retrieve SAS URIs for a virtual machine's boot diagnostic logs.",
      arguments: z.object({
        "sasUriExpirationTimeInMinutes": z.number().int().describe(
          "Expiration duration in minutes for the SAS URIs with a value between 1 to 1440 minutes. **Note:** If not specified, SAS URIs will be generated with a default expiration duration of 120 minutes.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["retrieveBootDiagnosticsData"],
          "retrieveBootDiagnosticsData",
          args,
          false,
          "secretResult",
        ),
    },
    "simulateEviction": {
      description:
        "The operation to simulate the eviction of spot virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["simulateEviction"],
          "simulateEviction",
          args,
          true,
        ),
    },
    "start": {
      description: "The operation to start a virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "listAvailableSizes": {
      description:
        "Lists all available virtual machine sizes to which the specified virtual machine can be resized.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAvailableSizes"],
          "listAvailableSizes",
          args,
          false,
        ),
    },
    "runCommand": {
      description: "Run command on the VM.",
      arguments: z.object({
        "commandId": z.string().describe(
          "Specifies a commandId of predefined built-in script. Command IDs available for Linux are listed at https://aka.ms/RunCommandManagedLinux#available-commands, Windows at https://aka.ms/RunCommandManagedWindows#available-commands.",
        ).nullish(),
        "script": z.array(z.string()).describe(
          "Optional. The script to be executed.  When this value is given, the given script will override the default script of the command.",
        ).nullish(),
        "parameters": z.array(RunCommandInputParameterInput).describe(
          "The run command parameters.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runCommand"],
          "runCommand",
          args,
          true,
        ),
    },
    "migrateToVMScaleSet": {
      description:
        "Migrate a virtual machine from availability set to Flexible Virtual Machine Scale Set.",
      arguments: z.object({
        "targetZone": z.string().describe(
          "The target zone of VM migration to Flexible Virtual Machine Scale Set.",
        ).nullish(),
        "targetFaultDomain": z.number().int().describe(
          "The target compute fault domain of VM migration to Flexible Virtual Machine Scale Set.",
        ).nullish(),
        "targetVMSize": z.string().describe(
          "The target Virtual Machine size of VM migration to Flexible Virtual Machine Scale Set.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateToVMScaleSet"],
          "migrateToVMScaleSet",
          args,
          true,
        ),
    },
  },
};
