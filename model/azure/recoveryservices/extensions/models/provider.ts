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

// Auto-generated extension model for @swamp/azure/recoveryservices/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "aadPropertiesGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupAadProperties",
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
      "2023-01-15",
      "2021-11-15",
      "2018-12-20",
    ],
    "pathArgs": {
      "azureRegion": "azureRegion",
    },
  },
  "trigger": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupCrossRegionRestore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "crossRegionRestoreAccessDetails",
        "wire": "crossRegionRestoreAccessDetails",
      },
      {
        "arg": "restoreRequest",
        "wire": "restoreRequest",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-01-15",
      "2021-11-15",
      "2018-12-20",
    ],
    "pathArgs": {
      "azureRegion": "azureRegion",
    },
  },
  "backupCrrJobDetailsGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupCrrJob",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "jobName",
        "wire": "jobName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-15",
      "2021-11-15",
      "2018-12-20",
    ],
    "pathArgs": {
      "azureRegion": "azureRegion",
    },
  },
  "backupCrrJobsList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupCrrJobs",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$skipToken",
        "wire": "$skipToken",
      },
    ],
    "bodyFields": [
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "jobName",
        "wire": "jobName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-01-15",
      "2021-11-15",
      "2018-12-20",
    ],
    "pathArgs": {
      "azureRegion": "azureRegion",
    },
  },
  "validate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupPreValidateProtection",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceType",
        "wire": "resourceType",
      },
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "vaultId",
        "wire": "vaultId",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2017-07-01",
    ],
    "pathArgs": {
      "azureRegion": "azureRegion",
    },
  },
  "backupStatusGet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupStatus",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceType",
        "wire": "resourceType",
      },
      {
        "arg": "resourceId",
        "wire": "resourceId",
      },
      {
        "arg": "poLogicalName",
        "wire": "poLogicalName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2017-07-01",
    ],
    "pathArgs": {
      "azureRegion": "azureRegion",
    },
  },
  "featureSupportValidate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{azureRegion}/backupValidateFeatures",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "featureType",
        "wire": "featureType",
      },
      {
        "arg": "vmSize",
        "wire": "vmSize",
      },
      {
        "arg": "vmSku",
        "wire": "vmSku",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2017-07-01",
    ],
    "pathArgs": {
      "azureRegion": "azureRegion",
    },
  },
  "capabilities": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.RecoveryServices/locations/{location}/capabilities",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "properties",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-01-31-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/locations/{location}/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "name",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "aadPropertiesGet": {
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "locations/backupAadProperties",
    "instancePath": "/providers/Microsoft.RecoveryServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-01-15",
      "2021-11-15",
      "2018-12-20",
    ],
    "fieldVersions": [],
  },
  "trigger": {
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "locations/backupCrossRegionRestore",
    "instancePath": "/providers/Microsoft.RecoveryServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-01-15",
      "2021-11-15",
      "2018-12-20",
    ],
    "fieldVersions": [],
  },
  "backupCrrJobDetailsGet": {
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "locations/backupCrrJob",
    "instancePath": "/providers/Microsoft.RecoveryServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-01-15",
      "2021-11-15",
      "2018-12-20",
    ],
    "fieldVersions": [],
  },
  "backupCrrJobsList": {
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "locations/backupCrrJobs",
    "instancePath": "/providers/Microsoft.RecoveryServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-01-15",
      "2021-11-15",
      "2018-12-20",
    ],
    "fieldVersions": [],
  },
  "validate": {
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "locations/backupPreValidateProtection",
    "instancePath": "/providers/Microsoft.RecoveryServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2017-07-01",
    ],
    "fieldVersions": [],
  },
  "backupStatusGet": {
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "locations/backupStatus",
    "instancePath": "/providers/Microsoft.RecoveryServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2017-07-01",
    ],
    "fieldVersions": [],
  },
  "featureSupportValidate": {
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "locations/backupValidateFeatures",
    "instancePath": "/providers/Microsoft.RecoveryServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-10-01",
      "2026-08-31-preview",
      "2026-08-01",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-31-preview",
      "2026-01-01",
      "2025-08-01",
      "2025-02-28-preview",
      "2025-02-01",
      "2025-01-01",
      "2024-11-01-preview",
      "2024-10-01",
      "2024-07-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-01-preview",
      "2022-06-01-preview",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-01",
      "2021-12-01",
      "2021-10-01",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-02-01-preview",
      "2021-02-01",
      "2017-07-01",
    ],
    "fieldVersions": [],
  },
  "capabilities": {
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "locations/capabilities",
    "instancePath": "/providers/Microsoft.RecoveryServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-01-31-preview",
    ],
    "fieldVersions": [],
  },
  "checkNameAvailability": {
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "locations/checkNameAvailability",
    "instancePath": "/providers/Microsoft.RecoveryServices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-31-preview",
      "2026-08-31-preview",
      "2026-07-01",
      "2026-05-31-preview",
      "2026-05-01",
      "2026-03-31-preview",
      "2026-02-01",
      "2026-01-01",
      "2025-08-01",
      "2025-02-01",
      "2025-01-01",
      "2024-10-01",
      "2024-09-30-preview",
      "2024-04-30-preview",
      "2024-04-01",
      "2024-02-01",
      "2024-01-01",
      "2023-08-01",
      "2023-06-01",
      "2023-04-01",
      "2023-02-01",
      "2023-01-01",
      "2022-10-01",
      "2022-09-30-preview",
      "2022-09-10",
      "2022-08-01",
      "2022-05-01",
      "2022-04-01",
      "2022-03-01",
      "2022-02-01",
      "2022-01-31-preview",
      "2022-01-01",
      "2021-12-01",
      "2021-11-01-preview",
      "2021-08-01",
      "2021-07-01",
      "2021-06-01",
      "2021-04-01",
      "2021-03-01",
      "2021-02-10",
      "2021-01-01",
      "2020-10-01",
      "2020-02-02",
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
};

const CrrAccessTokenInput = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ),
  "accessTokenString": z.string().describe(
    "Access token used for authentication",
  ).nullish(),
  "subscriptionId": z.string().describe("Subscription Id of the source vault")
    .nullish(),
  "resourceGroupName": z.string().describe(
    "Resource Group name of the source vault",
  ).nullish(),
  "resourceName": z.string().describe("Resource Name of the source vault")
    .nullish(),
  "resourceId": z.string().describe("Resource Id of the source vault")
    .nullish(),
  "protectionContainerId": z.number().int().describe(
    "Protected item container id",
  ).nullish(),
  "recoveryPointId": z.string().describe("Recovery Point Id").nullish(),
  "recoveryPointTime": z.string().describe("Recovery Point Time").nullish(),
  "containerName": z.string().describe("Container Unique name").nullish(),
  "containerType": z.string().describe("Container Type").nullish(),
  "backupManagementType": z.string().describe("Backup Management Type")
    .nullish(),
  "datasourceType": z.string().describe("Datasource Type").nullish(),
  "datasourceName": z.string().describe("Datasource Friendly Name").nullish(),
  "datasourceId": z.string().describe("Datasource Id").nullish(),
  "datasourceContainerName": z.string().describe(
    "Datasource Container Unique Name",
  ).nullish(),
  "coordinatorServiceStampId": z.string().describe(
    "CoordinatorServiceStampId to be used by BCM in restore call",
  ).nullish(),
  "coordinatorServiceStampUri": z.string().describe(
    "CoordinatorServiceStampUri to be used by BCM in restore call",
  ).nullish(),
  "protectionServiceStampId": z.string().describe(
    "ProtectionServiceStampId to be used by BCM in restore call",
  ).nullish(),
  "protectionServiceStampUri": z.string().describe(
    "ProtectionServiceStampUri to be used by BCM in restore call",
  ).nullish(),
  "tokenExtendedInformation": z.string().describe(
    "Extended Information about the token like FileSpec etc.",
  ).nullish(),
  "rpTierInformation": z.record(z.string(), z.string().nullable()).describe(
    "Recovery point Tier Information",
  ).nullish(),
  "rpOriginalSAOption": z.boolean().describe(
    "Recovery point information: Original SA option",
  ).nullish(),
  "rpIsManagedVirtualMachine": z.boolean().describe(
    "Recovery point information: Managed virtual machine",
  ).nullish(),
  "rpVMSizeDescription": z.string().describe(
    "Recovery point information: VM size description",
  ).nullish(),
  "bMSActiveRegion": z.string().describe("Active region name of BMS Stamp")
    .nullish(),
});

const RestoreRequestInput = z.looseObject({
  "objectType": z.string().describe(
    "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
  ),
});

const DNSZoneInput = z.object({
  "subResource": z.string().describe(
    "Subresource type for vault AzureBackup, AzureBackup_secondary or AzureSiteRecovery Known values: AzureBackup, AzureBackup_secondary, AzureSiteRecovery.",
  ).nullish(),
});

const CapabilitiesPropertiesInput = z.object({
  "dnsZones": z.array(DNSZoneInput).nullish(),
});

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
});

/** Swamp extension model for Microsoft.RecoveryServices operations. Registered at `@swamp/azure/recoveryservices/provider`. */
export const model = {
  type: "@swamp/azure/recoveryservices/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "aadPropertiesGet": {
      description: "Fetches the AAD properties from target region BCM stamp.",
      arguments: z.object({
        "azureRegion": z.string().describe("Path parameter azureRegion."),
        "$filter": z.string().describe("OData filter options.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["aadPropertiesGet"],
          OPS["aadPropertiesGet"],
          "aadPropertiesGet",
          args,
          false,
        ),
    },
    "trigger": {
      description:
        "Restores the specified backed up data in a different region as compared to where the data is backed up.",
      arguments: z.object({
        "azureRegion": z.string().describe("Path parameter azureRegion."),
        "crossRegionRestoreAccessDetails": CrrAccessTokenInput.describe(
          "Access details for cross region restore",
        ).nullish(),
        "restoreRequest": RestoreRequestInput.describe(
          "Request object for triggering restore",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["trigger"],
          OPS["trigger"],
          "trigger",
          args,
          false,
        ),
    },
    "backupCrrJobDetailsGet": {
      description: "Get CRR job details from target region.",
      arguments: z.object({
        "azureRegion": z.string().describe("Path parameter azureRegion."),
        "resourceId": z.string().describe(
          "Entire ARM resource id of the resource",
        ).nullish(),
        "jobName": z.string().describe("Job Name of the job to be fetched")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["backupCrrJobDetailsGet"],
          OPS["backupCrrJobDetailsGet"],
          "backupCrrJobDetailsGet",
          args,
          false,
        ),
    },
    "backupCrrJobsList": {
      description: "Gets the list of CRR jobs from the target region.",
      arguments: z.object({
        "azureRegion": z.string().describe("Path parameter azureRegion."),
        "$filter": z.string().describe("OData filter options.").optional(),
        "$skipToken": z.string().describe("skipToken Filter.").optional(),
        "resourceId": z.string().describe(
          "Entire ARM resource id of the resource",
        ).nullish(),
        "jobName": z.string().describe("Job Name of the job to be fetched")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["backupCrrJobsList"],
          OPS["backupCrrJobsList"],
          "backupCrrJobsList",
          args,
          false,
        ),
    },
    "validate": {
      description: "It will validate followings",
      arguments: z.object({
        "azureRegion": z.string().describe("Path parameter azureRegion."),
        "resourceType": z.string().describe(
          "ProtectedItem Type- VM, SqlDataBase, AzureFileShare etc Known values: Invalid, VM, FileFolder, AzureSqlDb, SQLDB, Exchange, Sharepoint, VMwareVM, SystemState, Client, GenericDataSource, SQLDataBase, AzureFileShare, SAPHanaDatabase, SAPAseDatabase, SAPHanaDBInstance, SQLInstance.",
        ).nullish(),
        "resourceId": z.string().describe("ARM Virtual Machine Id").nullish(),
        "vaultId": z.string().describe("ARM id of the Recovery Services Vault")
          .nullish(),
        "properties": z.string().describe(
          "Configuration of VM if any needs to be validated like OS type etc",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["validate"],
          OPS["validate"],
          "validate",
          args,
          false,
        ),
    },
    "backupStatusGet": {
      description: "Get the container backup status",
      arguments: z.object({
        "azureRegion": z.string().describe("Path parameter azureRegion."),
        "resourceType": z.string().describe(
          "Container Type - VM, SQLPaaS, DPM, AzureFileShare... Known values: Invalid, VM, FileFolder, AzureSqlDb, SQLDB, Exchange, Sharepoint, VMwareVM, SystemState, Client, GenericDataSource, SQLDataBase, AzureFileShare, SAPHanaDatabase, SAPAseDatabase, SAPHanaDBInstance, SQLInstance.",
        ).nullish(),
        "resourceId": z.string().describe(
          "Entire ARM resource id of the resource",
        ).nullish(),
        "poLogicalName": z.string().describe("Protectable Item Logical Name")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["backupStatusGet"],
          OPS["backupStatusGet"],
          "backupStatusGet",
          args,
          false,
        ),
    },
    "featureSupportValidate": {
      description:
        "It will validate if given feature with resource properties is supported in service",
      arguments: z.object({
        "azureRegion": z.string().describe("Path parameter azureRegion."),
        "featureType": z.union([
          z.string(),
          z.literal("AzureBackupGoals"),
          z.literal("AzureVMResourceBackup"),
        ]).describe("backup support feature type.").nullish(),
        "vmSize": z.string().describe(
          "Size of the resource: VM size(A/D series etc) in case of IaasVM",
        ).nullish(),
        "vmSku": z.string().describe(
          "SKUs (Premium/Managed etc) in case of IaasVM",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["featureSupportValidate"],
          OPS["featureSupportValidate"],
          "featureSupportValidate",
          args,
          false,
        ),
    },
    "capabilities": {
      description:
        "API to get details about capabilities provided by Microsoft.RecoveryServices RP",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "type": z.string().describe(
          "Describes the Resource type: Microsoft.RecoveryServices/Vaults",
        ).nullish(),
        "properties": CapabilitiesPropertiesInput.describe(
          "Capabilities information",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["capabilities"],
          OPS["capabilities"],
          "capabilities",
          args,
          false,
        ),
    },
    "checkNameAvailability": {
      description: "API to check for resource name availability.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "type": z.string().describe(
          "Describes the Resource type: Microsoft.RecoveryServices/Vaults",
        ).nullish(),
        "name": z.string().describe(
          "Resource name for which availability needs to be checked",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkNameAvailability"],
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          false,
        ),
    },
  },
};
