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

// Auto-generated extension model for @swamp/azure/compute/virtual-machine-scale-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Compute/virtualMachineScaleSets.
 *
 * Describes a Virtual Machine Scale Set.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets",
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
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Compute/virtualMachineScaleSets",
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
  "approveRollingUpgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/approveRollingUpgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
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
    ],
  },
  "convertToSinglePlacementGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/convertToSinglePlacementGroup",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "activePlacementGroupId",
        "wire": "activePlacementGroupId",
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
    ],
  },
  "deallocate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/deallocate",
    "lro": true,
    "query": [
      {
        "arg": "hibernate",
        "wire": "hibernate",
      },
    ],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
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
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "deleteInstances": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/delete",
    "lro": true,
    "query": [
      {
        "arg": "forceDeletion",
        "wire": "forceDeletion",
      },
    ],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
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
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "forceRecoveryServiceFabricPlatformUpdateDomainWalk": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/forceRecoveryServiceFabricPlatformUpdateDomainWalk",
    "lro": false,
    "query": [
      {
        "arg": "platformUpdateDomain",
        "wire": "platformUpdateDomain",
      },
      {
        "arg": "zone",
        "wire": "zone",
      },
      {
        "arg": "placementGroupId",
        "wire": "placementGroupId",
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
    ],
  },
  "getInstanceView": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/instanceView",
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
  "updateInstances": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/manualupgrade",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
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
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "getOSUpgradeHistory": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/osUpgradeHistory",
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
    ],
  },
  "performMaintenance": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/performMaintenance",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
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
      "2018-04-01",
      "2017-12-01",
    ],
  },
  "powerOff": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/poweroff",
    "lro": true,
    "query": [
      {
        "arg": "skipShutdown",
        "wire": "skipShutdown",
      },
    ],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/reapply",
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
    ],
  },
  "redeploy": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/redeploy",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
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
      "2018-04-01",
      "2017-12-01",
    ],
  },
  "reimage": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/reimage",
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
      {
        "arg": "forceUpdateOSDiskForEphemeral",
        "wire": "forceUpdateOSDiskForEphemeral",
      },
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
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
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "reimageAll": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/reimageall",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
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
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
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
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "setOrchestrationServiceState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/setOrchestrationServiceState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "serviceName",
        "wire": "serviceName",
      },
      {
        "arg": "action",
        "wire": "action",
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
    ],
  },
  "listSkus": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/skus",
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
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/start",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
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
      "2018-04-01",
      "2017-12-01",
      "2017-03-30",
      "2016-04-30-preview",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "startExtensionUpgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/extensionRollingUpgrade",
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
    ],
  },
  "startOSUpgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/osRollingUpgrade",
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
  "cancel": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/rollingUpgrades/cancel",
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
  "scaleOut": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/scaleOut",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "capacity",
        "wire": "capacity",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
      "2026-03-01",
      "2025-11-01",
      "2025-04-01",
    ],
  },
  "migrateVMAvailabilityZone": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}/migrateVMAvailabilityZone",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "instanceIds",
        "wire": "instanceIds",
      },
      {
        "arg": "targetZone",
        "wire": "targetZone",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Compute",
    "resourceType": "virtualMachineScaleSets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Compute/virtualMachineScaleSets/{vmScaleSetName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vmScaleSetName": "name",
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
        "plan",
        "2017-03-30",
        null,
      ],
      [
        "plan.name",
        "2017-03-30",
        null,
      ],
      [
        "plan.publisher",
        "2017-03-30",
        null,
      ],
      [
        "plan.product",
        "2017-03-30",
        null,
      ],
      [
        "plan.promotionCode",
        "2017-03-30",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy",
        "2017-03-30",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.maxBatchInstancePercent",
        "2017-03-30",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.maxUnhealthyInstancePercent",
        "2017-03-30",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.maxUnhealthyUpgradedInstancePercent",
        "2017-03-30",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.pauseTimeBetweenBatches",
        "2017-03-30",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.enableCrossZoneUpgrade",
        "2020-12-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.prioritizeUnhealthyInstances",
        "2020-12-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.rollbackFailedInstancesOnPolicyBreach",
        "2022-11-01",
        null,
      ],
      [
        "properties.upgradePolicy.rollingUpgradePolicy.maxSurge",
        "2022-11-01",
        null,
      ],
      [
        "properties.upgradePolicy.automaticOSUpgradePolicy",
        "2018-10-01",
        null,
      ],
      [
        "properties.upgradePolicy.automaticOSUpgradePolicy.enableAutomaticOSUpgrade",
        "2018-10-01",
        null,
      ],
      [
        "properties.upgradePolicy.automaticOSUpgradePolicy.disableAutomaticRollback",
        "2018-10-01",
        null,
      ],
      [
        "properties.upgradePolicy.automaticOSUpgradePolicy.useRollingUpgradePolicy",
        "2022-03-01",
        null,
      ],
      [
        "properties.upgradePolicy.automaticOSUpgradePolicy.osRollingUpgradeDeferral",
        "2023-09-01",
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
        "properties.automaticRepairsPolicy",
        "2018-10-01",
        null,
      ],
      [
        "properties.automaticRepairsPolicy.enabled",
        "2018-10-01",
        null,
      ],
      [
        "properties.automaticRepairsPolicy.gracePeriod",
        "2018-10-01",
        null,
      ],
      [
        "properties.automaticRepairsPolicy.repairAction",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.windowsConfiguration.patchSettings",
        "2020-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.windowsConfiguration.patchSettings.patchMode",
        "2020-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.windowsConfiguration.patchSettings.enableHotpatching",
        "2020-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.windowsConfiguration.patchSettings.assessmentMode",
        "2021-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.windowsConfiguration.patchSettings.automaticByPlatformSettings",
        "2022-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.windowsConfiguration.patchSettings.automaticByPlatformSettings.rebootSetting",
        "2022-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.windowsConfiguration.patchSettings.automaticByPlatformSettings.bypassPlatformSafetyChecksOnUserSchedule",
        "2023-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.linuxConfiguration.provisionVMAgent",
        "2018-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.linuxConfiguration.patchSettings",
        "2020-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.linuxConfiguration.patchSettings.patchMode",
        "2020-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.linuxConfiguration.patchSettings.assessmentMode",
        "2021-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.linuxConfiguration.patchSettings.automaticByPlatformSettings",
        "2022-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.linuxConfiguration.patchSettings.automaticByPlatformSettings.rebootSetting",
        "2022-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.linuxConfiguration.patchSettings.automaticByPlatformSettings.bypassPlatformSafetyChecksOnUserSchedule",
        "2023-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.linuxConfiguration.enableVMAgentPlatformUpdates",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.allowExtensionOperations",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.osProfile.requireGuestProvisionSignal",
        "2022-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.imageReference.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.imageReference.sharedGalleryImageId",
        "2021-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.imageReference.communityGalleryImageId",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.writeAcceleratorEnabled",
        "2017-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.diffDiskSettings",
        "2018-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.diffDiskSettings.option",
        "2018-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.diffDiskSettings.placement",
        "2019-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.diffDiskSettings.enableFullCaching",
        "2025-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.diskSizeGB",
        "2018-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.storageFaultDomainAlignment",
        "2025-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.storageAccountType",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.diskEncryptionSet",
        "2019-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.diskEncryptionSet.id",
        "2019-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.securityProfile",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.securityProfile.securityEncryptionType",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.securityProfile.diskEncryptionSet",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.securityProfile.diskEncryptionSet.id",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties",
        "2026-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.tier",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.burstingEnabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.performancePlus",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.optimizedForFrequentAttach",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy.actionOnDiskDelay",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.maxShares",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.networkAccessPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.diskAccessId",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.diskIOPSReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.diskMBpsReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.managedDisk.additionalDiskProperties.managedDiskProperties.logicalSectorSize",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.osDisk.deleteOption",
        "2022-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].name",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].lun",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].caching",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].writeAcceleratorEnabled",
        "2017-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].createOption",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].diskSizeGB",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].storageFaultDomainAlignment",
        "2025-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.storageAccountType",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.diskEncryptionSet",
        "2019-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.diskEncryptionSet.id",
        "2019-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.securityProfile",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.securityProfile.securityEncryptionType",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.securityProfile.diskEncryptionSet",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.securityProfile.diskEncryptionSet.id",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties",
        "2026-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.tier",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.burstingEnabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.performancePlus",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.optimizedForFrequentAttach",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.availabilityPolicy.actionOnDiskDelay",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.maxShares",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.networkAccessPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.diskAccessId",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.diskIOPSReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.diskMBpsReadOnly",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].managedDisk.additionalDiskProperties.managedDiskProperties.logicalSectorSize",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].diskIOPSReadWrite",
        "2019-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].diskMBpsReadWrite",
        "2019-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.dataDisks[].deleteOption",
        "2022-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.diskControllerType",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.storageProfile.diskApiVersion",
        "2026-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.healthProbe",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.healthProbe.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.enableAcceleratedNetworking",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.disableTcpStateTracking",
        "2022-08-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.enableFpga",
        "2020-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.networkSecurityGroup",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.networkSecurityGroup.id",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.dnsSettings",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.dnsSettings.dnsServers",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.primary",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.name",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.properties",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.sku",
        "2021-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.publicIPAddressConfiguration.tags",
        "2025-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.privateIPAddressVersion",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.privateIPAddressPrefixLength",
        "2026-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.applicationGatewayBackendAddressPools",
        "2016-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.applicationGatewayBackendAddressPools[].id",
        "2016-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.applicationSecurityGroups",
        "2018-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.ipConfigurations[].properties.applicationSecurityGroups[].id",
        "2018-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.enableIPForwarding",
        "2017-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.deleteOption",
        "2021-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.auxiliaryMode",
        "2023-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].properties.auxiliarySku",
        "2023-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkInterfaceConfigurations[].tags",
        "2025-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.networkApiVersion",
        "2021-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.interconnectGroupProfile",
        "2026-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.interconnectGroupProfile.interconnectGroup",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.interconnectGroupProfile.interconnectGroup.id",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.interconnectGroupProfile.subgroups",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.networkProfile.interconnectGroupProfile.subgroups[].id",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile",
        "2020-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.uefiSettings",
        "2020-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.uefiSettings.secureBootEnabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.uefiSettings.vTpmEnabled",
        "2020-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.encryptionAtHost",
        "2020-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.securityType",
        "2020-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.encryptionIdentity",
        "2023-09-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.encryptionIdentity.userAssignedIdentityResourceId",
        "2023-09-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings",
        "2023-09-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.enabled",
        "2023-09-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.mode",
        "2023-09-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.keyIncarnationId",
        "2023-09-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.wireServer",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.wireServer.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.wireServer.inVMAccessControlProfileReferenceId",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.wireServer.useLocalFileRules",
        "2026-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.imds",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.imds.mode",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.imds.inVMAccessControlProfileReferenceId",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.imds.useLocalFileRules",
        "2026-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityProfile.proxyAgentSettings.addProxyAgentExtension",
        "2025-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.diagnosticsProfile",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.diagnosticsProfile.bootDiagnostics",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.diagnosticsProfile.bootDiagnostics.enabled",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.diagnosticsProfile.bootDiagnostics.storageUri",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.extensionProfile.extensions[].properties.forceUpdateTag",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.extensionProfile.extensions[].properties.enableAutomaticUpgrade",
        "2020-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.extensionProfile.extensions[].properties.provisionAfterExtensions",
        "2018-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.extensionProfile.extensions[].properties.suppressFailures",
        "2021-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.extensionProfile.extensions[].properties.protectedSettingsFromKeyVault",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.extensionProfile.extensions[].properties.protectedSettingsFromKeyVault.secretUrl",
        "2022-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.extensionProfile.extensions[].properties.protectedSettingsFromKeyVault.sourceVault",
        "2022-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.extensionProfile.extensions[].properties.protectedSettingsFromKeyVault.sourceVault.id",
        "2022-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.extensionProfile.extensionsTimeBudget",
        "2020-06-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.licenseType",
        "2017-03-30",
        null,
      ],
      [
        "properties.virtualMachineProfile.priority",
        "2017-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.evictionPolicy",
        "2017-12-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.billingProfile",
        "2019-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.billingProfile.maxPrice",
        "2019-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.scheduledEventsProfile",
        "2019-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.scheduledEventsProfile.terminateNotificationProfile",
        "2019-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.scheduledEventsProfile.terminateNotificationProfile.notBeforeTimeout",
        "2019-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.scheduledEventsProfile.terminateNotificationProfile.enable",
        "2019-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.scheduledEventsProfile.osImageNotificationProfile",
        "2022-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.scheduledEventsProfile.osImageNotificationProfile.notBeforeTimeout",
        "2022-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.scheduledEventsProfile.osImageNotificationProfile.enable",
        "2022-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.userData",
        "2021-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.capacityReservation",
        "2021-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.capacityReservation.capacityReservationGroup",
        "2021-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.capacityReservation.capacityReservationGroup.id",
        "2021-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.capacityReservation.disableCapacityReservationAssignment",
        "2026-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.interconnectBlockProfile",
        "2026-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.interconnectBlockProfile.interconnectBlock",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.interconnectBlockProfile.interconnectBlock.id",
        "2024-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.applicationProfile",
        "2021-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.applicationProfile.galleryApplications",
        "2021-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.applicationProfile.galleryApplications[].tags",
        "2021-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.applicationProfile.galleryApplications[].order",
        "2021-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.applicationProfile.galleryApplications[].packageReferenceId",
        "2021-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.applicationProfile.galleryApplications[].configurationReference",
        "2021-07-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.applicationProfile.galleryApplications[].treatFailureAsDeploymentFailure",
        "2022-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.applicationProfile.galleryApplications[].enableAutomaticUpgrade",
        "2022-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.hardwareProfile",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.hardwareProfile.vmSizeProperties",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.hardwareProfile.vmSizeProperties.vCPUsAvailable",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.hardwareProfile.vmSizeProperties.vCPUsPerCore",
        "2021-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.hardwareProfile.processorMode",
        "2026-04-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.serviceArtifactReference",
        "2022-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.serviceArtifactReference.id",
        "2022-11-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityPostureReference",
        "2023-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityPostureReference.id",
        "2023-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityPostureReference.excludeExtensions",
        "2023-03-01",
        null,
      ],
      [
        "properties.virtualMachineProfile.securityPostureReference.isOverridable",
        "2024-03-01",
        null,
      ],
      [
        "properties.overprovision",
        "2017-03-30",
        null,
      ],
      [
        "properties.doNotRunExtensionsOnOverprovisionedVMs",
        "2018-10-01",
        null,
      ],
      [
        "properties.singlePlacementGroup",
        "2017-03-30",
        null,
      ],
      [
        "properties.zoneBalance",
        "2017-12-01",
        null,
      ],
      [
        "properties.platformFaultDomainCount",
        "2017-12-01",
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
        "properties.additionalCapabilities",
        "2019-03-01",
        null,
      ],
      [
        "properties.additionalCapabilities.ultraSSDEnabled",
        "2019-03-01",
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
        "properties.scaleInPolicy",
        "2019-03-01",
        null,
      ],
      [
        "properties.scaleInPolicy.rules",
        "2019-03-01",
        null,
      ],
      [
        "properties.scaleInPolicy.forceDeletion",
        "2021-07-01",
        null,
      ],
      [
        "properties.scaleInPolicy.prioritizeUnhealthyVMs",
        "2024-11-01",
        null,
      ],
      [
        "properties.orchestrationMode",
        "2020-12-01",
        null,
      ],
      [
        "properties.spotRestorePolicy",
        "2021-04-01",
        null,
      ],
      [
        "properties.spotRestorePolicy.enabled",
        "2021-04-01",
        null,
      ],
      [
        "properties.spotRestorePolicy.restoreTimeout",
        "2021-04-01",
        null,
      ],
      [
        "properties.priorityMixPolicy",
        "2022-08-01",
        null,
      ],
      [
        "properties.priorityMixPolicy.baseRegularPriorityCount",
        "2022-08-01",
        null,
      ],
      [
        "properties.priorityMixPolicy.regularPriorityPercentageAboveBase",
        "2022-08-01",
        null,
      ],
      [
        "properties.constrainedMaximumCapacity",
        "2022-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy",
        "2023-09-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.resilientVMCreationPolicy",
        "2023-09-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.resilientVMCreationPolicy.enabled",
        "2023-09-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.resilientVMDeletionPolicy",
        "2023-09-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.resilientVMDeletionPolicy.enabled",
        "2023-09-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.automaticZoneRebalancingPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.automaticZoneRebalancingPolicy.enabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.automaticZoneRebalancingPolicy.rebalanceStrategy",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.automaticZoneRebalancingPolicy.rebalanceBehavior",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.zoneAllocationPolicy",
        "2025-04-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.zoneAllocationPolicy.maxZoneCount",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.zoneAllocationPolicy.maxInstancePercentPerZonePolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.zoneAllocationPolicy.maxInstancePercentPerZonePolicy.enabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.zoneAllocationPolicy.maxInstancePercentPerZonePolicy.value",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.operationRecoverySettings",
        "2025-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.operationRecoverySettings.restartRecoveryPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.operationRecoverySettings.restartRecoveryPolicy.enabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.operationRecoverySettings.startRecoveryPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.operationRecoverySettings.startRecoveryPolicy.enabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.operationRecoverySettings.reimageRecoveryPolicy",
        "2024-11-01",
        null,
      ],
      [
        "properties.resiliencyPolicy.operationRecoverySettings.reimageRecoveryPolicy.enabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.zonalPlatformFaultDomainAlignMode",
        "2024-07-01",
        null,
      ],
      [
        "properties.skuProfile",
        "2024-07-01",
        null,
      ],
      [
        "properties.skuProfile.vmSizes",
        "2024-07-01",
        null,
      ],
      [
        "properties.skuProfile.vmSizes[].name",
        "2024-07-01",
        null,
      ],
      [
        "properties.skuProfile.vmSizes[].rank",
        "2024-11-01",
        null,
      ],
      [
        "properties.skuProfile.allocationStrategy",
        "2024-07-01",
        null,
      ],
      [
        "properties.skuProfile.automaticSkuMigrationPolicy",
        "2026-03-01",
        null,
      ],
      [
        "properties.skuProfile.automaticSkuMigrationPolicy.enabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.highSpeedInterconnectPlacement",
        "2025-04-01",
        null,
      ],
      [
        "properties.lifecycleHooksProfile",
        "2025-11-01",
        null,
      ],
      [
        "properties.lifecycleHooksProfile.lifecycleHooks",
        "2024-11-01",
        null,
      ],
      [
        "properties.lifecycleHooksProfile.lifecycleHooks[].type",
        "2024-11-01",
        null,
      ],
      [
        "properties.lifecycleHooksProfile.lifecycleHooks[].waitDuration",
        "2024-11-01",
        null,
      ],
      [
        "properties.lifecycleHooksProfile.lifecycleHooks[].defaultAction",
        "2024-11-01",
        null,
      ],
      [
        "properties.externalHealthPolicy",
        "2025-11-01",
        null,
      ],
      [
        "properties.externalHealthPolicy.enabled",
        "2024-11-01",
        null,
      ],
      [
        "properties.externalHealthPolicy.expiryDuration",
        "2024-11-01",
        null,
      ],
      [
        "properties.externalHealthPolicy.gracePeriod",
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
        "2025-04-01",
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

const SkuInput = z.object({
  "name": z.string().describe("The sku name.").nullish(),
  "tier": z.string().describe(
    "Specifies the tier of virtual machines in a scale set.<br /><br /> Possible Values:<br /><br /> **Standard**<br /><br /> **Basic**",
  ).nullish(),
  "capacity": z.number().int().describe(
    "Specifies the number of virtual machines in the scale set.",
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

const RollingUpgradePolicyInput = z.object({
  "maxBatchInstancePercent": z.number().int().describe(
    "The maximum percent of total virtual machine instances that will be upgraded simultaneously by the rolling upgrade in one batch. As this is a maximum, unhealthy instances in previous or future batches can cause the percentage of instances in a batch to decrease to ensure higher reliability. The default value for this parameter is 20%.",
  ).nullish(),
  "maxUnhealthyInstancePercent": z.number().int().describe(
    "The maximum percentage of the total virtual machine instances in the scale set that can be simultaneously unhealthy, either as a result of being upgraded, or by being found in an unhealthy state by the virtual machine health checks before the rolling upgrade aborts. This constraint will be checked prior to starting any batch. The default value for this parameter is 20%.",
  ).nullish(),
  "maxUnhealthyUpgradedInstancePercent": z.number().int().describe(
    "The maximum percentage of upgraded virtual machine instances that can be found to be in an unhealthy state. This check will happen after each batch is upgraded. If this percentage is ever exceeded, the rolling update aborts. The default value for this parameter is 20%.",
  ).nullish(),
  "pauseTimeBetweenBatches": z.string().describe(
    "The wait time between completing the update for all virtual machines in one batch and starting the next batch. The time duration should be specified in ISO 8601 format. The default value is 0 seconds (PT0S).",
  ).nullish(),
  "enableCrossZoneUpgrade": z.boolean().describe(
    "Allow VMSS to ignore AZ boundaries when constructing upgrade batches. Take into consideration the Update Domain and maxBatchInstancePercent to determine the batch size.",
  ).nullish(),
  "prioritizeUnhealthyInstances": z.boolean().describe(
    "Upgrade all unhealthy instances in a scale set before any healthy instances.",
  ).nullish(),
  "rollbackFailedInstancesOnPolicyBreach": z.boolean().describe(
    "Rollback failed instances to previous model if the Rolling Upgrade policy is violated.",
  ).nullish(),
  "maxSurge": z.boolean().describe(
    "Create new virtual machines to upgrade the scale set, rather than updating the existing virtual machines. Existing virtual machines will be deleted once the new virtual machines are created for each batch.",
  ).nullish(),
});

const AutomaticOSUpgradePolicyInput = z.object({
  "enableAutomaticOSUpgrade": z.boolean().describe(
    "Indicates whether OS upgrades should automatically be applied to scale set instances in a rolling fashion when a newer version of the OS image becomes available. Default value is false. If this is set to true for Windows based scale sets, [enableAutomaticUpdates](https://docs.microsoft.com/dotnet/api/microsoft.azure.management.compute.models.windowsconfiguration.enableautomaticupdates?view=azure-dotnet) is automatically set to false and cannot be set to true.",
  ).nullish(),
  "disableAutomaticRollback": z.boolean().describe(
    "Whether OS image rollback feature should be disabled. Default value is false.",
  ).nullish(),
  "useRollingUpgradePolicy": z.boolean().describe(
    "Indicates whether rolling upgrade policy should be used during Auto OS Upgrade. Default value is false. Auto OS Upgrade will fallback to the default policy if no policy is defined on the VMSS.",
  ).nullish(),
  "osRollingUpgradeDeferral": z.boolean().describe(
    "Indicates whether Auto OS Upgrade should undergo deferral. Deferred OS upgrades will send advanced notifications on a per-VM basis that an OS upgrade from rolling upgrades is incoming, via the IMDS tag 'Platform.PendingOSUpgrade'. The upgrade then defers until the upgrade is approved via an ApproveRollingUpgrade call.",
  ).nullish(),
});

const UpgradePolicyInput = z.object({
  "mode": z.enum(["Automatic", "Manual", "Rolling"]).describe(
    "Specifies the mode of an upgrade to virtual machines in the scale set.<br /><br /> Possible values are:<br /><br /> **Manual** - You  control the application of updates to virtual machines in the scale set. You do this by using the manualUpgrade action.<br /><br /> **Automatic** - All virtual machines in the scale set are  automatically updated at the same time.",
  ).nullish(),
  "rollingUpgradePolicy": RollingUpgradePolicyInput.describe(
    "The configuration parameters used while performing a rolling upgrade.",
  ).nullish(),
  "automaticOSUpgradePolicy": AutomaticOSUpgradePolicyInput.describe(
    "Configuration parameters used for performing automatic OS Upgrade.",
  ).nullish(),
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

const AutomaticRepairsPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether automatic repairs should be enabled on the virtual machine scale set. The default value is false.",
  ).nullish(),
  "gracePeriod": z.string().describe(
    "The amount of time for which automatic repairs are suspended due to a state change on VM. The grace time starts after the state change has completed. This helps avoid premature or accidental repairs. The time duration should be specified in ISO 8601 format. The minimum allowed grace period is 10 minutes (PT10M), which is also the default value. The maximum allowed grace period is 90 minutes (PT90M).",
  ).nullish(),
  "repairAction": z.string().describe(
    "Type of repair action (replace, restart, reimage) that will be used for repairing unhealthy virtual machines in the scale set. Default value is replace. Known values: Replace, Restart, Reimage.",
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

const SubResourceInput = z.object({
  "id": z.string().describe("Resource Id").nullish(),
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

const VirtualMachineScaleSetOSProfileInput = z.object({
  "computerNamePrefix": z.string().describe(
    "Specifies the computer name prefix for all of the virtual machines in the scale set. Computer name prefixes must be 1 to 15 characters long.",
  ).nullish(),
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> **Windows-only restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters',
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
  ).nullish(),
  "customData": z.string().describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. For using cloud-init for your VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init)",
  ).nullish(),
  "windowsConfiguration": WindowsConfigurationInput.describe(
    "Specifies Windows operating system settings on the virtual machine.",
  ).nullish(),
  "linuxConfiguration": LinuxConfigurationInput.describe(
    "Specifies the Linux operating system settings on the virtual machine. For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/linux/endorsed-distros).",
  ).nullish(),
  "secrets": z.array(VaultSecretGroupInput).describe(
    "Specifies set of certificates that should be installed onto the virtual machines in the scale set. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "allowExtensionOperations": z.boolean().describe(
    "Specifies whether extension operations should be allowed on the virtual machine scale set. This may only be set to False when no extensions are present on the virtual machine scale set.",
  ).nullish(),
  "requireGuestProvisionSignal": z.boolean().describe(
    "Optional property which must either be set to True or omitted.",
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

const VirtualHardDiskInput = z.object({
  "uri": z.string().describe("Specifies the virtual hard disk's uri.")
    .nullish(),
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

const VirtualMachineScaleSetManagedDiskParametersInput = z.object({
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

const VirtualMachineScaleSetOSDiskInput = z.object({
  "name": z.string().describe("The disk name.").nullish(),
  "caching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The default values are: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machines in the scale set should be created. The only allowed value is: **FromImage.** This value is used when you are using an image to create the virtual machine. If you are using a platform image, you also use the imageReference element described above. If you are using a marketplace image, you  also use the plan element previously described. Known values: FromImage, Empty, Attach, Copy, Restore.",
  ),
  "diffDiskSettings": DiffDiskSettingsInput.describe(
    "Specifies the ephemeral disk Settings for the operating system disk used by the virtual machine scale set.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "storageFaultDomainAlignment": z.string().describe(
    "Specifies the storage fault domain alignment type for the disk. Known values: Aligned, BestEffortAligned.",
  ).nullish(),
  "osType": z.enum(["Windows", "Linux"]).describe(
    "This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. Possible values are: **Windows,** **Linux.**",
  ).nullish(),
  "image": VirtualHardDiskInput.describe(
    "Specifies information about the unmanaged user image to base the scale set on.",
  ).nullish(),
  "vhdContainers": z.array(z.string()).describe(
    "Specifies the container urls that are used to store operating system disks for the scale set.",
  ).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersInput.describe(
    "The managed disk parameters.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether OS Disk should be deleted or detached upon VMSS Flex deletion (This feature is available for VMSS with Flexible OrchestrationMode only). <br><br> Possible values: <br><br> **Delete** If this value is used, the OS disk is deleted when VMSS Flex VM is deleted.<br><br> **Detach** If this value is used, the OS disk is retained after VMSS Flex VM is deleted. <br><br> The default value is set to **Delete**. For an Ephemeral OS Disk, the default value is set to **Delete**. User cannot change the delete option for Ephemeral OS Disk. Known values: Delete, Detach.",
  ).nullish(),
});

const VirtualMachineScaleSetDataDiskInput = z.object({
  "name": z.string().describe("The disk name.").nullish(),
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.",
  ),
  "caching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The default values are: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe(
    "The create option. Known values: FromImage, Empty, Attach, Copy, Restore.",
  ),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property diskSizeGB is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "storageFaultDomainAlignment": z.string().describe(
    "Specifies the storage fault domain alignment type for the disk. Known values: Aligned, BestEffortAligned.",
  ).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersInput.describe(
    "The managed disk parameters.",
  ).nullish(),
  "diskIOPSReadWrite": z.number().int().describe(
    "Specifies the Read-Write IOPS for the managed disk. Should be used only when StorageAccountType is UltraSSD_LRS. If not specified, a default value would be assigned based on diskSizeGB.",
  ).nullish(),
  "diskMBpsReadWrite": z.number().int().describe(
    "Specifies the bandwidth in MB per second for the managed disk. Should be used only when StorageAccountType is UltraSSD_LRS. If not specified, a default value would be assigned based on diskSizeGB.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether data disk should be deleted or detached upon VMSS Flex deletion (This feature is available for VMSS with Flexible OrchestrationMode only).<br><br> Possible values: <br><br> **Delete** If this value is used, the data disk is deleted when the VMSS Flex VM is deleted.<br><br> **Detach** If this value is used, the data disk is retained after VMSS Flex VM is deleted.<br><br> The default value is set to **Delete**. Known values: Delete, Detach.",
  ).nullish(),
});

const VirtualMachineScaleSetStorageProfileInput = z.object({
  "imageReference": ImageReferenceInput.describe(
    "Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.",
  ).nullish(),
  "osDisk": VirtualMachineScaleSetOSDiskInput.describe(
    "Specifies information about the operating system disk used by the virtual machines in the scale set. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "dataDisks": z.array(VirtualMachineScaleSetDataDiskInput).describe(
    "Specifies the parameters that are used to add data disks to the virtual machines in the scale set. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "diskControllerType": z.string().describe(
    "Specifies the disk controller type configured for the virtual machines in the scale set. Minimum api-version: 2022-08-01 Known values: SCSI, NVMe.",
  ).nullish(),
  "diskApiVersion": z.string().describe(
    'Specifies the Disk API version used when applying additionalDiskProperties to managed disks. The value must be in the format YYYY-MM-DD (e.g., "2026-03-02"). Known values: 2025-01-02, 2026-03-02.',
  ).nullish(),
});

const ApiEntityReferenceInput = z.object({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationDnsSettingsInput = z.object({
  "dnsServers": z.array(z.string()).describe("List of DNS servers IP addresses")
    .nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsInput = z
  .object({
    "domainNameLabel": z.string().describe(
      "The Domain name label.The concatenation of the domain name label and vm index will be the domain name labels of the PublicIPAddress resources that will be created",
    ),
    "domainNameLabelScope": z.string().describe(
      "The Domain name label scope.The concatenation of the hashed domain name label that generated according to the policy from domain name label scope and vm index will be the domain name labels of the PublicIPAddress resources that will be created Known values: TenantReuse, SubscriptionReuse, ResourceGroupReuse, NoReuse.",
    ).nullish(),
  });

const VirtualMachineScaleSetIpTagInput = z.object({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ).nullish(),
  "firstPartyServiceTagId": z.string().describe(
    "The first party service tag resource identifier associated with the public IP address.",
  ).nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationPropertiesInput = z
  .object({
    "idleTimeoutInMinutes": z.number().int().describe(
      "The idle timeout of the public IP address.",
    ).nullish(),
    "dnsSettings":
      VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsInput
        .describe("The dns settings to be applied on the publicIP addresses .")
        .nullish(),
    "ipTags": z.array(VirtualMachineScaleSetIpTagInput).describe(
      "The list of IP tags associated with the public IP address.",
    ).nullish(),
    "publicIPPrefix": SubResourceInput.describe(
      "The PublicIPPrefix from which to allocate publicIP addresses.",
    ).nullish(),
    "publicIPAddressVersion": z.string().describe(
      "Available from Api-Version 2019-07-01 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Possible values are: 'IPv4' and 'IPv6'. Known values: IPv4, IPv6.",
    ).nullish(),
    "deleteOption": z.string().describe(
      "Specify what happens to the public IP when the VM is deleted Known values: Delete, Detach.",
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

const VirtualMachineScaleSetPublicIPAddressConfigurationInput = z.object({
  "name": z.string().describe("The publicIP address configuration name."),
  "properties":
    VirtualMachineScaleSetPublicIPAddressConfigurationPropertiesInput.describe(
      "Describes a virtual machines scale set IP Configuration's PublicIPAddress configuration",
    ).nullish(),
  "sku": PublicIPAddressSkuInput.describe(
    "Describes the public IP Sku. It can only be set with OrchestrationMode as Flexible.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the publicIP address created by this PublicIPAddressConfiguration",
  ).nullish(),
});

const VirtualMachineScaleSetIPConfigurationPropertiesInput = z.object({
  "subnet": ApiEntityReferenceInput.describe(
    "Specifies the identifier of the subnet.",
  ).nullish(),
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "publicIPAddressConfiguration":
    VirtualMachineScaleSetPublicIPAddressConfigurationInput.describe(
      "The publicIPAddressConfiguration.",
    ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Available from Api-Version 2017-03-30 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible values are: 'IPv4' and 'IPv6'. Known values: IPv4, IPv6.",
  ).nullish(),
  "privateIPAddressPrefixLength": z.number().int().describe(
    "The private IP address prefix length. If specified and the allocation method is dynamic, the service will allocate a CIDR block instead of a single IP address.",
  ).nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of application gateways. A scale set can reference backend address pools of multiple application gateways. Multiple scale sets cannot use the same application gateway.",
  ).nullish(),
  "applicationSecurityGroups": z.array(SubResourceInput).describe(
    "Specifies an array of references to application security group.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to backend address pools of load balancers. A scale set can reference backend address pools of one public and one internal load balancer. Multiple scale sets cannot use the same basic sku load balancer.",
  ).nullish(),
  "loadBalancerInboundNatPools": z.array(SubResourceInput).describe(
    "Specifies an array of references to inbound Nat pools of the load balancers. A scale set can reference inbound nat pools of one public and one internal load balancer. Multiple scale sets cannot use the same basic sku load balancer.",
  ).nullish(),
});

const VirtualMachineScaleSetIPConfigurationInput = z.object({
  "name": z.string().describe("The IP configuration name."),
  "properties": VirtualMachineScaleSetIPConfigurationPropertiesInput.describe(
    "Describes a virtual machine scale set network profile's IP configuration properties.",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationPropertiesInput = z.object({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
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
  "networkSecurityGroup": SubResourceInput.describe(
    "The network security group.",
  ).nullish(),
  "dnsSettings": VirtualMachineScaleSetNetworkConfigurationDnsSettingsInput
    .describe("The dns settings to be applied on the network interfaces.")
    .nullish(),
  "ipConfigurations": z.array(VirtualMachineScaleSetIPConfigurationInput)
    .describe("Specifies the IP configurations of the network interface."),
  "enableIPForwarding": z.boolean().describe(
    "Whether IP forwarding enabled on this NIC.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted Known values: Delete, Detach.",
  ).nullish(),
  "auxiliaryMode": z.string().describe(
    "Specifies whether the Auxiliary mode is enabled for the Network Interface resource. Known values: None, AcceleratedConnections, Floating.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Specifies whether the Auxiliary sku is enabled for the Network Interface resource. Known values: None, A1, A2, A4, A8.",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationInput = z.object({
  "name": z.string().describe("The network configuration name."),
  "properties": VirtualMachineScaleSetNetworkConfigurationPropertiesInput
    .describe(
      "Describes a virtual machine scale set network profile's IP configuration.",
    ).nullish(),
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

const VirtualMachineScaleSetNetworkProfileInput = z.object({
  "healthProbe": ApiEntityReferenceInput.describe(
    "A reference to a load balancer probe used to determine the health of an instance in the virtual machine scale set. The reference will be in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/probes/{probeName}'.",
  ).nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineScaleSetNetworkConfigurationInput,
  ).describe("The list of network configurations.").nullish(),
  "networkApiVersion": z.string().describe(
    "specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations for Virtual Machine Scale Set with orchestration mode 'Flexible' Known values: 2020-11-01, 2022-11-01.",
  ).nullish(),
  "interconnectGroupProfile": InterconnectGroupProfileInput.describe(
    "Specifies the interconnect group profile to associate with the scale set. Minimum api-version: 2026-03-01.",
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

const KeyVaultSecretReferenceInput = z.object({
  "secretUrl": z.string().describe(
    "The URL referencing a secret in a Key Vault.",
  ),
  "sourceVault": SubResourceInput.describe(
    "The relative URL of the Key Vault containing the secret.",
  ),
});

const VirtualMachineScaleSetExtensionPropertiesInput = z.object({
  "forceUpdateTag": z.string().describe(
    "If a value is provided and is different from the previous value, the extension handler will be forced to update even if the extension configuration has not changed.",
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
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be provisioned.",
  ).nullish(),
  "suppressFailures": z.boolean().describe(
    "Indicates whether failures stemming from the extension will be suppressed (Operational failures such as not connecting to the VM will not be suppressed regardless of this value). The default is false.",
  ).nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReferenceInput.describe(
    "The extensions protected settings that are passed by reference, and consumed from key vault",
  ).nullish(),
});

const VirtualMachineScaleSetExtensionInput = z.object({
  "name": z.string().describe("Resource name").nullish(),
  "properties": VirtualMachineScaleSetExtensionPropertiesInput.describe(
    "Describes the properties of a Virtual Machine Scale Set Extension.",
  ).nullish(),
});

const VirtualMachineScaleSetExtensionProfileInput = z.object({
  "extensions": z.array(VirtualMachineScaleSetExtensionInput).describe(
    "The virtual machine scale set child extension resources.",
  ).nullish(),
  "extensionsTimeBudget": z.string().describe(
    "Specifies the time alloted for all extensions to start. The time duration should be between 15 minutes and 120 minutes (inclusive) and should be specified in ISO 8601 format. The default value is 90 minutes (PT1H30M). Minimum api-version: 2020-06-01.",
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

const VMSizePropertiesInput = z.object({
  "vCPUsAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list).",
  ).nullish(),
  "vCPUsPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list). **Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const VirtualMachineScaleSetHardwareProfileInput = z.object({
  "vmSizeProperties": VMSizePropertiesInput.describe(
    "Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2021-11-01. Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.",
  ).nullish(),
  "processorMode": z.string().describe(
    "Specifies the processor mode for the virtual machine scale set. Optional; if omitted, the platform default applies (currently Deterministic). This property can be updated on a running VMSS without deallocation or reboot. Minimum api-version: 2026-04-01. Known values: Deterministic, Opportunistic.",
  ).nullish(),
});

const ServiceArtifactReferenceInput = z.object({
  "id": z.string().describe(
    "The service artifact reference id in the form of /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/galleries/{galleryName}/serviceArtifacts/{serviceArtifactName}/vmArtifactsProfiles/{vmArtifactsProfilesName}",
  ).nullish(),
});

const SecurityPostureReferenceInput = z.object({
  "id": z.string().describe(
    "The security posture reference id in the form of /CommunityGalleries/{communityGalleryName}/securityPostures/{securityPostureName}/versions/{major.minor.patch}|latest",
  ),
  "excludeExtensions": z.array(z.string()).describe(
    "The list of virtual machine extension names to exclude when applying the security posture.",
  ).nullish(),
  "isOverridable": z.boolean().describe(
    "Whether the security posture can be overridden by the user.",
  ).nullish(),
});

const VirtualMachineScaleSetVMProfileInput = z.object({
  "osProfile": VirtualMachineScaleSetOSProfileInput.describe(
    "Specifies the operating system settings for the virtual machines in the scale set.",
  ).nullish(),
  "storageProfile": VirtualMachineScaleSetStorageProfileInput.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "networkProfile": VirtualMachineScaleSetNetworkProfileInput.describe(
    "Specifies properties of the network interfaces of the virtual machines in the scale set.",
  ).nullish(),
  "securityProfile": SecurityProfileInput.describe(
    "Specifies the Security related profile settings for the virtual machines in the scale set.",
  ).nullish(),
  "diagnosticsProfile": DiagnosticsProfileInput.describe(
    "Specifies the boot diagnostic settings state. Minimum api-version: 2015-06-15.",
  ).nullish(),
  "extensionProfile": VirtualMachineScaleSetExtensionProfileInput.describe(
    "Specifies a collection of settings for extensions installed on virtual machines in the scale set.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Specifies that the image or disk that is being used was licensed on-premises. <br><br> Possible values for Windows Server operating system are: <br><br> Windows_Client <br><br> Windows_Server <br><br> Possible values for Linux Server operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS (for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) <br><br> [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) <br><br> Minimum api-version: 2015-06-15",
  ).nullish(),
  "priority": z.string().describe(
    "Specifies the priority for the virtual machines in the scale set. Minimum api-version: 2017-10-30-preview. Known values: Regular, Low, Spot, SpotPlus.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Specifies the eviction policy for the Azure Spot virtual machine and Azure Spot scale set. For Azure Spot virtual machines, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2019-03-01. For Azure Spot scale sets, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2017-10-30-preview. Known values: Deallocate, Delete.",
  ).nullish(),
  "billingProfile": BillingProfileInput.describe(
    "Specifies the billing related details of a Azure Spot VMSS. Minimum api-version: 2019-03-01.",
  ).nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileInput.describe(
    "Specifies Scheduled Event related configurations.",
  ).nullish(),
  "userData": z.string().describe(
    "UserData for the virtual machines in the scale set, which must be base-64 encoded. Customer should not pass any secrets in here. Minimum api-version: 2021-03-01.",
  ).nullish(),
  "capacityReservation": CapacityReservationProfileInput.describe(
    "Specifies the capacity reservation related details of a scale set. Minimum api-version: 2021-04-01.",
  ).nullish(),
  "interconnectBlockProfile": InterconnectBlockProfileInput.describe(
    "Specifies the Interconnect Block related details of a Scale Set. Minimum api-version: 2026-03-01.",
  ).nullish(),
  "applicationProfile": ApplicationProfileInput.describe(
    "Specifies the gallery applications that should be made available to the VM/VMSS",
  ).nullish(),
  "hardwareProfile": VirtualMachineScaleSetHardwareProfileInput.describe(
    "Specifies the hardware profile related details of a scale set. Minimum api-version: 2021-11-01.",
  ).nullish(),
  "serviceArtifactReference": ServiceArtifactReferenceInput.describe(
    "Specifies the service artifact reference id used to set same image version for all virtual machines in the scale set when using 'latest' image version. Minimum api-version: 2022-11-01",
  ).nullish(),
  "securityPostureReference": SecurityPostureReferenceInput.describe(
    "Specifies the security posture to be used in the scale set. Minimum api-version: 2023-03-01",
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

const ScaleInPolicyInput = z.object({
  "rules": z.array(z.string()).describe(
    "The rules to be followed when scaling-in a virtual machine scale set. <br><br> Possible values are: <br><br> **Default** When a virtual machine scale set is scaled in, the scale set will first be balanced across zones if it is a zonal scale set. Then, it will be balanced across Fault Domains as far as possible. Within each Fault Domain, the virtual machines chosen for removal will be the newest ones that are not protected from scale-in. <br><br> **OldestVM** When a virtual machine scale set is being scaled-in, the oldest virtual machines that are not protected from scale-in will be chosen for removal. For zonal virtual machine scale sets, the scale set will first be balanced across zones. Within each zone, the oldest virtual machines that are not protected will be chosen for removal. <br><br> **NewestVM** When a virtual machine scale set is being scaled-in, the newest virtual machines that are not protected from scale-in will be chosen for removal. For zonal virtual machine scale sets, the scale set will first be balanced across zones. Within each zone, the newest virtual machines that are not protected will be chosen for removal. <br><br>",
  ).nullish(),
  "forceDeletion": z.boolean().describe(
    "This property allows you to specify if virtual machines chosen for removal have to be force deleted when a virtual machine scale set is being scaled-in.(Feature in Preview)",
  ).nullish(),
  "prioritizeUnhealthyVMs": z.boolean().describe(
    "This property allows you to prioritize the deletion of unhealthy and inactive VMs when a virtual machine scale set is being scaled-in.(Feature in Preview)",
  ).nullish(),
});

const SpotRestorePolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Enables the Spot-Try-Restore feature where evicted VMSS SPOT instances will be tried to be restored opportunistically based on capacity availability and pricing constraints",
  ).nullish(),
  "restoreTimeout": z.string().describe(
    "Timeout value expressed as an ISO 8601 time duration after which the platform will not try to restore the VMSS SPOT instances",
  ).nullish(),
});

const PriorityMixPolicyInput = z.object({
  "baseRegularPriorityCount": z.number().int().describe(
    "The base number of regular priority VMs that will be created in this scale set as it scales out.",
  ).nullish(),
  "regularPriorityPercentageAboveBase": z.number().int().describe(
    "The percentage of VM instances, after the base regular priority count has been reached, that are expected to use regular priority.",
  ).nullish(),
});

const ResilientVMCreationPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether resilient VM creation should be enabled on the virtual machine scale set. The default value is false.",
  ).nullish(),
});

const ResilientVMDeletionPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether resilient VM deletion should be enabled on the virtual machine scale set. The default value is false.",
  ).nullish(),
});

const AutomaticZoneRebalancingPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether Automatic AZ Balancing should be enabled on the virtual machine scale set. The default value is false.",
  ).nullish(),
  "rebalanceStrategy": z.string().describe(
    "Type of rebalance strategy that will be used for rebalancing virtual machines in the scale set across availability zones. Default and only supported value for now is Recreate. Known values: Recreate.",
  ).nullish(),
  "rebalanceBehavior": z.string().describe(
    "Type of rebalance behavior that will be used for recreating virtual machines in the scale set across availability zones. Default and only supported value for now is CreateBeforeDelete. Known values: CreateBeforeDelete.",
  ).nullish(),
});

const MaxInstancePercentPerZonePolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether maxInstancePercentPerZonePolicy should be enabled on the virtual machine scale set.",
  ).nullish(),
  "value": z.number().int().describe(
    "Limit on the number of instances in each zone as a percentage of the total capacity of the virtual machine scale set.",
  ).nullish(),
});

const ZoneAllocationPolicyInput = z.object({
  "maxZoneCount": z.number().int().describe(
    "The maximum number of availability zones to use if the ZonePlacementPolicy is 'Auto'. If not specified, all availability zones will be used.",
  ).nullish(),
  "maxInstancePercentPerZonePolicy": MaxInstancePercentPerZonePolicyInput
    .describe(
      "The configuration parameters used to limit the number of virtual machines per availability zone in the virtual machine scale set.",
    ).nullish(),
});

const RestartRecoveryPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether restart recovery should be enabled. The default value is false.",
  ).nullish(),
});

const StartRecoveryPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether start recovery should be enabled. The default value is false.",
  ).nullish(),
});

const ReimageRecoveryPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether reimage recovery should be enabled. The default value is false.",
  ).nullish(),
});

const OperationRecoverySettingsInput = z.object({
  "restartRecoveryPolicy": RestartRecoveryPolicyInput.describe(
    "The configuration parameters used for restart recovery policy.",
  ).nullish(),
  "startRecoveryPolicy": StartRecoveryPolicyInput.describe(
    "The configuration parameters used for start recovery policy.",
  ).nullish(),
  "reimageRecoveryPolicy": ReimageRecoveryPolicyInput.describe(
    "The configuration parameters used for reimage recovery policy.",
  ).nullish(),
});

const ResiliencyPolicyInput = z.object({
  "resilientVMCreationPolicy": ResilientVMCreationPolicyInput.describe(
    "The configuration parameters used while performing resilient VM creation.",
  ).nullish(),
  "resilientVMDeletionPolicy": ResilientVMDeletionPolicyInput.describe(
    "The configuration parameters used while performing resilient VM deletion.",
  ).nullish(),
  "automaticZoneRebalancingPolicy": AutomaticZoneRebalancingPolicyInput
    .describe(
      "The configuration parameters used while performing automatic AZ balancing.",
    ).nullish(),
  "zoneAllocationPolicy": ZoneAllocationPolicyInput.describe(
    "The configuration parameters used while performing zone allocation.",
  ).nullish(),
  "operationRecoverySettings": OperationRecoverySettingsInput.describe(
    "The configuration parameters used for operation recovery settings.",
  ).nullish(),
});

const SkuProfileVMSizeInput = z.object({
  "name": z.string().describe("Specifies the name of the VM Size.").nullish(),
  "rank": z.number().int().describe(
    "Specifies the rank (a.k.a priority) associated with the VM Size.",
  ).nullish(),
});

const AutomaticSkuMigrationPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "Specifies whether automatic SKU migration should be enabled on the virtual machine scale set. The default value is false.",
  ).nullish(),
});

const SkuProfileInput = z.object({
  "vmSizes": z.array(SkuProfileVMSizeInput).describe(
    "Specifies the VM sizes for the virtual machine scale set.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "Specifies the allocation strategy for the virtual machine scale set based on which the VMs will be allocated. Known values: LowestPrice, CapacityOptimized, Prioritized.",
  ).nullish(),
  "automaticSkuMigrationPolicy": AutomaticSkuMigrationPolicyInput.describe(
    "Specifies the policy that controls whether the platform may automatically migrate scale set instances to a different VM size from the SKU profile depending on platform demands. When omitted, automatic SKU migration is disabled.",
  ).nullish(),
});

const LifecycleHookInput = z.object({
  "type": z.string().describe(
    "Specifies the type of the lifecycle hook. Known values: UpgradeAutoOSScheduling, UpgradeAutoOSRollingBatchStarting.",
  ).nullish(),
  "waitDuration": z.string().describe(
    "Specifies the time duration a virtual machine scale set lifecycle hook event sent to the customer waits for a response from the customer. It should be in ISO 8601 format.",
  ).nullish(),
  "defaultAction": z.string().describe(
    "Specifies the action that will be applied to a target resource in the virtual machine scale set lifecycle hook event if the platform does not receive a response from the customer for the target resource before waitUntil. Known values: Approve, Reject.",
  ).nullish(),
});

const LifecycleHooksProfileInput = z.object({
  "lifecycleHooks": z.array(LifecycleHookInput).describe(
    "Specifies the lifecycle hooks configured for the virtual machine scale set.",
  ).nullish(),
});

const ExternalHealthPolicyInput = z.object({
  "enabled": z.boolean().describe(
    "If true, external health is enabled for this scale set. Cannot be set to true on instances where another health monitoring source is active (ApplicationHealth extension or SLB). Defaults to false.",
  ).nullish(),
  "expiryDuration": z.string().describe(
    'Defines how long the health status set by External Health API will last on the VM. If a signal is not received/updated within this time, the VM Health will be marked as "unknown". Uses the ISO 8601 format. Minimum: 5 minutes (PT5M), Maximum: 3 hours (PT3H).',
  ).nullish(),
  "gracePeriod": z.string().describe(
    "Grace period for newly created VMs or when the External Health policy is first applied on VMSS. Uses the ISO 8601 format. Minimum: 5 minutes (PT5M), Maximum: 4 hours (PT4H).",
  ).nullish(),
});

const VirtualMachineScaleSetPropertiesInput = z.object({
  "upgradePolicy": UpgradePolicyInput.describe("The upgrade policy.").nullish(),
  "scheduledEventsPolicy": ScheduledEventsPolicyInput.describe(
    "The ScheduledEventsPolicy.",
  ).nullish(),
  "automaticRepairsPolicy": AutomaticRepairsPolicyInput.describe(
    "Policy for automatic repairs.",
  ).nullish(),
  "virtualMachineProfile": VirtualMachineScaleSetVMProfileInput.describe(
    "The virtual machine profile.",
  ).nullish(),
  "overprovision": z.boolean().describe(
    "Specifies whether the Virtual Machine Scale Set should be overprovisioned.",
  ).nullish(),
  "doNotRunExtensionsOnOverprovisionedVMs": z.boolean().describe(
    "When Overprovision is enabled, extensions are launched only on the requested number of VMs which are finally kept. This property will hence ensure that the extensions do not run on the extra overprovisioned VMs.",
  ).nullish(),
  "singlePlacementGroup": z.boolean().describe(
    "When true this limits the scale set to a single placement group, of max size 100 virtual machines. NOTE: If singlePlacementGroup is true, it may be modified to false. However, if singlePlacementGroup is false, it may not be modified to true.",
  ).nullish(),
  "zoneBalance": z.boolean().describe(
    "Whether to force strictly even Virtual Machine distribution cross x-zones in case there is zone outage. zoneBalance property can only be set if the zones property of the scale set contains more than one zone. If there are no zones or only one zone specified, then zoneBalance property should not be set.",
  ).nullish(),
  "platformFaultDomainCount": z.number().int().describe(
    "Fault Domain count for each placement group.",
  ).nullish(),
  "proximityPlacementGroup": SubResourceInput.describe(
    "Specifies information about the proximity placement group that the virtual machine scale set should be assigned to. Minimum api-version: 2018-04-01.",
  ).nullish(),
  "hostGroup": SubResourceInput.describe(
    "Specifies information about the dedicated host group that the virtual machine scale set resides in. Minimum api-version: 2020-06-01.",
  ).nullish(),
  "additionalCapabilities": AdditionalCapabilitiesInput.describe(
    "Specifies additional capabilities enabled or disabled on the Virtual Machines in the Virtual Machine Scale Set. For instance: whether the Virtual Machines have the capability to support attaching managed data disks with UltraSSD_LRS storage account type.",
  ).nullish(),
  "scaleInPolicy": ScaleInPolicyInput.describe(
    "Specifies the policies applied when scaling in Virtual Machines in the Virtual Machine Scale Set.",
  ).nullish(),
  "orchestrationMode": z.string().describe(
    "Specifies the orchestration mode for the virtual machine scale set. Known values: Uniform, Flexible.",
  ).nullish(),
  "spotRestorePolicy": SpotRestorePolicyInput.describe(
    "Specifies the Spot Restore properties for the virtual machine scale set.",
  ).nullish(),
  "priorityMixPolicy": PriorityMixPolicyInput.describe(
    "Specifies the desired targets for mixing Spot and Regular priority VMs within the same VMSS Flex instance.",
  ).nullish(),
  "constrainedMaximumCapacity": z.boolean().describe(
    "Optional property which must either be set to True or omitted.",
  ).nullish(),
  "resiliencyPolicy": ResiliencyPolicyInput.describe("Policy for Resiliency")
    .nullish(),
  "zonalPlatformFaultDomainAlignMode": z.string().describe(
    "Specifies the align mode between Virtual Machine Scale Set compute and storage Fault Domain count. Known values: Aligned, Unaligned, BestEffortAligned.",
  ).nullish(),
  "skuProfile": SkuProfileInput.describe(
    "Specifies the sku profile for the virtual machine scale set.",
  ).nullish(),
  "highSpeedInterconnectPlacement": z.string().describe(
    "Specifies the high speed interconnect placement for the virtual machine scale set. Known values: None, Trunk.",
  ).nullish(),
  "lifecycleHooksProfile": LifecycleHooksProfileInput.describe(
    "Specifies the lifecycle hooks profile for the virtual machine scale set.",
  ).nullish(),
  "externalHealthPolicy": ExternalHealthPolicyInput.describe(
    "Specifies the external health policy for the virtual machine scale set.",
  ).nullish(),
});

const UserAssignedIdentitiesValueInput = z.object({});

const VirtualMachineScaleSetIdentityInput = z.object({
  "type": z.enum([
    "SystemAssigned",
    "UserAssigned",
    "SystemAssigned, UserAssigned",
    "None",
  ]).describe(
    "The type of identity used for the virtual machine scale set. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine scale set.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueInput.nullable(),
  ).describe(
    "The list of user identities associated with the virtual machine scale set. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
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

const VirtualMachineScaleSetUpdatePublicIPAddressConfigurationPropertiesInput =
  z.object({
    "idleTimeoutInMinutes": z.number().int().describe(
      "The idle timeout of the public IP address.",
    ).nullish(),
    "dnsSettings":
      VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsInput
        .describe("The dns settings to be applied on the publicIP addresses .")
        .nullish(),
    "publicIPPrefix": SubResourceInput.describe(
      "The PublicIPPrefix from which to allocate publicIP addresses.",
    ).nullish(),
    "deleteOption": z.string().describe(
      "Specify what happens to the public IP when the VM is deleted Known values: Delete, Detach.",
    ).nullish(),
  });

const VirtualMachineScaleSetUpdatePublicIPAddressConfigurationInput = z.object({
  "name": z.string().describe("The publicIP address configuration name.")
    .nullish(),
  "properties":
    VirtualMachineScaleSetUpdatePublicIPAddressConfigurationPropertiesInput
      .describe(
        "Describes a virtual machines scale set IP Configuration's PublicIPAddress configuration",
      ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the publicIP address created by this PublicIPAddressConfiguration",
  ).nullish(),
});

const VirtualMachineScaleSetUpdateIPConfigurationPropertiesInput = z.object({
  "subnet": ApiEntityReferenceInput.describe("The subnet.").nullish(),
  "primary": z.boolean().describe(
    "Specifies the primary IP Configuration in case the network interface has more than one IP Configuration.",
  ).nullish(),
  "publicIPAddressConfiguration":
    VirtualMachineScaleSetUpdatePublicIPAddressConfigurationInput.describe(
      "The publicIPAddressConfiguration.",
    ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Available from Api-Version 2017-03-30 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible values are: 'IPv4' and 'IPv6'. Known values: IPv4, IPv6.",
  ).nullish(),
  "privateIPAddressPrefixLength": z.number().int().nullable().describe(
    "The private IP address prefix length. If specified and the allocation method is dynamic, the service will allocate a CIDR block instead of a single IP address.",
  ).nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResourceInput).describe(
    "The application gateway backend address pools.",
  ).nullish(),
  "applicationSecurityGroups": z.array(SubResourceInput).describe(
    "Specifies an array of references to application security group.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResourceInput).describe(
    "The load balancer backend address pools.",
  ).nullish(),
  "loadBalancerInboundNatPools": z.array(SubResourceInput).describe(
    "The load balancer inbound nat pools.",
  ).nullish(),
});

const VirtualMachineScaleSetUpdateIPConfigurationInput = z.object({
  "name": z.string().describe("The IP configuration name.").nullish(),
  "properties": VirtualMachineScaleSetUpdateIPConfigurationPropertiesInput
    .describe(
      "Describes a virtual machine scale set network profile's IP configuration properties.",
    ).nullish(),
});

const VirtualMachineScaleSetUpdateNetworkConfigurationPropertiesInput = z
  .object({
    "primary": z.boolean().describe(
      "Whether this is a primary NIC on a virtual machine.",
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
    "networkSecurityGroup": SubResourceInput.describe(
      "The network security group.",
    ).nullish(),
    "dnsSettings": VirtualMachineScaleSetNetworkConfigurationDnsSettingsInput
      .describe("The dns settings to be applied on the network interfaces.")
      .nullish(),
    "ipConfigurations": z.array(
      VirtualMachineScaleSetUpdateIPConfigurationInput,
    ).describe("The virtual machine scale set IP Configuration.").nullish(),
    "enableIPForwarding": z.boolean().describe(
      "Whether IP forwarding enabled on this NIC.",
    ).nullish(),
    "deleteOption": z.string().describe(
      "Specify what happens to the network interface when the VM is deleted Known values: Delete, Detach.",
    ).nullish(),
    "auxiliaryMode": z.string().describe(
      "Specifies whether the Auxiliary mode is enabled for the Network Interface resource. Known values: None, AcceleratedConnections, Floating.",
    ).nullish(),
    "auxiliarySku": z.string().describe(
      "Specifies whether the Auxiliary sku is enabled for the Network Interface resource. Known values: None, A1, A2, A4, A8.",
    ).nullish(),
  });

const VirtualMachineScaleSetUpdateNetworkConfigurationInput = z.object({
  "name": z.string().describe("The network configuration name.").nullish(),
  "properties": VirtualMachineScaleSetUpdateNetworkConfigurationPropertiesInput
    .describe(
      "Describes a virtual machine scale set updatable network profile's IP configuration.Use this object for updating network profile's IP Configuration.",
    ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the networkInterface address created by this NetworkInterfaceConfiguration",
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const PlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
});

const RollingUpgradePolicyCreate: z.ZodType = z.object({
  "maxBatchInstancePercent": z.number().int().nullish(),
  "maxUnhealthyInstancePercent": z.number().int().nullish(),
  "maxUnhealthyUpgradedInstancePercent": z.number().int().nullish(),
  "pauseTimeBetweenBatches": z.string().nullish(),
  "enableCrossZoneUpgrade": z.boolean().nullish(),
  "prioritizeUnhealthyInstances": z.boolean().nullish(),
  "rollbackFailedInstancesOnPolicyBreach": z.boolean().nullish(),
  "maxSurge": z.boolean().nullish(),
});

const AutomaticOSUpgradePolicyCreate: z.ZodType = z.object({
  "enableAutomaticOSUpgrade": z.boolean().nullish(),
  "disableAutomaticRollback": z.boolean().nullish(),
  "useRollingUpgradePolicy": z.boolean().nullish(),
  "osRollingUpgradeDeferral": z.boolean().nullish(),
});

const UpgradePolicyCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "rollingUpgradePolicy": RollingUpgradePolicyCreate.nullish(),
  "automaticOSUpgradePolicy": AutomaticOSUpgradePolicyCreate.nullish(),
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

const AutomaticRepairsPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "gracePeriod": z.string().nullish(),
  "repairAction": z.string().nullish(),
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

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VaultCertificateCreate: z.ZodType = z.object({
  "certificateUrl": z.string().nullish(),
  "certificateStore": z.string().nullish(),
});

const VaultSecretGroupCreate: z.ZodType = z.object({
  "sourceVault": SubResourceCreate.nullish(),
  "vaultCertificates": z.array(VaultCertificateCreate).nullish(),
});

const VirtualMachineScaleSetOSProfileCreate: z.ZodType = z.object({
  "computerNamePrefix": z.string().nullish(),
  "adminUsername": z.string().nullish(),
  "adminPassword": z.string().nullish(),
  "customData": z.string().nullish(),
  "windowsConfiguration": WindowsConfigurationCreate.nullish(),
  "linuxConfiguration": LinuxConfigurationCreate.nullish(),
  "secrets": z.array(VaultSecretGroupCreate).nullish(),
  "allowExtensionOperations": z.boolean().nullish(),
  "requireGuestProvisionSignal": z.boolean().nullish(),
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

const DiffDiskSettingsCreate: z.ZodType = z.object({
  "option": z.string().nullish(),
  "placement": z.string().nullish(),
  "enableFullCaching": z.boolean().nullish(),
});

const VirtualHardDiskCreate: z.ZodType = z.object({
  "uri": z.string().nullish(),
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

const VirtualMachineScaleSetManagedDiskParametersCreate: z.ZodType = z.object({
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersCreate.nullish(),
  "securityProfile": VMDiskSecurityProfileCreate.nullish(),
  "additionalDiskProperties": AdditionalDiskPropertiesCreate.nullish(),
});

const VirtualMachineScaleSetOSDiskCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "createOption": z.string().nullish(),
  "diffDiskSettings": DiffDiskSettingsCreate.nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageFaultDomainAlignment": z.string().nullish(),
  "osType": z.string().nullish(),
  "image": VirtualHardDiskCreate.nullish(),
  "vhdContainers": z.array(z.string()).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersCreate.nullish(),
  "deleteOption": z.string().nullish(),
});

const VirtualMachineScaleSetDataDiskCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "lun": z.number().int().nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "createOption": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageFaultDomainAlignment": z.string().nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersCreate.nullish(),
  "diskIOPSReadWrite": z.number().int().nullish(),
  "diskMBpsReadWrite": z.number().int().nullish(),
  "deleteOption": z.string().nullish(),
});

const VirtualMachineScaleSetStorageProfileCreate: z.ZodType = z.object({
  "imageReference": ImageReferenceCreate.nullish(),
  "osDisk": VirtualMachineScaleSetOSDiskCreate.nullish(),
  "dataDisks": z.array(VirtualMachineScaleSetDataDiskCreate).nullish(),
  "diskControllerType": z.string().nullish(),
  "diskApiVersion": z.string().nullish(),
});

const ApiEntityReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationDnsSettingsCreate: z.ZodType = z
  .object({
    "dnsServers": z.array(z.string()).nullish(),
  });

const VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsCreate:
  z.ZodType = z.object({
    "domainNameLabel": z.string().nullish(),
    "domainNameLabelScope": z.string().nullish(),
  });

const VirtualMachineScaleSetIpTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
  "firstPartyServiceTagId": z.string().nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationPropertiesCreate:
  z.ZodType = z.object({
    "idleTimeoutInMinutes": z.number().int().nullish(),
    "dnsSettings":
      VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsCreate
        .nullish(),
    "ipTags": z.array(VirtualMachineScaleSetIpTagCreate).nullish(),
    "publicIPPrefix": SubResourceCreate.nullish(),
    "publicIPAddressVersion": z.string().nullish(),
    "deleteOption": z.string().nullish(),
  });

const PublicIPAddressSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationCreate: z.ZodType = z
  .object({
    "name": z.string().nullish(),
    "properties":
      VirtualMachineScaleSetPublicIPAddressConfigurationPropertiesCreate
        .nullish(),
    "sku": PublicIPAddressSkuCreate.nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
  });

const VirtualMachineScaleSetIPConfigurationPropertiesCreate: z.ZodType = z
  .object({
    "subnet": ApiEntityReferenceCreate.nullish(),
    "primary": z.boolean().nullish(),
    "publicIPAddressConfiguration":
      VirtualMachineScaleSetPublicIPAddressConfigurationCreate.nullish(),
    "privateIPAddressVersion": z.string().nullish(),
    "privateIPAddressPrefixLength": z.number().int().nullish(),
    "applicationGatewayBackendAddressPools": z.array(SubResourceCreate)
      .nullish(),
    "applicationSecurityGroups": z.array(SubResourceCreate).nullish(),
    "loadBalancerBackendAddressPools": z.array(SubResourceCreate).nullish(),
    "loadBalancerInboundNatPools": z.array(SubResourceCreate).nullish(),
  });

const VirtualMachineScaleSetIPConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineScaleSetIPConfigurationPropertiesCreate.nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationPropertiesCreate: z.ZodType = z
  .object({
    "primary": z.boolean().nullish(),
    "enableAcceleratedNetworking": z.boolean().nullish(),
    "disableTcpStateTracking": z.boolean().nullish(),
    "enableFpga": z.boolean().nullish(),
    "networkSecurityGroup": SubResourceCreate.nullish(),
    "dnsSettings": VirtualMachineScaleSetNetworkConfigurationDnsSettingsCreate
      .nullish(),
    "ipConfigurations": z.array(VirtualMachineScaleSetIPConfigurationCreate)
      .nullish(),
    "enableIPForwarding": z.boolean().nullish(),
    "deleteOption": z.string().nullish(),
    "auxiliaryMode": z.string().nullish(),
    "auxiliarySku": z.string().nullish(),
  });

const VirtualMachineScaleSetNetworkConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineScaleSetNetworkConfigurationPropertiesCreate
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const InterconnectGroupProfileCreate: z.ZodType = z.object({
  "interconnectGroup": SubResourceCreate.nullish(),
  "subgroups": z.array(SubResourceCreate).nullish(),
});

const VirtualMachineScaleSetNetworkProfileCreate: z.ZodType = z.object({
  "healthProbe": ApiEntityReferenceCreate.nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineScaleSetNetworkConfigurationCreate,
  ).nullish(),
  "networkApiVersion": z.string().nullish(),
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

const KeyVaultSecretReferenceCreate: z.ZodType = z.object({
  "secretUrl": z.string().nullish(),
  "sourceVault": SubResourceCreate.nullish(),
});

const VirtualMachineScaleSetExtensionPropertiesCreate: z.ZodType = z.object({
  "forceUpdateTag": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "settings": z.unknown().nullish(),
  "protectedSettings": z.unknown().nullish(),
  "provisionAfterExtensions": z.array(z.string()).nullish(),
  "suppressFailures": z.boolean().nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReferenceCreate.nullish(),
});

const VirtualMachineScaleSetExtensionCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineScaleSetExtensionPropertiesCreate.nullish(),
});

const VirtualMachineScaleSetExtensionProfileCreate: z.ZodType = z.object({
  "extensions": z.array(VirtualMachineScaleSetExtensionCreate).nullish(),
  "extensionsTimeBudget": z.string().nullish(),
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

const VMSizePropertiesCreate: z.ZodType = z.object({
  "vCPUsAvailable": z.number().int().nullish(),
  "vCPUsPerCore": z.number().int().nullish(),
});

const VirtualMachineScaleSetHardwareProfileCreate: z.ZodType = z.object({
  "vmSizeProperties": VMSizePropertiesCreate.nullish(),
  "processorMode": z.string().nullish(),
});

const ServiceArtifactReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const SecurityPostureReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "excludeExtensions": z.array(z.string()).nullish(),
  "isOverridable": z.boolean().nullish(),
});

const VirtualMachineScaleSetVMProfileCreate: z.ZodType = z.object({
  "osProfile": VirtualMachineScaleSetOSProfileCreate.nullish(),
  "storageProfile": VirtualMachineScaleSetStorageProfileCreate.nullish(),
  "networkProfile": VirtualMachineScaleSetNetworkProfileCreate.nullish(),
  "securityProfile": SecurityProfileCreate.nullish(),
  "diagnosticsProfile": DiagnosticsProfileCreate.nullish(),
  "extensionProfile": VirtualMachineScaleSetExtensionProfileCreate.nullish(),
  "licenseType": z.string().nullish(),
  "priority": z.string().nullish(),
  "evictionPolicy": z.string().nullish(),
  "billingProfile": BillingProfileCreate.nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileCreate.nullish(),
  "userData": z.string().nullish(),
  "capacityReservation": CapacityReservationProfileCreate.nullish(),
  "interconnectBlockProfile": InterconnectBlockProfileCreate.nullish(),
  "applicationProfile": ApplicationProfileCreate.nullish(),
  "hardwareProfile": VirtualMachineScaleSetHardwareProfileCreate.nullish(),
  "serviceArtifactReference": ServiceArtifactReferenceCreate.nullish(),
  "securityPostureReference": SecurityPostureReferenceCreate.nullish(),
});

const AdditionalCapabilitiesCreate: z.ZodType = z.object({
  "ultraSSDEnabled": z.boolean().nullish(),
  "hibernationEnabled": z.boolean().nullish(),
  "enableFips1403Encryption": z.boolean().nullish(),
});

const ScaleInPolicyCreate: z.ZodType = z.object({
  "rules": z.array(z.string()).nullish(),
  "forceDeletion": z.boolean().nullish(),
  "prioritizeUnhealthyVMs": z.boolean().nullish(),
});

const SpotRestorePolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "restoreTimeout": z.string().nullish(),
});

const PriorityMixPolicyCreate: z.ZodType = z.object({
  "baseRegularPriorityCount": z.number().int().nullish(),
  "regularPriorityPercentageAboveBase": z.number().int().nullish(),
});

const ResilientVMCreationPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ResilientVMDeletionPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const AutomaticZoneRebalancingPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "rebalanceStrategy": z.string().nullish(),
  "rebalanceBehavior": z.string().nullish(),
});

const MaxInstancePercentPerZonePolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "value": z.number().int().nullish(),
});

const ZoneAllocationPolicyCreate: z.ZodType = z.object({
  "maxZoneCount": z.number().int().nullish(),
  "maxInstancePercentPerZonePolicy": MaxInstancePercentPerZonePolicyCreate
    .nullish(),
});

const RestartRecoveryPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const StartRecoveryPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ReimageRecoveryPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const OperationRecoverySettingsCreate: z.ZodType = z.object({
  "restartRecoveryPolicy": RestartRecoveryPolicyCreate.nullish(),
  "startRecoveryPolicy": StartRecoveryPolicyCreate.nullish(),
  "reimageRecoveryPolicy": ReimageRecoveryPolicyCreate.nullish(),
});

const ResiliencyPolicyCreate: z.ZodType = z.object({
  "resilientVMCreationPolicy": ResilientVMCreationPolicyCreate.nullish(),
  "resilientVMDeletionPolicy": ResilientVMDeletionPolicyCreate.nullish(),
  "automaticZoneRebalancingPolicy": AutomaticZoneRebalancingPolicyCreate
    .nullish(),
  "zoneAllocationPolicy": ZoneAllocationPolicyCreate.nullish(),
  "operationRecoverySettings": OperationRecoverySettingsCreate.nullish(),
});

const SkuProfileVMSizeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "rank": z.number().int().nullish(),
});

const AutomaticSkuMigrationPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const SkuProfileCreate: z.ZodType = z.object({
  "vmSizes": z.array(SkuProfileVMSizeCreate).nullish(),
  "allocationStrategy": z.string().nullish(),
  "automaticSkuMigrationPolicy": AutomaticSkuMigrationPolicyCreate.nullish(),
});

const LifecycleHookCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "waitDuration": z.string().nullish(),
  "defaultAction": z.string().nullish(),
});

const LifecycleHooksProfileCreate: z.ZodType = z.object({
  "lifecycleHooks": z.array(LifecycleHookCreate).nullish(),
});

const ExternalHealthPolicyCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "expiryDuration": z.string().nullish(),
  "gracePeriod": z.string().nullish(),
});

const VirtualMachineScaleSetPropertiesCreate: z.ZodType = z.object({
  "upgradePolicy": UpgradePolicyCreate.nullish(),
  "scheduledEventsPolicy": ScheduledEventsPolicyCreate.nullish(),
  "automaticRepairsPolicy": AutomaticRepairsPolicyCreate.nullish(),
  "virtualMachineProfile": VirtualMachineScaleSetVMProfileCreate.nullish(),
  "overprovision": z.boolean().nullish(),
  "doNotRunExtensionsOnOverprovisionedVMs": z.boolean().nullish(),
  "singlePlacementGroup": z.boolean().nullish(),
  "zoneBalance": z.boolean().nullish(),
  "platformFaultDomainCount": z.number().int().nullish(),
  "proximityPlacementGroup": SubResourceCreate.nullish(),
  "hostGroup": SubResourceCreate.nullish(),
  "additionalCapabilities": AdditionalCapabilitiesCreate.nullish(),
  "scaleInPolicy": ScaleInPolicyCreate.nullish(),
  "orchestrationMode": z.string().nullish(),
  "spotRestorePolicy": SpotRestorePolicyCreate.nullish(),
  "priorityMixPolicy": PriorityMixPolicyCreate.nullish(),
  "constrainedMaximumCapacity": z.boolean().nullish(),
  "resiliencyPolicy": ResiliencyPolicyCreate.nullish(),
  "zonalPlatformFaultDomainAlignMode": z.string().nullish(),
  "skuProfile": SkuProfileCreate.nullish(),
  "highSpeedInterconnectPlacement": z.string().nullish(),
  "lifecycleHooksProfile": LifecycleHooksProfileCreate.nullish(),
  "externalHealthPolicy": ExternalHealthPolicyCreate.nullish(),
});

const UserAssignedIdentitiesValueCreate: z.ZodType = z.object({});

const VirtualMachineScaleSetIdentityCreate: z.ZodType = z.object({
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

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const PlanUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "publisher": z.string().nullish(),
  "product": z.string().nullish(),
  "promotionCode": z.string().nullish(),
});

const RollingUpgradePolicyUpdate: z.ZodType = z.object({
  "maxBatchInstancePercent": z.number().int().nullish(),
  "maxUnhealthyInstancePercent": z.number().int().nullish(),
  "maxUnhealthyUpgradedInstancePercent": z.number().int().nullish(),
  "pauseTimeBetweenBatches": z.string().nullish(),
  "enableCrossZoneUpgrade": z.boolean().nullish(),
  "prioritizeUnhealthyInstances": z.boolean().nullish(),
  "rollbackFailedInstancesOnPolicyBreach": z.boolean().nullish(),
  "maxSurge": z.boolean().nullish(),
});

const AutomaticOSUpgradePolicyUpdate: z.ZodType = z.object({
  "enableAutomaticOSUpgrade": z.boolean().nullish(),
  "disableAutomaticRollback": z.boolean().nullish(),
  "useRollingUpgradePolicy": z.boolean().nullish(),
  "osRollingUpgradeDeferral": z.boolean().nullish(),
});

const UpgradePolicyUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "rollingUpgradePolicy": RollingUpgradePolicyUpdate.nullish(),
  "automaticOSUpgradePolicy": AutomaticOSUpgradePolicyUpdate.nullish(),
});

const AutomaticRepairsPolicyUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "gracePeriod": z.string().nullish(),
  "repairAction": z.string().nullish(),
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

const SubResourceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VaultCertificateUpdate: z.ZodType = z.object({
  "certificateUrl": z.string().nullish(),
  "certificateStore": z.string().nullish(),
});

const VaultSecretGroupUpdate: z.ZodType = z.object({
  "sourceVault": SubResourceUpdate.nullish(),
  "vaultCertificates": z.array(VaultCertificateUpdate).nullish(),
});

const VirtualMachineScaleSetUpdateOSProfileUpdate: z.ZodType = z.object({
  "customData": z.string().nullish(),
  "windowsConfiguration": WindowsConfigurationUpdate.nullish(),
  "linuxConfiguration": LinuxConfigurationUpdate.nullish(),
  "secrets": z.array(VaultSecretGroupUpdate).nullish(),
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

const DiffDiskSettingsUpdate: z.ZodType = z.object({
  "option": z.string().nullish(),
  "placement": z.string().nullish(),
  "enableFullCaching": z.boolean().nullish(),
});

const VirtualHardDiskUpdate: z.ZodType = z.object({
  "uri": z.string().nullish(),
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

const VirtualMachineScaleSetManagedDiskParametersUpdate: z.ZodType = z.object({
  "storageAccountType": z.string().nullish(),
  "diskEncryptionSet": DiskEncryptionSetParametersUpdate.nullish(),
  "securityProfile": VMDiskSecurityProfileUpdate.nullish(),
  "additionalDiskProperties": AdditionalDiskPropertiesUpdate.nullish(),
});

const VirtualMachineScaleSetUpdateOSDiskUpdate: z.ZodType = z.object({
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "diffDiskSettings": DiffDiskSettingsUpdate.nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageFaultDomainAlignment": z.string().nullish(),
  "image": VirtualHardDiskUpdate.nullish(),
  "vhdContainers": z.array(z.string()).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersUpdate.nullish(),
  "deleteOption": z.string().nullish(),
});

const VirtualMachineScaleSetDataDiskUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "lun": z.number().int().nullish(),
  "caching": z.string().nullish(),
  "writeAcceleratorEnabled": z.boolean().nullish(),
  "createOption": z.string().nullish(),
  "diskSizeGB": z.number().int().nullish(),
  "storageFaultDomainAlignment": z.string().nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParametersUpdate.nullish(),
  "diskIOPSReadWrite": z.number().int().nullish(),
  "diskMBpsReadWrite": z.number().int().nullish(),
  "deleteOption": z.string().nullish(),
});

const VirtualMachineScaleSetUpdateStorageProfileUpdate: z.ZodType = z.object({
  "imageReference": ImageReferenceUpdate.nullish(),
  "osDisk": VirtualMachineScaleSetUpdateOSDiskUpdate.nullish(),
  "dataDisks": z.array(VirtualMachineScaleSetDataDiskUpdate).nullish(),
  "diskControllerType": z.string().nullish(),
  "diskApiVersion": z.string().nullish(),
});

const ApiEntityReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationDnsSettingsUpdate: z.ZodType = z
  .object({
    "dnsServers": z.array(z.string()).nullish(),
  });

const VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsUpdate:
  z.ZodType = z.object({
    "domainNameLabel": z.string().nullish(),
    "domainNameLabelScope": z.string().nullish(),
  });

const VirtualMachineScaleSetUpdatePublicIPAddressConfigurationPropertiesUpdate:
  z.ZodType = z.object({
    "idleTimeoutInMinutes": z.number().int().nullish(),
    "dnsSettings":
      VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettingsUpdate
        .nullish(),
    "publicIPPrefix": SubResourceUpdate.nullish(),
    "deleteOption": z.string().nullish(),
  });

const VirtualMachineScaleSetUpdatePublicIPAddressConfigurationUpdate:
  z.ZodType = z.object({
    "name": z.string().nullish(),
    "properties":
      VirtualMachineScaleSetUpdatePublicIPAddressConfigurationPropertiesUpdate
        .nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
  });

const VirtualMachineScaleSetUpdateIPConfigurationPropertiesUpdate: z.ZodType = z
  .object({
    "subnet": ApiEntityReferenceUpdate.nullish(),
    "primary": z.boolean().nullish(),
    "publicIPAddressConfiguration":
      VirtualMachineScaleSetUpdatePublicIPAddressConfigurationUpdate.nullish(),
    "privateIPAddressVersion": z.string().nullish(),
    "privateIPAddressPrefixLength": z.number().int().nullable().nullish(),
    "applicationGatewayBackendAddressPools": z.array(SubResourceUpdate)
      .nullish(),
    "applicationSecurityGroups": z.array(SubResourceUpdate).nullish(),
    "loadBalancerBackendAddressPools": z.array(SubResourceUpdate).nullish(),
    "loadBalancerInboundNatPools": z.array(SubResourceUpdate).nullish(),
  });

const VirtualMachineScaleSetUpdateIPConfigurationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineScaleSetUpdateIPConfigurationPropertiesUpdate
    .nullish(),
});

const VirtualMachineScaleSetUpdateNetworkConfigurationPropertiesUpdate:
  z.ZodType = z.object({
    "primary": z.boolean().nullish(),
    "enableAcceleratedNetworking": z.boolean().nullish(),
    "disableTcpStateTracking": z.boolean().nullish(),
    "enableFpga": z.boolean().nullish(),
    "networkSecurityGroup": SubResourceUpdate.nullish(),
    "dnsSettings": VirtualMachineScaleSetNetworkConfigurationDnsSettingsUpdate
      .nullish(),
    "ipConfigurations": z.array(
      VirtualMachineScaleSetUpdateIPConfigurationUpdate,
    ).nullish(),
    "enableIPForwarding": z.boolean().nullish(),
    "deleteOption": z.string().nullish(),
    "auxiliaryMode": z.string().nullish(),
    "auxiliarySku": z.string().nullish(),
  });

const VirtualMachineScaleSetUpdateNetworkConfigurationUpdate: z.ZodType = z
  .object({
    "name": z.string().nullish(),
    "properties":
      VirtualMachineScaleSetUpdateNetworkConfigurationPropertiesUpdate
        .nullish(),
    "tags": z.record(z.string(), z.string().nullable()).nullish(),
  });

const InterconnectGroupProfileUpdate: z.ZodType = z.object({
  "interconnectGroup": SubResourceUpdate.nullish(),
  "subgroups": z.array(SubResourceUpdate).nullish(),
});

const VirtualMachineScaleSetUpdateNetworkProfileUpdate: z.ZodType = z.object({
  "healthProbe": ApiEntityReferenceUpdate.nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineScaleSetUpdateNetworkConfigurationUpdate,
  ).nullish(),
  "networkApiVersion": z.string().nullish(),
  "interconnectGroupProfile": InterconnectGroupProfileUpdate.nullish(),
});

const SecurityPostureReferenceUpdateUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "excludeExtensions": z.array(z.string()).nullish(),
  "isOverridable": z.boolean().nullish(),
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

const KeyVaultSecretReferenceUpdate: z.ZodType = z.object({
  "secretUrl": z.string().nullish(),
  "sourceVault": SubResourceUpdate.nullish(),
});

const VirtualMachineScaleSetExtensionPropertiesUpdate: z.ZodType = z.object({
  "forceUpdateTag": z.string().nullish(),
  "publisher": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "autoUpgradeMinorVersion": z.boolean().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "settings": z.unknown().nullish(),
  "protectedSettings": z.unknown().nullish(),
  "provisionAfterExtensions": z.array(z.string()).nullish(),
  "suppressFailures": z.boolean().nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReferenceUpdate.nullish(),
});

const VirtualMachineScaleSetExtensionUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": VirtualMachineScaleSetExtensionPropertiesUpdate.nullish(),
});

const VirtualMachineScaleSetExtensionProfileUpdate: z.ZodType = z.object({
  "extensions": z.array(VirtualMachineScaleSetExtensionUpdate).nullish(),
  "extensionsTimeBudget": z.string().nullish(),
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

const VMSizePropertiesUpdate: z.ZodType = z.object({
  "vCPUsAvailable": z.number().int().nullish(),
  "vCPUsPerCore": z.number().int().nullish(),
});

const VirtualMachineScaleSetHardwareProfileUpdate: z.ZodType = z.object({
  "vmSizeProperties": VMSizePropertiesUpdate.nullish(),
  "processorMode": z.string().nullish(),
});

const InterconnectBlockProfileUpdate: z.ZodType = z.object({
  "interconnectBlock": ApiEntityReferenceUpdate.nullish(),
});

const VirtualMachineScaleSetUpdateVMProfileUpdate: z.ZodType = z.object({
  "osProfile": VirtualMachineScaleSetUpdateOSProfileUpdate.nullish(),
  "storageProfile": VirtualMachineScaleSetUpdateStorageProfileUpdate.nullish(),
  "networkProfile": VirtualMachineScaleSetUpdateNetworkProfileUpdate.nullish(),
  "securityPostureReference": SecurityPostureReferenceUpdateUpdate.nullish(),
  "securityProfile": SecurityProfileUpdate.nullish(),
  "diagnosticsProfile": DiagnosticsProfileUpdate.nullish(),
  "extensionProfile": VirtualMachineScaleSetExtensionProfileUpdate.nullish(),
  "licenseType": z.string().nullish(),
  "billingProfile": BillingProfileUpdate.nullish(),
  "scheduledEventsProfile": ScheduledEventsProfileUpdate.nullish(),
  "userData": z.string().nullish(),
  "hardwareProfile": VirtualMachineScaleSetHardwareProfileUpdate.nullish(),
  "interconnectBlockProfile": InterconnectBlockProfileUpdate.nullish(),
});

const AdditionalCapabilitiesUpdate: z.ZodType = z.object({
  "ultraSSDEnabled": z.boolean().nullish(),
  "hibernationEnabled": z.boolean().nullish(),
  "enableFips1403Encryption": z.boolean().nullish(),
});

const ScaleInPolicyUpdate: z.ZodType = z.object({
  "rules": z.array(z.string()).nullish(),
  "forceDeletion": z.boolean().nullish(),
  "prioritizeUnhealthyVMs": z.boolean().nullish(),
});

const PriorityMixPolicyUpdate: z.ZodType = z.object({
  "baseRegularPriorityCount": z.number().int().nullish(),
  "regularPriorityPercentageAboveBase": z.number().int().nullish(),
});

const SpotRestorePolicyUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "restoreTimeout": z.string().nullish(),
});

const ResilientVMCreationPolicyUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ResilientVMDeletionPolicyUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const AutomaticZoneRebalancingPolicyUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "rebalanceStrategy": z.string().nullish(),
  "rebalanceBehavior": z.string().nullish(),
});

const MaxInstancePercentPerZonePolicyUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "value": z.number().int().nullish(),
});

const ZoneAllocationPolicyUpdate: z.ZodType = z.object({
  "maxZoneCount": z.number().int().nullish(),
  "maxInstancePercentPerZonePolicy": MaxInstancePercentPerZonePolicyUpdate
    .nullish(),
});

const RestartRecoveryPolicyUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const StartRecoveryPolicyUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const ReimageRecoveryPolicyUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const OperationRecoverySettingsUpdate: z.ZodType = z.object({
  "restartRecoveryPolicy": RestartRecoveryPolicyUpdate.nullish(),
  "startRecoveryPolicy": StartRecoveryPolicyUpdate.nullish(),
  "reimageRecoveryPolicy": ReimageRecoveryPolicyUpdate.nullish(),
});

const ResiliencyPolicyUpdate: z.ZodType = z.object({
  "resilientVMCreationPolicy": ResilientVMCreationPolicyUpdate.nullish(),
  "resilientVMDeletionPolicy": ResilientVMDeletionPolicyUpdate.nullish(),
  "automaticZoneRebalancingPolicy": AutomaticZoneRebalancingPolicyUpdate
    .nullish(),
  "zoneAllocationPolicy": ZoneAllocationPolicyUpdate.nullish(),
  "operationRecoverySettings": OperationRecoverySettingsUpdate.nullish(),
});

const SkuProfileVMSizeUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "rank": z.number().int().nullish(),
});

const AutomaticSkuMigrationPolicyUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const SkuProfileUpdate: z.ZodType = z.object({
  "vmSizes": z.array(SkuProfileVMSizeUpdate).nullish(),
  "allocationStrategy": z.string().nullish(),
  "automaticSkuMigrationPolicy": AutomaticSkuMigrationPolicyUpdate.nullish(),
});

const LifecycleHookUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "waitDuration": z.string().nullish(),
  "defaultAction": z.string().nullish(),
});

const LifecycleHooksProfileUpdate: z.ZodType = z.object({
  "lifecycleHooks": z.array(LifecycleHookUpdate).nullish(),
});

const VirtualMachineScaleSetUpdatePropertiesUpdate: z.ZodType = z.object({
  "upgradePolicy": UpgradePolicyUpdate.nullish(),
  "automaticRepairsPolicy": AutomaticRepairsPolicyUpdate.nullish(),
  "virtualMachineProfile": VirtualMachineScaleSetUpdateVMProfileUpdate
    .nullish(),
  "overprovision": z.boolean().nullish(),
  "doNotRunExtensionsOnOverprovisionedVMs": z.boolean().nullish(),
  "singlePlacementGroup": z.boolean().nullish(),
  "additionalCapabilities": AdditionalCapabilitiesUpdate.nullish(),
  "scaleInPolicy": ScaleInPolicyUpdate.nullish(),
  "proximityPlacementGroup": SubResourceUpdate.nullish(),
  "priorityMixPolicy": PriorityMixPolicyUpdate.nullish(),
  "spotRestorePolicy": SpotRestorePolicyUpdate.nullish(),
  "resiliencyPolicy": ResiliencyPolicyUpdate.nullish(),
  "zonalPlatformFaultDomainAlignMode": z.string().nullish(),
  "skuProfile": SkuProfileUpdate.nullish(),
  "lifecycleHooksProfile": LifecycleHooksProfileUpdate.nullish(),
});

const UserAssignedIdentitiesValueUpdate: z.ZodType = z.object({});

const VirtualMachineScaleSetIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValueUpdate.nullable(),
  ).nullish(),
});

const PlacementUpdate: z.ZodType = z.object({
  "zonePlacementPolicy": z.string().nullish(),
  "includeZones": z.array(z.string()).nullish(),
  "excludeZones": z.array(z.string()).nullish(),
});

const OSProfileProvisioningDataInput = z.object({
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
  ).nullish(),
  "customData": z.string().describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. **Note: Do not pass any secrets or passwords in customData property.** This property cannot be updated after the VM is created. The property customData is passed to the VM to be saved as a file, for more information see [Custom Data on Azure VMs](https://azure.microsoft.com/blog/custom-data-and-cloud-init-on-windows-azure/). If using cloud-init for your Linux VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init).",
  ).nullish(),
});

const VMScaleSetScaleOutInputPropertiesInput = z.object({
  "zone": z.string().describe(
    "The zone in which the scale out is requested for the virtual machine scale set.",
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

const Sku = z.looseObject({
  "name": z.string().describe("The sku name.").nullish(),
  "tier": z.string().describe(
    "Specifies the tier of virtual machines in a scale set.<br /><br /> Possible Values:<br /><br /> **Standard**<br /><br /> **Basic**",
  ).nullish(),
  "capacity": z.number().int().describe(
    "Specifies the number of virtual machines in the scale set.",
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

const RollingUpgradePolicy = z.looseObject({
  "maxBatchInstancePercent": z.number().int().describe(
    "The maximum percent of total virtual machine instances that will be upgraded simultaneously by the rolling upgrade in one batch. As this is a maximum, unhealthy instances in previous or future batches can cause the percentage of instances in a batch to decrease to ensure higher reliability. The default value for this parameter is 20%.",
  ).nullish(),
  "maxUnhealthyInstancePercent": z.number().int().describe(
    "The maximum percentage of the total virtual machine instances in the scale set that can be simultaneously unhealthy, either as a result of being upgraded, or by being found in an unhealthy state by the virtual machine health checks before the rolling upgrade aborts. This constraint will be checked prior to starting any batch. The default value for this parameter is 20%.",
  ).nullish(),
  "maxUnhealthyUpgradedInstancePercent": z.number().int().describe(
    "The maximum percentage of upgraded virtual machine instances that can be found to be in an unhealthy state. This check will happen after each batch is upgraded. If this percentage is ever exceeded, the rolling update aborts. The default value for this parameter is 20%.",
  ).nullish(),
  "pauseTimeBetweenBatches": z.string().describe(
    "The wait time between completing the update for all virtual machines in one batch and starting the next batch. The time duration should be specified in ISO 8601 format. The default value is 0 seconds (PT0S).",
  ).nullish(),
  "enableCrossZoneUpgrade": z.boolean().describe(
    "Allow VMSS to ignore AZ boundaries when constructing upgrade batches. Take into consideration the Update Domain and maxBatchInstancePercent to determine the batch size.",
  ).nullish(),
  "prioritizeUnhealthyInstances": z.boolean().describe(
    "Upgrade all unhealthy instances in a scale set before any healthy instances.",
  ).nullish(),
  "rollbackFailedInstancesOnPolicyBreach": z.boolean().describe(
    "Rollback failed instances to previous model if the Rolling Upgrade policy is violated.",
  ).nullish(),
  "maxSurge": z.boolean().describe(
    "Create new virtual machines to upgrade the scale set, rather than updating the existing virtual machines. Existing virtual machines will be deleted once the new virtual machines are created for each batch.",
  ).nullish(),
});

const AutomaticOSUpgradePolicy = z.looseObject({
  "enableAutomaticOSUpgrade": z.boolean().describe(
    "Indicates whether OS upgrades should automatically be applied to scale set instances in a rolling fashion when a newer version of the OS image becomes available. Default value is false. If this is set to true for Windows based scale sets, [enableAutomaticUpdates](https://docs.microsoft.com/dotnet/api/microsoft.azure.management.compute.models.windowsconfiguration.enableautomaticupdates?view=azure-dotnet) is automatically set to false and cannot be set to true.",
  ).nullish(),
  "disableAutomaticRollback": z.boolean().describe(
    "Whether OS image rollback feature should be disabled. Default value is false.",
  ).nullish(),
  "useRollingUpgradePolicy": z.boolean().describe(
    "Indicates whether rolling upgrade policy should be used during Auto OS Upgrade. Default value is false. Auto OS Upgrade will fallback to the default policy if no policy is defined on the VMSS.",
  ).nullish(),
  "osRollingUpgradeDeferral": z.boolean().describe(
    "Indicates whether Auto OS Upgrade should undergo deferral. Deferred OS upgrades will send advanced notifications on a per-VM basis that an OS upgrade from rolling upgrades is incoming, via the IMDS tag 'Platform.PendingOSUpgrade'. The upgrade then defers until the upgrade is approved via an ApproveRollingUpgrade call.",
  ).nullish(),
});

const UpgradePolicy = z.looseObject({
  "mode": z.string().describe(
    "Specifies the mode of an upgrade to virtual machines in the scale set.<br /><br /> Possible values are:<br /><br /> **Manual** - You  control the application of updates to virtual machines in the scale set. You do this by using the manualUpgrade action.<br /><br /> **Automatic** - All virtual machines in the scale set are  automatically updated at the same time.",
  ).nullish(),
  "rollingUpgradePolicy": RollingUpgradePolicy.describe(
    "The configuration parameters used while performing a rolling upgrade.",
  ).nullish(),
  "automaticOSUpgradePolicy": AutomaticOSUpgradePolicy.describe(
    "Configuration parameters used for performing automatic OS Upgrade.",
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

const AutomaticRepairsPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether automatic repairs should be enabled on the virtual machine scale set. The default value is false.",
  ).nullish(),
  "gracePeriod": z.string().describe(
    "The amount of time for which automatic repairs are suspended due to a state change on VM. The grace time starts after the state change has completed. This helps avoid premature or accidental repairs. The time duration should be specified in ISO 8601 format. The minimum allowed grace period is 10 minutes (PT10M), which is also the default value. The maximum allowed grace period is 90 minutes (PT90M).",
  ).nullish(),
  "repairAction": z.string().describe(
    "Type of repair action (replace, restart, reimage) that will be used for repairing unhealthy virtual machines in the scale set. Default value is replace.",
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

const SubResource = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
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

const VirtualMachineScaleSetOSProfile = z.looseObject({
  "computerNamePrefix": z.string().describe(
    "Specifies the computer name prefix for all of the virtual machines in the scale set. Computer name prefixes must be 1 to 15 characters long.",
  ).nullish(),
  "adminUsername": z.string().describe(
    'Specifies the name of the administrator account. <br><br> **Windows-only restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters',
  ).nullish(),
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
  ).nullish(),
  "customData": z.string().describe(
    "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. For using cloud-init for your VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init)",
  ).nullish(),
  "windowsConfiguration": WindowsConfiguration.describe(
    "Specifies Windows operating system settings on the virtual machine.",
  ).nullish(),
  "linuxConfiguration": LinuxConfiguration.describe(
    "Specifies the Linux operating system settings on the virtual machine. For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/linux/endorsed-distros).",
  ).nullish(),
  "secrets": z.array(VaultSecretGroup).describe(
    "Specifies set of certificates that should be installed onto the virtual machines in the scale set. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
  ).nullish(),
  "allowExtensionOperations": z.boolean().describe(
    "Specifies whether extension operations should be allowed on the virtual machine scale set. This may only be set to False when no extensions are present on the virtual machine scale set.",
  ).nullish(),
  "requireGuestProvisionSignal": z.boolean().describe(
    "Optional property which must either be set to True or omitted.",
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

const VirtualHardDisk = z.looseObject({
  "uri": z.string().describe("Specifies the virtual hard disk's uri.")
    .nullish(),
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

const VirtualMachineScaleSetManagedDiskParameters = z.looseObject({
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

const VirtualMachineScaleSetOSDisk = z.looseObject({
  "name": z.string().describe("The disk name.").nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The default values are: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe(
    "Specifies how the virtual machines in the scale set should be created. The only allowed value is: **FromImage.** This value is used when you are using an image to create the virtual machine. If you are using a platform image, you also use the imageReference element described above. If you are using a marketplace image, you  also use the plan element previously described.",
  ).nullish(),
  "diffDiskSettings": DiffDiskSettings.describe(
    "Specifies the ephemeral disk Settings for the operating system disk used by the virtual machine scale set.",
  ).nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "storageFaultDomainAlignment": z.string().describe(
    "Specifies the storage fault domain alignment type for the disk.",
  ).nullish(),
  "osType": z.string().describe(
    "This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. Possible values are: **Windows,** **Linux.**",
  ).nullish(),
  "image": VirtualHardDisk.describe(
    "Specifies information about the unmanaged user image to base the scale set on.",
  ).nullish(),
  "vhdContainers": z.array(z.string()).describe(
    "Specifies the container urls that are used to store operating system disks for the scale set.",
  ).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParameters.describe(
    "The managed disk parameters.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether OS Disk should be deleted or detached upon VMSS Flex deletion (This feature is available for VMSS with Flexible OrchestrationMode only). <br><br> Possible values: <br><br> **Delete** If this value is used, the OS disk is deleted when VMSS Flex VM is deleted.<br><br> **Detach** If this value is used, the OS disk is retained after VMSS Flex VM is deleted. <br><br> The default value is set to **Delete**. For an Ephemeral OS Disk, the default value is set to **Delete**. User cannot change the delete option for Ephemeral OS Disk.",
  ).nullish(),
});

const VirtualMachineScaleSetDataDisk = z.looseObject({
  "name": z.string().describe("The disk name.").nullish(),
  "lun": z.number().int().describe(
    "Specifies the logical unit number of the data disk. This value is used to identify data disks within the VM and therefore must be unique for each data disk attached to a VM.",
  ).nullish(),
  "caching": z.string().describe(
    "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The default values are: **None for Standard storage. ReadOnly for Premium storage.**",
  ).nullish(),
  "writeAcceleratorEnabled": z.boolean().describe(
    "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
  ).nullish(),
  "createOption": z.string().describe("The create option.").nullish(),
  "diskSizeGB": z.number().int().describe(
    "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property diskSizeGB is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
  ).nullish(),
  "storageFaultDomainAlignment": z.string().describe(
    "Specifies the storage fault domain alignment type for the disk.",
  ).nullish(),
  "managedDisk": VirtualMachineScaleSetManagedDiskParameters.describe(
    "The managed disk parameters.",
  ).nullish(),
  "diskIOPSReadWrite": z.number().int().describe(
    "Specifies the Read-Write IOPS for the managed disk. Should be used only when StorageAccountType is UltraSSD_LRS. If not specified, a default value would be assigned based on diskSizeGB.",
  ).nullish(),
  "diskMBpsReadWrite": z.number().int().describe(
    "Specifies the bandwidth in MB per second for the managed disk. Should be used only when StorageAccountType is UltraSSD_LRS. If not specified, a default value would be assigned based on diskSizeGB.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specifies whether data disk should be deleted or detached upon VMSS Flex deletion (This feature is available for VMSS with Flexible OrchestrationMode only).<br><br> Possible values: <br><br> **Delete** If this value is used, the data disk is deleted when the VMSS Flex VM is deleted.<br><br> **Detach** If this value is used, the data disk is retained after VMSS Flex VM is deleted.<br><br> The default value is set to **Delete**.",
  ).nullish(),
});

const VirtualMachineScaleSetStorageProfile = z.looseObject({
  "imageReference": ImageReference.describe(
    "Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.",
  ).nullish(),
  "osDisk": VirtualMachineScaleSetOSDisk.describe(
    "Specifies information about the operating system disk used by the virtual machines in the scale set. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "dataDisks": z.array(VirtualMachineScaleSetDataDisk).describe(
    "Specifies the parameters that are used to add data disks to the virtual machines in the scale set. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
  ).nullish(),
  "diskControllerType": z.string().describe(
    "Specifies the disk controller type configured for the virtual machines in the scale set. Minimum api-version: 2022-08-01",
  ).nullish(),
  "diskApiVersion": z.string().describe(
    'Specifies the Disk API version used when applying additionalDiskProperties to managed disks. The value must be in the format YYYY-MM-DD (e.g., "2026-03-02").',
  ).nullish(),
});

const ApiEntityReference = z.looseObject({
  "id": z.string().describe(
    "The ARM resource id in the form of /subscriptions/{SubscriptionId}/resourceGroups/{ResourceGroupName}/...",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationDnsSettings = z.looseObject({
  "dnsServers": z.array(z.string()).describe("List of DNS servers IP addresses")
    .nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettings = z
  .looseObject({
    "domainNameLabel": z.string().describe(
      "The Domain name label.The concatenation of the domain name label and vm index will be the domain name labels of the PublicIPAddress resources that will be created",
    ).nullish(),
    "domainNameLabelScope": z.string().describe(
      "The Domain name label scope.The concatenation of the hashed domain name label that generated according to the policy from domain name label scope and vm index will be the domain name labels of the PublicIPAddress resources that will be created",
    ).nullish(),
  });

const VirtualMachineScaleSetIpTag = z.looseObject({
  "ipTagType": z.string().describe("IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "IP tag associated with the public IP. Example: SQL, Storage etc.",
  ).nullish(),
  "firstPartyServiceTagId": z.string().describe(
    "The first party service tag resource identifier associated with the public IP address.",
  ).nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfigurationProperties = z
  .looseObject({
    "idleTimeoutInMinutes": z.number().int().describe(
      "The idle timeout of the public IP address.",
    ).nullish(),
    "dnsSettings": VirtualMachineScaleSetPublicIPAddressConfigurationDnsSettings
      .describe("The dns settings to be applied on the publicIP addresses .")
      .nullish(),
    "ipTags": z.array(VirtualMachineScaleSetIpTag).describe(
      "The list of IP tags associated with the public IP address.",
    ).nullish(),
    "publicIPPrefix": SubResource.describe(
      "The PublicIPPrefix from which to allocate publicIP addresses.",
    ).nullish(),
    "publicIPAddressVersion": z.string().describe(
      "Available from Api-Version 2019-07-01 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4. Possible values are: 'IPv4' and 'IPv6'.",
    ).nullish(),
    "deleteOption": z.string().describe(
      "Specify what happens to the public IP when the VM is deleted",
    ).nullish(),
  });

const PublicIPAddressSku = z.looseObject({
  "name": z.string().describe("Specify public IP sku name").nullish(),
  "tier": z.string().describe("Specify public IP sku tier").nullish(),
});

const VirtualMachineScaleSetPublicIPAddressConfiguration = z.looseObject({
  "name": z.string().describe("The publicIP address configuration name.")
    .nullish(),
  "properties": VirtualMachineScaleSetPublicIPAddressConfigurationProperties
    .describe(
      "Describes a virtual machines scale set IP Configuration's PublicIPAddress configuration",
    ).nullish(),
  "sku": PublicIPAddressSku.describe(
    "Describes the public IP Sku. It can only be set with OrchestrationMode as Flexible.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Resource tags applied to the publicIP address created by this PublicIPAddressConfiguration",
  ).nullish(),
});

const VirtualMachineScaleSetIPConfigurationProperties = z.looseObject({
  "subnet": ApiEntityReference.describe(
    "Specifies the identifier of the subnet.",
  ).nullish(),
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
  ).nullish(),
  "publicIPAddressConfiguration":
    VirtualMachineScaleSetPublicIPAddressConfiguration.describe(
      "The publicIPAddressConfiguration.",
    ).nullish(),
  "privateIPAddressVersion": z.string().describe(
    "Available from Api-Version 2017-03-30 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.  Possible values are: 'IPv4' and 'IPv6'.",
  ).nullish(),
  "privateIPAddressPrefixLength": z.number().int().describe(
    "The private IP address prefix length. If specified and the allocation method is dynamic, the service will allocate a CIDR block instead of a single IP address.",
  ).nullish(),
  "applicationGatewayBackendAddressPools": z.array(SubResource).describe(
    "Specifies an array of references to backend address pools of application gateways. A scale set can reference backend address pools of multiple application gateways. Multiple scale sets cannot use the same application gateway.",
  ).nullish(),
  "applicationSecurityGroups": z.array(SubResource).describe(
    "Specifies an array of references to application security group.",
  ).nullish(),
  "loadBalancerBackendAddressPools": z.array(SubResource).describe(
    "Specifies an array of references to backend address pools of load balancers. A scale set can reference backend address pools of one public and one internal load balancer. Multiple scale sets cannot use the same basic sku load balancer.",
  ).nullish(),
  "loadBalancerInboundNatPools": z.array(SubResource).describe(
    "Specifies an array of references to inbound Nat pools of the load balancers. A scale set can reference inbound nat pools of one public and one internal load balancer. Multiple scale sets cannot use the same basic sku load balancer.",
  ).nullish(),
});

const VirtualMachineScaleSetIPConfiguration = z.looseObject({
  "name": z.string().describe("The IP configuration name.").nullish(),
  "properties": VirtualMachineScaleSetIPConfigurationProperties.describe(
    "Describes a virtual machine scale set network profile's IP configuration properties.",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfigurationProperties = z.looseObject({
  "primary": z.boolean().describe(
    "Specifies the primary network interface in case the virtual machine has more than 1 network interface.",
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
  "networkSecurityGroup": SubResource.describe("The network security group.")
    .nullish(),
  "dnsSettings": VirtualMachineScaleSetNetworkConfigurationDnsSettings.describe(
    "The dns settings to be applied on the network interfaces.",
  ).nullish(),
  "ipConfigurations": z.array(VirtualMachineScaleSetIPConfiguration).describe(
    "Specifies the IP configurations of the network interface.",
  ).nullish(),
  "enableIPForwarding": z.boolean().describe(
    "Whether IP forwarding enabled on this NIC.",
  ).nullish(),
  "deleteOption": z.string().describe(
    "Specify what happens to the network interface when the VM is deleted",
  ).nullish(),
  "auxiliaryMode": z.string().describe(
    "Specifies whether the Auxiliary mode is enabled for the Network Interface resource.",
  ).nullish(),
  "auxiliarySku": z.string().describe(
    "Specifies whether the Auxiliary sku is enabled for the Network Interface resource.",
  ).nullish(),
});

const VirtualMachineScaleSetNetworkConfiguration = z.looseObject({
  "name": z.string().describe("The network configuration name.").nullish(),
  "properties": VirtualMachineScaleSetNetworkConfigurationProperties.describe(
    "Describes a virtual machine scale set network profile's IP configuration.",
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

const VirtualMachineScaleSetNetworkProfile = z.looseObject({
  "healthProbe": ApiEntityReference.describe(
    "A reference to a load balancer probe used to determine the health of an instance in the virtual machine scale set. The reference will be in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/probes/{probeName}'.",
  ).nullish(),
  "networkInterfaceConfigurations": z.array(
    VirtualMachineScaleSetNetworkConfiguration,
  ).describe("The list of network configurations.").nullish(),
  "networkApiVersion": z.string().describe(
    "specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations for Virtual Machine Scale Set with orchestration mode 'Flexible'",
  ).nullish(),
  "interconnectGroupProfile": InterconnectGroupProfile.describe(
    "Specifies the interconnect group profile to associate with the scale set. Minimum api-version: 2026-03-01.",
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

const KeyVaultSecretReference = z.looseObject({
  "secretUrl": z.string().describe(
    "The URL referencing a secret in a Key Vault.",
  ).nullish(),
  "sourceVault": SubResource.describe(
    "The relative URL of the Key Vault containing the secret.",
  ).nullish(),
});

const VirtualMachineScaleSetExtensionProperties = z.looseObject({
  "forceUpdateTag": z.string().describe(
    "If a value is provided and is different from the previous value, the extension handler will be forced to update even if the extension configuration has not changed.",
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
  "provisionAfterExtensions": z.array(z.string()).describe(
    "Collection of extension names after which this extension needs to be provisioned.",
  ).nullish(),
  "suppressFailures": z.boolean().describe(
    "Indicates whether failures stemming from the extension will be suppressed (Operational failures such as not connecting to the VM will not be suppressed regardless of this value). The default is false.",
  ).nullish(),
  "protectedSettingsFromKeyVault": KeyVaultSecretReference.describe(
    "The extensions protected settings that are passed by reference, and consumed from key vault",
  ).nullish(),
});

const VirtualMachineScaleSetExtension = z.looseObject({
  "id": z.string().describe("Resource Id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "properties": VirtualMachineScaleSetExtensionProperties.describe(
    "Describes the properties of a Virtual Machine Scale Set Extension.",
  ).nullish(),
  "vmssExtensionName": z.string().describe(
    "The name of the VM scale set extension.",
  ).nullish(),
});

const VirtualMachineScaleSetExtensionProfile = z.looseObject({
  "extensions": z.array(VirtualMachineScaleSetExtension).describe(
    "The virtual machine scale set child extension resources.",
  ).nullish(),
  "extensionsTimeBudget": z.string().describe(
    "Specifies the time alloted for all extensions to start. The time duration should be between 15 minutes and 120 minutes (inclusive) and should be specified in ISO 8601 format. The default value is 90 minutes (PT1H30M). Minimum api-version: 2020-06-01.",
  ).nullish(),
});

const BillingProfile = z.looseObject({
  "maxPrice": z.number().describe(
    "Specifies the maximum price you are willing to pay for a Azure Spot VM/VMSS. This price is in US Dollars. <br><br> This price will be compared with the current Azure Spot price for the VM size. Also, the prices are compared at the time of create/update of Azure Spot VM/VMSS and the operation will only succeed if  the maxPrice is greater than the current Azure Spot price. <br><br> The maxPrice will also be used for evicting a Azure Spot VM/VMSS if the current Azure Spot price goes beyond the maxPrice after creation of VM/VMSS. <br><br> Possible values are: <br><br> - Any decimal value greater than zero. Example: 0.01538 <br><br> -1 – indicates default price to be up-to on-demand. <br><br> You can set the maxPrice to -1 to indicate that the Azure Spot VM/VMSS should not be evicted for price reasons. Also, the default max price is -1 if it is not provided by you. <br><br>Minimum api-version: 2019-03-01.",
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

const VMSizeProperties = z.looseObject({
  "vCPUsAvailable": z.number().int().describe(
    "Specifies the number of vCPUs available for the VM. When this property is not specified in the request body the default behavior is to set it to the value of vCPUs available for that VM size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list).",
  ).nullish(),
  "vCPUsPerCore": z.number().int().describe(
    "Specifies the vCPU to physical core ratio. When this property is not specified in the request body the default behavior is set to the value of vCPUsPerCore for the VM Size exposed in api response of [List all available virtual machine sizes in a region](https://docs.microsoft.com/en-us/rest/api/compute/resource-skus/list). **Setting this property to 1 also means that hyper-threading is disabled.**",
  ).nullish(),
});

const VirtualMachineScaleSetHardwareProfile = z.looseObject({
  "vmSizeProperties": VMSizeProperties.describe(
    "Specifies the properties for customizing the size of the virtual machine. Minimum api-version: 2021-11-01. Please follow the instructions in [VM Customization](https://aka.ms/vmcustomization) for more details.",
  ).nullish(),
  "processorMode": z.string().describe(
    "Specifies the processor mode for the virtual machine scale set. Optional; if omitted, the platform default applies (currently Deterministic). This property can be updated on a running VMSS without deallocation or reboot. Minimum api-version: 2026-04-01.",
  ).nullish(),
});

const ServiceArtifactReference = z.looseObject({
  "id": z.string().describe(
    "The service artifact reference id in the form of /subscriptions/{subscriptionId}/resourceGroups/{resourceGroup}/providers/Microsoft.Compute/galleries/{galleryName}/serviceArtifacts/{serviceArtifactName}/vmArtifactsProfiles/{vmArtifactsProfilesName}",
  ).nullish(),
});

const SecurityPostureReference = z.looseObject({
  "id": z.string().describe(
    "The security posture reference id in the form of /CommunityGalleries/{communityGalleryName}/securityPostures/{securityPostureName}/versions/{major.minor.patch}|latest",
  ).nullish(),
  "excludeExtensions": z.array(z.string()).describe(
    "The list of virtual machine extension names to exclude when applying the security posture.",
  ).nullish(),
  "isOverridable": z.boolean().describe(
    "Whether the security posture can be overridden by the user.",
  ).nullish(),
});

const VirtualMachineScaleSetVMProfile = z.looseObject({
  "osProfile": VirtualMachineScaleSetOSProfile.describe(
    "Specifies the operating system settings for the virtual machines in the scale set.",
  ).nullish(),
  "storageProfile": VirtualMachineScaleSetStorageProfile.describe(
    "Specifies the storage settings for the virtual machine disks.",
  ).nullish(),
  "networkProfile": VirtualMachineScaleSetNetworkProfile.describe(
    "Specifies properties of the network interfaces of the virtual machines in the scale set.",
  ).nullish(),
  "securityProfile": SecurityProfile.describe(
    "Specifies the Security related profile settings for the virtual machines in the scale set.",
  ).nullish(),
  "diagnosticsProfile": DiagnosticsProfile.describe(
    "Specifies the boot diagnostic settings state. Minimum api-version: 2015-06-15.",
  ).nullish(),
  "extensionProfile": VirtualMachineScaleSetExtensionProfile.describe(
    "Specifies a collection of settings for extensions installed on virtual machines in the scale set.",
  ).nullish(),
  "licenseType": z.string().describe(
    "Specifies that the image or disk that is being used was licensed on-premises. <br><br> Possible values for Windows Server operating system are: <br><br> Windows_Client <br><br> Windows_Server <br><br> Possible values for Linux Server operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS (for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) <br><br> [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) <br><br> Minimum api-version: 2015-06-15",
  ).nullish(),
  "priority": z.string().describe(
    "Specifies the priority for the virtual machines in the scale set. Minimum api-version: 2017-10-30-preview.",
  ).nullish(),
  "evictionPolicy": z.string().describe(
    "Specifies the eviction policy for the Azure Spot virtual machine and Azure Spot scale set. For Azure Spot virtual machines, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2019-03-01. For Azure Spot scale sets, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2017-10-30-preview.",
  ).nullish(),
  "billingProfile": BillingProfile.describe(
    "Specifies the billing related details of a Azure Spot VMSS. Minimum api-version: 2019-03-01.",
  ).nullish(),
  "scheduledEventsProfile": ScheduledEventsProfile.describe(
    "Specifies Scheduled Event related configurations.",
  ).nullish(),
  "userData": z.string().describe(
    "UserData for the virtual machines in the scale set, which must be base-64 encoded. Customer should not pass any secrets in here. Minimum api-version: 2021-03-01.",
  ).nullish(),
  "capacityReservation": CapacityReservationProfile.describe(
    "Specifies the capacity reservation related details of a scale set. Minimum api-version: 2021-04-01.",
  ).nullish(),
  "interconnectBlockProfile": InterconnectBlockProfile.describe(
    "Specifies the Interconnect Block related details of a Scale Set. Minimum api-version: 2026-03-01.",
  ).nullish(),
  "applicationProfile": ApplicationProfile.describe(
    "Specifies the gallery applications that should be made available to the VM/VMSS",
  ).nullish(),
  "hardwareProfile": VirtualMachineScaleSetHardwareProfile.describe(
    "Specifies the hardware profile related details of a scale set. Minimum api-version: 2021-11-01.",
  ).nullish(),
  "serviceArtifactReference": ServiceArtifactReference.describe(
    "Specifies the service artifact reference id used to set same image version for all virtual machines in the scale set when using 'latest' image version. Minimum api-version: 2022-11-01",
  ).nullish(),
  "securityPostureReference": SecurityPostureReference.describe(
    "Specifies the security posture to be used in the scale set. Minimum api-version: 2023-03-01",
  ).nullish(),
  "timeCreated": z.string().describe(
    "Specifies the time in which this VM profile for the Virtual Machine Scale Set was created. This value will be added to VMSS Flex VM tags when creating/updating the VMSS VM Profile. Minimum API version for this property is 2023-09-01.",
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

const ScaleInPolicy = z.looseObject({
  "rules": z.array(z.string()).describe(
    "The rules to be followed when scaling-in a virtual machine scale set. <br><br> Possible values are: <br><br> **Default** When a virtual machine scale set is scaled in, the scale set will first be balanced across zones if it is a zonal scale set. Then, it will be balanced across Fault Domains as far as possible. Within each Fault Domain, the virtual machines chosen for removal will be the newest ones that are not protected from scale-in. <br><br> **OldestVM** When a virtual machine scale set is being scaled-in, the oldest virtual machines that are not protected from scale-in will be chosen for removal. For zonal virtual machine scale sets, the scale set will first be balanced across zones. Within each zone, the oldest virtual machines that are not protected will be chosen for removal. <br><br> **NewestVM** When a virtual machine scale set is being scaled-in, the newest virtual machines that are not protected from scale-in will be chosen for removal. For zonal virtual machine scale sets, the scale set will first be balanced across zones. Within each zone, the newest virtual machines that are not protected will be chosen for removal. <br><br>",
  ).nullish(),
  "forceDeletion": z.boolean().describe(
    "This property allows you to specify if virtual machines chosen for removal have to be force deleted when a virtual machine scale set is being scaled-in.(Feature in Preview)",
  ).nullish(),
  "prioritizeUnhealthyVMs": z.boolean().describe(
    "This property allows you to prioritize the deletion of unhealthy and inactive VMs when a virtual machine scale set is being scaled-in.(Feature in Preview)",
  ).nullish(),
});

const SpotRestorePolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Enables the Spot-Try-Restore feature where evicted VMSS SPOT instances will be tried to be restored opportunistically based on capacity availability and pricing constraints",
  ).nullish(),
  "restoreTimeout": z.string().describe(
    "Timeout value expressed as an ISO 8601 time duration after which the platform will not try to restore the VMSS SPOT instances",
  ).nullish(),
});

const PriorityMixPolicy = z.looseObject({
  "baseRegularPriorityCount": z.number().int().describe(
    "The base number of regular priority VMs that will be created in this scale set as it scales out.",
  ).nullish(),
  "regularPriorityPercentageAboveBase": z.number().int().describe(
    "The percentage of VM instances, after the base regular priority count has been reached, that are expected to use regular priority.",
  ).nullish(),
});

const ResilientVMCreationPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether resilient VM creation should be enabled on the virtual machine scale set. The default value is false.",
  ).nullish(),
});

const ResilientVMDeletionPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether resilient VM deletion should be enabled on the virtual machine scale set. The default value is false.",
  ).nullish(),
});

const AutomaticZoneRebalancingPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether Automatic AZ Balancing should be enabled on the virtual machine scale set. The default value is false.",
  ).nullish(),
  "rebalanceStrategy": z.string().describe(
    "Type of rebalance strategy that will be used for rebalancing virtual machines in the scale set across availability zones. Default and only supported value for now is Recreate.",
  ).nullish(),
  "rebalanceBehavior": z.string().describe(
    "Type of rebalance behavior that will be used for recreating virtual machines in the scale set across availability zones. Default and only supported value for now is CreateBeforeDelete.",
  ).nullish(),
});

const MaxInstancePercentPerZonePolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether maxInstancePercentPerZonePolicy should be enabled on the virtual machine scale set.",
  ).nullish(),
  "value": z.number().int().describe(
    "Limit on the number of instances in each zone as a percentage of the total capacity of the virtual machine scale set.",
  ).nullish(),
});

const ZoneAllocationPolicy = z.looseObject({
  "maxZoneCount": z.number().int().describe(
    "The maximum number of availability zones to use if the ZonePlacementPolicy is 'Auto'. If not specified, all availability zones will be used.",
  ).nullish(),
  "maxInstancePercentPerZonePolicy": MaxInstancePercentPerZonePolicy.describe(
    "The configuration parameters used to limit the number of virtual machines per availability zone in the virtual machine scale set.",
  ).nullish(),
});

const RestartRecoveryPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether restart recovery should be enabled. The default value is false.",
  ).nullish(),
});

const StartRecoveryPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether start recovery should be enabled. The default value is false.",
  ).nullish(),
});

const ReimageRecoveryPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether reimage recovery should be enabled. The default value is false.",
  ).nullish(),
});

const OperationRecoverySettings = z.looseObject({
  "restartRecoveryPolicy": RestartRecoveryPolicy.describe(
    "The configuration parameters used for restart recovery policy.",
  ).nullish(),
  "startRecoveryPolicy": StartRecoveryPolicy.describe(
    "The configuration parameters used for start recovery policy.",
  ).nullish(),
  "reimageRecoveryPolicy": ReimageRecoveryPolicy.describe(
    "The configuration parameters used for reimage recovery policy.",
  ).nullish(),
});

const ResiliencyPolicy = z.looseObject({
  "resilientVMCreationPolicy": ResilientVMCreationPolicy.describe(
    "The configuration parameters used while performing resilient VM creation.",
  ).nullish(),
  "resilientVMDeletionPolicy": ResilientVMDeletionPolicy.describe(
    "The configuration parameters used while performing resilient VM deletion.",
  ).nullish(),
  "automaticZoneRebalancingPolicy": AutomaticZoneRebalancingPolicy.describe(
    "The configuration parameters used while performing automatic AZ balancing.",
  ).nullish(),
  "zoneAllocationPolicy": ZoneAllocationPolicy.describe(
    "The configuration parameters used while performing zone allocation.",
  ).nullish(),
  "operationRecoverySettings": OperationRecoverySettings.describe(
    "The configuration parameters used for operation recovery settings.",
  ).nullish(),
});

const SkuProfileVMSize = z.looseObject({
  "name": z.string().describe("Specifies the name of the VM Size.").nullish(),
  "rank": z.number().int().describe(
    "Specifies the rank (a.k.a priority) associated with the VM Size.",
  ).nullish(),
});

const AutomaticSkuMigrationPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "Specifies whether automatic SKU migration should be enabled on the virtual machine scale set. The default value is false.",
  ).nullish(),
});

const SkuProfile = z.looseObject({
  "vmSizes": z.array(SkuProfileVMSize).describe(
    "Specifies the VM sizes for the virtual machine scale set.",
  ).nullish(),
  "allocationStrategy": z.string().describe(
    "Specifies the allocation strategy for the virtual machine scale set based on which the VMs will be allocated.",
  ).nullish(),
  "automaticSkuMigrationPolicy": AutomaticSkuMigrationPolicy.describe(
    "Specifies the policy that controls whether the platform may automatically migrate scale set instances to a different VM size from the SKU profile depending on platform demands. When omitted, automatic SKU migration is disabled.",
  ).nullish(),
});

const LifecycleHook = z.looseObject({
  "type": z.string().describe("Specifies the type of the lifecycle hook.")
    .nullish(),
  "waitDuration": z.string().describe(
    "Specifies the time duration a virtual machine scale set lifecycle hook event sent to the customer waits for a response from the customer. It should be in ISO 8601 format.",
  ).nullish(),
  "defaultAction": z.string().describe(
    "Specifies the action that will be applied to a target resource in the virtual machine scale set lifecycle hook event if the platform does not receive a response from the customer for the target resource before waitUntil.",
  ).nullish(),
});

const LifecycleHooksProfile = z.looseObject({
  "lifecycleHooks": z.array(LifecycleHook).describe(
    "Specifies the lifecycle hooks configured for the virtual machine scale set.",
  ).nullish(),
});

const ExternalHealthPolicy = z.looseObject({
  "enabled": z.boolean().describe(
    "If true, external health is enabled for this scale set. Cannot be set to true on instances where another health monitoring source is active (ApplicationHealth extension or SLB). Defaults to false.",
  ).nullish(),
  "expiryDuration": z.string().describe(
    'Defines how long the health status set by External Health API will last on the VM. If a signal is not received/updated within this time, the VM Health will be marked as "unknown". Uses the ISO 8601 format. Minimum: 5 minutes (PT5M), Maximum: 3 hours (PT3H).',
  ).nullish(),
  "gracePeriod": z.string().describe(
    "Grace period for newly created VMs or when the External Health policy is first applied on VMSS. Uses the ISO 8601 format. Minimum: 5 minutes (PT5M), Maximum: 4 hours (PT4H).",
  ).nullish(),
});

const VirtualMachineScaleSetProperties = z.looseObject({
  "upgradePolicy": UpgradePolicy.describe("The upgrade policy.").nullish(),
  "scheduledEventsPolicy": ScheduledEventsPolicy.describe(
    "The ScheduledEventsPolicy.",
  ).nullish(),
  "automaticRepairsPolicy": AutomaticRepairsPolicy.describe(
    "Policy for automatic repairs.",
  ).nullish(),
  "virtualMachineProfile": VirtualMachineScaleSetVMProfile.describe(
    "The virtual machine profile.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "overprovision": z.boolean().describe(
    "Specifies whether the Virtual Machine Scale Set should be overprovisioned.",
  ).nullish(),
  "doNotRunExtensionsOnOverprovisionedVMs": z.boolean().describe(
    "When Overprovision is enabled, extensions are launched only on the requested number of VMs which are finally kept. This property will hence ensure that the extensions do not run on the extra overprovisioned VMs.",
  ).nullish(),
  "uniqueId": z.string().describe(
    "Specifies the ID which uniquely identifies a Virtual Machine Scale Set.",
  ).nullish(),
  "singlePlacementGroup": z.boolean().describe(
    "When true this limits the scale set to a single placement group, of max size 100 virtual machines. NOTE: If singlePlacementGroup is true, it may be modified to false. However, if singlePlacementGroup is false, it may not be modified to true.",
  ).nullish(),
  "zoneBalance": z.boolean().describe(
    "Whether to force strictly even Virtual Machine distribution cross x-zones in case there is zone outage. zoneBalance property can only be set if the zones property of the scale set contains more than one zone. If there are no zones or only one zone specified, then zoneBalance property should not be set.",
  ).nullish(),
  "platformFaultDomainCount": z.number().int().describe(
    "Fault Domain count for each placement group.",
  ).nullish(),
  "proximityPlacementGroup": SubResource.describe(
    "Specifies information about the proximity placement group that the virtual machine scale set should be assigned to. Minimum api-version: 2018-04-01.",
  ).nullish(),
  "hostGroup": SubResource.describe(
    "Specifies information about the dedicated host group that the virtual machine scale set resides in. Minimum api-version: 2020-06-01.",
  ).nullish(),
  "additionalCapabilities": AdditionalCapabilities.describe(
    "Specifies additional capabilities enabled or disabled on the Virtual Machines in the Virtual Machine Scale Set. For instance: whether the Virtual Machines have the capability to support attaching managed data disks with UltraSSD_LRS storage account type.",
  ).nullish(),
  "scaleInPolicy": ScaleInPolicy.describe(
    "Specifies the policies applied when scaling in Virtual Machines in the Virtual Machine Scale Set.",
  ).nullish(),
  "orchestrationMode": z.string().describe(
    "Specifies the orchestration mode for the virtual machine scale set.",
  ).nullish(),
  "spotRestorePolicy": SpotRestorePolicy.describe(
    "Specifies the Spot Restore properties for the virtual machine scale set.",
  ).nullish(),
  "priorityMixPolicy": PriorityMixPolicy.describe(
    "Specifies the desired targets for mixing Spot and Regular priority VMs within the same VMSS Flex instance.",
  ).nullish(),
  "timeCreated": z.string().describe(
    "Specifies the time at which the Virtual Machine Scale Set resource was created. Minimum api-version: 2021-11-01.",
  ).nullish(),
  "constrainedMaximumCapacity": z.boolean().describe(
    "Optional property which must either be set to True or omitted.",
  ).nullish(),
  "resiliencyPolicy": ResiliencyPolicy.describe("Policy for Resiliency")
    .nullish(),
  "zonalPlatformFaultDomainAlignMode": z.string().describe(
    "Specifies the align mode between Virtual Machine Scale Set compute and storage Fault Domain count.",
  ).nullish(),
  "skuProfile": SkuProfile.describe(
    "Specifies the sku profile for the virtual machine scale set.",
  ).nullish(),
  "highSpeedInterconnectPlacement": z.string().describe(
    "Specifies the high speed interconnect placement for the virtual machine scale set.",
  ).nullish(),
  "lifecycleHooksProfile": LifecycleHooksProfile.describe(
    "Specifies the lifecycle hooks profile for the virtual machine scale set.",
  ).nullish(),
  "externalHealthPolicy": ExternalHealthPolicy.describe(
    "Specifies the external health policy for the virtual machine scale set.",
  ).nullish(),
});

const UserAssignedIdentitiesValue = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of user assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client id of user assigned identity.")
    .nullish(),
});

const VirtualMachineScaleSetIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal id of virtual machine scale set identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant id associated with the virtual machine scale set. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of identity used for the virtual machine scale set. The type 'SystemAssigned, UserAssigned' includes both an implicitly created identity and a set of user assigned identities. The type 'None' will remove any identities from the virtual machine scale set.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentitiesValue.nullable(),
  ).describe(
    "The list of user identities associated with the virtual machine scale set. The user identity dictionary key references will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}'.",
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

const VirtualMachineScaleSet = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the VM scale set.").nullish(),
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
  "sku": Sku.describe("The virtual machine scale set sku.").nullish(),
  "plan": Plan.describe(
    "Specifies information about the marketplace image used to create the virtual machine. This element is only used for marketplace images. Before you can use a marketplace image from an API, you must enable the image for programmatic use.  In the Azure portal, find the marketplace image that you want to use and then click **Want to deploy programmatically, Get Started ->**. Enter any required information and then click **Save**.",
  ).nullish(),
  "properties": VirtualMachineScaleSetProperties.describe(
    "Describes the properties of a Virtual Machine Scale Set.",
  ).nullish(),
  "identity": VirtualMachineScaleSetIdentity.describe(
    "The identity of the virtual machine scale set, if configured.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the Virtual Machine Scale Set.",
  ).nullish(),
  "etag": z.string().describe(
    "Etag is property returned in Create/Update/Get response of the VMSS, so that customer can supply it in the header to ensure optimistic updates",
  ).nullish(),
  "placement": Placement.describe(
    "Placement section specifies the user-defined constraints for virtual machine scale set hardware placement. Minimum api-version: 2025-04-01.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "sku": SkuCreate.nullish(),
  "plan": PlanCreate.nullish(),
  "properties": VirtualMachineScaleSetPropertiesCreate.nullish(),
  "identity": VirtualMachineScaleSetIdentityCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "placement": PlacementCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuUpdate.nullish(),
  "plan": PlanUpdate.nullish(),
  "properties": VirtualMachineScaleSetUpdatePropertiesUpdate.nullish(),
  "identity": VirtualMachineScaleSetIdentityUpdate.nullish(),
  "zones": z.array(z.string()).nullish(),
  "placement": PlacementUpdate.nullish(),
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
    "Name of the virtual-machine-scale-set (path parameter vmScaleSetName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "sku": SkuInput.describe("The virtual machine scale set sku.").nullish(),
  "plan": PlanInput.describe(
    "Specifies information about the marketplace image used to create the virtual machine. This element is only used for marketplace images. Before you can use a marketplace image from an API, you must enable the image for programmatic use.  In the Azure portal, find the marketplace image that you want to use and then click **Want to deploy programmatically, Get Started ->**. Enter any required information and then click **Save**.",
  ).nullish(),
  "properties": z.object({
    "upgradePolicy": UpgradePolicyInput.describe("The upgrade policy.")
      .nullish(),
    "scheduledEventsPolicy": ScheduledEventsPolicyInput.describe(
      "The ScheduledEventsPolicy.",
    ).nullish(),
    "automaticRepairsPolicy": AutomaticRepairsPolicyInput.describe(
      "Policy for automatic repairs.",
    ).nullish(),
    "virtualMachineProfile": z.object({
      "osProfile": z.object({
        "computerNamePrefix": z.string().describe(
          "Specifies the computer name prefix for all of the virtual machines in the scale set. Computer name prefixes must be 1 to 15 characters long.",
        ).nullish(),
        "adminUsername": z.string().describe(
          'Specifies the name of the administrator account. <br><br> **Windows-only restriction:** Cannot end in "." <br><br> **Disallowed values:** "administrator", "admin", "user", "user1", "test", "user2", "test1", "user3", "admin1", "1", "123", "a", "actuser", "adm", "admin2", "aspnet", "backup", "console", "david", "guest", "john", "owner", "root", "server", "sql", "support", "support_388945a0", "sys", "test2", "test3", "user4", "user5". <br><br> **Minimum-length (Linux):** 1  character <br><br> **Max-length (Linux):** 64 characters <br><br> **Max-length (Windows):** 20 characters',
        ).nullish(),
        "adminPassword": z.string().meta({ sensitive: true }).describe(
          'Specifies the password of the administrator account. <br><br> **Minimum-length (Windows):** 8 characters <br><br> **Minimum-length (Linux):** 6 characters <br><br> **Max-length (Windows):** 123 characters <br><br> **Max-length (Linux):** 72 characters <br><br> **Complexity requirements:** 3 out of 4 conditions below need to be fulfilled <br> Has lower characters <br>Has upper characters <br> Has a digit <br> Has a special character (Regex match [\\W_]) <br><br> **Disallowed values:** "abc@123", "P@$$w0rd", "P@ssw0rd", "P@ssword123", "Pa$$word", "pass@word1", "Password!", "Password1", "Password22", "iloveyou!" <br><br> For resetting the password, see [How to reset the Remote Desktop service or its login password in a Windows VM](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/reset-rdp) <br><br> For resetting root password, see [Manage users, SSH, and check or repair disks on Azure Linux VMs using the VMAccess Extension](https://docs.microsoft.com/troubleshoot/azure/virtual-machines/troubleshoot-ssh-connection)',
        ).nullish(),
        "customData": z.string().describe(
          "Specifies a base-64 encoded string of custom data. The base-64 encoded string is decoded to a binary array that is saved as a file on the Virtual Machine. The maximum length of the binary array is 65535 bytes. For using cloud-init for your VM, see [Using cloud-init to customize a Linux VM during creation](https://docs.microsoft.com/azure/virtual-machines/linux/using-cloud-init)",
        ).nullish(),
        "windowsConfiguration": WindowsConfigurationInput.describe(
          "Specifies Windows operating system settings on the virtual machine.",
        ).nullish(),
        "linuxConfiguration": LinuxConfigurationInput.describe(
          "Specifies the Linux operating system settings on the virtual machine. For a list of supported Linux distributions, see [Linux on Azure-Endorsed Distributions](https://docs.microsoft.com/azure/virtual-machines/linux/endorsed-distros).",
        ).nullish(),
        "secrets": z.array(VaultSecretGroupInput).describe(
          "Specifies set of certificates that should be installed onto the virtual machines in the scale set. To install certificates on a virtual machine it is recommended to use the [Azure Key Vault virtual machine extension for Linux](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-linux) or the [Azure Key Vault virtual machine extension for Windows](https://docs.microsoft.com/azure/virtual-machines/extensions/key-vault-windows).",
        ).nullish(),
        "allowExtensionOperations": z.boolean().describe(
          "Specifies whether extension operations should be allowed on the virtual machine scale set. This may only be set to False when no extensions are present on the virtual machine scale set.",
        ).nullish(),
        "requireGuestProvisionSignal": z.boolean().describe(
          "Optional property which must either be set to True or omitted.",
        ).nullish(),
      }).describe(
        "Specifies the operating system settings for the virtual machines in the scale set.",
      ).nullish(),
      "storageProfile": z.object({
        "imageReference": ImageReferenceInput.describe(
          "Specifies information about the image to use. You can specify information about platform images, marketplace images, or virtual machine images. This element is required when you want to use a platform image, marketplace image, or virtual machine image, but is not used in other creation operations.",
        ).nullish(),
        "osDisk": z.object({
          "name": z.string().describe("The disk name.").nullish(),
          "caching": z.enum(["None", "ReadOnly", "ReadWrite"]).describe(
            "Specifies the caching requirements. Possible values are: **None,** **ReadOnly,** **ReadWrite.** The default values are: **None for Standard storage. ReadOnly for Premium storage.**",
          ).nullish(),
          "writeAcceleratorEnabled": z.boolean().describe(
            "Specifies whether writeAccelerator should be enabled or disabled on the disk.",
          ).nullish(),
          "createOption": z.string().describe(
            "Specifies how the virtual machines in the scale set should be created. The only allowed value is: **FromImage.** This value is used when you are using an image to create the virtual machine. If you are using a platform image, you also use the imageReference element described above. If you are using a marketplace image, you  also use the plan element previously described. Known values: FromImage, Empty, Attach, Copy, Restore.",
          ).nullish(),
          "diffDiskSettings": DiffDiskSettingsInput.describe(
            "Specifies the ephemeral disk Settings for the operating system disk used by the virtual machine scale set.",
          ).nullish(),
          "diskSizeGB": z.number().int().describe(
            "Specifies the size of an empty data disk in gigabytes. This element can be used to overwrite the size of the disk in a virtual machine image. The property 'diskSizeGB' is the number of bytes x 1024^3 for the disk and the value cannot be larger than 1023.",
          ).nullish(),
          "storageFaultDomainAlignment": z.string().describe(
            "Specifies the storage fault domain alignment type for the disk. Known values: Aligned, BestEffortAligned.",
          ).nullish(),
          "osType": z.enum(["Windows", "Linux"]).describe(
            "This property allows you to specify the type of the OS that is included in the disk if creating a VM from user-image or a specialized VHD. Possible values are: **Windows,** **Linux.**",
          ).nullish(),
          "image": VirtualHardDiskInput.describe(
            "Specifies information about the unmanaged user image to base the scale set on.",
          ).nullish(),
          "vhdContainers": z.array(z.string()).describe(
            "Specifies the container urls that are used to store operating system disks for the scale set.",
          ).nullish(),
          "managedDisk": VirtualMachineScaleSetManagedDiskParametersInput
            .describe("The managed disk parameters.").nullish(),
          "deleteOption": z.string().describe(
            "Specifies whether OS Disk should be deleted or detached upon VMSS Flex deletion (This feature is available for VMSS with Flexible OrchestrationMode only). <br><br> Possible values: <br><br> **Delete** If this value is used, the OS disk is deleted when VMSS Flex VM is deleted.<br><br> **Detach** If this value is used, the OS disk is retained after VMSS Flex VM is deleted. <br><br> The default value is set to **Delete**. For an Ephemeral OS Disk, the default value is set to **Delete**. User cannot change the delete option for Ephemeral OS Disk. Known values: Delete, Detach.",
          ).nullish(),
        }).describe(
          "Specifies information about the operating system disk used by the virtual machines in the scale set. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
        ).nullish(),
        "dataDisks": z.array(VirtualMachineScaleSetDataDiskInput).describe(
          "Specifies the parameters that are used to add data disks to the virtual machines in the scale set. For more information about disks, see [About disks and VHDs for Azure virtual machines](https://docs.microsoft.com/azure/virtual-machines/managed-disks-overview).",
        ).nullish(),
        "diskControllerType": z.string().describe(
          "Specifies the disk controller type configured for the virtual machines in the scale set. Minimum api-version: 2022-08-01 Known values: SCSI, NVMe.",
        ).nullish(),
        "diskApiVersion": z.string().describe(
          'Specifies the Disk API version used when applying additionalDiskProperties to managed disks. The value must be in the format YYYY-MM-DD (e.g., "2026-03-02"). Known values: 2025-01-02, 2026-03-02.',
        ).nullish(),
      }).describe(
        "Specifies the storage settings for the virtual machine disks.",
      ).nullish(),
      "networkProfile": z.object({
        "healthProbe": ApiEntityReferenceInput.describe(
          "A reference to a load balancer probe used to determine the health of an instance in the virtual machine scale set. The reference will be in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/loadBalancers/{loadBalancerName}/probes/{probeName}'.",
        ).nullish(),
        "networkInterfaceConfigurations": z.union([
          z.array(VirtualMachineScaleSetNetworkConfigurationInput),
          z.array(VirtualMachineScaleSetUpdateNetworkConfigurationInput),
        ]).describe("The list of network configurations.").nullish(),
        "networkApiVersion": z.string().describe(
          "specifies the Microsoft.Network API version used when creating networking resources in the Network Interface Configurations for Virtual Machine Scale Set with orchestration mode 'Flexible' Known values: 2020-11-01, 2022-11-01.",
        ).nullish(),
        "interconnectGroupProfile": InterconnectGroupProfileInput.describe(
          "Specifies the interconnect group profile to associate with the scale set. Minimum api-version: 2026-03-01.",
        ).nullish(),
      }).describe(
        "Specifies properties of the network interfaces of the virtual machines in the scale set.",
      ).nullish(),
      "securityProfile": SecurityProfileInput.describe(
        "Specifies the Security related profile settings for the virtual machines in the scale set.",
      ).nullish(),
      "diagnosticsProfile": DiagnosticsProfileInput.describe(
        "Specifies the boot diagnostic settings state. Minimum api-version: 2015-06-15.",
      ).nullish(),
      "extensionProfile": VirtualMachineScaleSetExtensionProfileInput.describe(
        "Specifies a collection of settings for extensions installed on virtual machines in the scale set.",
      ).nullish(),
      "licenseType": z.string().describe(
        "Specifies that the image or disk that is being used was licensed on-premises. <br><br> Possible values for Windows Server operating system are: <br><br> Windows_Client <br><br> Windows_Server <br><br> Possible values for Linux Server operating system are: <br><br> RHEL_BYOS (for RHEL) <br><br> SLES_BYOS (for SUSE) <br><br> For more information, see [Azure Hybrid Use Benefit for Windows Server](https://docs.microsoft.com/azure/virtual-machines/windows/hybrid-use-benefit-licensing) <br><br> [Azure Hybrid Use Benefit for Linux Server](https://docs.microsoft.com/azure/virtual-machines/linux/azure-hybrid-benefit-linux) <br><br> Minimum api-version: 2015-06-15",
      ).nullish(),
      "priority": z.string().describe(
        "Specifies the priority for the virtual machines in the scale set. Minimum api-version: 2017-10-30-preview. Known values: Regular, Low, Spot, SpotPlus.",
      ).nullish(),
      "evictionPolicy": z.string().describe(
        "Specifies the eviction policy for the Azure Spot virtual machine and Azure Spot scale set. For Azure Spot virtual machines, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2019-03-01. For Azure Spot scale sets, both 'Deallocate' and 'Delete' are supported and the minimum api-version is 2017-10-30-preview. Known values: Deallocate, Delete.",
      ).nullish(),
      "billingProfile": BillingProfileInput.describe(
        "Specifies the billing related details of a Azure Spot VMSS. Minimum api-version: 2019-03-01.",
      ).nullish(),
      "scheduledEventsProfile": ScheduledEventsProfileInput.describe(
        "Specifies Scheduled Event related configurations.",
      ).nullish(),
      "userData": z.string().describe(
        "UserData for the virtual machines in the scale set, which must be base-64 encoded. Customer should not pass any secrets in here. Minimum api-version: 2021-03-01.",
      ).nullish(),
      "capacityReservation": CapacityReservationProfileInput.describe(
        "Specifies the capacity reservation related details of a scale set. Minimum api-version: 2021-04-01.",
      ).nullish(),
      "interconnectBlockProfile": InterconnectBlockProfileInput.describe(
        "Specifies the Interconnect Block related details of a Scale Set. Minimum api-version: 2026-03-01.",
      ).nullish(),
      "applicationProfile": ApplicationProfileInput.describe(
        "Specifies the gallery applications that should be made available to the VM/VMSS",
      ).nullish(),
      "hardwareProfile": VirtualMachineScaleSetHardwareProfileInput.describe(
        "Specifies the hardware profile related details of a scale set. Minimum api-version: 2021-11-01.",
      ).nullish(),
      "serviceArtifactReference": ServiceArtifactReferenceInput.describe(
        "Specifies the service artifact reference id used to set same image version for all virtual machines in the scale set when using 'latest' image version. Minimum api-version: 2022-11-01",
      ).nullish(),
      "securityPostureReference": z.object({
        "id": z.string().describe(
          "The security posture reference id in the form of /CommunityGalleries/{communityGalleryName}/securityPostures/{securityPostureName}/versions/{major.minor.patch}|latest",
        ).nullish(),
        "excludeExtensions": z.array(z.string()).describe(
          "The list of virtual machine extension names to exclude when applying the security posture.",
        ).nullish(),
        "isOverridable": z.boolean().describe(
          "Whether the security posture can be overridden by the user.",
        ).nullish(),
      }).describe(
        "Specifies the security posture to be used in the scale set. Minimum api-version: 2023-03-01",
      ).nullish(),
    }).describe("The virtual machine profile.").nullish(),
    "overprovision": z.boolean().describe(
      "Specifies whether the Virtual Machine Scale Set should be overprovisioned.",
    ).nullish(),
    "doNotRunExtensionsOnOverprovisionedVMs": z.boolean().describe(
      "When Overprovision is enabled, extensions are launched only on the requested number of VMs which are finally kept. This property will hence ensure that the extensions do not run on the extra overprovisioned VMs.",
    ).nullish(),
    "singlePlacementGroup": z.boolean().describe(
      "When true this limits the scale set to a single placement group, of max size 100 virtual machines. NOTE: If singlePlacementGroup is true, it may be modified to false. However, if singlePlacementGroup is false, it may not be modified to true.",
    ).nullish(),
    "zoneBalance": z.boolean().describe(
      "Whether to force strictly even Virtual Machine distribution cross x-zones in case there is zone outage. zoneBalance property can only be set if the zones property of the scale set contains more than one zone. If there are no zones or only one zone specified, then zoneBalance property should not be set.",
    ).nullish(),
    "platformFaultDomainCount": z.number().int().describe(
      "Fault Domain count for each placement group.",
    ).nullish(),
    "proximityPlacementGroup": SubResourceInput.describe(
      "Specifies information about the proximity placement group that the virtual machine scale set should be assigned to. Minimum api-version: 2018-04-01.",
    ).nullish(),
    "hostGroup": SubResourceInput.describe(
      "Specifies information about the dedicated host group that the virtual machine scale set resides in. Minimum api-version: 2020-06-01.",
    ).nullish(),
    "additionalCapabilities": AdditionalCapabilitiesInput.describe(
      "Specifies additional capabilities enabled or disabled on the Virtual Machines in the Virtual Machine Scale Set. For instance: whether the Virtual Machines have the capability to support attaching managed data disks with UltraSSD_LRS storage account type.",
    ).nullish(),
    "scaleInPolicy": ScaleInPolicyInput.describe(
      "Specifies the policies applied when scaling in Virtual Machines in the Virtual Machine Scale Set.",
    ).nullish(),
    "orchestrationMode": z.string().describe(
      "Specifies the orchestration mode for the virtual machine scale set. Known values: Uniform, Flexible.",
    ).nullish(),
    "spotRestorePolicy": SpotRestorePolicyInput.describe(
      "Specifies the Spot Restore properties for the virtual machine scale set.",
    ).nullish(),
    "priorityMixPolicy": PriorityMixPolicyInput.describe(
      "Specifies the desired targets for mixing Spot and Regular priority VMs within the same VMSS Flex instance.",
    ).nullish(),
    "constrainedMaximumCapacity": z.boolean().describe(
      "Optional property which must either be set to True or omitted.",
    ).nullish(),
    "resiliencyPolicy": ResiliencyPolicyInput.describe("Policy for Resiliency")
      .nullish(),
    "zonalPlatformFaultDomainAlignMode": z.string().describe(
      "Specifies the align mode between Virtual Machine Scale Set compute and storage Fault Domain count. Known values: Aligned, Unaligned, BestEffortAligned.",
    ).nullish(),
    "skuProfile": SkuProfileInput.describe(
      "Specifies the sku profile for the virtual machine scale set.",
    ).nullish(),
    "highSpeedInterconnectPlacement": z.string().describe(
      "Specifies the high speed interconnect placement for the virtual machine scale set. Known values: None, Trunk.",
    ).nullish(),
    "lifecycleHooksProfile": LifecycleHooksProfileInput.describe(
      "Specifies the lifecycle hooks profile for the virtual machine scale set.",
    ).nullish(),
    "externalHealthPolicy": ExternalHealthPolicyInput.describe(
      "Specifies the external health policy for the virtual machine scale set.",
    ).nullish(),
  }).describe("Describes the properties of a Virtual Machine Scale Set.")
    .nullish(),
  "identity": VirtualMachineScaleSetIdentityInput.describe(
    "The identity of the virtual machine scale set, if configured.",
  ).nullish(),
  "zones": z.array(z.string()).describe("The availability zones.").nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the Virtual Machine Scale Set.",
  ).nullish(),
  "placement": PlacementInput.describe(
    "Placement section specifies the user-defined constraints for virtual machine scale set hardware placement. Minimum api-version: 2025-04-01.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Compute/virtualMachineScaleSets. Registered at `@swamp/azure/compute/virtual-machine-scale-set`. */
export const model = {
  type: "@swamp/azure/compute/virtual-machine-scale-set",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.Compute/virtualMachineScaleSets as last read from Azure",
      schema: VirtualMachineScaleSet,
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
        "A virtual-machine-scale-set found by list, named from its ARM ID",
      schema: VirtualMachineScaleSet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-machine-scale-set, or converge it to the definition (PUT is idempotent).",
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
      description: "Display information about a virtual machine scale set.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. 'UserData' retrieves the UserData property of the VM scale set that was provided by the user during the VM scale set Create/Update operation Known values: userData.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-machine-scale-set is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. 'UserData' retrieves the UserData property of the VM scale set that was provided by the user during the VM scale set Create/Update operation Known values: userData.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a VM scale set.",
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
      description: "Deletes a VM scale set.",
      arguments: z.object({
        "forceDeletion": z.boolean().describe(
          "Optional parameter to force delete a VM scale set. (Feature in Preview)",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-machine-scale-set resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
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
    "approveRollingUpgrade": {
      description:
        "Approve upgrade on deferred rolling upgrades for OS disks in the virtual machines in a VM scale set.",
      arguments: z.object({
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids. Omitting the virtual machine scale set instance ids will result in the operation being performed on all virtual machines in the virtual machine scale set.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["approveRollingUpgrade"],
          "approveRollingUpgrade",
          args,
          true,
        ),
    },
    "convertToSinglePlacementGroup": {
      description:
        "Converts SinglePlacementGroup property to false for a existing virtual machine scale set.",
      arguments: z.object({
        "activePlacementGroupId": z.string().describe(
          "Id of the placement group in which you want future virtual machine instances to be placed. To query placement group Id, please use Virtual Machine Scale Set VMs - Get API. If not provided, the platform will choose one with maximum number of virtual machine instances.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["convertToSinglePlacementGroup"],
          "convertToSinglePlacementGroup",
          args,
          true,
        ),
    },
    "deallocate": {
      description:
        "Deallocates specific virtual machines in a VM scale set. Shuts down the virtual machines and releases the compute resources. You are not billed for the compute resources that this virtual machine scale set deallocates.",
      arguments: z.object({
        "hibernate": z.boolean().describe(
          "Optional parameter to hibernate a virtual machine from the VM scale set. (This feature is available for VMSS with Flexible OrchestrationMode only)",
        ).optional(),
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids. Omitting the virtual machine scale set instance ids will result in the operation being performed on all virtual machines in the virtual machine scale set.",
        ).nullish(),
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
    "deleteInstances": {
      description: "Deletes virtual machines in a VM scale set.",
      arguments: z.object({
        "forceDeletion": z.boolean().describe(
          "Optional parameter to force delete virtual machines from the VM scale set. (Feature in Preview)",
        ).optional(),
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["deleteInstances"],
          "deleteInstances",
          args,
          true,
        ),
    },
    "forceRecoveryServiceFabricPlatformUpdateDomainWalk": {
      description:
        "Manual platform update domain walk to update virtual machines in a service fabric virtual machine scale set.",
      arguments: z.object({
        "platformUpdateDomain": z.number().int().describe(
          "The platform update domain for which a manual recovery walk is requested",
        ),
        "zone": z.string().describe(
          "The zone in which the manual recovery walk is requested for cross zone virtual machine scale set",
        ).optional(),
        "placementGroupId": z.string().describe(
          "The placement group id for which the manual recovery walk is requested.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["forceRecoveryServiceFabricPlatformUpdateDomainWalk"],
          "forceRecoveryServiceFabricPlatformUpdateDomainWalk",
          args,
          true,
        ),
    },
    "getInstanceView": {
      description: "Gets the status of a VM scale set instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getInstanceView"],
          "getInstanceView",
          args,
          false,
        ),
    },
    "updateInstances": {
      description:
        "Upgrades one or more virtual machines to the latest SKU set in the VM scale set model.",
      arguments: z.object({
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateInstances"],
          "updateInstances",
          args,
          true,
        ),
    },
    "getOSUpgradeHistory": {
      description: "Gets list of OS upgrades on a VM scale set instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getOSUpgradeHistory"],
          "getOSUpgradeHistory",
          args,
          false,
        ),
    },
    "performMaintenance": {
      description:
        "Perform maintenance on one or more virtual machines in a VM scale set. Operation on instances which are not eligible for perform maintenance will be failed. Please refer to best practices for more details: https://docs.microsoft.com/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-maintenance-notifications",
      arguments: z.object({
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids. Omitting the virtual machine scale set instance ids will result in the operation being performed on all virtual machines in the virtual machine scale set.",
        ).nullish(),
      }),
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
        "Power off (stop) one or more virtual machines in a VM scale set. Note that resources are still attached and you are getting charged for the resources. Instead, use deallocate to release resources and avoid charges.",
      arguments: z.object({
        "skipShutdown": z.boolean().describe(
          "The parameter to request non-graceful VM shutdown. True value for this flag indicates non-graceful shutdown whereas false indicates otherwise. Default value for this flag is false if not specified",
        ).optional(),
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids. Omitting the virtual machine scale set instance ids will result in the operation being performed on all virtual machines in the virtual machine scale set.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["powerOff"], "powerOff", args, true),
    },
    "reapply": {
      description:
        "Reapplies the Virtual Machine Scale Set Virtual Machine Profile to the Virtual Machine Instances",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reapply"], "reapply", args, true),
    },
    "redeploy": {
      description:
        "Shuts down all the virtual machines in the virtual machine scale set, moves them to a new node, and powers them back on.",
      arguments: z.object({
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids. Omitting the virtual machine scale set instance ids will result in the operation being performed on all virtual machines in the virtual machine scale set.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["redeploy"], "redeploy", args, true),
    },
    "reimage": {
      description:
        "Reimages (upgrade the operating system) one or more virtual machines in a VM scale set which don't have a ephemeral OS disk, for virtual machines who have a ephemeral OS disk the virtual machine is reset to initial state.",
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
        "forceUpdateOSDiskForEphemeral": z.boolean().describe(
          "Parameter to force update ephemeral OS disk for a virtual machine scale set VM",
        ).nullish(),
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids. Omitting the virtual machine scale set instance ids will result in the operation being performed on all virtual machines in the virtual machine scale set.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reimage"], "reimage", args, true),
    },
    "reimageAll": {
      description:
        "Reimages all the disks ( including data disks ) in the virtual machines in a VM scale set. This operation is only supported for managed disks.",
      arguments: z.object({
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids. Omitting the virtual machine scale set instance ids will result in the operation being performed on all virtual machines in the virtual machine scale set.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["reimageAll"],
          "reimageAll",
          args,
          true,
        ),
    },
    "restart": {
      description: "Restarts one or more virtual machines in a VM scale set.",
      arguments: z.object({
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids. Omitting the virtual machine scale set instance ids will result in the operation being performed on all virtual machines in the virtual machine scale set.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "setOrchestrationServiceState": {
      description: "Changes ServiceState property for a given service",
      arguments: z.object({
        "serviceName": z.string().describe(
          "The name of the service. Known values: AutomaticRepairs, AutomaticZoneRebalancing.",
        ).nullish(),
        "action": z.string().describe(
          "The action to be performed. Known values: Resume, Suspend.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setOrchestrationServiceState"],
          "setOrchestrationServiceState",
          args,
          true,
        ),
    },
    "listSkus": {
      description:
        "Gets a list of SKUs available for your VM scale set, including the minimum and maximum VM instances allowed for each SKU.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["listSkus"], "listSkus", args, false),
    },
    "start": {
      description: "Starts one or more virtual machines in a VM scale set.",
      arguments: z.object({
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids. Omitting the virtual machine scale set instance ids will result in the operation being performed on all virtual machines in the virtual machine scale set.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "startExtensionUpgrade": {
      description:
        "Starts a rolling upgrade to move all extensions for all virtual machine scale set instances to the latest available extension version. Instances which are already running the latest extension versions are not affected.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startExtensionUpgrade"],
          "startExtensionUpgrade",
          args,
          true,
        ),
    },
    "startOSUpgrade": {
      description:
        "Starts a rolling upgrade to move all virtual machine scale set instances to the latest available Platform Image OS version. Instances which are already running the latest available OS version are not affected.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startOSUpgrade"],
          "startOSUpgrade",
          args,
          true,
        ),
    },
    "cancel": {
      description:
        "Cancels the current virtual machine scale set rolling upgrade.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["cancel"], "cancel", args, true),
    },
    "scaleOut": {
      description: "Scales out one or more virtual machines in a VM scale set.",
      arguments: z.object({
        "capacity": z.number().int().describe(
          "Specifies the number of virtual machines in the scale set.",
        ).nullish(),
        "propertiesArg": VMScaleSetScaleOutInputPropertiesInput.describe(
          "The input properties for ScaleOut",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["scaleOut"], "scaleOut", args, true),
    },
    "migrateVMAvailabilityZone": {
      description:
        "Migrates one or more virtual machines in a VM scale set to an availability zone.",
      arguments: z.object({
        "instanceIds": z.array(z.string()).describe(
          "The virtual machine scale set instance ids to be migrated to the target availability zone.",
        ).nullish(),
        "targetZone": z.string().describe(
          'The target logical availability zone ("1", "2" or "3") to migrate the virtual machine scale set instances to. If omitted, the platform selects the target zone.',
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateVMAvailabilityZone"],
          "migrateVMAvailabilityZone",
          args,
          true,
        ),
    },
  },
};
