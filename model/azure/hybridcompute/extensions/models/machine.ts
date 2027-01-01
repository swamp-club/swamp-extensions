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

// Auto-generated extension model for @swamp/azure/hybridcompute/machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridCompute/machines.
 *
 * Describes a hybrid machine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}",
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
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
      "2019-03-18",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}",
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
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
      "2019-03-18",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
      "2019-03-18",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
      "2019-03-18",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines",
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
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
      "2019-03-18",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridCompute/machines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
      "2019-03-18",
    ],
  },
  "assessPatches": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{name}/assessPatches",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2022-12-27",
      "2020-08-15-preview",
    ],
    "pathArgs": {
      "name": "name",
    },
  },
  "installPatches": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{name}/installPatches",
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
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2022-12-27",
      "2020-08-15-preview",
    ],
    "pathArgs": {
      "name": "name",
    },
  },
  "upgradeExtensions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/upgradeExtensions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "extensionTargets",
        "wire": "extensionTargets",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
    ],
  },
  "setupExtensions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/addExtensions",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "extensions",
        "wire": "extensions",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
    ],
  },
  "networkProfileGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/networkProfile",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
    ],
  },
  "getValidationDetailsForMachine": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}/privateLinkScopes/current",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
    ],
  },
  "reconnect": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{name}/reconnect",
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
      "2019-12-12",
      "2019-08-02",
      "2019-03-18",
    ],
    "pathArgs": {
      "name": "name",
    },
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridCompute",
    "resourceType": "machines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HybridCompute/machines/{machineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "machineName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-07-15",
      "2026-06-16-preview",
      "2026-06-04-preview",
      "2026-02-12-preview",
      "2025-09-16-preview",
      "2025-08-21-preview",
      "2025-06-01",
      "2025-02-19-preview",
      "2025-01-13",
      "2024-11-10-preview",
      "2024-09-10-preview",
      "2024-07-31-preview",
      "2024-07-10",
      "2024-05-20-preview",
      "2024-03-31-preview",
      "2023-10-03-preview",
      "2023-06-20-preview",
      "2023-03-15-preview",
      "2022-12-27-preview",
      "2022-12-27",
      "2022-11-10",
      "2022-08-11-preview",
      "2022-05-10-preview",
      "2022-03-10",
      "2021-12-10-preview",
      "2021-06-10-preview",
      "2021-05-20",
      "2021-05-17-preview",
      "2021-04-22-preview",
      "2021-03-25-preview",
      "2021-01-28-preview",
      "2020-08-15-preview",
      "2020-08-02",
      "2020-07-30-preview",
      "2019-12-12",
      "2019-08-02",
      "2019-03-18",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-07-15",
        null,
      ],
      [
        "properties.locationData",
        "2019-12-12",
        null,
      ],
      [
        "properties.locationData.name",
        "2019-12-12",
        null,
      ],
      [
        "properties.locationData.city",
        "2019-12-12",
        null,
      ],
      [
        "properties.locationData.district",
        "2019-12-12",
        null,
      ],
      [
        "properties.locationData.countryOrRegion",
        "2019-12-12",
        null,
      ],
      [
        "properties.serviceStatuses",
        "2022-03-10",
        null,
      ],
      [
        "properties.serviceStatuses.extensionService",
        "2022-03-10",
        null,
      ],
      [
        "properties.serviceStatuses.extensionService.status",
        "2022-03-10",
        null,
      ],
      [
        "properties.serviceStatuses.extensionService.startupType",
        "2022-03-10",
        null,
      ],
      [
        "properties.serviceStatuses.guestConfigurationService",
        "2022-03-10",
        null,
      ],
      [
        "properties.serviceStatuses.guestConfigurationService.status",
        "2022-03-10",
        null,
      ],
      [
        "properties.serviceStatuses.guestConfigurationService.startupType",
        "2022-03-10",
        null,
      ],
      [
        "properties.cloudMetadata",
        "2022-03-10",
        null,
      ],
      [
        "properties.agentUpgrade",
        "2022-12-27",
        null,
      ],
      [
        "properties.agentUpgrade.desiredVersion",
        "2022-12-27",
        null,
      ],
      [
        "properties.agentUpgrade.correlationId",
        "2022-12-27",
        null,
      ],
      [
        "properties.agentUpgrade.enableAutomaticUpgrade",
        "2022-12-27",
        null,
      ],
      [
        "properties.osProfile",
        "2019-12-12",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration",
        "2022-03-10",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings",
        "2022-03-10",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings.assessmentMode",
        "2022-03-10",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings.patchMode",
        "2022-03-10",
        null,
      ],
      [
        "properties.osProfile.windowsConfiguration.patchSettings.enableHotpatching",
        "2024-07-10",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration",
        "2022-03-10",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings",
        "2022-03-10",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings.assessmentMode",
        "2022-03-10",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings.patchMode",
        "2022-03-10",
        null,
      ],
      [
        "properties.osProfile.linuxConfiguration.patchSettings.enableHotpatching",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.name",
        "2026-07-15",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.tags",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.location",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties.tenantId",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties.licenseType",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties.licenseDetails",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties.licenseDetails.state",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties.licenseDetails.target",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties.licenseDetails.edition",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties.licenseDetails.type",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties.licenseDetails.processors",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties.licenseDetails.volumeLicenseDetails",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties.licenseDetails.volumeLicenseDetails[].programYear",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.assignedLicense.properties.licenseDetails.volumeLicenseDetails[].invoiceId",
        "2024-07-10",
        null,
      ],
      [
        "properties.licenseProfile.esuProfile.licenseAssignmentState",
        "2024-07-10",
        null,
      ],
      [
        "properties.vmId",
        "2019-12-12",
        null,
      ],
      [
        "properties.identityKeyStore",
        "2025-01-13",
        null,
      ],
      [
        "properties.tpmEkCertificate",
        "2025-01-13",
        null,
      ],
      [
        "properties.osType",
        "2022-03-10",
        null,
      ],
      [
        "properties.extensions",
        "2019-08-02",
        null,
      ],
      [
        "properties.extensions[].name",
        "2019-08-02",
        null,
      ],
      [
        "properties.extensions[].type",
        "2019-08-02",
        null,
      ],
      [
        "properties.extensions[].typeHandlerVersion",
        "2019-08-02",
        null,
      ],
      [
        "properties.extensions[].status",
        "2019-08-02",
        null,
      ],
      [
        "properties.extensions[].status.code",
        "2019-08-02",
        null,
      ],
      [
        "properties.extensions[].status.level",
        "2019-08-02",
        null,
      ],
      [
        "properties.extensions[].status.displayStatus",
        "2019-08-02",
        null,
      ],
      [
        "properties.extensions[].status.message",
        "2019-08-02",
        null,
      ],
      [
        "properties.extensions[].status.time",
        "2019-08-02",
        null,
      ],
      [
        "properties.privateLinkScopeResourceId",
        "2021-05-20",
        null,
      ],
      [
        "properties.parentClusterResourceId",
        "2021-05-20",
        null,
      ],
      [
        "properties.hardwareResourceId",
        "2025-06-01",
        null,
      ],
      [
        "properties.mssqlDiscovered",
        "2022-03-10",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2026-07-15",
        null,
      ],
      [
        "kind",
        "2024-07-10",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LocationDataInput: z.ZodType = z.object({
  "name": z.string().describe(
    "A canonical name for the geographic or physical location.",
  ),
  "city": z.string().describe(
    "The city or locality where the resource is located.",
  ).nullish(),
  "district": z.string().describe(
    "The district, state, or province where the resource is located.",
  ).nullish(),
  "countryOrRegion": z.string().describe(
    "The country or region where the resource is located",
  ).nullish(),
});

const ServiceStatusInput: z.ZodType = z.object({
  "status": z.string().describe("The current status of the service.").nullish(),
  "startupType": z.string().describe(
    "The behavior of the service when the Arc-enabled machine starts up.",
  ).nullish(),
});

const ServiceStatusesInput: z.ZodType = z.object({
  "extensionService": ServiceStatusInput.describe(
    "The state of the extension service on the Arc-enabled machine.",
  ).nullish(),
  "guestConfigurationService": ServiceStatusInput.describe(
    "The state of the guest configuration service on the Arc-enabled machine.",
  ).nullish(),
});

const CloudMetadataInput: z.ZodType = z.object({});

const AgentUpgradeInput: z.ZodType = z.object({
  "desiredVersion": z.string().describe(
    "Specifies the version info w.r.t AgentUpgrade for the machine.",
  ).nullish(),
  "correlationId": z.string().describe(
    "The correlation ID associated with an agent upgrade operation.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Specifies if the machine's agent should be upgraded",
  ).nullish(),
});

const PatchSettingsInput: z.ZodType = z.object({
  "assessmentMode": z.string().describe(
    "Specifies the assessment mode. Known values: ImageDefault, AutomaticByPlatform.",
  ).nullish(),
  "patchMode": z.string().describe(
    "Specifies the patch mode. Known values: ImageDefault, AutomaticByPlatform, AutomaticByOS, Manual.",
  ).nullish(),
  "enableHotpatching": z.boolean().describe(
    "Captures the hotpatch capability enrollment intent of the customers, which enables customers to patch their Windows machines without requiring a reboot.",
  ).nullish(),
});

const OSProfileWindowsConfigurationInput: z.ZodType = z.object({
  "patchSettings": PatchSettingsInput.describe("Specifies the patch settings.")
    .nullish(),
});

const OSProfileLinuxConfigurationInput: z.ZodType = z.object({
  "patchSettings": PatchSettingsInput.describe("Specifies the patch settings.")
    .nullish(),
});

const OSProfileInput: z.ZodType = z.object({
  "windowsConfiguration": OSProfileWindowsConfigurationInput.describe(
    "Specifies the windows configuration for update management.",
  ).nullish(),
  "linuxConfiguration": OSProfileLinuxConfigurationInput.describe(
    "Specifies the linux configuration for update management.",
  ).nullish(),
});

const VolumeLicenseDetailsInput: z.ZodType = z.object({
  "programYear": z.string().describe(
    "Describes the program year the volume license is for. Known values: Year 1, Year 2, Year 3.",
  ).nullish(),
  "invoiceId": z.string().describe("The invoice id for the volume license.")
    .nullish(),
});

const LicenseDetailsInput: z.ZodType = z.object({
  "state": z.string().describe(
    "Describes the state of the license. Known values: Activated, Deactivated.",
  ).nullish(),
  "target": z.string().describe(
    "Describes the license target server. Known values: Windows Server 2012, Windows Server 2012 R2, Windows Server 2016.",
  ).nullish(),
  "edition": z.string().describe(
    "Describes the edition of the license. The values are either Standard or Datacenter. Known values: Standard, Datacenter.",
  ).nullish(),
  "type": z.string().describe(
    "Describes the license core type (pCore or vCore). Known values: pCore, vCore.",
  ).nullish(),
  "processors": z.number().int().describe("Describes the number of processors.")
    .nullish(),
  "volumeLicenseDetails": z.array(VolumeLicenseDetailsInput).describe(
    "A list of volume license details.",
  ).nullish(),
});

const LicensePropertiesInput: z.ZodType = z.object({
  "tenantId": z.string().describe("Describes the tenant id.").nullish(),
  "licenseType": z.string().describe(
    "The type of the license resource. Known values: ESU.",
  ).nullish(),
  "licenseDetails": LicenseDetailsInput.describe(
    "Describes the properties of a License.",
  ).nullish(),
});

const LicenseInput: z.ZodType = z.object({
  "name": z.string().describe("The name of the license.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ),
  "properties": LicensePropertiesInput.describe(
    "Hybrid Compute License properties",
  ).nullish(),
});

const LicenseProfileMachineInstanceViewEsuPropertiesInput: z.ZodType = z.object(
  {
    "assignedLicense": LicenseInput.describe("The assigned license resource.")
      .nullish(),
    "licenseAssignmentState": z.string().describe(
      "Describes the license assignment state (Assigned or NotAssigned). Known values: Assigned, NotAssigned.",
    ).nullish(),
  },
);

const LicenseProfileMachineInstanceViewInput: z.ZodType = z.object({
  "esuProfile": LicenseProfileMachineInstanceViewEsuPropertiesInput.describe(
    "Properties for the Machine ESU profile.",
  ).nullish(),
});

const MachineExtensionInstanceViewStatusInput: z.ZodType = z.object({
  "code": z.string().describe("The status code.").nullish(),
  "level": z.string().describe(
    "The level code. Known values: Info, Warning, Error.",
  ).nullish(),
  "displayStatus": z.string().describe(
    "The short localizable label for the status.",
  ).nullish(),
  "message": z.string().describe(
    "The detailed status message, including for alerts and error messages.",
  ).nullish(),
  "time": z.string().describe("The time of the status.").nullish(),
});

const MachineExtensionInstanceViewInput: z.ZodType = z.object({
  "name": z.string().describe("The machine extension name.").nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "status": MachineExtensionInstanceViewStatusInput.describe(
    "Instance view status.",
  ).nullish(),
});

const UserAssignedIdentityInput: z.ZodType = z.object({});

const ManagedServiceIdentityInput: z.ZodType = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const LocationDataCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "city": z.string().nullish(),
  "district": z.string().nullish(),
  "countryOrRegion": z.string().nullish(),
});

const ServiceStatusCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "startupType": z.string().nullish(),
});

const ServiceStatusesCreate: z.ZodType = z.object({
  "extensionService": ServiceStatusCreate.nullish(),
  "guestConfigurationService": ServiceStatusCreate.nullish(),
});

const CloudMetadataCreate: z.ZodType = z.object({});

const AgentUpgradeCreate: z.ZodType = z.object({
  "desiredVersion": z.string().nullish(),
  "correlationId": z.string().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
});

const PatchSettingsCreate: z.ZodType = z.object({
  "assessmentMode": z.string().nullish(),
  "patchMode": z.string().nullish(),
  "enableHotpatching": z.boolean().nullish(),
});

const OSProfileWindowsConfigurationCreate: z.ZodType = z.object({
  "patchSettings": PatchSettingsCreate.nullish(),
});

const OSProfileLinuxConfigurationCreate: z.ZodType = z.object({
  "patchSettings": PatchSettingsCreate.nullish(),
});

const OSProfileCreate: z.ZodType = z.object({
  "windowsConfiguration": OSProfileWindowsConfigurationCreate.nullish(),
  "linuxConfiguration": OSProfileLinuxConfigurationCreate.nullish(),
});

const VolumeLicenseDetailsCreate: z.ZodType = z.object({
  "programYear": z.string().nullish(),
  "invoiceId": z.string().nullish(),
});

const LicenseDetailsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "target": z.string().nullish(),
  "edition": z.string().nullish(),
  "type": z.string().nullish(),
  "processors": z.number().int().nullish(),
  "volumeLicenseDetails": z.array(VolumeLicenseDetailsCreate).nullish(),
});

const LicensePropertiesCreate: z.ZodType = z.object({
  "tenantId": z.string().nullish(),
  "licenseType": z.string().nullish(),
  "licenseDetails": LicenseDetailsCreate.nullish(),
});

const LicenseCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": LicensePropertiesCreate.nullish(),
});

const LicenseProfileMachineInstanceViewEsuPropertiesCreate: z.ZodType = z
  .object({
    "assignedLicense": LicenseCreate.nullish(),
    "licenseAssignmentState": z.string().nullish(),
  });

const LicenseProfileMachineInstanceViewCreate: z.ZodType = z.object({
  "esuProfile": LicenseProfileMachineInstanceViewEsuPropertiesCreate.nullish(),
});

const MachineExtensionInstanceViewStatusCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "level": z.string().nullish(),
  "displayStatus": z.string().nullish(),
  "message": z.string().nullish(),
  "time": z.string().nullish(),
});

const MachineExtensionInstanceViewCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "typeHandlerVersion": z.string().nullish(),
  "status": MachineExtensionInstanceViewStatusCreate.nullish(),
});

const MachinePropertiesCreate: z.ZodType = z.object({
  "locationData": LocationDataCreate.nullish(),
  "serviceStatuses": ServiceStatusesCreate.nullish(),
  "cloudMetadata": CloudMetadataCreate.nullish(),
  "agentUpgrade": AgentUpgradeCreate.nullish(),
  "osProfile": OSProfileCreate.nullish(),
  "licenseProfile": LicenseProfileMachineInstanceViewCreate.nullish(),
  "vmId": z.string().nullish(),
  "clientPublicKey": z.string().nullish(),
  "identityKeyStore": z.string().nullish(),
  "tpmEkCertificate": z.string().nullish(),
  "osType": z.string().nullish(),
  "extensions": z.array(MachineExtensionInstanceViewCreate).nullish(),
  "privateLinkScopeResourceId": z.string().nullish(),
  "parentClusterResourceId": z.string().nullish(),
  "hardwareResourceId": z.string().nullish(),
  "mssqlDiscovered": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const LocationDataUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "city": z.string().nullish(),
  "district": z.string().nullish(),
  "countryOrRegion": z.string().nullish(),
});

const PatchSettingsUpdate: z.ZodType = z.object({
  "assessmentMode": z.string().nullish(),
  "patchMode": z.string().nullish(),
  "enableHotpatching": z.boolean().nullish(),
});

const OSProfileWindowsConfigurationUpdate: z.ZodType = z.object({
  "patchSettings": PatchSettingsUpdate.nullish(),
});

const OSProfileLinuxConfigurationUpdate: z.ZodType = z.object({
  "patchSettings": PatchSettingsUpdate.nullish(),
});

const OSProfileUpdate: z.ZodType = z.object({
  "windowsConfiguration": OSProfileWindowsConfigurationUpdate.nullish(),
  "linuxConfiguration": OSProfileLinuxConfigurationUpdate.nullish(),
});

const CloudMetadataUpdate: z.ZodType = z.object({});

const AgentUpgradeUpdate: z.ZodType = z.object({
  "desiredVersion": z.string().nullish(),
  "correlationId": z.string().nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
});

const MachineUpdatePropertiesUpdate: z.ZodType = z.object({
  "locationData": LocationDataUpdate.nullish(),
  "osProfile": OSProfileUpdate.nullish(),
  "cloudMetadata": CloudMetadataUpdate.nullish(),
  "agentUpgrade": AgentUpgradeUpdate.nullish(),
  "parentClusterResourceId": z.string().nullish(),
  "privateLinkScopeResourceId": z.string().nullish(),
  "identityKeyStore": z.string().nullish(),
  "tpmEkCertificate": z.string().nullish(),
  "clientPublicKey": z.string().nullish(),
});

const WindowsParametersInput: z.ZodType = z.object({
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

const LinuxParametersInput: z.ZodType = z.object({
  "classificationsToInclude": z.array(z.string()).describe(
    "The update classifications to select when installing patches for Linux.",
  ).nullish(),
  "packageNameMasksToInclude": z.array(z.string()).describe(
    "packages to include in the patch operation. Format: packageName_packageVersion",
  ).nullish(),
  "packageNameMasksToExclude": z.array(z.string()).describe(
    "packages to exclude in the patch operation. Format: packageName_packageVersion",
  ).nullish(),
});

const ExtensionTargetPropertiesInput: z.ZodType = z.object({
  "targetVersion": z.string().describe(
    "Properties for the specified Extension to Upgrade.",
  ).nullish(),
});

const MachineExtensionPropertiesInput: z.ZodType = z.object({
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
    "Specifies the version of the script handler.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version available.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "instanceView": MachineExtensionInstanceViewInput.describe(
    "The machine extension instance view.",
  ).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const LocationData: z.ZodType = z.looseObject({
  "name": z.string().describe(
    "A canonical name for the geographic or physical location.",
  ).nullish(),
  "city": z.string().describe(
    "The city or locality where the resource is located.",
  ).nullish(),
  "district": z.string().describe(
    "The district, state, or province where the resource is located.",
  ).nullish(),
  "countryOrRegion": z.string().describe(
    "The country or region where the resource is located",
  ).nullish(),
});

const ConfigurationExtension: z.ZodType = z.looseObject({
  "publisher": z.string().describe("Publisher of the extension.").nullish(),
  "type": z.string().describe("Type of the extension.").nullish(),
});

const AgentConfiguration: z.ZodType = z.looseObject({
  "proxyUrl": z.string().describe("Specifies the URL of the proxy to be used.")
    .nullish(),
  "incomingConnectionsPorts": z.array(z.string()).describe(
    "Specifies the list of ports that the agent will be able to listen on.",
  ).nullish(),
  "extensionsAllowList": z.array(ConfigurationExtension).describe(
    "Array of extensions that are allowed to be installed or updated.",
  ).nullish(),
  "extensionsBlockList": z.array(ConfigurationExtension).describe(
    "Array of extensions that are blocked (cannot be installed or updated)",
  ).nullish(),
  "proxyBypass": z.array(z.string()).describe(
    "List of service names which should not use the specified proxy server.",
  ).nullish(),
  "extensionsEnabled": z.string().describe(
    "Specifies whether the extension service is enabled or disabled.",
  ).nullish(),
  "guestConfigurationEnabled": z.string().describe(
    "Specified whether the guest configuration service is enabled or disabled.",
  ).nullish(),
  "configMode": z.string().describe(
    "Name of configuration mode to use. Modes are pre-defined configurations of security controls, extension allowlists and guest configuration, maintained by Microsoft.",
  ).nullish(),
});

const ServiceStatus: z.ZodType = z.looseObject({
  "status": z.string().describe("The current status of the service.").nullish(),
  "startupType": z.string().describe(
    "The behavior of the service when the Arc-enabled machine starts up.",
  ).nullish(),
});

const ServiceStatuses: z.ZodType = z.looseObject({
  "extensionService": ServiceStatus.describe(
    "The state of the extension service on the Arc-enabled machine.",
  ).nullish(),
  "guestConfigurationService": ServiceStatus.describe(
    "The state of the guest configuration service on the Arc-enabled machine.",
  ).nullish(),
});

const Processor: z.ZodType = z.looseObject({
  "name": z.string().describe("The name of the processor.").nullish(),
  "numberOfCores": z.number().int().describe(
    "The total number of physical cores on the processor.",
  ).nullish(),
});

const HardwareProfile: z.ZodType = z.looseObject({
  "totalPhysicalMemoryInBytes": z.number().int().describe(
    "The total physical memory on the machine",
  ).nullish(),
  "numberOfCpuSockets": z.number().int().describe(
    "The total number of CPU sockets available on the machine",
  ).nullish(),
  "processors": z.array(Processor).describe(
    "The physical processors of the machine.",
  ).nullish(),
});

const Disk: z.ZodType = z.looseObject({
  "path": z.string().describe("The path of the disk.").nullish(),
  "diskType": z.string().describe("The type of the disk.").nullish(),
  "generatedId": z.string().describe("The generated ID of the disk.").nullish(),
  "id": z.string().describe("The ID of the disk.").nullish(),
  "name": z.string().describe("The name of the disk.").nullish(),
  "maxSizeInBytes": z.number().int().describe("The size of the disk, in bytes")
    .nullish(),
  "usedSpaceInBytes": z.number().int().describe(
    "The amount of space used on the disk, in bytes",
  ).nullish(),
});

const StorageProfile: z.ZodType = z.looseObject({
  "disks": z.array(Disk).describe("The disks on the machine.").nullish(),
});

const FirmwareProfile: z.ZodType = z.looseObject({
  "serialNumber": z.string().describe("The serial number of the firmware")
    .nullish(),
  "type": z.string().describe("The type of the firmware").nullish(),
});

const CloudMetadata: z.ZodType = z.looseObject({
  "provider": z.string().describe(
    "Specifies the cloud provider (Azure/AWS/GCP...).",
  ).nullish(),
});

const AgentUpgrade: z.ZodType = z.looseObject({
  "desiredVersion": z.string().describe(
    "Specifies the version info w.r.t AgentUpgrade for the machine.",
  ).nullish(),
  "correlationId": z.string().describe(
    "The correlation ID associated with an agent upgrade operation.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Specifies if the machine's agent should be upgraded",
  ).nullish(),
  "lastAttemptDesiredVersion": z.string().describe(
    "Specifies the version of the last attempt",
  ).nullish(),
  "lastAttemptTimestamp": z.string().describe(
    "Timestamp of last upgrade attempt",
  ).nullish(),
  "lastAttemptStatus": z.string().describe(
    "Specifies the status of Agent Upgrade.",
  ).nullish(),
  "lastAttemptMessage": z.string().describe(
    "Failure message of last upgrade attempt if any.",
  ).nullish(),
});

const ErrorAdditionalInfo: z.ZodType = z.looseObject({
  "type": z.string().describe("The additional info type.").nullish(),
  "info": z.unknown().describe("The additional info.").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "code": z.string().describe("The error code.").nullish(),
  "message": z.string().describe("The error message.").nullish(),
  "target": z.string().describe("The error target.").nullish(),
  "details": z.array(z.lazy(() => ErrorDetail)).describe("The error details.")
    .nullish(),
  "additionalInfo": z.array(ErrorAdditionalInfo).describe(
    "The error additional info.",
  ).nullish(),
});

const PatchSettingsStatus: z.ZodType = z.looseObject({
  "hotpatchEnablementStatus": z.string().describe(
    "Indicates the current status of the hotpatch being enabled or disabled.",
  ).nullish(),
  "error": ErrorDetail.describe(
    "The errors that were encountered during the hotpatch capability enrollment or disenrollment.",
  ).nullish(),
});

const PatchSettings: z.ZodType = z.looseObject({
  "assessmentMode": z.string().describe("Specifies the assessment mode.")
    .nullish(),
  "patchMode": z.string().describe("Specifies the patch mode.").nullish(),
  "enableHotpatching": z.boolean().describe(
    "Captures the hotpatch capability enrollment intent of the customers, which enables customers to patch their Windows machines without requiring a reboot.",
  ).nullish(),
  "status": PatchSettingsStatus.describe(
    "Status of the hotpatch capability enrollment or disenrollment.",
  ).nullish(),
});

const OSProfileWindowsConfiguration: z.ZodType = z.looseObject({
  "patchSettings": PatchSettings.describe("Specifies the patch settings.")
    .nullish(),
});

const OSProfileLinuxConfiguration: z.ZodType = z.looseObject({
  "patchSettings": PatchSettings.describe("Specifies the patch settings.")
    .nullish(),
});

const OSProfile: z.ZodType = z.looseObject({
  "computerName": z.string().describe(
    "Specifies the host OS name of the hybrid machine.",
  ).nullish(),
  "windowsConfiguration": OSProfileWindowsConfiguration.describe(
    "Specifies the windows configuration for update management.",
  ).nullish(),
  "linuxConfiguration": OSProfileLinuxConfiguration.describe(
    "Specifies the linux configuration for update management.",
  ).nullish(),
});

const LicenseProfileMachineInstanceViewSoftwareAssurance: z.ZodType = z
  .looseObject({
    "softwareAssuranceCustomer": z.boolean().describe(
      "Specifies if this machine is licensed as part of a Software Assurance agreement.",
    ).nullish(),
  });

const EsuKey: z.ZodType = z.looseObject({
  "sku": z.string().describe("SKU number.").nullish(),
  "licenseStatus": z.number().int().describe(
    "The current status of the license profile key. Represented by the same integer value that is presented on the machine itself when querying the license key status.",
  ).nullish(),
});

const VolumeLicenseDetails: z.ZodType = z.looseObject({
  "programYear": z.string().describe(
    "Describes the program year the volume license is for.",
  ).nullish(),
  "invoiceId": z.string().describe("The invoice id for the volume license.")
    .nullish(),
});

const LicenseDetails: z.ZodType = z.looseObject({
  "state": z.string().describe("Describes the state of the license.").nullish(),
  "target": z.string().describe("Describes the license target server.")
    .nullish(),
  "edition": z.string().describe(
    "Describes the edition of the license. The values are either Standard or Datacenter.",
  ).nullish(),
  "type": z.string().describe(
    "Describes the license core type (pCore or vCore).",
  ).nullish(),
  "processors": z.number().int().describe("Describes the number of processors.")
    .nullish(),
  "assignedLicenses": z.number().int().describe(
    "Describes the number of assigned licenses.",
  ).nullish(),
  "immutableId": z.string().describe("Describes the immutable id.").nullish(),
  "volumeLicenseDetails": z.array(VolumeLicenseDetails).describe(
    "A list of volume license details.",
  ).nullish(),
});

const LicenseProperties: z.ZodType = z.looseObject({
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "tenantId": z.string().describe("Describes the tenant id.").nullish(),
  "licenseType": z.string().describe("The type of the license resource.")
    .nullish(),
  "licenseDetails": LicenseDetails.describe(
    "Describes the properties of a License.",
  ).nullish(),
});

const License: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the license.").nullish(),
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
  "properties": LicenseProperties.describe("Hybrid Compute License properties")
    .nullish(),
});

const LicenseProfileMachineInstanceViewEsuProperties: z.ZodType = z.looseObject(
  {
    "assignedLicenseImmutableId": z.string().describe(
      "The guid id of the license.",
    ).nullish(),
    "esuKeys": z.array(EsuKey).describe("The list of ESU keys.").nullish(),
    "serverType": z.string().describe("The type of the Esu servers.").nullish(),
    "esuEligibility": z.string().describe(
      "Indicates the eligibility state of Esu.",
    ).nullish(),
    "esuKeyState": z.string().describe(
      "Indicates whether there is an ESU Key currently active for the machine.",
    ).nullish(),
    "assignedLicense": License.describe("The assigned license resource.")
      .nullish(),
    "licenseAssignmentState": z.string().describe(
      "Describes the license assignment state (Assigned or NotAssigned).",
    ).nullish(),
  },
);

const ProductFeature: z.ZodType = z.looseObject({
  "name": z.string().describe("Product feature name.").nullish(),
  "subscriptionStatus": z.string().describe(
    "Indicates the current status of the product features.",
  ).nullish(),
  "enrollmentDate": z.string().describe(
    "The timestamp in UTC when the user enrolls the feature.",
  ).nullish(),
  "billingStartDate": z.string().describe(
    "The timestamp in UTC when the billing starts.",
  ).nullish(),
  "disenrollmentDate": z.string().describe(
    "The timestamp in UTC when the user disenrolled the feature.",
  ).nullish(),
  "billingEndDate": z.string().describe(
    "The timestamp in UTC when the billing ends.",
  ).nullish(),
  "error": ErrorDetail.describe(
    "The errors that were encountered during the feature enrollment or disenrollment.",
  ).nullish(),
});

const LicenseProfileArmProductProfileProperties: z.ZodType = z.looseObject({
  "subscriptionStatus": z.string().describe(
    "Indicates the subscription status of the product.",
  ).nullish(),
  "productType": z.string().describe(
    "Indicates the product type of the license.",
  ).nullish(),
  "enrollmentDate": z.string().describe(
    "The timestamp in UTC when the user enrolls the feature.",
  ).nullish(),
  "billingStartDate": z.string().describe(
    "The timestamp in UTC when the billing starts.",
  ).nullish(),
  "disenrollmentDate": z.string().describe(
    "The timestamp in UTC when the user disenrolled the feature.",
  ).nullish(),
  "billingEndDate": z.string().describe(
    "The timestamp in UTC when the billing ends.",
  ).nullish(),
  "error": ErrorDetail.describe(
    "The errors that were encountered during the feature enrollment or disenrollment.",
  ).nullish(),
  "productFeatures": z.array(ProductFeature).describe(
    "The list of product features.",
  ).nullish(),
});

const LicenseProfileMachineInstanceView: z.ZodType = z.looseObject({
  "licenseStatus": z.string().describe(
    "Indicates the license status of the OS.",
  ).nullish(),
  "licenseChannel": z.string().describe("Indicates the license channel.")
    .nullish(),
  "softwareAssurance": LicenseProfileMachineInstanceViewSoftwareAssurance
    .nullish(),
  "esuProfile": LicenseProfileMachineInstanceViewEsuProperties.describe(
    "Properties for the Machine ESU profile.",
  ).nullish(),
  "productProfile": LicenseProfileArmProductProfileProperties.describe(
    "Hybrid Compute Product Profile properties",
  ).nullish(),
});

const MachineExtensionInstanceViewStatus: z.ZodType = z.looseObject({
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

const MachineExtensionInstanceView: z.ZodType = z.looseObject({
  "name": z.string().describe("The machine extension name.").nullish(),
  "type": z.string().describe(
    'Specifies the type of the extension; an example is "CustomScriptExtension".',
  ).nullish(),
  "typeHandlerVersion": z.string().describe(
    "Specifies the version of the script handler.",
  ).nullish(),
  "status": MachineExtensionInstanceViewStatus.describe("Instance view status.")
    .nullish(),
});

const Subnet: z.ZodType = z.looseObject({
  "addressPrefix": z.string().describe("Represents address prefix.").nullish(),
});

const IpAddress: z.ZodType = z.looseObject({
  "address": z.string().describe("Represents the IP Address.").nullish(),
  "ipAddressVersion": z.string().describe("Represents the Ip Address Version.")
    .nullish(),
  "subnet": Subnet.describe("The subnet to which this IP address belongs.")
    .nullish(),
});

const NetworkInterface: z.ZodType = z.looseObject({
  "macAddress": z.string().describe(
    "Represents MAC address of the network interface.",
  ).nullish(),
  "id": z.string().describe("Represents the ID of the network interface.")
    .nullish(),
  "name": z.string().describe("Represents the name of the network interface.")
    .nullish(),
  "ipAddresses": z.array(IpAddress).describe(
    "The list of IP addresses in this interface.",
  ).nullish(),
});

const NetworkProfile: z.ZodType = z.looseObject({
  "networkInterfaces": z.array(NetworkInterface).describe(
    "The list of network interfaces.",
  ).nullish(),
});

const MachineProperties: z.ZodType = z.looseObject({
  "locationData": LocationData.describe(
    "Metadata pertaining to the geographic location of the resource.",
  ).nullish(),
  "agentConfiguration": AgentConfiguration.describe(
    "Configurable properties that the user can set locally via the azcmagent config command, or remotely via ARM.",
  ).nullish(),
  "serviceStatuses": ServiceStatuses.describe(
    "Statuses of dependent services that are reported back to ARM.",
  ).nullish(),
  "hardwareProfile": HardwareProfile.describe(
    "Information about the machine's hardware",
  ).nullish(),
  "storageProfile": StorageProfile.describe(
    "Information about the machine's storage",
  ).nullish(),
  "firmwareProfile": FirmwareProfile.describe(
    "Information about the machine's firmware",
  ).nullish(),
  "cloudMetadata": CloudMetadata.describe(
    "The metadata of the cloud environment (Azure/GCP/AWS/OCI...).",
  ).nullish(),
  "agentUpgrade": AgentUpgrade.describe(
    "The info of the machine w.r.t Agent Upgrade",
  ).nullish(),
  "osProfile": OSProfile.describe(
    "Specifies the operating system settings for the hybrid machine.",
  ).nullish(),
  "licenseProfile": LicenseProfileMachineInstanceView.describe(
    "Specifies the License related properties for a machine.",
  ).nullish(),
  "statusReason": z.string().describe(
    "Indicates whether the service has detected that this Arc machine is a clone of another onboarded machine. Service-computed; not settable by the user.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "status": z.string().describe("The status of the hybrid machine agent.")
    .nullish(),
  "lastStatusChange": z.string().describe("The time of the last status change.")
    .nullish(),
  "errorDetails": z.array(ErrorDetail).describe(
    "Details about the error state.",
  ).nullish(),
  "agentVersion": z.string().describe("The hybrid machine agent full version.")
    .nullish(),
  "vmId": z.string().describe("Specifies the hybrid machine unique ID.")
    .nullish(),
  "displayName": z.string().describe(
    "Specifies the hybrid machine display name.",
  ).nullish(),
  "machineFqdn": z.string().describe("Specifies the hybrid machine FQDN.")
    .nullish(),
  "clientPublicKey": z.string().describe(
    "Public Key that the client provides to be used during initial resource onboarding",
  ).nullish(),
  "identityKeyStore": z.string().describe(
    "Specifies the identity key store a machine is using.",
  ).nullish(),
  "tpmEkCertificate": z.string().describe(
    "Endorsement Key Certificate of the Trusted Platform Module (TPM) that the client provides to be used during initial resource onboarding.",
  ).nullish(),
  "osName": z.string().describe(
    "The Operating System running on the hybrid machine.",
  ).nullish(),
  "osVersion": z.string().describe(
    "The version of Operating System running on the hybrid machine.",
  ).nullish(),
  "osType": z.string().describe("The type of Operating System (windows/linux).")
    .nullish(),
  "vmUuid": z.string().describe("Specifies the Arc Machine's unique SMBIOS ID")
    .nullish(),
  "extensions": z.array(MachineExtensionInstanceView).describe(
    "Machine Extensions information (deprecated field)",
  ).nullish(),
  "osSku": z.string().describe("Specifies the Operating System product SKU.")
    .nullish(),
  "osEdition": z.string().describe("The edition of the Operating System.")
    .nullish(),
  "domainName": z.string().describe("Specifies the Windows domain name.")
    .nullish(),
  "adFqdn": z.string().describe(
    "Specifies the AD fully qualified display name.",
  ).nullish(),
  "dnsFqdn": z.string().describe(
    "Specifies the DNS fully qualified display name.",
  ).nullish(),
  "privateLinkScopeResourceId": z.string().describe(
    "The resource id of the private link scope this machine is assigned to, if any.",
  ).nullish(),
  "parentClusterResourceId": z.string().describe(
    "The resource id of the parent cluster (Azure HCI) this machine is assigned to, if any.",
  ).nullish(),
  "hardwareResourceId": z.string().describe(
    "Specifies the resource ID of the associated hardware device. Only settable by HCI RP.",
  ).nullish(),
  "mssqlDiscovered": z.string().describe(
    "Specifies whether any MS SQL instance is discovered on the machine.",
  ).nullish(),
  "detectedProperties": z.record(z.string(), z.string().nullable()).describe(
    "Detected properties from the machine.",
  ).nullish(),
  "networkProfile": NetworkProfile.describe(
    "Information about the network the machine is on.",
  ).nullish(),
});

const MachineExtensionProperties: z.ZodType = z.looseObject({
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
    "Specifies the version of the script handler.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Indicates whether the extension should be automatically upgraded by the platform if there is a newer version available.",
  ).nullish(),
  "autoUpgradeMinorVersion": z.boolean().describe(
    "Indicates whether the extension should use a newer minor version if one is available at deployment time. Once deployed, however, the extension will not upgrade minor versions unless redeployed, even with this property set to true.",
  ).nullish(),
  "settings": z.record(z.string(), z.unknown().nullable()).describe(
    "Json formatted public settings for the extension.",
  ).nullish(),
  "protectedSettings": z.record(z.string(), z.unknown().nullable()).describe(
    "The extension can contain either protectedSettings or protectedSettingsFromKeyVault or no protected settings at all.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state, which only appears in the response.",
  ).nullish(),
  "instanceView": MachineExtensionInstanceView.describe(
    "The machine extension instance view.",
  ).nullish(),
});

const MachineExtension: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the machine extension.").nullish(),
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
  "properties": MachineExtensionProperties.describe(
    "Describes Machine Extension Properties.",
  ).nullish(),
});

const UserAssignedIdentity: z.ZodType = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity: z.ZodType = z.looseObject({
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

const Machine: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the hybrid machine.").nullish(),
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
  "properties": MachineProperties.describe("Hybrid Compute Machine properties")
    .nullish(),
  "resources": z.array(MachineExtension).describe(
    "The list of extensions affiliated to the machine",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe("Identity for the resource.")
    .nullish(),
  "kind": z.string().describe(
    "Indicates which kind of Arc machine placement on-premises, such as HCI, SCVMM or VMware etc.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MachinePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "kind": z.string().nullish(),
  "properties": MachineUpdatePropertiesUpdate.nullish(),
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
    "Name of the machine (path parameter machineName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "locationData": LocationDataInput.describe(
      "Metadata pertaining to the geographic location of the resource.",
    ).nullish(),
    "serviceStatuses": ServiceStatusesInput.describe(
      "Statuses of dependent services that are reported back to ARM.",
    ).nullish(),
    "cloudMetadata": CloudMetadataInput.describe(
      "The metadata of the cloud environment (Azure/GCP/AWS/OCI...).",
    ).nullish(),
    "agentUpgrade": AgentUpgradeInput.describe(
      "The info of the machine w.r.t Agent Upgrade",
    ).nullish(),
    "osProfile": OSProfileInput.describe(
      "Specifies the operating system settings for the hybrid machine.",
    ).nullish(),
    "licenseProfile": LicenseProfileMachineInstanceViewInput.describe(
      "Specifies the License related properties for a machine.",
    ).nullish(),
    "vmId": z.string().describe(
      "Specifies the hybrid machine unique ID. Set at create; cannot change.",
    ).nullish(),
    "clientPublicKey": z.string().describe(
      "Public Key that the client provides to be used during initial resource onboarding",
    ).nullish(),
    "identityKeyStore": z.string().describe(
      "Specifies the identity key store a machine is using. Known values: TPM, Default, TpmTransition.",
    ).nullish(),
    "tpmEkCertificate": z.string().describe(
      "Endorsement Key Certificate of the Trusted Platform Module (TPM) that the client provides to be used during initial resource onboarding.",
    ).nullish(),
    "osType": z.string().describe(
      "The type of Operating System (windows/linux).",
    ).nullish(),
    "extensions": z.array(MachineExtensionInstanceViewInput).describe(
      "Machine Extensions information (deprecated field)",
    ).nullish(),
    "privateLinkScopeResourceId": z.string().describe(
      "The resource id of the private link scope this machine is assigned to, if any.",
    ).nullish(),
    "parentClusterResourceId": z.string().describe(
      "The resource id of the parent cluster (Azure HCI) this machine is assigned to, if any.",
    ).nullish(),
    "hardwareResourceId": z.string().describe(
      "Specifies the resource ID of the associated hardware device. Only settable by HCI RP.",
    ).nullish(),
    "mssqlDiscovered": z.string().describe(
      "Specifies whether any MS SQL instance is discovered on the machine.",
    ).nullish(),
  }).describe("Hybrid Compute Machine properties").nullish(),
  "identity": ManagedServiceIdentityInput.describe("Identity for the resource.")
    .nullish(),
  "kind": z.string().describe(
    "Indicates which kind of Arc machine placement on-premises, such as HCI, SCVMM or VMware etc. Known values: AVS, HCI, SCVMM, VMware, EPS, GCP, AWS.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HybridCompute/machines. Registered at `@swamp/azure/hybridcompute/machine`. */
export const model = {
  type: "@swamp/azure/hybridcompute/machine",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity, kind",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: reconnect",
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
      description: "Microsoft.HybridCompute/machines as last read from Azure",
      schema: Machine,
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
      description: "A machine found by list, named from its ARM ID",
      schema: Machine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the machine, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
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
        "Retrieves information about the model view or the instance view of a hybrid machine.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. Known values: instanceView.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the machine is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The expand expression to apply on the operation. Known values: instanceView.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a hybrid machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a hybrid machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List machine resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
          .describe("Which list operation to call"),
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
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
      description:
        "The operation to assess patches on a hybrid machine identity in Azure.",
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
    "installPatches": {
      description:
        "The operation to install patches on a hybrid machine identity in Azure.",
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
    "upgradeExtensions": {
      description: "The operation to Upgrade Machine Extensions.",
      arguments: z.object({
        "extensionTargets": z.record(
          z.string(),
          ExtensionTargetPropertiesInput.nullable(),
        ).describe("Describes the Extension Target Properties.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgradeExtensions"],
          "upgradeExtensions",
          args,
          true,
        ),
    },
    "setupExtensions": {
      description: "The operation to Setup Machine Extensions.",
      arguments: z.object({
        "extensions": z.array(MachineExtensionPropertiesInput).describe(
          "The list of extensions",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["setupExtensions"],
          "setupExtensions",
          args,
          true,
        ),
    },
    "networkProfileGet": {
      description: "The operation to get network information of hybrid machine",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["networkProfileGet"],
          "networkProfileGet",
          args,
          false,
        ),
    },
    "getValidationDetailsForMachine": {
      description:
        "Returns a Azure Arc PrivateLinkScope's validation details for a given machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getValidationDetailsForMachine"],
          "getValidationDetailsForMachine",
          args,
          false,
        ),
    },
    "reconnect": {
      description:
        "The operation to reconnect a hybrid machine resource to its identity in Azure.",
      arguments: z.object({
        "propertiesArg": z.object({
          "vmId": z.string().describe("Specifies the hybrid machine unique ID.")
            .nullish(),
          "clientPublicKey": z.string().describe(
            "Public Key that the client provides to be used during initial resource onboarding.",
          ).nullish(),
        }).describe("Hybrid Compute Machine properties").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reconnect"], "reconnect", args, true),
    },
  },
};
