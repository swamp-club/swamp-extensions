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

// Auto-generated extension model for @swamp/azure/dbformysql/flexible-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforMySQL/flexibleServers.
 *
 * Represents a server.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforMySQL/flexibleServers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/failover",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
    ],
  },
  "validateEstimateHighAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/validateEstimateHighAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "expectedStandbyAvailabilityZone",
        "wire": "expectedStandbyAvailabilityZone",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "restartWithFailover",
        "wire": "restartWithFailover",
      },
      {
        "arg": "maxFailoverSeconds",
        "wire": "maxFailoverSeconds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
  },
  "resetGtid": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/resetGtid",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "gtidSet",
        "wire": "gtidSet",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
    ],
  },
  "detachVNet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/detachVNet",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "publicNetworkAccess",
        "wire": "publicNetworkAccess",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
    ],
  },
  "backupAndExportCreate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/backupAndExport",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "backupSettings",
        "wire": "backupSettings",
      },
      {
        "arg": "targetDetails",
        "wire": "targetDetails",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2023-12-30",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
    ],
  },
  "validateBackup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/validateBackup",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2023-12-30",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
    ],
  },
  "listByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/logFiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2023-12-30",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
    ],
  },
  "cutoverMigration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/cutoverMigration",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
    ],
  },
  "batchUpdate": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/updateConfigurations",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "value",
        "wire": "value",
      },
      {
        "arg": "resetAllToDefault",
        "wire": "resetAllToDefault",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2023-12-30",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
  },
  "replicasListByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}/replicas",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DBforMySQL",
    "resourceType": "flexibleServers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMySQL/flexibleServers/{serverName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "name",
    },
    "knownApiVersions": [
      "2025-12-01-preview",
      "2025-06-01-preview",
      "2024-12-30",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-02-01-preview",
      "2023-12-30",
      "2023-12-01-preview",
      "2023-10-01-preview",
      "2023-06-30",
      "2023-06-01-preview",
      "2022-09-30-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-05-01-preview",
      "2021-05-01",
      "2020-07-01-privatepreview",
      "2020-07-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-12-30",
        null,
      ],
      [
        "tags",
        "2021-05-01",
        null,
      ],
      [
        "location",
        "2021-05-01",
        null,
      ],
      [
        "properties",
        "2021-05-01",
        null,
      ],
      [
        "properties.administratorLogin",
        "2021-05-01",
        null,
      ],
      [
        "properties.administratorLoginPassword",
        "2021-05-01",
        null,
      ],
      [
        "properties.version",
        "2021-05-01",
        null,
      ],
      [
        "properties.availabilityZone",
        "2021-05-01",
        null,
      ],
      [
        "properties.createMode",
        "2021-05-01",
        null,
      ],
      [
        "properties.sourceServerResourceId",
        "2021-05-01",
        null,
      ],
      [
        "properties.restorePointInTime",
        "2021-05-01",
        null,
      ],
      [
        "properties.replicationRole",
        "2021-05-01",
        null,
      ],
      [
        "properties.dataEncryption",
        "2021-05-01",
        null,
      ],
      [
        "properties.dataEncryption.primaryUserAssignedIdentityId",
        "2021-05-01",
        null,
      ],
      [
        "properties.dataEncryption.primaryKeyURI",
        "2021-05-01",
        null,
      ],
      [
        "properties.dataEncryption.geoBackupUserAssignedIdentityId",
        "2021-05-01",
        null,
      ],
      [
        "properties.dataEncryption.geoBackupKeyURI",
        "2021-05-01",
        null,
      ],
      [
        "properties.dataEncryption.type",
        "2021-05-01",
        null,
      ],
      [
        "properties.databasePort",
        "2024-12-30",
        null,
      ],
      [
        "properties.storage",
        "2021-05-01",
        null,
      ],
      [
        "properties.storage.storageSizeGB",
        "2021-05-01",
        null,
      ],
      [
        "properties.storage.iops",
        "2021-05-01",
        null,
      ],
      [
        "properties.storage.autoGrow",
        "2021-05-01",
        null,
      ],
      [
        "properties.storage.logOnDisk",
        "2022-01-01",
        null,
      ],
      [
        "properties.storage.autoIoScaling",
        "2022-01-01",
        null,
      ],
      [
        "properties.storage.storageRedundancy",
        "2024-12-30",
        null,
      ],
      [
        "properties.backup",
        "2021-05-01",
        null,
      ],
      [
        "properties.backup.backupRetentionDays",
        "2021-05-01",
        null,
      ],
      [
        "properties.backup.backupIntervalHours",
        "2023-12-30",
        null,
      ],
      [
        "properties.backup.geoRedundantBackup",
        "2021-05-01",
        null,
      ],
      [
        "properties.highAvailability",
        "2021-05-01",
        null,
      ],
      [
        "properties.highAvailability.mode",
        "2021-05-01",
        null,
      ],
      [
        "properties.highAvailability.standbyAvailabilityZone",
        "2021-05-01",
        null,
      ],
      [
        "properties.highAvailability.replicationMode",
        "2025-06-01-preview",
        null,
      ],
      [
        "properties.network",
        "2021-05-01",
        null,
      ],
      [
        "properties.network.publicNetworkAccess",
        "2023-06-30",
        null,
      ],
      [
        "properties.network.delegatedSubnetResourceId",
        "2021-05-01",
        null,
      ],
      [
        "properties.network.privateDnsZoneResourceId",
        "2021-05-01",
        null,
      ],
      [
        "properties.maintenancePolicy",
        "2024-12-30",
        null,
      ],
      [
        "properties.maintenancePolicy.patchStrategy",
        "2024-12-30",
        null,
      ],
      [
        "properties.maintenanceWindow",
        "2021-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.customWindow",
        "2021-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.startHour",
        "2021-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.startMinute",
        "2021-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.dayOfWeek",
        "2021-05-01",
        null,
      ],
      [
        "properties.maintenanceWindow.batchOfMaintenance",
        "2024-12-30",
        null,
      ],
      [
        "properties.importSourceProperties",
        "2023-06-30",
        null,
      ],
      [
        "properties.importSourceProperties.storageType",
        "2023-06-30",
        null,
      ],
      [
        "properties.importSourceProperties.storageUrl",
        "2023-06-30",
        null,
      ],
      [
        "properties.importSourceProperties.sasToken",
        "2023-06-30",
        null,
      ],
      [
        "properties.importSourceProperties.dataDirPath",
        "2023-06-30",
        null,
      ],
      [
        "properties.lowerCaseTableNames",
        "2025-06-01-preview",
        null,
      ],
      [
        "identity",
        "2021-05-01",
        null,
      ],
      [
        "identity.type",
        "2021-05-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-05-01",
        null,
      ],
      [
        "sku",
        "2021-05-01",
        null,
      ],
      [
        "sku.name",
        "2021-05-01",
        null,
      ],
      [
        "sku.tier",
        "2021-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DataEncryptionInput = z.object({
  "primaryUserAssignedIdentityId": z.string().describe(
    "Primary user identity resource id",
  ).nullish(),
  "primaryKeyURI": z.string().describe("Primary key uri").nullish(),
  "geoBackupUserAssignedIdentityId": z.string().describe(
    "Geo backup user identity resource id as identity can't cross region, need identity in same region as geo backup",
  ).nullish(),
  "geoBackupKeyURI": z.string().describe(
    "Geo backup key uri as key vault can't cross region, need cmk in same region as geo backup",
  ).nullish(),
  "type": z.enum(["AzureKeyVault", "SystemManaged"]).describe(
    "The key type, AzureKeyVault for enable cmk, SystemManaged for disable cmk.",
  ).nullish(),
});

const StorageInput = z.object({
  "storageSizeGB": z.number().int().describe(
    "Max storage size allowed for a server.",
  ).nullish(),
  "iops": z.number().int().describe("Storage IOPS for a server.").nullish(),
  "autoGrow": z.string().describe(
    "Enable Storage Auto Grow or not. Known values: Enabled, Disabled.",
  ).nullish(),
  "logOnDisk": z.string().describe(
    "Enable Log On Disk or not. Known values: Enabled, Disabled.",
  ).nullish(),
  "autoIoScaling": z.string().describe(
    "Enable IO Auto Scaling or not. Known values: Enabled, Disabled.",
  ).nullish(),
  "storageRedundancy": z.string().describe(
    "The redundant type of the server storage. The parameter is used for server creation. Known values: LocalRedundancy, ZoneRedundancy. Set at create; cannot change.",
  ).nullish(),
});

const BackupInput = z.object({
  "backupRetentionDays": z.number().int().describe(
    "Backup retention days for the server.",
  ).nullish(),
  "backupIntervalHours": z.number().int().describe(
    "Backup interval hours for the server.",
  ).nullish(),
  "geoRedundantBackup": z.string().describe(
    "Whether or not geo redundant backup is enabled. Known values: Enabled, Disabled.",
  ).nullish(),
});

const HighAvailabilityInput = z.object({
  "mode": z.string().describe(
    "High availability mode for a server. Known values: Disabled, ZoneRedundant, SameZone.",
  ).nullish(),
  "standbyAvailabilityZone": z.string().describe(
    "Availability zone of the standby server.",
  ).nullish(),
  "replicationMode": z.string().describe(
    "HA Replication mode for a server. Known values: BinaryLog, RedoLog.",
  ).nullish(),
});

const NetworkInput = z.object({
  "publicNetworkAccess": z.string().describe(
    "Whether or not public network access is allowed for this server. Value is 'Disabled' when server has VNet integration. Known values: Enabled, Disabled.",
  ).nullish(),
  "delegatedSubnetResourceId": z.string().describe(
    "Delegated subnet resource id used to setup vnet for a server.",
  ).nullish(),
  "privateDnsZoneResourceId": z.string().describe(
    "Private DNS zone resource id.",
  ).nullish(),
});

const MaintenancePolicyInput = z.object({
  "patchStrategy": z.string().describe(
    "The patch strategy of this server Known values: Regular, VirtualCanary.",
  ).nullish(),
});

const MaintenanceWindowInput = z.object({
  "customWindow": z.string().describe(
    "indicates whether custom window is enabled or disabled",
  ).nullish(),
  "startHour": z.number().int().describe("start hour for maintenance window")
    .nullish(),
  "startMinute": z.number().int().describe(
    "start minute for maintenance window",
  ).nullish(),
  "dayOfWeek": z.number().int().describe("day of week for maintenance window")
    .nullish(),
  "batchOfMaintenance": z.string().describe(
    "The batch of maintenance when enabled the custom managed maintenance window of a server. Known values: Default, Batch1, Batch2.",
  ).nullish(),
});

const ImportSourcePropertiesInput = z.object({
  "storageType": z.string().describe(
    "Storage type of import source. Known values: AzureBlob. Set at create; cannot change.",
  ).nullish(),
  "storageUrl": z.string().describe(
    "Uri of the import source storage. Set at create; cannot change.",
  ).nullish(),
  "sasToken": z.string().meta({ sensitive: true }).describe(
    "Sas token for accessing source storage. Read and list permissions are required for sas token. Set at create; cannot change.",
  ).nullish(),
  "dataDirPath": z.string().describe(
    "Relative path of data directory in storage. Set at create; cannot change.",
  ).nullish(),
});

const ServerPropertiesInput = z.object({
  "administratorLogin": z.string().describe(
    "The administrator's login name of a server. Can only be specified when the server is being created (and is required for creation). Set at create; cannot change.",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator login (required for server creation).",
  ).nullish(),
  "version": z.string().describe(
    "Major version of MySQL. 8.0.21 stands for MySQL 8.0, 5.7.44 stands for MySQL 5.7 Known values: 5.7, 8.0.21, 8.4.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "availability Zone information of the server. Set at create; cannot change.",
  ).nullish(),
  "createMode": z.string().describe(
    "The mode to create a new MySQL server. Known values: Default, PointInTimeRestore, Replica, GeoRestore, Rename. Set at create; cannot change.",
  ).nullish(),
  "sourceServerResourceId": z.string().describe(
    "The source MySQL server id. Set at create; cannot change.",
  ).nullish(),
  "restorePointInTime": z.string().describe(
    "Restore point creation time (ISO8601 format), specifying the time to restore from. Set at create; cannot change.",
  ).nullish(),
  "replicationRole": z.string().describe(
    "The replication role. Known values: None, Source, Replica.",
  ).nullish(),
  "dataEncryption": DataEncryptionInput.describe("The Data Encryption for CMK.")
    .nullish(),
  "databasePort": z.number().int().describe(
    "The server database port. Can only be specified when the server is being created. Set at create; cannot change.",
  ).nullish(),
  "storage": StorageInput.describe("Storage related properties of a server.")
    .nullish(),
  "backup": BackupInput.describe("Backup related properties of a server.")
    .nullish(),
  "highAvailability": HighAvailabilityInput.describe(
    "High availability related properties of a server.",
  ).nullish(),
  "network": NetworkInput.describe(
    "Network related properties of a server. Set at create; cannot change.",
  ).nullish(),
  "maintenancePolicy": MaintenancePolicyInput.describe(
    "Maintenance policy of a server.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindowInput.describe(
    "Maintenance window of a server. Known issue: cannot be set during server creation or updated with other properties during server update; must be updated separately.",
  ).nullish(),
  "importSourceProperties": ImportSourcePropertiesInput.describe(
    "Source properties for import from storage.",
  ).nullish(),
  "lowerCaseTableNames": z.number().int().describe(
    "The mysql parameter lower_case_table_names. Can only be specified when the server is being created. Allowed values 1 or 2. Set at create; cannot change.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const MySQLServerIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity. Known values: UserAssigned.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe("Metadata of user assigned identity.").nullish(),
});

const MySQLServerSkuInput = z.object({
  "name": z.string().describe("The name of the sku, e.g. Standard_D32s_v3."),
  "tier": z.string().describe(
    "The tier of the particular SKU, e.g. GeneralPurpose. Known values: Burstable, GeneralPurpose, MemoryOptimized.",
  ),
});

const DataEncryptionCreate: z.ZodType = z.object({
  "primaryUserAssignedIdentityId": z.string().nullish(),
  "primaryKeyURI": z.string().nullish(),
  "geoBackupUserAssignedIdentityId": z.string().nullish(),
  "geoBackupKeyURI": z.string().nullish(),
  "type": z.string().nullish(),
});

const StorageCreate: z.ZodType = z.object({
  "storageSizeGB": z.number().int().nullish(),
  "iops": z.number().int().nullish(),
  "autoGrow": z.string().nullish(),
  "logOnDisk": z.string().nullish(),
  "autoIoScaling": z.string().nullish(),
  "storageRedundancy": z.string().nullish(),
});

const BackupCreate: z.ZodType = z.object({
  "backupRetentionDays": z.number().int().nullish(),
  "backupIntervalHours": z.number().int().nullish(),
  "geoRedundantBackup": z.string().nullish(),
});

const HighAvailabilityCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "standbyAvailabilityZone": z.string().nullish(),
  "replicationMode": z.string().nullish(),
});

const NetworkCreate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "delegatedSubnetResourceId": z.string().nullish(),
  "privateDnsZoneResourceId": z.string().nullish(),
});

const MaintenancePolicyCreate: z.ZodType = z.object({
  "patchStrategy": z.string().nullish(),
});

const MaintenanceWindowCreate: z.ZodType = z.object({
  "customWindow": z.string().nullish(),
  "startHour": z.number().int().nullish(),
  "startMinute": z.number().int().nullish(),
  "dayOfWeek": z.number().int().nullish(),
  "batchOfMaintenance": z.string().nullish(),
});

const ImportSourcePropertiesCreate: z.ZodType = z.object({
  "storageType": z.string().nullish(),
  "storageUrl": z.string().nullish(),
  "sasToken": z.string().nullish(),
  "dataDirPath": z.string().nullish(),
});

const ServerPropertiesCreate: z.ZodType = z.object({
  "administratorLogin": z.string().nullish(),
  "administratorLoginPassword": z.string().nullish(),
  "version": z.string().nullish(),
  "availabilityZone": z.string().nullish(),
  "createMode": z.string().nullish(),
  "sourceServerResourceId": z.string().nullish(),
  "restorePointInTime": z.string().nullish(),
  "replicationRole": z.string().nullish(),
  "dataEncryption": DataEncryptionCreate.nullish(),
  "databasePort": z.number().int().nullish(),
  "storage": StorageCreate.nullish(),
  "backup": BackupCreate.nullish(),
  "highAvailability": HighAvailabilityCreate.nullish(),
  "network": NetworkCreate.nullish(),
  "maintenancePolicy": MaintenancePolicyCreate.nullish(),
  "maintenanceWindow": MaintenanceWindowCreate.nullish(),
  "importSourceProperties": ImportSourcePropertiesCreate.nullish(),
  "lowerCaseTableNames": z.number().int().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const MySQLServerIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const MySQLServerSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const MySQLServerIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const MySQLServerSkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const StorageUpdate: z.ZodType = z.object({
  "storageSizeGB": z.number().int().nullish(),
  "iops": z.number().int().nullish(),
  "autoGrow": z.string().nullish(),
  "logOnDisk": z.string().nullish(),
  "autoIoScaling": z.string().nullish(),
});

const BackupUpdate: z.ZodType = z.object({
  "backupRetentionDays": z.number().int().nullish(),
  "backupIntervalHours": z.number().int().nullish(),
  "geoRedundantBackup": z.string().nullish(),
});

const HighAvailabilityUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "standbyAvailabilityZone": z.string().nullish(),
  "replicationMode": z.string().nullish(),
});

const MaintenancePolicyUpdate: z.ZodType = z.object({
  "patchStrategy": z.string().nullish(),
});

const MaintenanceWindowUpdate: z.ZodType = z.object({
  "customWindow": z.string().nullish(),
  "startHour": z.number().int().nullish(),
  "startMinute": z.number().int().nullish(),
  "dayOfWeek": z.number().int().nullish(),
  "batchOfMaintenance": z.string().nullish(),
});

const DataEncryptionUpdate: z.ZodType = z.object({
  "primaryUserAssignedIdentityId": z.string().nullish(),
  "primaryKeyURI": z.string().nullish(),
  "geoBackupUserAssignedIdentityId": z.string().nullish(),
  "geoBackupKeyURI": z.string().nullish(),
  "type": z.string().nullish(),
});

const NetworkUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "delegatedSubnetResourceId": z.string().nullish(),
  "privateDnsZoneResourceId": z.string().nullish(),
});

const ServerPropertiesForUpdateUpdate: z.ZodType = z.object({
  "administratorLoginPassword": z.string().nullish(),
  "version": z.string().nullish(),
  "storage": StorageUpdate.nullish(),
  "backup": BackupUpdate.nullish(),
  "highAvailability": HighAvailabilityUpdate.nullish(),
  "maintenancePolicy": MaintenancePolicyUpdate.nullish(),
  "maintenanceWindow": MaintenanceWindowUpdate.nullish(),
  "replicationRole": z.string().nullish(),
  "dataEncryption": DataEncryptionUpdate.nullish(),
  "network": NetworkUpdate.nullish(),
});

const BackupSettingsInput = z.object({
  "backupName": z.string().describe("The name of the backup."),
  "backupFormat": z.string().describe(
    "Backup Format for the current backup. (CollatedFormat is INTERNAL – DO NOT USE) Known values: CollatedFormat, Raw.",
  ).nullish(),
});

const BackupStoreDetailsInput = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ),
});

const ConfigurationForBatchUpdatePropertiesInput = z.object({
  "value": z.string().describe("Value of the configuration.").nullish(),
  "source": z.string().describe("Source of the configuration.").nullish(),
});

const ConfigurationForBatchUpdateInput = z.object({
  "name": z.string().describe("Name of the configuration.").nullish(),
  "properties": ConfigurationForBatchUpdatePropertiesInput.describe(
    "The properties can be updated for a configuration.",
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

const DataEncryption = z.looseObject({
  "primaryUserAssignedIdentityId": z.string().describe(
    "Primary user identity resource id",
  ).nullish(),
  "primaryKeyURI": z.string().describe("Primary key uri").nullish(),
  "geoBackupUserAssignedIdentityId": z.string().describe(
    "Geo backup user identity resource id as identity can't cross region, need identity in same region as geo backup",
  ).nullish(),
  "geoBackupKeyURI": z.string().describe(
    "Geo backup key uri as key vault can't cross region, need cmk in same region as geo backup",
  ).nullish(),
  "type": z.string().describe(
    "The key type, AzureKeyVault for enable cmk, SystemManaged for disable cmk.",
  ).nullish(),
});

const Storage = z.looseObject({
  "storageSizeGB": z.number().int().describe(
    "Max storage size allowed for a server.",
  ).nullish(),
  "iops": z.number().int().describe("Storage IOPS for a server.").nullish(),
  "autoGrow": z.string().describe("Enable Storage Auto Grow or not.").nullish(),
  "logOnDisk": z.string().describe("Enable Log On Disk or not.").nullish(),
  "storageSku": z.string().describe("The sku name of the server storage.")
    .nullish(),
  "autoIoScaling": z.string().describe("Enable IO Auto Scaling or not.")
    .nullish(),
  "storageRedundancy": z.string().describe(
    "The redundant type of the server storage. The parameter is used for server creation.",
  ).nullish(),
});

const Backup = z.looseObject({
  "backupRetentionDays": z.number().int().describe(
    "Backup retention days for the server.",
  ).nullish(),
  "backupIntervalHours": z.number().int().describe(
    "Backup interval hours for the server.",
  ).nullish(),
  "geoRedundantBackup": z.string().describe(
    "Whether or not geo redundant backup is enabled.",
  ).nullish(),
  "earliestRestoreDate": z.string().describe(
    "Earliest restore point creation time (ISO8601 format)",
  ).nullish(),
});

const HighAvailability = z.looseObject({
  "mode": z.string().describe("High availability mode for a server.").nullish(),
  "state": z.string().describe("The state of server high availability.")
    .nullish(),
  "standbyAvailabilityZone": z.string().describe(
    "Availability zone of the standby server.",
  ).nullish(),
  "replicationMode": z.string().describe("HA Replication mode for a server.")
    .nullish(),
});

const Network = z.looseObject({
  "publicNetworkAccess": z.string().describe(
    "Whether or not public network access is allowed for this server. Value is 'Disabled' when server has VNet integration.",
  ).nullish(),
  "delegatedSubnetResourceId": z.string().describe(
    "Delegated subnet resource id used to setup vnet for a server.",
  ).nullish(),
  "privateDnsZoneResourceId": z.string().describe(
    "Private DNS zone resource id.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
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

const MaintenancePolicy = z.looseObject({
  "patchStrategy": z.string().describe("The patch strategy of this server")
    .nullish(),
});

const MaintenanceWindow = z.looseObject({
  "customWindow": z.string().describe(
    "indicates whether custom window is enabled or disabled",
  ).nullish(),
  "startHour": z.number().int().describe("start hour for maintenance window")
    .nullish(),
  "startMinute": z.number().int().describe(
    "start minute for maintenance window",
  ).nullish(),
  "dayOfWeek": z.number().int().describe("day of week for maintenance window")
    .nullish(),
  "batchOfMaintenance": z.string().describe(
    "The batch of maintenance when enabled the custom managed maintenance window of a server.",
  ).nullish(),
});

const ImportSourceProperties = z.looseObject({
  "storageType": z.string().describe("Storage type of import source.")
    .nullish(),
  "storageUrl": z.string().describe("Uri of the import source storage.")
    .nullish(),
  "sasToken": z.string().meta({ sensitive: true }).describe(
    "Sas token for accessing source storage. Read and list permissions are required for sas token.",
  ).nullish(),
  "dataDirPath": z.string().describe(
    "Relative path of data directory in storage.",
  ).nullish(),
});

const ServerProperties = z.looseObject({
  "administratorLogin": z.string().describe(
    "The administrator's login name of a server. Can only be specified when the server is being created (and is required for creation).",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "The password of the administrator login (required for server creation).",
  ).nullish(),
  "version": z.string().describe(
    "Major version of MySQL. 8.0.21 stands for MySQL 8.0, 5.7.44 stands for MySQL 5.7",
  ).nullish(),
  "fullVersion": z.string().describe("Major version and actual engine version")
    .nullish(),
  "availabilityZone": z.string().describe(
    "availability Zone information of the server.",
  ).nullish(),
  "createMode": z.string().describe("The mode to create a new MySQL server.")
    .nullish(),
  "sourceServerResourceId": z.string().describe("The source MySQL server id.")
    .nullish(),
  "restorePointInTime": z.string().describe(
    "Restore point creation time (ISO8601 format), specifying the time to restore from.",
  ).nullish(),
  "replicationRole": z.string().describe("The replication role.").nullish(),
  "replicaCapacity": z.number().int().describe(
    "The maximum number of replicas that a primary server can have.",
  ).nullish(),
  "dataEncryption": DataEncryption.describe("The Data Encryption for CMK.")
    .nullish(),
  "state": z.string().describe("The state of a server.").nullish(),
  "fullyQualifiedDomainName": z.string().describe(
    "The fully qualified domain name of a server.",
  ).nullish(),
  "databasePort": z.number().int().describe(
    "The server database port. Can only be specified when the server is being created.",
  ).nullish(),
  "storage": Storage.describe("Storage related properties of a server.")
    .nullish(),
  "backup": Backup.describe("Backup related properties of a server.").nullish(),
  "highAvailability": HighAvailability.describe(
    "High availability related properties of a server.",
  ).nullish(),
  "network": Network.describe("Network related properties of a server.")
    .nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "PrivateEndpointConnections related properties of a server.",
  ).nullish(),
  "maintenancePolicy": MaintenancePolicy.describe(
    "Maintenance policy of a server.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindow.describe(
    "Maintenance window of a server. Known issue: cannot be set during server creation or updated with other properties during server update; must be updated separately.",
  ).nullish(),
  "importSourceProperties": ImportSourceProperties.describe(
    "Source properties for import from storage.",
  ).nullish(),
  "lowerCaseTableNames": z.number().int().describe(
    "The mysql parameter lower_case_table_names. Can only be specified when the server is being created. Allowed values 1 or 2.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe("Principal Id of user assigned identity")
    .nullish(),
  "clientId": z.string().describe("Client Id of user assigned identity")
    .nullish(),
});

const MySQLServerIdentity = z.looseObject({
  "principalId": z.string().describe("ObjectId from the KeyVault").nullish(),
  "tenantId": z.string().describe("TenantId from the KeyVault").nullish(),
  "type": z.string().describe("Type of managed service identity.").nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe("Metadata of user assigned identity.").nullish(),
});

const MySQLServerSku = z.looseObject({
  "name": z.string().describe("The name of the sku, e.g. Standard_D32s_v3.")
    .nullish(),
  "tier": z.string().describe(
    "The tier of the particular SKU, e.g. GeneralPurpose.",
  ).nullish(),
});

const Server = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the server.").nullish(),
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
  "properties": ServerProperties.describe("Properties of the server.")
    .nullish(),
  "identity": MySQLServerIdentity.describe("The cmk identity for the server.")
    .nullish(),
  "sku": MySQLServerSku.describe("The SKU (pricing tier) of the server.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ServerPropertiesCreate.nullish(),
  "identity": MySQLServerIdentityCreate.nullish(),
  "sku": MySQLServerSkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": MySQLServerIdentityUpdate.nullish(),
  "sku": MySQLServerSkuUpdate.nullish(),
  "properties": ServerPropertiesForUpdateUpdate.nullish(),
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
    "Name of the flexible-server (path parameter serverName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "administratorLogin": z.string().describe(
      "The administrator's login name of a server. Can only be specified when the server is being created (and is required for creation). Set at create; cannot change.",
    ).nullish(),
    "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
      "The password of the administrator login (required for server creation).",
    ).nullish(),
    "version": z.string().describe(
      "Major version of MySQL. 8.0.21 stands for MySQL 8.0, 5.7.44 stands for MySQL 5.7 Known values: 5.7, 8.0.21, 8.4.",
    ).nullish(),
    "availabilityZone": z.string().describe(
      "availability Zone information of the server. Set at create; cannot change.",
    ).nullish(),
    "createMode": z.string().describe(
      "The mode to create a new MySQL server. Known values: Default, PointInTimeRestore, Replica, GeoRestore, Rename. Set at create; cannot change.",
    ).nullish(),
    "sourceServerResourceId": z.string().describe(
      "The source MySQL server id. Set at create; cannot change.",
    ).nullish(),
    "restorePointInTime": z.string().describe(
      "Restore point creation time (ISO8601 format), specifying the time to restore from. Set at create; cannot change.",
    ).nullish(),
    "replicationRole": z.string().describe(
      "The replication role. Known values: None, Source, Replica.",
    ).nullish(),
    "dataEncryption": DataEncryptionInput.describe(
      "The Data Encryption for CMK.",
    ).nullish(),
    "databasePort": z.number().int().describe(
      "The server database port. Can only be specified when the server is being created. Set at create; cannot change.",
    ).nullish(),
    "storage": StorageInput.describe("Storage related properties of a server.")
      .nullish(),
    "backup": BackupInput.describe("Backup related properties of a server.")
      .nullish(),
    "highAvailability": HighAvailabilityInput.describe(
      "High availability related properties of a server.",
    ).nullish(),
    "network": NetworkInput.describe(
      "Network related properties of a server. Set at create; cannot change.",
    ).nullish(),
    "maintenancePolicy": MaintenancePolicyInput.describe(
      "Maintenance policy of a server.",
    ).nullish(),
    "maintenanceWindow": MaintenanceWindowInput.describe(
      "Maintenance window of a server. Known issue: cannot be set during server creation or updated with other properties during server update; must be updated separately.",
    ).nullish(),
    "importSourceProperties": ImportSourcePropertiesInput.describe(
      "Source properties for import from storage.",
    ).nullish(),
    "lowerCaseTableNames": z.number().int().describe(
      "The mysql parameter lower_case_table_names. Can only be specified when the server is being created. Allowed values 1 or 2. Set at create; cannot change.",
    ).nullish(),
  }).describe("Properties of the server.").nullish(),
  "identity": MySQLServerIdentityInput.describe(
    "The cmk identity for the server.",
  ).nullish(),
  "sku": MySQLServerSkuInput.describe("The SKU (pricing tier) of the server.")
    .nullish(),
});

/** Swamp extension model for Microsoft.DBforMySQL/flexibleServers. Registered at `@swamp/azure/dbformysql/flexible-server`. */
export const model = {
  type: "@swamp/azure/dbformysql/flexible-server",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DBforMySQL/flexibleServers as last read from Azure",
      schema: Server,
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
      description: "A flexible-server found by list, named from its ARM ID",
      schema: Server,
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
        "Create the flexible-server, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets information about a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the flexible-server is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates an existing server. The request body can contain one to many of the properties present in the normal server definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List flexible-server resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "failover": {
      description: "Manual failover a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["failover"], "failover", args, true),
    },
    "validateEstimateHighAvailability": {
      description: "Validate a deployment of high availability.",
      arguments: z.object({
        "expectedStandbyAvailabilityZone": z.string().describe(
          "Expected Availability zone of the standby server.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateEstimateHighAvailability"],
          "validateEstimateHighAvailability",
          args,
          true,
        ),
    },
    "restart": {
      description: "Restarts a server.",
      arguments: z.object({
        "restartWithFailover": z.string().describe(
          "Whether or not failover to standby server when restarting a server with high availability enabled. Known values: Enabled, Disabled.",
        ).nullish(),
        "maxFailoverSeconds": z.number().int().describe(
          "The maximum allowed failover time in seconds.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "start": {
      description: "Starts a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "stop": {
      description: "Stops a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "resetGtid": {
      description: "Resets GTID on a server.",
      arguments: z.object({
        "gtidSet": z.string().describe("The Gtid set of server.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resetGtid"], "resetGtid", args, true),
    },
    "detachVNet": {
      description: "Detach VNet on a server.",
      arguments: z.object({
        "publicNetworkAccess": z.string().describe(
          "Whether or not public network access is allowed for this server. Value is 'Disabled' when server has VNet integration. Known values: Enabled, Disabled.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["detachVNet"],
          "detachVNet",
          args,
          true,
          "secretResult",
        ),
    },
    "backupAndExportCreate": {
      description:
        "Exports the backup of the given server by creating a backup if not existing.",
      arguments: z.object({
        "backupSettings": BackupSettingsInput.describe("Backup Settings")
          .nullish(),
        "targetDetails": BackupStoreDetailsInput.describe(
          "Backup Target Store Details",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["backupAndExportCreate"],
          "backupAndExportCreate",
          args,
          true,
        ),
    },
    "validateBackup": {
      description: "Validates if backup can be performed for given server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateBackup"],
          "validateBackup",
          args,
          true,
        ),
    },
    "listByServer": {
      description: "List all the server log files in a given server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByServer"],
          "listByServer",
          args,
          false,
        ),
    },
    "cutoverMigration": {
      description:
        "Cutover migration for MySQL import, it will switch source elastic server DNS to flexible server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["cutoverMigration"],
          "cutoverMigration",
          args,
          true,
          "secretResult",
        ),
    },
    "batchUpdate": {
      description: "Update a list of configurations in a given server.",
      arguments: z.object({
        "value": z.array(ConfigurationForBatchUpdateInput).describe(
          "The list of server configurations.",
        ).nullish(),
        "resetAllToDefault": z.string().describe(
          "Whether to reset all server parameters to default. Known values: True, False.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["batchUpdate"],
          "batchUpdate",
          args,
          true,
        ),
    },
    "replicasListByServer": {
      description: "List all the replicas for a given server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["replicasListByServer"],
          "replicasListByServer",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
