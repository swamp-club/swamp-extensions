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

// Auto-generated extension model for @swamp/azure/oracle-database/autonomous-database
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Oracle.Database/autonomousDatabases.
 *
 * Autonomous Database resource model.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/autonomousDatabases",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "switchover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}/switchover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "peerDbId",
        "wire": "peerDbId",
      },
      {
        "arg": "peerDbOcid",
        "wire": "peerDbOcid",
      },
      {
        "arg": "peerDbLocation",
        "wire": "peerDbLocation",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "failover": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}/failover",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "peerDbId",
        "wire": "peerDbId",
      },
      {
        "arg": "peerDbOcid",
        "wire": "peerDbOcid",
      },
      {
        "arg": "peerDbLocation",
        "wire": "peerDbLocation",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "generateWallet": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}/generateWallet",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "generateType",
        "wire": "generateType",
      },
      {
        "arg": "isRegional",
        "wire": "isRegional",
      },
      {
        "arg": "password",
        "wire": "password",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "restore": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}/restore",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "timestamp",
        "wire": "timestamp",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "shrink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}/shrink",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
  },
  "changeDisasterRecoveryConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}/changeDisasterRecoveryConfiguration",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "disasterRecoveryType",
        "wire": "disasterRecoveryType",
      },
      {
        "arg": "timeSnapshotStandbyEnabledTill",
        "wire": "timeSnapshotStandbyEnabledTill",
      },
      {
        "arg": "isSnapshotStandby",
        "wire": "isSnapshotStandby",
      },
      {
        "arg": "isReplicateAutomaticBackups",
        "wire": "isReplicateAutomaticBackups",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
    ],
  },
  "action": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}/action",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "action",
        "wire": "action",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Oracle.Database",
    "resourceType": "autonomousDatabases",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/autonomousDatabases/{autonomousdatabasename}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "autonomousdatabasename": "name",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2026-05-01-preview",
      "2026-04-01-preview",
      "2026-03-01-preview",
      "2026-02-01-preview",
      "2026-01-01-preview",
      "2025-12-01-preview",
      "2025-11-15-preview",
      "2025-11-01-preview",
      "2025-09-01",
      "2025-08-15-preview",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-03-01",
      "2025-01-01-preview",
      "2024-12-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-06-01-preview",
      "2024-06-01",
      "2023-09-01",
    ],
    "fieldVersions": [
      [
        "properties.scheduledOperations",
        null,
        "2025-09-01",
      ],
      [
        "properties.scheduledOperationsList",
        "2025-09-01",
        null,
      ],
      [
        "properties.isScheduleAzUpdateToEarliest",
        "2026-06-01",
        null,
      ],
      [
        "properties.timeScheduledAzUpdate",
        "2026-06-01",
        null,
      ],
      [
        "properties.zone",
        "2026-06-01",
        null,
      ],
      [
        "properties.backupDestination",
        "2026-06-01",
        null,
      ],
      [
        "properties.resourceAnchorId",
        "2026-06-01",
        null,
      ],
      [
        "properties.networkAnchorId",
        "2026-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const CustomerContactInput = z.object({
  "email": z.string().describe(
    "The email address used by Oracle to send notifications regarding databases and infrastructure.",
  ),
});

const DayOfWeekInput = z.object({
  "name": z.string().describe(
    "Name of the day of the week. Known values: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
  ),
});

const ScheduledOperationsTypeInput = z.object({
  "dayOfWeek": DayOfWeekInput.describe("Day of week"),
  "scheduledStartTime": z.string().describe(
    "auto start time. value must be of ISO-8601 format HH:mm",
  ).nullish(),
  "scheduledStopTime": z.string().describe(
    "auto stop time. value must be of ISO-8601 format HH:mm",
  ).nullish(),
});

const LongTermBackUpScheduleDetailsInput = z.object({
  "repeatCadence": z.string().describe(
    "The frequency of the long-term backup schedule Known values: OneTime, Weekly, Monthly, Yearly.",
  ).nullish(),
  "timeOfBackup": z.string().describe(
    "The timestamp for the long-term backup schedule. For a MONTHLY cadence, months having fewer days than the provided date will have the backup taken on the last day of that month.",
  ).nullish(),
  "retentionPeriodInDays": z.number().int().describe(
    "Retention period, in days, for backups.",
  ).nullish(),
  "isDisabled": z.boolean().describe(
    "Indicates if the long-term backup schedule should be deleted. The default value is `FALSE`.",
  ).nullish(),
});

const AutonomousDatabaseBasePropertiesInput = z.looseObject({
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "Admin password.",
  ).nullish(),
  "dataBaseType": z.string().describe(
    "Database type to be created. Known values: Regular, Clone, CloneFromBackupTimestamp, CrossRegionDisasterRecovery. Set at create; cannot change.",
  ),
  "autonomousMaintenanceScheduleType": z.string().describe(
    "The maintenance schedule type of the Autonomous Database Serverless. Known values: Early, Regular.",
  ).nullish(),
  "characterSet": z.string().describe(
    "The character set for the autonomous database. Set at create; cannot change.",
  ).nullish(),
  "computeCount": z.number().describe(
    "The compute amount (CPUs) available to the database.",
  ).nullish(),
  "computeModel": z.string().describe(
    "The compute model of the Autonomous Database. Known values: ECPU, OCPU. Set at create; cannot change.",
  ).nullish(),
  "cpuCoreCount": z.number().int().describe(
    "The number of CPU cores to be made available to the database.",
  ).nullish(),
  "customerContacts": z.array(CustomerContactInput).describe(
    "Customer Contacts.",
  ).nullish(),
  "dataStorageSizeInTbs": z.number().int().describe(
    "The quantity of data in the database, in terabytes.",
  ).nullish(),
  "dataStorageSizeInGbs": z.number().int().describe(
    "The size, in gigabytes, of the data volume that will be created and attached to the database.",
  ).nullish(),
  "dbVersion": z.string().describe(
    "A valid Oracle Database version for Autonomous Database. Set at create; cannot change.",
  ).nullish(),
  "dbWorkload": z.string().describe(
    "The Autonomous Database workload type Known values: OLTP, DW, AJD, APEX, LH. Set at create; cannot change.",
  ).nullish(),
  "displayName": z.string().describe(
    "The user-friendly name for the Autonomous Database.",
  ).nullish(),
  "isAutoScalingEnabled": z.boolean().describe(
    "Indicates if auto scaling is enabled for the Autonomous Database CPU core count.",
  ).nullish(),
  "isAutoScalingForStorageEnabled": z.boolean().describe(
    "Indicates if auto scaling is enabled for the Autonomous Database storage.",
  ).nullish(),
  "peerDbId": z.string().describe(
    "The Azure resource ID of the Disaster Recovery peer database, which is located in a different region from the current peer database.",
  ).nullish(),
  "isLocalDataGuardEnabled": z.boolean().describe(
    "Indicates whether the Autonomous Database has local or called in-region Data Guard enabled.",
  ).nullish(),
  "isMtlsConnectionRequired": z.boolean().describe(
    "Specifies if the Autonomous Database requires mTLS connections.",
  ).nullish(),
  "isPreviewVersionWithServiceTermsAccepted": z.boolean().describe(
    "Specifies if the Autonomous Database preview version is being provisioned. Set at create; cannot change.",
  ).nullish(),
  "licenseModel": z.string().describe(
    "The Oracle license model that applies to the Oracle Autonomous Database. The default is LICENSE_INCLUDED. Known values: LicenseIncluded, BringYourOwnLicense.",
  ).nullish(),
  "ncharacterSet": z.string().describe(
    "The character set for the Autonomous Database. Set at create; cannot change.",
  ).nullish(),
  "scheduledOperations": ScheduledOperationsTypeInput.describe(
    "The list of scheduled operations.",
  ).nullish(),
  "scheduledOperationsList": z.array(ScheduledOperationsTypeInput).describe(
    "The list of scheduled operations.",
  ).nullish(),
  "privateEndpointIp": z.string().describe(
    "The private endpoint Ip address for the resource. Set at create; cannot change.",
  ).nullish(),
  "privateEndpointLabel": z.string().describe(
    "The resource's private endpoint label. Set at create; cannot change.",
  ).nullish(),
  "subnetId": z.string().describe("Client subnet Set at create; cannot change.")
    .nullish(),
  "vnetId": z.string().describe(
    "VNET for network connectivity Set at create; cannot change.",
  ).nullish(),
  "databaseEdition": z.string().describe(
    "The Oracle Database Edition that applies to the Autonomous databases. Known values: StandardEdition, EnterpriseEdition.",
  ).nullish(),
  "autonomousDatabaseId": z.string().describe(
    "Autonomous Database ID Set at create; cannot change.",
  ).nullish(),
  "longTermBackupSchedule": LongTermBackUpScheduleDetailsInput.describe(
    "Details for the long-term backup schedule.",
  ).nullish(),
  "localAdgAutoFailoverMaxDataLossLimit": z.number().int().describe(
    "Parameter that allows users to select an acceptable maximum data loss limit in seconds, up to which Automatic Failover will be triggered when necessary for a Local Autonomous Data Guard",
  ).nullish(),
  "openMode": z.string().describe(
    "Indicates the Autonomous Database mode. Known values: ReadOnly, ReadWrite.",
  ).nullish(),
  "permissionLevel": z.string().describe(
    "The Autonomous Database permission level. Known values: Restricted, Unrestricted.",
  ).nullish(),
  "role": z.string().describe(
    "The Data Guard role of the Autonomous Container Database or Autonomous Database, if Autonomous Data Guard is enabled. Known values: Primary, Standby, DisabledStandby, BackupCopy, SnapshotStandby.",
  ).nullish(),
  "backupRetentionPeriodInDays": z.number().int().describe(
    "Retention period, in days, for long-term backups",
  ).nullish(),
  "whitelistedIps": z.array(z.string()).describe(
    "The client IP access control list (ACL). This is an array of CIDR notations and/or IP addresses. Values should be separate strings, separated by commas. Example: ['1.1.1.1','1.1.1.0/24','1.1.2.25']",
  ).nullish(),
  "isScheduleAzUpdateToEarliest": z.boolean().describe(
    "Update AZ at the earliest available opportunity",
  ).nullish(),
  "timeScheduledAzUpdate": z.string().describe(
    "The date and time when the Autonomous Database availability zone is to be updated.",
  ).nullish(),
  "zone": z.string().describe(
    "The logical zone where the Autonomous Database is provisioned.",
  ).nullish(),
  "backupDestination": z.string().describe(
    "Backup destination for auto and long-term backups. Existing backups stay in their original destination when this value changes. Known values: OCI, AZURE.",
  ).nullish(),
  "resourceAnchorId": z.string().describe(
    "Azure Resource Anchor ID Set at create; cannot change.",
  ).nullish(),
  "networkAnchorId": z.string().describe(
    "Azure Network Anchor ID Set at create; cannot change.",
  ).nullish(),
});

const DayOfWeekUpdateInput = z.object({
  "name": z.string().describe(
    "Name of the day of the week. Known values: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
  ).nullish(),
});

const ScheduledOperationsTypeUpdateInput = z.object({
  "dayOfWeek": DayOfWeekUpdateInput.describe("Day of week").nullish(),
  "scheduledStartTime": z.string().describe(
    "auto start time. value must be of ISO-8601 format HH:mm",
  ).nullish(),
  "scheduledStopTime": z.string().describe(
    "auto stop time. value must be of ISO-8601 format HH:mm",
  ).nullish(),
});

const CustomerContactCreate: z.ZodType = z.object({
  "email": z.string().nullish(),
});

const DayOfWeekCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const ScheduledOperationsTypeCreate: z.ZodType = z.object({
  "dayOfWeek": DayOfWeekCreate.nullish(),
  "scheduledStartTime": z.string().nullish(),
  "scheduledStopTime": z.string().nullish(),
});

const LongTermBackUpScheduleDetailsCreate: z.ZodType = z.object({
  "repeatCadence": z.string().nullish(),
  "timeOfBackup": z.string().nullish(),
  "retentionPeriodInDays": z.number().int().nullish(),
  "isDisabled": z.boolean().nullish(),
});

const AutonomousDatabasePropertiesCreate: z.ZodType = z.object({
  "adminPassword": z.string().nullish(),
  "dataBaseType": z.literal("Regular"),
  "autonomousMaintenanceScheduleType": z.string().nullish(),
  "characterSet": z.string().nullish(),
  "computeCount": z.number().nullish(),
  "computeModel": z.string().nullish(),
  "cpuCoreCount": z.number().int().nullish(),
  "customerContacts": z.array(CustomerContactCreate).nullish(),
  "dataStorageSizeInTbs": z.number().int().nullish(),
  "dataStorageSizeInGbs": z.number().int().nullish(),
  "dbVersion": z.string().nullish(),
  "dbWorkload": z.string().nullish(),
  "displayName": z.string().nullish(),
  "isAutoScalingEnabled": z.boolean().nullish(),
  "isAutoScalingForStorageEnabled": z.boolean().nullish(),
  "peerDbId": z.string().nullish(),
  "isLocalDataGuardEnabled": z.boolean().nullish(),
  "isMtlsConnectionRequired": z.boolean().nullish(),
  "isPreviewVersionWithServiceTermsAccepted": z.boolean().nullish(),
  "licenseModel": z.string().nullish(),
  "ncharacterSet": z.string().nullish(),
  "scheduledOperations": ScheduledOperationsTypeCreate.nullish(),
  "scheduledOperationsList": z.array(ScheduledOperationsTypeCreate).nullish(),
  "privateEndpointIp": z.string().nullish(),
  "privateEndpointLabel": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "vnetId": z.string().nullish(),
  "databaseEdition": z.string().nullish(),
  "autonomousDatabaseId": z.string().nullish(),
  "longTermBackupSchedule": LongTermBackUpScheduleDetailsCreate.nullish(),
  "localAdgAutoFailoverMaxDataLossLimit": z.number().int().nullish(),
  "openMode": z.string().nullish(),
  "permissionLevel": z.string().nullish(),
  "role": z.string().nullish(),
  "backupRetentionPeriodInDays": z.number().int().nullish(),
  "whitelistedIps": z.array(z.string()).nullish(),
  "isScheduleAzUpdateToEarliest": z.boolean().nullish(),
  "timeScheduledAzUpdate": z.string().nullish(),
  "zone": z.string().nullish(),
  "backupDestination": z.string().nullish(),
  "resourceAnchorId": z.string().nullish(),
  "networkAnchorId": z.string().nullish(),
});

const AutonomousDatabaseClonePropertiesCreate: z.ZodType = z.object({
  "adminPassword": z.string().nullish(),
  "dataBaseType": z.literal("Clone"),
  "autonomousMaintenanceScheduleType": z.string().nullish(),
  "characterSet": z.string().nullish(),
  "computeCount": z.number().nullish(),
  "computeModel": z.string().nullish(),
  "cpuCoreCount": z.number().int().nullish(),
  "customerContacts": z.array(CustomerContactCreate).nullish(),
  "dataStorageSizeInTbs": z.number().int().nullish(),
  "dataStorageSizeInGbs": z.number().int().nullish(),
  "dbVersion": z.string().nullish(),
  "dbWorkload": z.string().nullish(),
  "displayName": z.string().nullish(),
  "isAutoScalingEnabled": z.boolean().nullish(),
  "isAutoScalingForStorageEnabled": z.boolean().nullish(),
  "peerDbId": z.string().nullish(),
  "isLocalDataGuardEnabled": z.boolean().nullish(),
  "isMtlsConnectionRequired": z.boolean().nullish(),
  "isPreviewVersionWithServiceTermsAccepted": z.boolean().nullish(),
  "licenseModel": z.string().nullish(),
  "ncharacterSet": z.string().nullish(),
  "scheduledOperations": ScheduledOperationsTypeCreate.nullish(),
  "scheduledOperationsList": z.array(ScheduledOperationsTypeCreate).nullish(),
  "privateEndpointIp": z.string().nullish(),
  "privateEndpointLabel": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "vnetId": z.string().nullish(),
  "databaseEdition": z.string().nullish(),
  "autonomousDatabaseId": z.string().nullish(),
  "longTermBackupSchedule": LongTermBackUpScheduleDetailsCreate.nullish(),
  "localAdgAutoFailoverMaxDataLossLimit": z.number().int().nullish(),
  "openMode": z.string().nullish(),
  "permissionLevel": z.string().nullish(),
  "role": z.string().nullish(),
  "backupRetentionPeriodInDays": z.number().int().nullish(),
  "whitelistedIps": z.array(z.string()).nullish(),
  "isScheduleAzUpdateToEarliest": z.boolean().nullish(),
  "timeScheduledAzUpdate": z.string().nullish(),
  "zone": z.string().nullish(),
  "backupDestination": z.string().nullish(),
  "resourceAnchorId": z.string().nullish(),
  "networkAnchorId": z.string().nullish(),
  "source": z.string().nullish(),
  "sourceId": z.string().nullish(),
  "cloneType": z.string().nullish(),
  "refreshableModel": z.string().nullish(),
  "timeUntilReconnectCloneEnabled": z.string().nullish(),
});

const AutonomousDatabaseCrossRegionDisasterRecoveryPropertiesCreate: z.ZodType =
  z.object({
    "adminPassword": z.string().nullish(),
    "dataBaseType": z.literal("CrossRegionDisasterRecovery"),
    "autonomousMaintenanceScheduleType": z.string().nullish(),
    "characterSet": z.string().nullish(),
    "computeCount": z.number().nullish(),
    "computeModel": z.string().nullish(),
    "cpuCoreCount": z.number().int().nullish(),
    "customerContacts": z.array(CustomerContactCreate).nullish(),
    "dataStorageSizeInTbs": z.number().int().nullish(),
    "dataStorageSizeInGbs": z.number().int().nullish(),
    "dbVersion": z.string().nullish(),
    "dbWorkload": z.string().nullish(),
    "displayName": z.string().nullish(),
    "isAutoScalingEnabled": z.boolean().nullish(),
    "isAutoScalingForStorageEnabled": z.boolean().nullish(),
    "peerDbId": z.string().nullish(),
    "isLocalDataGuardEnabled": z.boolean().nullish(),
    "isMtlsConnectionRequired": z.boolean().nullish(),
    "isPreviewVersionWithServiceTermsAccepted": z.boolean().nullish(),
    "licenseModel": z.string().nullish(),
    "ncharacterSet": z.string().nullish(),
    "scheduledOperations": ScheduledOperationsTypeCreate.nullish(),
    "scheduledOperationsList": z.array(ScheduledOperationsTypeCreate).nullish(),
    "privateEndpointIp": z.string().nullish(),
    "privateEndpointLabel": z.string().nullish(),
    "subnetId": z.string().nullish(),
    "vnetId": z.string().nullish(),
    "databaseEdition": z.string().nullish(),
    "autonomousDatabaseId": z.string().nullish(),
    "longTermBackupSchedule": LongTermBackUpScheduleDetailsCreate.nullish(),
    "localAdgAutoFailoverMaxDataLossLimit": z.number().int().nullish(),
    "openMode": z.string().nullish(),
    "permissionLevel": z.string().nullish(),
    "role": z.string().nullish(),
    "backupRetentionPeriodInDays": z.number().int().nullish(),
    "whitelistedIps": z.array(z.string()).nullish(),
    "isScheduleAzUpdateToEarliest": z.boolean().nullish(),
    "timeScheduledAzUpdate": z.string().nullish(),
    "zone": z.string().nullish(),
    "backupDestination": z.string().nullish(),
    "resourceAnchorId": z.string().nullish(),
    "networkAnchorId": z.string().nullish(),
    "source": z.literal("CrossRegionDisasterRecovery").nullish(),
    "sourceId": z.string().nullish(),
    "sourceLocation": z.string().nullish(),
    "sourceOcid": z.string().nullish(),
    "remoteDisasterRecoveryType": z.string().nullish(),
    "isReplicateAutomaticBackups": z.boolean().nullish(),
  });

const AutonomousDatabaseFromBackupTimestampPropertiesCreate: z.ZodType = z
  .object({
    "adminPassword": z.string().nullish(),
    "dataBaseType": z.literal("CloneFromBackupTimestamp"),
    "autonomousMaintenanceScheduleType": z.string().nullish(),
    "characterSet": z.string().nullish(),
    "computeCount": z.number().nullish(),
    "computeModel": z.string().nullish(),
    "cpuCoreCount": z.number().int().nullish(),
    "customerContacts": z.array(CustomerContactCreate).nullish(),
    "dataStorageSizeInTbs": z.number().int().nullish(),
    "dataStorageSizeInGbs": z.number().int().nullish(),
    "dbVersion": z.string().nullish(),
    "dbWorkload": z.string().nullish(),
    "displayName": z.string().nullish(),
    "isAutoScalingEnabled": z.boolean().nullish(),
    "isAutoScalingForStorageEnabled": z.boolean().nullish(),
    "peerDbId": z.string().nullish(),
    "isLocalDataGuardEnabled": z.boolean().nullish(),
    "isMtlsConnectionRequired": z.boolean().nullish(),
    "isPreviewVersionWithServiceTermsAccepted": z.boolean().nullish(),
    "licenseModel": z.string().nullish(),
    "ncharacterSet": z.string().nullish(),
    "scheduledOperations": ScheduledOperationsTypeCreate.nullish(),
    "scheduledOperationsList": z.array(ScheduledOperationsTypeCreate).nullish(),
    "privateEndpointIp": z.string().nullish(),
    "privateEndpointLabel": z.string().nullish(),
    "subnetId": z.string().nullish(),
    "vnetId": z.string().nullish(),
    "databaseEdition": z.string().nullish(),
    "autonomousDatabaseId": z.string().nullish(),
    "longTermBackupSchedule": LongTermBackUpScheduleDetailsCreate.nullish(),
    "localAdgAutoFailoverMaxDataLossLimit": z.number().int().nullish(),
    "openMode": z.string().nullish(),
    "permissionLevel": z.string().nullish(),
    "role": z.string().nullish(),
    "backupRetentionPeriodInDays": z.number().int().nullish(),
    "whitelistedIps": z.array(z.string()).nullish(),
    "isScheduleAzUpdateToEarliest": z.boolean().nullish(),
    "timeScheduledAzUpdate": z.string().nullish(),
    "zone": z.string().nullish(),
    "backupDestination": z.string().nullish(),
    "resourceAnchorId": z.string().nullish(),
    "networkAnchorId": z.string().nullish(),
    "source": z.literal("BackupFromTimestamp").nullish(),
    "sourceId": z.string().nullish(),
    "cloneType": z.string().nullish(),
    "timestamp": z.string().nullish(),
    "useLatestAvailableBackupTimeStamp": z.boolean().nullish(),
  });

const AutonomousDatabaseBasePropertiesCreate: z.ZodType = z.union([
  AutonomousDatabasePropertiesCreate,
  AutonomousDatabaseClonePropertiesCreate,
  AutonomousDatabaseCrossRegionDisasterRecoveryPropertiesCreate,
  AutonomousDatabaseFromBackupTimestampPropertiesCreate,
  z.object({
    "adminPassword": z.string().nullish(),
    "dataBaseType": z.string().nullish(),
    "autonomousMaintenanceScheduleType": z.string().nullish(),
    "characterSet": z.string().nullish(),
    "computeCount": z.number().nullish(),
    "computeModel": z.string().nullish(),
    "cpuCoreCount": z.number().int().nullish(),
    "customerContacts": z.array(CustomerContactCreate).nullish(),
    "dataStorageSizeInTbs": z.number().int().nullish(),
    "dataStorageSizeInGbs": z.number().int().nullish(),
    "dbVersion": z.string().nullish(),
    "dbWorkload": z.string().nullish(),
    "displayName": z.string().nullish(),
    "isAutoScalingEnabled": z.boolean().nullish(),
    "isAutoScalingForStorageEnabled": z.boolean().nullish(),
    "peerDbId": z.string().nullish(),
    "isLocalDataGuardEnabled": z.boolean().nullish(),
    "isMtlsConnectionRequired": z.boolean().nullish(),
    "isPreviewVersionWithServiceTermsAccepted": z.boolean().nullish(),
    "licenseModel": z.string().nullish(),
    "ncharacterSet": z.string().nullish(),
    "scheduledOperations": ScheduledOperationsTypeCreate.nullish(),
    "scheduledOperationsList": z.array(ScheduledOperationsTypeCreate).nullish(),
    "privateEndpointIp": z.string().nullish(),
    "privateEndpointLabel": z.string().nullish(),
    "subnetId": z.string().nullish(),
    "vnetId": z.string().nullish(),
    "databaseEdition": z.string().nullish(),
    "autonomousDatabaseId": z.string().nullish(),
    "longTermBackupSchedule": LongTermBackUpScheduleDetailsCreate.nullish(),
    "localAdgAutoFailoverMaxDataLossLimit": z.number().int().nullish(),
    "openMode": z.string().nullish(),
    "permissionLevel": z.string().nullish(),
    "role": z.string().nullish(),
    "backupRetentionPeriodInDays": z.number().int().nullish(),
    "whitelistedIps": z.array(z.string()).nullish(),
    "isScheduleAzUpdateToEarliest": z.boolean().nullish(),
    "timeScheduledAzUpdate": z.string().nullish(),
    "zone": z.string().nullish(),
    "backupDestination": z.string().nullish(),
    "resourceAnchorId": z.string().nullish(),
    "networkAnchorId": z.string().nullish(),
  }),
]);

const CustomerContactUpdate: z.ZodType = z.object({
  "email": z.string().nullish(),
});

const DayOfWeekUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const ScheduledOperationsTypeUpdateUpdate: z.ZodType = z.object({
  "dayOfWeek": DayOfWeekUpdateUpdate.nullish(),
  "scheduledStartTime": z.string().nullish(),
  "scheduledStopTime": z.string().nullish(),
});

const LongTermBackUpScheduleDetailsUpdate: z.ZodType = z.object({
  "repeatCadence": z.string().nullish(),
  "timeOfBackup": z.string().nullish(),
  "retentionPeriodInDays": z.number().int().nullish(),
  "isDisabled": z.boolean().nullish(),
});

const AutonomousDatabaseUpdatePropertiesUpdate: z.ZodType = z.object({
  "adminPassword": z.string().nullish(),
  "autonomousMaintenanceScheduleType": z.string().nullish(),
  "computeCount": z.number().nullish(),
  "cpuCoreCount": z.number().int().nullish(),
  "customerContacts": z.array(CustomerContactUpdate).nullish(),
  "dataStorageSizeInTbs": z.number().int().nullish(),
  "dataStorageSizeInGbs": z.number().int().nullish(),
  "displayName": z.string().nullish(),
  "isAutoScalingEnabled": z.boolean().nullish(),
  "isAutoScalingForStorageEnabled": z.boolean().nullish(),
  "peerDbId": z.string().nullish(),
  "isLocalDataGuardEnabled": z.boolean().nullish(),
  "isMtlsConnectionRequired": z.boolean().nullish(),
  "licenseModel": z.string().nullish(),
  "scheduledOperations": ScheduledOperationsTypeUpdateUpdate.nullish(),
  "scheduledOperationsList": z.array(ScheduledOperationsTypeUpdateUpdate)
    .nullish(),
  "databaseEdition": z.string().nullish(),
  "longTermBackupSchedule": LongTermBackUpScheduleDetailsUpdate.nullish(),
  "localAdgAutoFailoverMaxDataLossLimit": z.number().int().nullish(),
  "openMode": z.string().nullish(),
  "permissionLevel": z.string().nullish(),
  "role": z.string().nullish(),
  "backupRetentionPeriodInDays": z.number().int().nullish(),
  "whitelistedIps": z.array(z.string()).nullish(),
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

const CustomerContact = z.looseObject({
  "email": z.string().describe(
    "The email address used by Oracle to send notifications regarding databases and infrastructure.",
  ).nullish(),
});

const DisasterRecoveryConfigurationDetails = z.looseObject({
  "disasterRecoveryType": z.string().describe(
    "Indicates the disaster recovery (DR) type of the Autonomous Database Serverless instance. Autonomous Data Guard (ADG) DR type provides business critical DR with a faster recovery time objective (RTO) during failover or switchover. Backup-based DR type provides lower cost DR with a slower RTO during failover or switchover.",
  ).nullish(),
  "timeSnapshotStandbyEnabledTill": z.string().describe(
    "Time and date stored as an RFC 3339 formatted timestamp string. For example, 2022-01-01T12:00:00.000Z would set a limit for the snapshot standby to be converted back to a cross-region standby database.",
  ).nullish(),
  "isSnapshotStandby": z.boolean().describe(
    "Indicates if user wants to convert to a snapshot standby. For example, true would set a standby database to snapshot standby database. False would set a snapshot standby database back to regular standby database.",
  ).nullish(),
  "isReplicateAutomaticBackups": z.boolean().describe(
    "If true, 7 days worth of backups are replicated across regions for Cross-Region ADB or Backup-Based DR between Primary and Standby. If false, the backups taken on the Primary are not replicated to the Standby database.",
  ).nullish(),
});

const AutonomousDatabaseStandbySummary = z.looseObject({
  "lagTimeInSeconds": z.number().int().describe(
    "The amount of time, in seconds, that the data of the standby database lags the data of the primary database. Can be used to determine the potential data loss in the event of a failover.",
  ).nullish(),
  "lifecycleState": z.string().describe(
    "The current state of the Autonomous Database.",
  ).nullish(),
  "lifecycleDetails": z.string().describe(
    "Additional information about the current lifecycle state.",
  ).nullish(),
  "timeDataGuardRoleChanged": z.string().describe(
    "The date and time the Autonomous Data Guard role was switched for the standby Autonomous Database.",
  ).nullish(),
  "timeDisasterRecoveryRoleChanged": z.string().describe(
    "The date and time the Disaster Recovery role was switched for the standby Autonomous Database.",
  ).nullish(),
});

const DayOfWeek = z.looseObject({
  "name": z.string().describe("Name of the day of the week.").nullish(),
});

const ScheduledOperationsType = z.looseObject({
  "dayOfWeek": DayOfWeek.describe("Day of week").nullish(),
  "scheduledStartTime": z.string().describe(
    "auto start time. value must be of ISO-8601 format HH:mm",
  ).nullish(),
  "scheduledStopTime": z.string().describe(
    "auto stop time. value must be of ISO-8601 format HH:mm",
  ).nullish(),
});

const ApexDetailsType = z.looseObject({
  "apexVersion": z.string().describe(
    "The Oracle APEX Application Development version.",
  ).nullish(),
  "ordsVersion": z.string().describe(
    "The Oracle REST Data Services (ORDS) version.",
  ).nullish(),
});

const AllConnectionStringType = z.looseObject({
  "high": z.string().describe(
    "The High database service provides the highest level of resources to each SQL statement resulting in the highest performance, but supports the fewest number of concurrent SQL statements.",
  ).nullish(),
  "low": z.string().describe(
    "The Low database service provides the least level of resources to each SQL statement, but supports the most number of concurrent SQL statements.",
  ).nullish(),
  "medium": z.string().describe(
    "The Medium database service provides a lower level of resources to each SQL statement potentially resulting a lower level of performance, but supports more concurrent SQL statements.",
  ).nullish(),
});

const ProfileType = z.looseObject({
  "consumerGroup": z.string().describe("Consumer group used by the connection.")
    .nullish(),
  "displayName": z.string().describe("A user-friendly name for the connection.")
    .nullish(),
  "hostFormat": z.string().describe("Host format used in connection string.")
    .nullish(),
  "isRegional": z.boolean().describe(
    "True for a regional connection string, applicable to cross-region DG only.",
  ).nullish(),
  "protocol": z.string().describe("Protocol used by the connection.").nullish(),
  "sessionMode": z.string().describe(
    "Specifies whether the listener performs a direct hand-off of the session, or redirects the session.",
  ).nullish(),
  "syntaxFormat": z.string().describe(
    "Specifies whether the connection string is using the long (LONG), Easy Connect (EZCONNECT), or Easy Connect Plus (EZCONNECTPLUS) format.",
  ).nullish(),
  "tlsAuthentication": z.string().describe(
    "Specifies whether the TLS handshake is using one-way (SERVER) or mutual (MUTUAL) authentication.",
  ).nullish(),
  "value": z.string().describe("Connection string value.").nullish(),
});

const ConnectionStringType = z.looseObject({
  "allConnectionStrings": AllConnectionStringType.describe(
    "Returns all connection strings that can be used to connect to the Autonomous Database.",
  ).nullish(),
  "dedicated": z.string().describe(
    "The database service provides the least level of resources to each SQL statement, but supports the most number of concurrent SQL statements.",
  ).nullish(),
  "high": z.string().describe(
    "The High database service provides the highest level of resources to each SQL statement resulting in the highest performance, but supports the fewest number of concurrent SQL statements.",
  ).nullish(),
  "low": z.string().describe(
    "The Low database service provides the least level of resources to each SQL statement, but supports the most number of concurrent SQL statements.",
  ).nullish(),
  "medium": z.string().describe(
    "The Medium database service provides a lower level of resources to each SQL statement potentially resulting a lower level of performance, but supports more concurrent SQL statements.",
  ).nullish(),
  "profiles": z.array(ProfileType).describe(
    "A list of connection string profiles to allow clients to group, filter and select connection string values based on structured metadata.",
  ).nullish(),
});

const ConnectionUrlType = z.looseObject({
  "apexUrl": z.string().describe("Oracle Application Express (APEX) URL.")
    .nullish(),
  "databaseTransformsUrl": z.string().describe(
    "The URL of the Database Transforms for the Autonomous Database.",
  ).nullish(),
  "graphStudioUrl": z.string().describe(
    "The URL of the Graph Studio for the Autonomous Database.",
  ).nullish(),
  "machineLearningNotebookUrl": z.string().describe(
    "The URL of the Oracle Machine Learning (OML) Notebook for the Autonomous Database.",
  ).nullish(),
  "mongoDbUrl": z.string().describe(
    "The URL of the MongoDB API for the Autonomous Database.",
  ).nullish(),
  "ordsUrl": z.string().describe(
    "The Oracle REST Data Services (ORDS) URL of the Web Access for the Autonomous Database.",
  ).nullish(),
  "sqlDevWebUrl": z.string().describe("Oracle SQL Developer Web URL.")
    .nullish(),
});

const LongTermBackUpScheduleDetails = z.looseObject({
  "repeatCadence": z.string().describe(
    "The frequency of the long-term backup schedule",
  ).nullish(),
  "timeOfBackup": z.string().describe(
    "The timestamp for the long-term backup schedule. For a MONTHLY cadence, months having fewer days than the provided date will have the backup taken on the last day of that month.",
  ).nullish(),
  "retentionPeriodInDays": z.number().int().describe(
    "Retention period, in days, for backups.",
  ).nullish(),
  "isDisabled": z.boolean().describe(
    "Indicates if the long-term backup schedule should be deleted. The default value is `FALSE`.",
  ).nullish(),
});

const AutonomousDatabaseBaseProperties = z.looseObject({
  "adminPassword": z.string().meta({ sensitive: true }).describe(
    "Admin password.",
  ).nullish(),
  "dataBaseType": z.string().describe("Database type to be created.").nullish(),
  "autonomousMaintenanceScheduleType": z.string().describe(
    "The maintenance schedule type of the Autonomous Database Serverless.",
  ).nullish(),
  "characterSet": z.string().describe(
    "The character set for the autonomous database.",
  ).nullish(),
  "computeCount": z.number().describe(
    "The compute amount (CPUs) available to the database.",
  ).nullish(),
  "computeModel": z.string().describe(
    "The compute model of the Autonomous Database.",
  ).nullish(),
  "cpuCoreCount": z.number().int().describe(
    "The number of CPU cores to be made available to the database.",
  ).nullish(),
  "customerContacts": z.array(CustomerContact).describe("Customer Contacts.")
    .nullish(),
  "dataStorageSizeInTbs": z.number().int().describe(
    "The quantity of data in the database, in terabytes.",
  ).nullish(),
  "dataStorageSizeInGbs": z.number().int().describe(
    "The size, in gigabytes, of the data volume that will be created and attached to the database.",
  ).nullish(),
  "dbVersion": z.string().describe(
    "A valid Oracle Database version for Autonomous Database.",
  ).nullish(),
  "dbWorkload": z.string().describe("The Autonomous Database workload type")
    .nullish(),
  "displayName": z.string().describe(
    "The user-friendly name for the Autonomous Database.",
  ).nullish(),
  "isAutoScalingEnabled": z.boolean().describe(
    "Indicates if auto scaling is enabled for the Autonomous Database CPU core count.",
  ).nullish(),
  "isAutoScalingForStorageEnabled": z.boolean().describe(
    "Indicates if auto scaling is enabled for the Autonomous Database storage.",
  ).nullish(),
  "peerDbIds": z.array(z.string()).describe(
    "The list of Azure resource IDs of standby databases located in Autonomous Data Guard remote regions that are associated with the source database. Note that for Autonomous Database Serverless instances, standby databases located in the same region as the source primary database do not have Azure IDs.",
  ).nullish(),
  "peerDbId": z.string().describe(
    "The Azure resource ID of the Disaster Recovery peer database, which is located in a different region from the current peer database.",
  ).nullish(),
  "isLocalDataGuardEnabled": z.boolean().describe(
    "Indicates whether the Autonomous Database has local or called in-region Data Guard enabled.",
  ).nullish(),
  "isRemoteDataGuardEnabled": z.boolean().describe(
    "Indicates whether the Autonomous Database has Cross Region Data Guard enabled.",
  ).nullish(),
  "localDisasterRecoveryType": z.string().describe(
    "Indicates the local disaster recovery (DR) type of the Autonomous Database Serverless instance.Autonomous Data Guard (ADG) DR type provides business critical DR with a faster recovery time objective (RTO) during failover or switchover.Backup-based DR type provides lower cost DR with a slower RTO during failover or switchover.",
  ).nullish(),
  "timeDisasterRecoveryRoleChanged": z.string().describe(
    "The date and time the Disaster Recovery role was switched for the standby Autonomous Database.",
  ).nullish(),
  "remoteDisasterRecoveryConfiguration": DisasterRecoveryConfigurationDetails
    .describe("Indicates remote disaster recovery configuration").nullish(),
  "localStandbyDb": AutonomousDatabaseStandbySummary.describe(
    "Local Autonomous Disaster Recovery standby database details.",
  ).nullish(),
  "failedDataRecoveryInSeconds": z.number().int().describe(
    "Indicates the number of seconds of data loss for a Data Guard failover.",
  ).nullish(),
  "isMtlsConnectionRequired": z.boolean().describe(
    "Specifies if the Autonomous Database requires mTLS connections.",
  ).nullish(),
  "isPreviewVersionWithServiceTermsAccepted": z.boolean().describe(
    "Specifies if the Autonomous Database preview version is being provisioned.",
  ).nullish(),
  "licenseModel": z.string().describe(
    "The Oracle license model that applies to the Oracle Autonomous Database. The default is LICENSE_INCLUDED.",
  ).nullish(),
  "ncharacterSet": z.string().describe(
    "The character set for the Autonomous Database.",
  ).nullish(),
  "lifecycleDetails": z.string().describe(
    "Additional information about the current lifecycle state.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.string(),
  ]).describe("Azure resource provisioning state.").nullish(),
  "lifecycleState": z.string().describe("Views lifecycleState").nullish(),
  "scheduledOperations": ScheduledOperationsType.describe(
    "The list of scheduled operations.",
  ).nullish(),
  "scheduledOperationsList": z.array(ScheduledOperationsType).describe(
    "The list of scheduled operations.",
  ).nullish(),
  "privateEndpointIp": z.string().describe(
    "The private endpoint Ip address for the resource.",
  ).nullish(),
  "privateEndpointLabel": z.string().describe(
    "The resource's private endpoint label.",
  ).nullish(),
  "ociUrl": z.string().describe(
    "HTTPS link to OCI resources exposed to Azure Customer via Azure Interface.",
  ).nullish(),
  "subnetId": z.string().describe("Client subnet").nullish(),
  "vnetId": z.string().describe("VNET for network connectivity").nullish(),
  "timeCreated": z.string().describe(
    "The date and time that the database was created.",
  ).nullish(),
  "timeMaintenanceBegin": z.string().describe(
    "The date and time when maintenance will begin.",
  ).nullish(),
  "timeMaintenanceEnd": z.string().describe(
    "The date and time when maintenance will end.",
  ).nullish(),
  "actualUsedDataStorageSizeInTbs": z.number().describe(
    "The current amount of storage in use for user and system data, in terabytes (TB).",
  ).nullish(),
  "allocatedStorageSizeInTbs": z.number().describe(
    "The amount of storage currently allocated for the database tables and billed for, rounded up.",
  ).nullish(),
  "apexDetails": ApexDetailsType.describe(
    "Information about Oracle APEX Application Development.",
  ).nullish(),
  "availableUpgradeVersions": z.array(z.string()).describe(
    "List of Oracle Database versions available for a database upgrade. If there are no version upgrades available, this list is empty.",
  ).nullish(),
  "connectionStrings": ConnectionStringType.describe(
    "The connection string used to connect to the Autonomous Database.",
  ).nullish(),
  "connectionUrls": ConnectionUrlType.describe(
    "The URLs for accessing Oracle Application Express (APEX) and SQL Developer Web with a browser from a Compute instance within your VCN or that has a direct connection to your VCN. ",
  ).nullish(),
  "dataSafeStatus": z.string().describe(
    "Status of the Data Safe registration for this Autonomous Database.",
  ).nullish(),
  "databaseEdition": z.string().describe(
    "The Oracle Database Edition that applies to the Autonomous databases.",
  ).nullish(),
  "autonomousDatabaseId": z.string().describe("Autonomous Database ID")
    .nullish(),
  "inMemoryAreaInGbs": z.number().int().describe(
    "The area assigned to In-Memory tables in Autonomous Database.",
  ).nullish(),
  "nextLongTermBackupTimeStamp": z.string().describe(
    "The date and time when the next long-term backup would be created.",
  ).nullish(),
  "longTermBackupSchedule": LongTermBackUpScheduleDetails.describe(
    "Details for the long-term backup schedule.",
  ).nullish(),
  "isPreview": z.boolean().describe(
    "Indicates if the Autonomous Database version is a preview version.",
  ).nullish(),
  "localAdgAutoFailoverMaxDataLossLimit": z.number().int().describe(
    "Parameter that allows users to select an acceptable maximum data loss limit in seconds, up to which Automatic Failover will be triggered when necessary for a Local Autonomous Data Guard",
  ).nullish(),
  "memoryPerOracleComputeUnitInGbs": z.number().int().describe(
    "The amount of memory (in GBs) enabled per ECPU or OCPU.",
  ).nullish(),
  "openMode": z.string().describe("Indicates the Autonomous Database mode.")
    .nullish(),
  "operationsInsightsStatus": z.string().describe(
    "Status of Operations Insights for this Autonomous Database.",
  ).nullish(),
  "permissionLevel": z.string().describe(
    "The Autonomous Database permission level.",
  ).nullish(),
  "privateEndpoint": z.string().describe(
    "The private endpoint for the resource.",
  ).nullish(),
  "provisionableCpus": z.array(z.number().int()).describe(
    "An array of CPU values that an Autonomous Database can be scaled to.",
  ).nullish(),
  "role": z.string().describe(
    "The Data Guard role of the Autonomous Container Database or Autonomous Database, if Autonomous Data Guard is enabled.",
  ).nullish(),
  "serviceConsoleUrl": z.string().describe(
    "The URL of the Service Console for the Autonomous Database.",
  ).nullish(),
  "sqlWebDeveloperUrl": z.string().describe(
    "The SQL Web Developer URL for the Oracle Autonomous Database.",
  ).nullish(),
  "supportedRegionsToCloneTo": z.array(z.string()).describe(
    "The list of regions that support the creation of an Autonomous Database clone or an Autonomous Data Guard standby database.",
  ).nullish(),
  "timeDataGuardRoleChanged": z.string().describe(
    "The date and time the Autonomous Data Guard role was switched for the Autonomous Database.",
  ).nullish(),
  "timeDeletionOfFreeAutonomousDatabase": z.string().describe(
    "The date and time the Always Free database will be automatically deleted because of inactivity.",
  ).nullish(),
  "timeLocalDataGuardEnabled": z.string().describe(
    "The date and time that Autonomous Data Guard was enabled for an Autonomous Database where the standby was provisioned in the same region as the primary database.",
  ).nullish(),
  "timeOfLastFailover": z.string().describe(
    "The timestamp of the last failover operation.",
  ).nullish(),
  "timeOfLastRefresh": z.string().describe(
    "The date and time when last refresh happened.",
  ).nullish(),
  "timeOfLastRefreshPoint": z.string().describe(
    "The refresh point timestamp (UTC).",
  ).nullish(),
  "timeOfLastSwitchover": z.string().describe(
    "The timestamp of the last switchover operation for the Autonomous Database.",
  ).nullish(),
  "timeReclamationOfFreeAutonomousDatabase": z.string().describe(
    "The date and time the Always Free database will be stopped because of inactivity.",
  ).nullish(),
  "usedDataStorageSizeInGbs": z.number().int().describe(
    "The storage space consumed by Autonomous Database in GBs.",
  ).nullish(),
  "usedDataStorageSizeInTbs": z.number().int().describe(
    "The amount of storage that has been used, in terabytes.",
  ).nullish(),
  "ocid": z.string().describe("Database ocid").nullish(),
  "backupRetentionPeriodInDays": z.number().int().describe(
    "Retention period, in days, for long-term backups",
  ).nullish(),
  "whitelistedIps": z.array(z.string()).describe(
    "The client IP access control list (ACL). This is an array of CIDR notations and/or IP addresses. Values should be separate strings, separated by commas. Example: ['1.1.1.1','1.1.1.0/24','1.1.2.25']",
  ).nullish(),
  "isScheduleAzUpdateToEarliest": z.boolean().describe(
    "Update AZ at the earliest available opportunity",
  ).nullish(),
  "timeScheduledAzUpdate": z.string().describe(
    "The date and time when the Autonomous Database availability zone is to be updated.",
  ).nullish(),
  "zone": z.string().describe(
    "The logical zone where the Autonomous Database is provisioned.",
  ).nullish(),
  "externalLocation": z.string().describe(
    "The external location where the Autonomous Database is provisioned.",
  ).nullish(),
  "externalLocationZoneContext": z.string().describe(
    "The external location zone context for the Autonomous Database.",
  ).nullish(),
  "availabilityDomain": z.string().describe(
    "The availability domain associated with the Autonomous Database.",
  ).nullish(),
  "clusterPlacementGroupId": z.string().describe(
    "The OCID of the cluster placement group associated with the Autonomous Database.",
  ).nullish(),
  "backupDestination": z.string().describe(
    "Backup destination for auto and long-term backups. Existing backups stay in their original destination when this value changes.",
  ).nullish(),
  "resourceAnchorId": z.string().describe("Azure Resource Anchor ID").nullish(),
  "networkAnchorId": z.string().describe("Azure Network Anchor ID").nullish(),
});

const AutonomousDatabase = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The database name.").nullish(),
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
  "properties": AutonomousDatabaseBaseProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AutonomousDatabaseBasePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AutonomousDatabaseUpdatePropertiesUpdate.nullish(),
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
    "Name of the autonomous-database (path parameter autonomousdatabasename).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.looseObject({
    "adminPassword": z.string().meta({ sensitive: true }).describe(
      "Admin password.",
    ).nullish(),
    "dataBaseType": z.union([
      z.string(),
      z.literal("Regular"),
      z.literal("Clone"),
      z.literal("CrossRegionDisasterRecovery"),
      z.literal("CloneFromBackupTimestamp"),
    ]).describe(
      "Database type to be created. Known values: Regular, Clone, CloneFromBackupTimestamp, CrossRegionDisasterRecovery. Set at create; cannot change.",
    ).nullish(),
    "autonomousMaintenanceScheduleType": z.string().describe(
      "The maintenance schedule type of the Autonomous Database Serverless. Known values: Early, Regular.",
    ).nullish(),
    "characterSet": z.string().describe(
      "The character set for the autonomous database. Set at create; cannot change.",
    ).nullish(),
    "computeCount": z.number().describe(
      "The compute amount (CPUs) available to the database.",
    ).nullish(),
    "computeModel": z.string().describe(
      "The compute model of the Autonomous Database. Known values: ECPU, OCPU. Set at create; cannot change.",
    ).nullish(),
    "cpuCoreCount": z.number().int().describe(
      "The number of CPU cores to be made available to the database.",
    ).nullish(),
    "customerContacts": z.array(CustomerContactInput).describe(
      "Customer Contacts.",
    ).nullish(),
    "dataStorageSizeInTbs": z.number().int().describe(
      "The quantity of data in the database, in terabytes.",
    ).nullish(),
    "dataStorageSizeInGbs": z.number().int().describe(
      "The size, in gigabytes, of the data volume that will be created and attached to the database.",
    ).nullish(),
    "dbVersion": z.string().describe(
      "A valid Oracle Database version for Autonomous Database. Set at create; cannot change.",
    ).nullish(),
    "dbWorkload": z.string().describe(
      "The Autonomous Database workload type Known values: OLTP, DW, AJD, APEX, LH. Set at create; cannot change.",
    ).nullish(),
    "displayName": z.string().describe(
      "The user-friendly name for the Autonomous Database.",
    ).nullish(),
    "isAutoScalingEnabled": z.boolean().describe(
      "Indicates if auto scaling is enabled for the Autonomous Database CPU core count.",
    ).nullish(),
    "isAutoScalingForStorageEnabled": z.boolean().describe(
      "Indicates if auto scaling is enabled for the Autonomous Database storage.",
    ).nullish(),
    "peerDbId": z.string().describe(
      "The Azure resource ID of the Disaster Recovery peer database, which is located in a different region from the current peer database.",
    ).nullish(),
    "isLocalDataGuardEnabled": z.boolean().describe(
      "Indicates whether the Autonomous Database has local or called in-region Data Guard enabled.",
    ).nullish(),
    "isMtlsConnectionRequired": z.boolean().describe(
      "Specifies if the Autonomous Database requires mTLS connections.",
    ).nullish(),
    "isPreviewVersionWithServiceTermsAccepted": z.boolean().describe(
      "Specifies if the Autonomous Database preview version is being provisioned. Set at create; cannot change.",
    ).nullish(),
    "licenseModel": z.string().describe(
      "The Oracle license model that applies to the Oracle Autonomous Database. The default is LICENSE_INCLUDED. Known values: LicenseIncluded, BringYourOwnLicense.",
    ).nullish(),
    "ncharacterSet": z.string().describe(
      "The character set for the Autonomous Database. Set at create; cannot change.",
    ).nullish(),
    "scheduledOperations": z.object({
      "dayOfWeek": z.object({
        "name": z.string().describe(
          "Name of the day of the week. Known values: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
        ).nullish(),
      }).describe("Day of week").nullish(),
      "scheduledStartTime": z.string().describe(
        "auto start time. value must be of ISO-8601 format HH:mm",
      ).nullish(),
      "scheduledStopTime": z.string().describe(
        "auto stop time. value must be of ISO-8601 format HH:mm",
      ).nullish(),
    }).describe("The list of scheduled operations.").nullish(),
    "scheduledOperationsList": z.union([
      z.array(ScheduledOperationsTypeInput),
      z.array(ScheduledOperationsTypeUpdateInput),
    ]).describe("The list of scheduled operations.").nullish(),
    "privateEndpointIp": z.string().describe(
      "The private endpoint Ip address for the resource. Set at create; cannot change.",
    ).nullish(),
    "privateEndpointLabel": z.string().describe(
      "The resource's private endpoint label. Set at create; cannot change.",
    ).nullish(),
    "subnetId": z.string().describe(
      "Client subnet Set at create; cannot change.",
    ).nullish(),
    "vnetId": z.string().describe(
      "VNET for network connectivity Set at create; cannot change.",
    ).nullish(),
    "databaseEdition": z.string().describe(
      "The Oracle Database Edition that applies to the Autonomous databases. Known values: StandardEdition, EnterpriseEdition.",
    ).nullish(),
    "autonomousDatabaseId": z.string().describe(
      "Autonomous Database ID Set at create; cannot change.",
    ).nullish(),
    "longTermBackupSchedule": LongTermBackUpScheduleDetailsInput.describe(
      "Details for the long-term backup schedule.",
    ).nullish(),
    "localAdgAutoFailoverMaxDataLossLimit": z.number().int().describe(
      "Parameter that allows users to select an acceptable maximum data loss limit in seconds, up to which Automatic Failover will be triggered when necessary for a Local Autonomous Data Guard",
    ).nullish(),
    "openMode": z.string().describe(
      "Indicates the Autonomous Database mode. Known values: ReadOnly, ReadWrite.",
    ).nullish(),
    "permissionLevel": z.string().describe(
      "The Autonomous Database permission level. Known values: Restricted, Unrestricted.",
    ).nullish(),
    "role": z.string().describe(
      "The Data Guard role of the Autonomous Container Database or Autonomous Database, if Autonomous Data Guard is enabled. Known values: Primary, Standby, DisabledStandby, BackupCopy, SnapshotStandby.",
    ).nullish(),
    "backupRetentionPeriodInDays": z.number().int().describe(
      "Retention period, in days, for long-term backups",
    ).nullish(),
    "whitelistedIps": z.array(z.string()).describe(
      "The client IP access control list (ACL). This is an array of CIDR notations and/or IP addresses. Values should be separate strings, separated by commas. Example: ['1.1.1.1','1.1.1.0/24','1.1.2.25']",
    ).nullish(),
    "isScheduleAzUpdateToEarliest": z.boolean().describe(
      "Update AZ at the earliest available opportunity",
    ).nullish(),
    "timeScheduledAzUpdate": z.string().describe(
      "The date and time when the Autonomous Database availability zone is to be updated.",
    ).nullish(),
    "zone": z.string().describe(
      "The logical zone where the Autonomous Database is provisioned.",
    ).nullish(),
    "backupDestination": z.string().describe(
      "Backup destination for auto and long-term backups. Existing backups stay in their original destination when this value changes. Known values: OCI, AZURE.",
    ).nullish(),
    "resourceAnchorId": z.string().describe(
      "Azure Resource Anchor ID Set at create; cannot change.",
    ).nullish(),
    "networkAnchorId": z.string().describe(
      "Azure Network Anchor ID Set at create; cannot change.",
    ).nullish(),
    "source": z.union([
      z.string(),
      z.literal("CrossRegionDisasterRecovery"),
      z.literal("BackupFromTimestamp"),
    ]).describe(
      "The source of the database. Known values: None, Database, BackupFromId, BackupFromTimestamp, CloneToRefreshable, CrossRegionDataguard, CrossRegionDisasterRecovery. Set at create; cannot change.",
    ).nullish(),
    "sourceId": z.string().describe(
      "The Azure resource ID of the Autonomous Database that was cloned to create the current Autonomous Database. Set at create; cannot change.",
    ).nullish(),
    "cloneType": z.string().describe(
      "The Autonomous Database clone type. Known values: Full, Metadata. Set at create; cannot change.",
    ).nullish(),
    "refreshableModel": z.string().describe(
      "The refresh mode of the clone. Known values: Automatic, Manual. Set at create; cannot change.",
    ).nullish(),
    "timeUntilReconnectCloneEnabled": z.string().describe(
      "The time and date as an RFC3339 formatted string, e.g., 2022-01-01T12:00:00.000Z, to set the limit for a refreshable clone to be reconnected to its source database.",
    ).nullish(),
    "sourceLocation": z.string().describe(
      "The name of the region where source Autonomous Database exists. Set at create; cannot change.",
    ).nullish(),
    "sourceOcid": z.string().describe(
      "The source database ocid Set at create; cannot change.",
    ).nullish(),
    "remoteDisasterRecoveryType": z.string().describe(
      "Indicates the cross-region disaster recovery (DR) type of the standby Autonomous Database Serverless instance. Autonomous Data Guard (ADG) DR type provides business critical DR with a faster recovery time objective (RTO) during failover or switchover. Backup-based DR type provides lower cost DR with a slower RTO during failover or switchover. Known values: Adg, BackupBased. Set at create; cannot change.",
    ).nullish(),
    "isReplicateAutomaticBackups": z.boolean().describe(
      "If true, 7 days worth of backups are replicated across regions for Cross-Region ADB or Backup-Based DR between Primary and Standby. If false, the backups taken on the Primary are not replicated to the Standby database. Set at create; cannot change.",
    ).nullish(),
    "timestamp": z.string().describe(
      "The timestamp specified for the point-in-time clone of the source Autonomous Database. The timestamp must be in the past. Set at create; cannot change.",
    ).nullish(),
    "useLatestAvailableBackupTimeStamp": z.boolean().describe(
      "Clone from latest available backup timestamp. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Oracle.Database/autonomousDatabases. Registered at `@swamp/azure/oracle-database/autonomous-database`. */
export const model = {
  type: "@swamp/azure/oracle-database/autonomous-database",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Oracle.Database/autonomousDatabases as last read from Azure",
      schema: AutonomousDatabase,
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
      description: "A autonomous-database found by list, named from its ARM ID",
      schema: AutonomousDatabase,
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
        "Create the autonomous-database, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a AutonomousDatabase",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the autonomous-database is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a AutonomousDatabase",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a AutonomousDatabase",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List autonomous-database resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "switchover": {
      description: "Perform switchover action on Autonomous Database",
      arguments: z.object({
        "peerDbId": z.string().describe(
          "The Azure resource ID of the Disaster Recovery peer database, which is located in a different region from the current peer database.",
        ).nullish(),
        "peerDbOcid": z.string().describe(
          "Ocid of the Disaster Recovery peer database, which is located in a different region from the current peer database.",
        ).nullish(),
        "peerDbLocation": z.string().describe(
          "The location of the Disaster Recovery peer database.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["switchover"],
          "switchover",
          args,
          true,
          "secretResult",
        ),
    },
    "failover": {
      description: "Perform failover action on Autonomous Database",
      arguments: z.object({
        "peerDbId": z.string().describe(
          "The Azure resource ID of the Disaster Recovery peer database, which is located in a different region from the current peer database.",
        ).nullish(),
        "peerDbOcid": z.string().describe(
          "Ocid of the Disaster Recovery peer database, which is located in a different region from the current peer database.",
        ).nullish(),
        "peerDbLocation": z.string().describe(
          "The location of the Disaster Recovery peer database.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["failover"],
          "failover",
          args,
          true,
          "secretResult",
        ),
    },
    "generateWallet": {
      description: "Generate wallet action on Autonomous Database",
      arguments: z.object({
        "generateType": z.string().describe(
          "The type of wallet to generate. Known values: Single, All.",
        ).nullish(),
        "isRegional": z.boolean().describe(
          "True when requesting regional connection strings in PDB connect info, applicable to cross-region DG only.",
        ).nullish(),
        "password": z.string().meta({ sensitive: true }).describe(
          "The password to encrypt the keys inside the wallet",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateWallet"],
          "generateWallet",
          args,
          true,
        ),
    },
    "restore": {
      description:
        "Restores an Autonomous Database based on the provided request parameters.",
      arguments: z.object({
        "timestamp": z.string().describe("The time to restore the database to.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["restore"],
          "restore",
          args,
          true,
          "secretResult",
        ),
    },
    "shrink": {
      description:
        "This operation shrinks the current allocated storage down to the current actual used data storage.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["shrink"],
          "shrink",
          args,
          true,
          "secretResult",
        ),
    },
    "changeDisasterRecoveryConfiguration": {
      description:
        "Perform ChangeDisasterRecoveryConfiguration action on Autonomous Database",
      arguments: z.object({
        "disasterRecoveryType": z.string().describe(
          "Indicates the disaster recovery (DR) type of the Autonomous Database Serverless instance. Autonomous Data Guard (ADG) DR type provides business critical DR with a faster recovery time objective (RTO) during failover or switchover. Backup-based DR type provides lower cost DR with a slower RTO during failover or switchover. Known values: Adg, BackupBased.",
        ).nullish(),
        "timeSnapshotStandbyEnabledTill": z.string().describe(
          "Time and date stored as an RFC 3339 formatted timestamp string. For example, 2022-01-01T12:00:00.000Z would set a limit for the snapshot standby to be converted back to a cross-region standby database.",
        ).nullish(),
        "isSnapshotStandby": z.boolean().describe(
          "Indicates if user wants to convert to a snapshot standby. For example, true would set a standby database to snapshot standby database. False would set a snapshot standby database back to regular standby database.",
        ).nullish(),
        "isReplicateAutomaticBackups": z.boolean().describe(
          "If true, 7 days worth of backups are replicated across regions for Cross-Region ADB or Backup-Based DR between Primary and Standby. If false, the backups taken on the Primary are not replicated to the Standby database.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["changeDisasterRecoveryConfiguration"],
          "changeDisasterRecoveryConfiguration",
          args,
          true,
          "secretResult",
        ),
    },
    "action": {
      description: "Perform Lifecycle Management Action on Autonomous Database",
      arguments: z.object({
        "action": z.string().describe(
          "Autonomous Database lifecycle action Known values: Start, Stop, Restart.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["action"],
          "action",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
