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

// Auto-generated extension model for @swamp/azure/dbforpostgresql/flexible-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforPostgreSQL/flexibleServers.
 *
 * Properties of a server.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforPostgreSQL/flexibleServers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
  "serversList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/capabilities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
    ],
  },
  "listByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/logFiles",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
    ],
  },
  "checkPrerequisites": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/ltrPreBackup",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "backupSettings",
        "wire": "backupSettings",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
    ],
  },
  "start": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/startLtrBackup",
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
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/checkMigrationNameAvailability",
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
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-05-01-preview",
      "2021-06-15-privatepreview",
    ],
  },
  "replicasListByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/replicas",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "restartWithFailover",
        "wire": "restartWithFailover",
      },
      {
        "arg": "failoverMode",
        "wire": "failoverMode",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
  "serversStart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/start",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
  "stop": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/stop",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
  },
  "migrateNetworkMode": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/migrateNetwork",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
    ],
  },
  "startMajorVersionUpgradePrecheck": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}/startMajorVersionUpgradePrecheck",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "targetVersion",
        "wire": "targetVersion",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "flexibleServers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/flexibleServers/{serverName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-08-01",
        null,
      ],
      [
        "tags",
        "2021-06-01",
        null,
      ],
      [
        "location",
        "2021-06-01",
        null,
      ],
      [
        "properties",
        "2021-06-01",
        null,
      ],
      [
        "properties.administratorLogin",
        "2021-06-01",
        null,
      ],
      [
        "properties.administratorLoginPassword",
        "2021-06-01",
        null,
      ],
      [
        "properties.version",
        "2021-06-01",
        null,
      ],
      [
        "properties.storage",
        "2021-06-01",
        null,
      ],
      [
        "properties.storage.storageSizeGB",
        "2021-06-01",
        null,
      ],
      [
        "properties.storage.autoGrow",
        "2024-08-01",
        null,
      ],
      [
        "properties.storage.autoGrowMaxThresholdMb",
        "2026-10-01",
        null,
      ],
      [
        "properties.storage.autoGrowIncrementPercent",
        "2026-10-01",
        null,
      ],
      [
        "properties.storage.tier",
        "2024-08-01",
        null,
      ],
      [
        "properties.storage.iops",
        "2024-08-01",
        null,
      ],
      [
        "properties.storage.throughput",
        "2024-08-01",
        null,
      ],
      [
        "properties.storage.type",
        "2024-08-01",
        null,
      ],
      [
        "properties.authConfig",
        "2022-12-01",
        null,
      ],
      [
        "properties.authConfig.activeDirectoryAuth",
        "2022-12-01",
        null,
      ],
      [
        "properties.authConfig.passwordAuth",
        "2022-12-01",
        null,
      ],
      [
        "properties.authConfig.tenantId",
        "2022-12-01",
        null,
      ],
      [
        "properties.dataEncryption",
        "2022-12-01",
        null,
      ],
      [
        "properties.dataEncryption.primaryKeyURI",
        "2022-12-01",
        null,
      ],
      [
        "properties.dataEncryption.primaryUserAssignedIdentityId",
        "2022-12-01",
        null,
      ],
      [
        "properties.dataEncryption.geoBackupKeyURI",
        "2024-08-01",
        null,
      ],
      [
        "properties.dataEncryption.geoBackupUserAssignedIdentityId",
        "2024-08-01",
        null,
      ],
      [
        "properties.dataEncryption.type",
        "2022-12-01",
        null,
      ],
      [
        "properties.dataEncryption.primaryFederatedIdentityClientId",
        "2026-10-01",
        null,
      ],
      [
        "properties.dataEncryption.geoBackupFederatedIdentityClientId",
        "2026-10-01",
        null,
      ],
      [
        "properties.backup",
        "2021-06-01",
        null,
      ],
      [
        "properties.backup.backupRetentionDays",
        "2021-06-01",
        null,
      ],
      [
        "properties.backup.geoRedundantBackup",
        "2021-06-01",
        null,
      ],
      [
        "properties.backup.immutableBackup",
        "2026-10-01",
        null,
      ],
      [
        "properties.network",
        "2021-06-01",
        null,
      ],
      [
        "properties.network.publicNetworkAccess",
        "2024-08-01",
        null,
      ],
      [
        "properties.network.delegatedSubnetResourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.network.privateDnsZoneArmResourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.highAvailability",
        "2021-06-01",
        null,
      ],
      [
        "properties.highAvailability.mode",
        "2021-06-01",
        null,
      ],
      [
        "properties.highAvailability.standbyAvailabilityZone",
        "2021-06-01",
        null,
      ],
      [
        "properties.maintenanceWindow",
        "2021-06-01",
        null,
      ],
      [
        "properties.maintenanceWindow.customWindow",
        "2021-06-01",
        null,
      ],
      [
        "properties.maintenanceWindow.startHour",
        "2021-06-01",
        null,
      ],
      [
        "properties.maintenanceWindow.startMinute",
        "2021-06-01",
        null,
      ],
      [
        "properties.maintenanceWindow.dayOfWeek",
        "2021-06-01",
        null,
      ],
      [
        "properties.sourceServerResourceId",
        "2021-06-01",
        null,
      ],
      [
        "properties.pointInTimeUTC",
        "2021-06-01",
        null,
      ],
      [
        "properties.availabilityZone",
        "2021-06-01",
        null,
      ],
      [
        "properties.replicationRole",
        "2022-12-01",
        null,
      ],
      [
        "properties.replica",
        "2024-08-01",
        null,
      ],
      [
        "properties.replica.role",
        "2024-08-01",
        null,
      ],
      [
        "properties.replica.promoteMode",
        "2024-08-01",
        null,
      ],
      [
        "properties.replica.promoteOption",
        "2024-08-01",
        null,
      ],
      [
        "properties.createMode",
        "2021-06-01",
        null,
      ],
      [
        "properties.cluster",
        "2025-08-01",
        null,
      ],
      [
        "properties.cluster.clusterSize",
        "2025-08-01",
        null,
      ],
      [
        "properties.cluster.defaultDatabaseName",
        "2025-08-01",
        null,
      ],
      [
        "properties.fipsMode",
        "2026-10-01",
        null,
      ],
      [
        "sku",
        "2021-06-01",
        null,
      ],
      [
        "sku.name",
        "2021-06-01",
        null,
      ],
      [
        "sku.tier",
        "2021-06-01",
        null,
      ],
      [
        "identity",
        "2022-12-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2022-12-01",
        null,
      ],
      [
        "identity.principalId",
        "2024-08-01",
        null,
      ],
      [
        "identity.type",
        "2022-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const StorageInput = z.object({
  "storageSizeGB": z.number().int().describe(
    "Size of storage assigned to a server.",
  ).nullish(),
  "autoGrow": z.string().describe(
    "Flag to enable or disable the automatic growth of storage size of a server when available space is nearing zero and conditions allow for automatically growing storage size. Known values: Enabled, Disabled.",
  ).nullish(),
  "autoGrowMaxThresholdMb": z.number().int().describe(
    "Maximum allocated storage size to which storage autogrow may grow, in MB. This value is not a disk-utilization trigger threshold and must be at least the effective current or requested storage size. Storage conversion uses 1 GB = 1,024 MB.",
  ).nullish(),
  "autoGrowIncrementPercent": z.number().int().describe(
    "Storage autogrow increment as a percentage of the current allocated storage size. This value is not an absolute size increment or a utilization threshold.",
  ).nullish(),
  "tier": z.string().describe(
    "Storage tier of a server. Known values: P1, P2, P3, P4, P6, P10, P15, P20, P30, P40, P50, P60, P70, P80.",
  ).nullish(),
  "iops": z.number().int().describe(
    "Maximum IOPS supported for storage. Required when type of storage is PremiumV2_LRS or UltraSSD_LRS.",
  ).nullish(),
  "throughput": z.number().int().describe(
    "Maximum throughput supported for storage. Required when type of storage is PremiumV2_LRS or UltraSSD_LRS.",
  ).nullish(),
  "type": z.string().describe(
    "Type of storage assigned to a server. Allowed values are Premium_LRS, PremiumV2_LRS, or UltraSSD_LRS. If not specified, it defaults to Premium_LRS. Known values: Premium_LRS, PremiumV2_LRS, UltraSSD_LRS.",
  ).nullish(),
});

const AuthConfigInput = z.object({
  "activeDirectoryAuth": z.string().describe(
    "Indicates if the server supports Microsoft Entra authentication. Known values: Enabled, Disabled.",
  ).nullish(),
  "passwordAuth": z.string().describe(
    "Indicates if the server supports password based authentication. Known values: Enabled, Disabled.",
  ).nullish(),
  "tenantId": z.string().describe(
    "Identifier of the tenant of the delegated resource.",
  ).nullish(),
});

const DataEncryptionInput = z.object({
  "primaryKeyURI": z.string().describe(
    "URI of the key in Azure Key Vault used for data encryption of the primary storage associated to a server.",
  ).nullish(),
  "primaryUserAssignedIdentityId": z.string().describe(
    "Identifier of the user assigned managed identity used to access the key in Azure Key Vault for data encryption of the primary storage associated to a server.",
  ).nullish(),
  "geoBackupKeyURI": z.string().describe(
    "Identifier of the user assigned managed identity used to access the key in Azure Key Vault for data encryption of the geographically redundant storage associated to a server that is configured to support geographically redundant backups.",
  ).nullish(),
  "geoBackupUserAssignedIdentityId": z.string().describe(
    "Identifier of the user assigned managed identity used to access the key in Azure Key Vault for data encryption of the geographically redundant storage associated to a server that is configured to support geographically redundant backups.",
  ).nullish(),
  "type": z.string().describe(
    "Data encryption type used by a server. Known values: SystemManaged, AzureKeyVault.",
  ).nullish(),
  "primaryFederatedIdentityClientId": z.string().describe(
    "Client id of multi-tenant Microsoft Entra application.",
  ).nullish(),
  "geoBackupFederatedIdentityClientId": z.string().describe(
    "Client id of multi-tenant Microsoft Entra application for when it is configured to support geographically redundant backups.",
  ).nullish(),
});

const BackupInput = z.object({
  "backupRetentionDays": z.number().int().describe(
    "Backup retention days for the server.",
  ).nullish(),
  "geoRedundantBackup": z.string().describe(
    "Indicates if the server is configured to create geographically redundant backups. Known values: Enabled, Disabled. Set at create; cannot change.",
  ).nullish(),
  "immutableBackup": z.string().describe(
    "Indicates if the server is configured to create immutable backups. Known values: Enabled, Disabled.",
  ).nullish(),
});

const NetworkInput = z.object({
  "publicNetworkAccess": z.string().describe(
    "Indicates if public network access is enabled or not. This is only supported for servers that are not integrated into a virtual network which is owned and provided by customer when server is deployed. Known values: Enabled, Disabled.",
  ).nullish(),
  "delegatedSubnetResourceId": z.string().describe(
    "Resource identifier of the delegated subnet. Required during creation of a new server, in case you want the server to be integrated into your own virtual network. For an update operation, you only have to provide this property if you want to change the value assigned for the private DNS zone.",
  ).nullish(),
  "privateDnsZoneArmResourceId": z.string().describe(
    "Identifier of the private DNS zone. Required during creation of a new server, in case you want the server to be integrated into your own virtual network. For an update operation, you only have to provide this property if you want to change the value assigned for the private DNS zone.",
  ).nullish(),
});

const HighAvailabilityInput = z.object({
  "mode": z.string().describe(
    "High availability mode for a server. Known values: Disabled, ZoneRedundant, SameZone.",
  ).nullish(),
  "standbyAvailabilityZone": z.string().describe(
    "Availability zone associated to the standby server created when high availability is set to SameZone or ZoneRedundant.",
  ).nullish(),
});

const MaintenanceWindowInput = z.object({
  "customWindow": z.string().describe(
    "Indicates whether custom window is enabled or disabled.",
  ).nullish(),
  "startHour": z.number().int().describe(
    "Start hour to be used for maintenance window.",
  ).nullish(),
  "startMinute": z.number().int().describe(
    "Start minute to be used for maintenance window.",
  ).nullish(),
  "dayOfWeek": z.number().int().describe(
    "Day of the week to be used for maintenance window.",
  ).nullish(),
});

const ReplicaInput = z.object({
  "role": z.string().describe(
    "Role of the server in a replication set. Known values: None, Primary, AsyncReplica, GeoAsyncReplica.",
  ).nullish(),
  "promoteMode": z.string().describe(
    "Type of operation to apply on the read replica. This property is write only. Standalone means that the read replica will be promoted to a standalone server, and will become a completely independent entity from the replication set. Switchover means that the read replica will roles with the primary server. Known values: Standalone, Switchover.",
  ).nullish(),
  "promoteOption": z.string().describe(
    "Data synchronization option to use when processing the operation specified in the promoteMode property. This property is write only. Known values: Planned, Forced.",
  ).nullish(),
});

const ClusterInput = z.object({
  "clusterSize": z.number().int().describe(
    "Number of nodes assigned to the elastic cluster.",
  ).nullish(),
  "defaultDatabaseName": z.string().describe(
    "Default database name for the elastic cluster.",
  ).nullish(),
});

const ServerPropertiesInput = z.object({
  "administratorLogin": z.string().describe(
    "Name of the login designated as the first password based administrator assigned to your instance of PostgreSQL. Must be specified the first time that you enable password based authentication on a server. Once set to a given value, it cannot be changed for the rest of the life of a server. If you disable password based authentication on a server which had it enabled, this password based role isn't deleted. Set at create; cannot change.",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "Password assigned to the administrator login. As long as password authentication is enabled, this password can be changed at any time.",
  ).nullish(),
  "version": z.string().describe("Major version of PostgreSQL database engine.")
    .nullish(),
  "storage": StorageInput.describe("Storage properties of a server.").nullish(),
  "authConfig": AuthConfigInput.describe(
    "Authentication configuration properties of a server.",
  ).nullish(),
  "dataEncryption": DataEncryptionInput.describe(
    "Data encryption properties of a server.",
  ).nullish(),
  "backup": BackupInput.describe("Backup properties of a server.").nullish(),
  "network": NetworkInput.describe(
    "Network properties of a server. Only required if you want your server to be integrated into a virtual network provided by customer.",
  ).nullish(),
  "highAvailability": HighAvailabilityInput.describe(
    "High availability properties of a server.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindowInput.describe(
    "Maintenance window properties of a server.",
  ).nullish(),
  "sourceServerResourceId": z.string().describe(
    "Identifier of the server to be used as the source of the new server. Required when 'createMode' is 'PointInTimeRestore', 'GeoRestore', 'Replica', or 'ReviveDropped'. This property is returned only when the target server is a read replica. Set at create; cannot change.",
  ).nullish(),
  "pointInTimeUTC": z.string().describe(
    "Creation time (in ISO8601 format) of the backup which you want to restore in the new server. It's required when 'createMode' is 'PointInTimeRestore', 'GeoRestore', or 'ReviveDropped'. Set at create; cannot change.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "Availability zone of a server. Set at create; cannot change.",
  ).nullish(),
  "replicationRole": z.string().describe(
    "Role of the server in a replication set. Known values: None, Primary, AsyncReplica, GeoAsyncReplica.",
  ).nullish(),
  "replica": ReplicaInput.describe(
    "Read replica properties of a server. Required only in case that you want to promote a server.",
  ).nullish(),
  "createMode": z.string().describe(
    "Creation mode of a new server. Known values: Default, Create, Update, PointInTimeRestore, GeoRestore, Replica, ReviveDropped.",
  ).nullish(),
  "cluster": ClusterInput.describe("Cluster properties of a server.").nullish(),
  "fipsMode": z.string().describe(
    "Indicates if FIPS (Federal Information Processing Standards) mode is enabled on the server. If not specified on create, it defaults to Disabled. Known values: Enabled, Disabled.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "Name by which is known a given compute size assigned to a server.",
  ),
  "tier": z.string().describe(
    "Tier of the compute assigned to a server. Known values: Burstable, GeneralPurpose, MemoryOptimized.",
  ),
});

const UserIdentityInput = z.object({
  "principalId": z.string().describe(
    "Identifier of the object of the service principal associated to the user assigned managed identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "Identifier of the client of the service principal associated to the user assigned managed identity.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({
  "userAssignedIdentities": z.record(z.string(), UserIdentityInput.nullable())
    .describe("Map of user assigned managed identities.").nullish(),
  "principalId": z.string().describe(
    "Identifier of the object of the service principal associated to the user assigned managed identity.",
  ).nullish(),
  "type": z.string().describe(
    "Types of identities associated with a server. Known values: None, UserAssigned, SystemAssigned, SystemAssigned,UserAssigned.",
  ),
});

const StorageCreate: z.ZodType = z.object({
  "storageSizeGB": z.number().int().nullish(),
  "autoGrow": z.string().nullish(),
  "autoGrowMaxThresholdMb": z.number().int().nullish(),
  "autoGrowIncrementPercent": z.number().int().nullish(),
  "tier": z.string().nullish(),
  "iops": z.number().int().nullish(),
  "throughput": z.number().int().nullish(),
  "type": z.string().nullish(),
});

const AuthConfigCreate: z.ZodType = z.object({
  "activeDirectoryAuth": z.string().nullish(),
  "passwordAuth": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const DataEncryptionCreate: z.ZodType = z.object({
  "primaryKeyURI": z.string().nullish(),
  "primaryUserAssignedIdentityId": z.string().nullish(),
  "geoBackupKeyURI": z.string().nullish(),
  "geoBackupUserAssignedIdentityId": z.string().nullish(),
  "type": z.string().nullish(),
  "primaryFederatedIdentityClientId": z.string().nullish(),
  "geoBackupFederatedIdentityClientId": z.string().nullish(),
});

const BackupCreate: z.ZodType = z.object({
  "backupRetentionDays": z.number().int().nullish(),
  "geoRedundantBackup": z.string().nullish(),
  "immutableBackup": z.string().nullish(),
});

const NetworkCreate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "delegatedSubnetResourceId": z.string().nullish(),
  "privateDnsZoneArmResourceId": z.string().nullish(),
});

const HighAvailabilityCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "standbyAvailabilityZone": z.string().nullish(),
});

const MaintenanceWindowCreate: z.ZodType = z.object({
  "customWindow": z.string().nullish(),
  "startHour": z.number().int().nullish(),
  "startMinute": z.number().int().nullish(),
  "dayOfWeek": z.number().int().nullish(),
});

const ReplicaCreate: z.ZodType = z.object({
  "role": z.string().nullish(),
  "promoteMode": z.string().nullish(),
  "promoteOption": z.string().nullish(),
});

const ClusterCreate: z.ZodType = z.object({
  "clusterSize": z.number().int().nullish(),
  "defaultDatabaseName": z.string().nullish(),
});

const ServerPropertiesCreate: z.ZodType = z.object({
  "administratorLogin": z.string().nullish(),
  "administratorLoginPassword": z.string().nullish(),
  "version": z.string().nullish(),
  "storage": StorageCreate.nullish(),
  "authConfig": AuthConfigCreate.nullish(),
  "dataEncryption": DataEncryptionCreate.nullish(),
  "backup": BackupCreate.nullish(),
  "network": NetworkCreate.nullish(),
  "highAvailability": HighAvailabilityCreate.nullish(),
  "maintenanceWindow": MaintenanceWindowCreate.nullish(),
  "sourceServerResourceId": z.string().nullish(),
  "pointInTimeUTC": z.string().nullish(),
  "availabilityZone": z.string().nullish(),
  "replicationRole": z.string().nullish(),
  "replica": ReplicaCreate.nullish(),
  "createMode": z.string().nullish(),
  "cluster": ClusterCreate.nullish(),
  "fipsMode": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const UserIdentityCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({
  "userAssignedIdentities": z.record(z.string(), UserIdentityCreate.nullable())
    .nullish(),
  "principalId": z.string().nullish(),
  "type": z.string().nullish(),
});

const SkuForPatchUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const UserIdentityUpdate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({
  "userAssignedIdentities": z.record(z.string(), UserIdentityUpdate.nullable())
    .nullish(),
  "principalId": z.string().nullish(),
  "type": z.string().nullish(),
});

const StorageUpdate: z.ZodType = z.object({
  "storageSizeGB": z.number().int().nullish(),
  "autoGrow": z.string().nullish(),
  "autoGrowMaxThresholdMb": z.number().int().nullish(),
  "autoGrowIncrementPercent": z.number().int().nullish(),
  "tier": z.string().nullish(),
  "iops": z.number().int().nullish(),
  "throughput": z.number().int().nullish(),
  "type": z.string().nullish(),
});

const BackupForPatchUpdate: z.ZodType = z.object({
  "backupRetentionDays": z.number().int().nullish(),
  "immutableBackup": z.string().nullish(),
});

const HighAvailabilityForPatchUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "standbyAvailabilityZone": z.string().nullish(),
});

const MaintenanceWindowForPatchUpdate: z.ZodType = z.object({
  "customWindow": z.string().nullish(),
  "startHour": z.number().int().nullish(),
  "startMinute": z.number().int().nullish(),
  "dayOfWeek": z.number().int().nullish(),
});

const AuthConfigForPatchUpdate: z.ZodType = z.object({
  "activeDirectoryAuth": z.string().nullish(),
  "passwordAuth": z.string().nullish(),
  "tenantId": z.string().nullish(),
});

const DataEncryptionUpdate: z.ZodType = z.object({
  "primaryKeyURI": z.string().nullish(),
  "primaryUserAssignedIdentityId": z.string().nullish(),
  "geoBackupKeyURI": z.string().nullish(),
  "geoBackupUserAssignedIdentityId": z.string().nullish(),
  "type": z.string().nullish(),
  "primaryFederatedIdentityClientId": z.string().nullish(),
  "geoBackupFederatedIdentityClientId": z.string().nullish(),
});

const ReplicaUpdate: z.ZodType = z.object({
  "role": z.string().nullish(),
  "promoteMode": z.string().nullish(),
  "promoteOption": z.string().nullish(),
});

const NetworkUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
  "delegatedSubnetResourceId": z.string().nullish(),
  "privateDnsZoneArmResourceId": z.string().nullish(),
});

const ClusterUpdate: z.ZodType = z.object({
  "clusterSize": z.number().int().nullish(),
  "defaultDatabaseName": z.string().nullish(),
});

const ServerPropertiesForPatchUpdate: z.ZodType = z.object({
  "administratorLoginPassword": z.string().nullish(),
  "version": z.string().nullish(),
  "storage": StorageUpdate.nullish(),
  "backup": BackupForPatchUpdate.nullish(),
  "highAvailability": HighAvailabilityForPatchUpdate.nullish(),
  "maintenanceWindow": MaintenanceWindowForPatchUpdate.nullish(),
  "authConfig": AuthConfigForPatchUpdate.nullish(),
  "dataEncryption": DataEncryptionUpdate.nullish(),
  "availabilityZone": z.string().nullish(),
  "createMode": z.string().nullish(),
  "sourceServerResourceId": z.string().nullish(),
  "replicationRole": z.string().nullish(),
  "replica": ReplicaUpdate.nullish(),
  "network": NetworkUpdate.nullish(),
  "cluster": ClusterUpdate.nullish(),
  "fipsMode": z.string().nullish(),
});

const BackupSettingsInput = z.object({
  "backupName": z.string().describe("Backup Name for the current backup"),
});

const BackupStoreDetailsInput = z.object({
  "sasUriList": z.array(z.string()).describe(
    "List of SAS uri of storage containers where backup data is to be streamed/copied.",
  ),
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

const Storage = z.looseObject({
  "storageSizeGB": z.number().int().describe(
    "Size of storage assigned to a server.",
  ).nullish(),
  "autoGrow": z.string().describe(
    "Flag to enable or disable the automatic growth of storage size of a server when available space is nearing zero and conditions allow for automatically growing storage size.",
  ).nullish(),
  "autoGrowMaxThresholdMb": z.number().int().describe(
    "Maximum allocated storage size to which storage autogrow may grow, in MB. This value is not a disk-utilization trigger threshold and must be at least the effective current or requested storage size. Storage conversion uses 1 GB = 1,024 MB.",
  ).nullish(),
  "autoGrowIncrementPercent": z.number().int().describe(
    "Storage autogrow increment as a percentage of the current allocated storage size. This value is not an absolute size increment or a utilization threshold.",
  ).nullish(),
  "tier": z.string().describe("Storage tier of a server.").nullish(),
  "iops": z.number().int().describe(
    "Maximum IOPS supported for storage. Required when type of storage is PremiumV2_LRS or UltraSSD_LRS.",
  ).nullish(),
  "throughput": z.number().int().describe(
    "Maximum throughput supported for storage. Required when type of storage is PremiumV2_LRS or UltraSSD_LRS.",
  ).nullish(),
  "type": z.string().describe(
    "Type of storage assigned to a server. Allowed values are Premium_LRS, PremiumV2_LRS, or UltraSSD_LRS. If not specified, it defaults to Premium_LRS.",
  ).nullish(),
});

const AuthConfig = z.looseObject({
  "activeDirectoryAuth": z.string().describe(
    "Indicates if the server supports Microsoft Entra authentication.",
  ).nullish(),
  "passwordAuth": z.string().describe(
    "Indicates if the server supports password based authentication.",
  ).nullish(),
  "tenantId": z.string().describe(
    "Identifier of the tenant of the delegated resource.",
  ).nullish(),
});

const DataEncryption = z.looseObject({
  "primaryKeyURI": z.string().describe(
    "URI of the key in Azure Key Vault used for data encryption of the primary storage associated to a server.",
  ).nullish(),
  "primaryUserAssignedIdentityId": z.string().describe(
    "Identifier of the user assigned managed identity used to access the key in Azure Key Vault for data encryption of the primary storage associated to a server.",
  ).nullish(),
  "geoBackupKeyURI": z.string().describe(
    "Identifier of the user assigned managed identity used to access the key in Azure Key Vault for data encryption of the geographically redundant storage associated to a server that is configured to support geographically redundant backups.",
  ).nullish(),
  "geoBackupUserAssignedIdentityId": z.string().describe(
    "Identifier of the user assigned managed identity used to access the key in Azure Key Vault for data encryption of the geographically redundant storage associated to a server that is configured to support geographically redundant backups.",
  ).nullish(),
  "type": z.string().describe("Data encryption type used by a server.")
    .nullish(),
  "primaryEncryptionKeyStatus": z.string().describe(
    "Status of key used by a server configured with data encryption based on customer managed key, to encrypt the primary storage associated to the server.",
  ).nullish(),
  "geoBackupEncryptionKeyStatus": z.string().describe(
    "Status of key used by a server configured with data encryption based on customer managed key, to encrypt the geographically redundant storage associated to the server when it is configured to support geographically redundant backups.",
  ).nullish(),
  "primaryFederatedIdentityClientId": z.string().describe(
    "Client id of multi-tenant Microsoft Entra application.",
  ).nullish(),
  "geoBackupFederatedIdentityClientId": z.string().describe(
    "Client id of multi-tenant Microsoft Entra application for when it is configured to support geographically redundant backups.",
  ).nullish(),
});

const Backup = z.looseObject({
  "backupRetentionDays": z.number().int().describe(
    "Backup retention days for the server.",
  ).nullish(),
  "geoRedundantBackup": z.string().describe(
    "Indicates if the server is configured to create geographically redundant backups.",
  ).nullish(),
  "immutableBackup": z.string().describe(
    "Indicates if the server is configured to create immutable backups.",
  ).nullish(),
  "earliestRestoreDate": z.string().describe(
    "Earliest restore point time (ISO8601 format) for a server.",
  ).nullish(),
});

const Network = z.looseObject({
  "publicNetworkAccess": z.string().describe(
    "Indicates if public network access is enabled or not. This is only supported for servers that are not integrated into a virtual network which is owned and provided by customer when server is deployed.",
  ).nullish(),
  "delegatedSubnetResourceId": z.string().describe(
    "Resource identifier of the delegated subnet. Required during creation of a new server, in case you want the server to be integrated into your own virtual network. For an update operation, you only have to provide this property if you want to change the value assigned for the private DNS zone.",
  ).nullish(),
  "privateDnsZoneArmResourceId": z.string().describe(
    "Identifier of the private DNS zone. Required during creation of a new server, in case you want the server to be integrated into your own virtual network. For an update operation, you only have to provide this property if you want to change the value assigned for the private DNS zone.",
  ).nullish(),
});

const HighAvailability = z.looseObject({
  "mode": z.string().describe("High availability mode for a server.").nullish(),
  "state": z.string().describe(
    "Possible states of the standby server created when high availability is set to SameZone or ZoneRedundant.",
  ).nullish(),
  "standbyAvailabilityZone": z.string().describe(
    "Availability zone associated to the standby server created when high availability is set to SameZone or ZoneRedundant.",
  ).nullish(),
});

const MaintenanceWindow = z.looseObject({
  "customWindow": z.string().describe(
    "Indicates whether custom window is enabled or disabled.",
  ).nullish(),
  "startHour": z.number().int().describe(
    "Start hour to be used for maintenance window.",
  ).nullish(),
  "startMinute": z.number().int().describe(
    "Start minute to be used for maintenance window.",
  ).nullish(),
  "dayOfWeek": z.number().int().describe(
    "Day of the week to be used for maintenance window.",
  ).nullish(),
});

const Replica = z.looseObject({
  "role": z.string().describe("Role of the server in a replication set.")
    .nullish(),
  "capacity": z.number().int().describe(
    "Maximum number of read replicas allowed for a server.",
  ).nullish(),
  "replicationState": z.string().describe(
    "Indicates the replication state of a read replica. This property is returned only when the target server is a read replica. Possible  values are Active, Broken, Catchup, Provisioning, Reconfiguring, and Updating",
  ).nullish(),
  "promoteMode": z.string().describe(
    "Type of operation to apply on the read replica. This property is write only. Standalone means that the read replica will be promoted to a standalone server, and will become a completely independent entity from the replication set. Switchover means that the read replica will roles with the primary server.",
  ).nullish(),
  "promoteOption": z.string().describe(
    "Data synchronization option to use when processing the operation specified in the promoteMode property. This property is write only.",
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

const Cluster = z.looseObject({
  "clusterSize": z.number().int().describe(
    "Number of nodes assigned to the elastic cluster.",
  ).nullish(),
  "defaultDatabaseName": z.string().describe(
    "Default database name for the elastic cluster.",
  ).nullish(),
});

const ServerProperties = z.looseObject({
  "administratorLogin": z.string().describe(
    "Name of the login designated as the first password based administrator assigned to your instance of PostgreSQL. Must be specified the first time that you enable password based authentication on a server. Once set to a given value, it cannot be changed for the rest of the life of a server. If you disable password based authentication on a server which had it enabled, this password based role isn't deleted.",
  ).nullish(),
  "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
    "Password assigned to the administrator login. As long as password authentication is enabled, this password can be changed at any time.",
  ).nullish(),
  "version": z.string().describe("Major version of PostgreSQL database engine.")
    .nullish(),
  "minorVersion": z.string().describe(
    "Minor version of PostgreSQL database engine.",
  ).nullish(),
  "state": z.string().describe("Possible states of a server.").nullish(),
  "fullyQualifiedDomainName": z.string().describe(
    "Fully qualified domain name of a server.",
  ).nullish(),
  "storage": Storage.describe("Storage properties of a server.").nullish(),
  "authConfig": AuthConfig.describe(
    "Authentication configuration properties of a server.",
  ).nullish(),
  "dataEncryption": DataEncryption.describe(
    "Data encryption properties of a server.",
  ).nullish(),
  "backup": Backup.describe("Backup properties of a server.").nullish(),
  "network": Network.describe(
    "Network properties of a server. Only required if you want your server to be integrated into a virtual network provided by customer.",
  ).nullish(),
  "highAvailability": HighAvailability.describe(
    "High availability properties of a server.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindow.describe(
    "Maintenance window properties of a server.",
  ).nullish(),
  "sourceServerResourceId": z.string().describe(
    "Identifier of the server to be used as the source of the new server. Required when 'createMode' is 'PointInTimeRestore', 'GeoRestore', 'Replica', or 'ReviveDropped'. This property is returned only when the target server is a read replica.",
  ).nullish(),
  "pointInTimeUTC": z.string().describe(
    "Creation time (in ISO8601 format) of the backup which you want to restore in the new server. It's required when 'createMode' is 'PointInTimeRestore', 'GeoRestore', or 'ReviveDropped'.",
  ).nullish(),
  "availabilityZone": z.string().describe("Availability zone of a server.")
    .nullish(),
  "replicationRole": z.string().describe(
    "Role of the server in a replication set.",
  ).nullish(),
  "replicaCapacity": z.number().int().describe(
    "Maximum number of read replicas allowed for a server.",
  ).nullish(),
  "replica": Replica.describe(
    "Read replica properties of a server. Required only in case that you want to promote a server.",
  ).nullish(),
  "createMode": z.string().describe("Creation mode of a new server.").nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "List of private endpoint connections associated with the specified server.",
  ).nullish(),
  "cluster": Cluster.describe("Cluster properties of a server.").nullish(),
  "fipsMode": z.string().describe(
    "Indicates if FIPS (Federal Information Processing Standards) mode is enabled on the server. If not specified on create, it defaults to Disabled.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "Name by which is known a given compute size assigned to a server.",
  ).nullish(),
  "tier": z.string().describe("Tier of the compute assigned to a server.")
    .nullish(),
});

const UserIdentity = z.looseObject({
  "principalId": z.string().describe(
    "Identifier of the object of the service principal associated to the user assigned managed identity.",
  ).nullish(),
  "clientId": z.string().describe(
    "Identifier of the client of the service principal associated to the user assigned managed identity.",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "userAssignedIdentities": z.record(z.string(), UserIdentity.nullable())
    .describe("Map of user assigned managed identities.").nullish(),
  "principalId": z.string().describe(
    "Identifier of the object of the service principal associated to the user assigned managed identity.",
  ).nullish(),
  "type": z.string().describe("Types of identities associated with a server.")
    .nullish(),
  "tenantId": z.string().describe("Identifier of the tenant of a server.")
    .nullish(),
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
  "properties": ServerProperties.describe("Properties of a server.").nullish(),
  "sku": Sku.describe("Compute tier and size of a server.").nullish(),
  "identity": UserAssignedIdentity.describe(
    "User assigned managed identities assigned to the server.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ServerPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
  "identity": UserAssignedIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuForPatchUpdate.nullish(),
  "identity": UserAssignedIdentityUpdate.nullish(),
  "properties": ServerPropertiesForPatchUpdate.nullish(),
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
      "Name of the login designated as the first password based administrator assigned to your instance of PostgreSQL. Must be specified the first time that you enable password based authentication on a server. Once set to a given value, it cannot be changed for the rest of the life of a server. If you disable password based authentication on a server which had it enabled, this password based role isn't deleted. Set at create; cannot change.",
    ).nullish(),
    "administratorLoginPassword": z.string().meta({ sensitive: true }).describe(
      "Password assigned to the administrator login. As long as password authentication is enabled, this password can be changed at any time.",
    ).nullish(),
    "version": z.string().describe(
      "Major version of PostgreSQL database engine.",
    ).nullish(),
    "storage": StorageInput.describe("Storage properties of a server.")
      .nullish(),
    "authConfig": z.object({
      "activeDirectoryAuth": z.string().describe(
        "Indicates if the server supports Microsoft Entra authentication. Known values: Enabled, Disabled.",
      ).nullish(),
      "passwordAuth": z.string().describe(
        "Indicates if the server supports password based authentication. Known values: Enabled, Disabled.",
      ).nullish(),
      "tenantId": z.string().describe(
        "Identifier of the tenant of the delegated resource.",
      ).nullish(),
    }).describe("Authentication configuration properties of a server.")
      .nullish(),
    "dataEncryption": DataEncryptionInput.describe(
      "Data encryption properties of a server.",
    ).nullish(),
    "backup": z.object({
      "backupRetentionDays": z.number().int().describe(
        "Backup retention days for the server.",
      ).nullish(),
      "geoRedundantBackup": z.string().describe(
        "Indicates if the server is configured to create geographically redundant backups. Known values: Enabled, Disabled. Set at create; cannot change.",
      ).nullish(),
      "immutableBackup": z.string().describe(
        "Indicates if the server is configured to create immutable backups. Known values: Enabled, Disabled.",
      ).nullish(),
    }).describe("Backup properties of a server.").nullish(),
    "network": NetworkInput.describe(
      "Network properties of a server. Only required if you want your server to be integrated into a virtual network provided by customer.",
    ).nullish(),
    "highAvailability": z.object({
      "mode": z.string().describe(
        "High availability mode for a server. Known values: Disabled, ZoneRedundant, SameZone.",
      ).nullish(),
      "standbyAvailabilityZone": z.string().describe(
        "Availability zone associated to the standby server created when high availability is set to SameZone or ZoneRedundant.",
      ).nullish(),
    }).describe("High availability properties of a server.").nullish(),
    "maintenanceWindow": z.object({
      "customWindow": z.string().describe(
        "Indicates whether custom window is enabled or disabled.",
      ).nullish(),
      "startHour": z.number().int().describe(
        "Start hour to be used for maintenance window.",
      ).nullish(),
      "startMinute": z.number().int().describe(
        "Start minute to be used for maintenance window.",
      ).nullish(),
      "dayOfWeek": z.number().int().describe(
        "Day of the week to be used for maintenance window.",
      ).nullish(),
    }).describe("Maintenance window properties of a server.").nullish(),
    "sourceServerResourceId": z.string().describe(
      "Identifier of the server to be used as the source of the new server. Required when 'createMode' is 'PointInTimeRestore', 'GeoRestore', 'Replica', or 'ReviveDropped'. This property is returned only when the target server is a read replica. Set at create; cannot change.",
    ).nullish(),
    "pointInTimeUTC": z.string().describe(
      "Creation time (in ISO8601 format) of the backup which you want to restore in the new server. It's required when 'createMode' is 'PointInTimeRestore', 'GeoRestore', or 'ReviveDropped'. Set at create; cannot change.",
    ).nullish(),
    "availabilityZone": z.string().describe(
      "Availability zone of a server. Set at create; cannot change.",
    ).nullish(),
    "replicationRole": z.string().describe(
      "Role of the server in a replication set. Known values: None, Primary, AsyncReplica, GeoAsyncReplica.",
    ).nullish(),
    "replica": ReplicaInput.describe(
      "Read replica properties of a server. Required only in case that you want to promote a server.",
    ).nullish(),
    "createMode": z.string().describe(
      "Creation mode of a new server. Known values: Default, Create, Update, PointInTimeRestore, GeoRestore, Replica, ReviveDropped.",
    ).nullish(),
    "cluster": ClusterInput.describe("Cluster properties of a server.")
      .nullish(),
    "fipsMode": z.string().describe(
      "Indicates if FIPS (Federal Information Processing Standards) mode is enabled on the server. If not specified on create, it defaults to Disabled. Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("Properties of a server.").nullish(),
  "sku": z.object({
    "name": z.string().describe(
      "Name by which is known a given compute size assigned to a server.",
    ).nullish(),
    "tier": z.string().describe(
      "Tier of the compute assigned to a server. Known values: Burstable, GeneralPurpose, MemoryOptimized.",
    ).nullish(),
  }).describe("Compute tier and size of a server.").nullish(),
  "identity": UserAssignedIdentityInput.describe(
    "User assigned managed identities assigned to the server.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.DBforPostgreSQL/flexibleServers. Registered at `@swamp/azure/dbforpostgresql/flexible-server`. */
export const model = {
  type: "@swamp/azure/dbforpostgresql/flexible-server",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.DBforPostgreSQL/flexibleServers as last read from Azure",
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
      description: "Gets information about an existing server.",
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
        "Updates an existing server. The request body can contain one or multiple of the properties present in the normal server definition.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes or drops an existing server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List flexible-server resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
    "serversList": {
      description: "Lists the capabilities available for a given server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["serversList"],
          "serversList",
          args,
          false,
        ),
    },
    "listByServer": {
      description: "Lists all captured logs for download in a server.",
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
    "checkPrerequisites": {
      description:
        "Performs all checks required for a long term retention backup operation to succeed.",
      arguments: z.object({
        "backupSettings": BackupSettingsInput.describe("Backup Settings")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkPrerequisites"],
          "checkPrerequisites",
          args,
          true,
        ),
    },
    "start": {
      description: "Initiates a long term retention backup.",
      arguments: z.object({
        "backupSettings": BackupSettingsInput.describe("Backup Settings")
          .nullish(),
        "targetDetails": BackupStoreDetailsInput.describe(
          "Backup store detail for target server.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["start"], "start", args, true),
    },
    "checkNameAvailability": {
      description:
        "Checks if a proposed migration name is valid and available.",
      arguments: z.object({
        "nameArg": z.string().describe(
          "Name of the migration to check for validity and availability.",
        ).nullish(),
        "type": z.string().describe("Type of resource.").nullish(),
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
    "replicasListByServer": {
      description: "Lists all read replicas of a server.",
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
    "restart": {
      description: "Restarts PostgreSQL database engine in a server.",
      arguments: z.object({
        "restartWithFailover": z.boolean().describe(
          "Indicates if restart the PostgreSQL database engine should failover or switch over from primary to standby. This only works if server has high availability enabled.",
        ).nullish(),
        "failoverMode": z.string().describe(
          "Failover mode. Known values: PlannedFailover, ForcedFailover, PlannedSwitchover, ForcedSwitchover.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "serversStart": {
      description: "Starts a stopped server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["serversStart"],
          "serversStart",
          args,
          true,
        ),
    },
    "stop": {
      description: "Stops a server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["stop"], "stop", args, true),
    },
    "migrateNetworkMode": {
      description:
        "Migrates an Azure Database for PostgreSQL server from VNet integration to a Private Link network model.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["migrateNetworkMode"],
          "migrateNetworkMode",
          args,
          true,
        ),
    },
    "startMajorVersionUpgradePrecheck": {
      description: "Start Major Version Upgrade Prechecks.",
      arguments: z.object({
        "targetVersion": z.string().describe(
          "The target major version to upgrade to.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startMajorVersionUpgradePrecheck"],
          "startMajorVersionUpgradePrecheck",
          args,
          true,
        ),
    },
  },
};
