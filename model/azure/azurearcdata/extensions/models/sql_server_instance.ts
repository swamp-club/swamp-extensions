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

// Auto-generated extension model for @swamp/azure/azurearcdata/sql-server-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureArcData/sqlServerInstances.
 *
 * A SqlServerInstance.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureArcData/sqlServerInstances",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
  },
  "getTelemetry": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/getTelemetry",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "datasetName",
        "wire": "datasetName",
      },
      {
        "arg": "startTime",
        "wire": "startTime",
      },
      {
        "arg": "endTime",
        "wire": "endTime",
      },
      {
        "arg": "interval",
        "wire": "interval",
      },
      {
        "arg": "aggregationType",
        "wire": "aggregationType",
      },
      {
        "arg": "databaseNames",
        "wire": "databaseNames",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
    ],
  },
  "getBestPracticesAssessment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/getBestPracticesAssessment",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "reportType",
        "wire": "reportType",
      },
      {
        "arg": "reportId",
        "wire": "reportId",
      },
      {
        "arg": "skipToken",
        "wire": "skipToken",
      },
      {
        "arg": "queryType",
        "wire": "queryType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
    ],
  },
  "runMigrationAssessment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/runMigrationAssessment",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
    ],
  },
  "runTargetRecommendationJob": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/runTargetRecommendationJob",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceUpdateMode",
        "wire": "resourceUpdateMode",
      },
      {
        "arg": "includeFileLevelRequirements",
        "wire": "includeFileLevelRequirements",
      },
      {
        "arg": "targetLocation",
        "wire": "targetLocation",
      },
      {
        "arg": "percentile",
        "wire": "percentile",
      },
      {
        "arg": "lookbackPeriodInDays",
        "wire": "lookbackPeriodInDays",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "getTargetRecommendationReports": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/getTargetRecommendationReports",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "reportOffset",
        "wire": "reportOffset",
      },
      {
        "arg": "sectionOffset",
        "wire": "sectionOffset",
      },
      {
        "arg": "sectionType",
        "wire": "sectionType",
      },
      {
        "arg": "databaseNames",
        "wire": "databaseNames",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "getMigrationReadinessReport": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/getMigrationReadinessReport",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "runBestPracticesAssessment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/runBestPracticesAssessment",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
    ],
  },
  "runBestPracticeAssessment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/runBestPracticeAssessment",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "runMigrationReadinessAssessment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/runMigrationReadinessAssessment",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "getJobsStatus": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/getJobsStatus",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "featureName",
        "wire": "featureName",
      },
      {
        "arg": "jobType",
        "wire": "jobType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
    ],
  },
  "getJobs": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/getJobs",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "featureName",
        "wire": "featureName",
      },
      {
        "arg": "jobType",
        "wire": "jobType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
    ],
  },
  "preUpgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/preUpgrade",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
    ],
  },
  "postUpgrade": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/postUpgrade",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
    ],
  },
  "runManagedInstanceLinkAssessment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/runManagedInstanceLinkAssessment",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "azureManagedInstanceResourceId",
        "wire": "azureManagedInstanceResourceId",
      },
      {
        "arg": "azureManagedInstanceRole",
        "wire": "azureManagedInstanceRole",
      },
      {
        "arg": "databaseNames",
        "wire": "databaseNames",
      },
      {
        "arg": "availabilityGroupName",
        "wire": "availabilityGroupName",
      },
      {
        "arg": "distributedAvailabilityGroupName",
        "wire": "distributedAvailabilityGroupName",
      },
      {
        "arg": "assessmentCategories",
        "wire": "assessmentCategories",
      },
      {
        "arg": "sqlServerIpAddress",
        "wire": "sqlServerIpAddress",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
    ],
  },
  "getAllAvailabilityGroups": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/getAllAvailabilityGroups",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "availabilityGroupTypeFilter",
        "wire": "availabilityGroupTypeFilter",
      },
      {
        "arg": "replicationPartnerTypeFilter",
        "wire": "replicationPartnerTypeFilter",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
    ],
  },
  "createAvailabilityGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/createAvailabilityGroup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "availabilityGroupName",
        "wire": "availabilityGroupName",
      },
      {
        "arg": "replicas",
        "wire": "replicas",
      },
      {
        "arg": "databases",
        "wire": "databases",
      },
      {
        "arg": "automatedBackupPreference",
        "wire": "automatedBackupPreference",
      },
      {
        "arg": "failureConditionLevel",
        "wire": "failureConditionLevel",
      },
      {
        "arg": "healthCheckTimeout",
        "wire": "healthCheckTimeout",
      },
      {
        "arg": "dbFailover",
        "wire": "dbFailover",
      },
      {
        "arg": "dtcSupport",
        "wire": "dtcSupport",
      },
      {
        "arg": "requiredSynchronizedSecondariesToCommit",
        "wire": "requiredSynchronizedSecondariesToCommit",
      },
      {
        "arg": "clusterType",
        "wire": "clusterType",
      },
      {
        "arg": "listener",
        "wire": "listener",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
    ],
  },
  "createDistributedAvailabilityGroup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/createDistributedAvailabilityGroup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "availabilityGroupName",
        "wire": "availabilityGroupName",
      },
      {
        "arg": "primaryAvailabilityGroup",
        "wire": "primaryAvailabilityGroup",
      },
      {
        "arg": "secondaryAvailabilityGroup",
        "wire": "secondaryAvailabilityGroup",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
    ],
  },
  "createManagedInstanceLink": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}/createManagedInstanceLink",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "availabilityGroup",
        "wire": "availabilityGroup",
      },
      {
        "arg": "distributedAvailabilityGroup",
        "wire": "distributedAvailabilityGroup",
      },
      {
        "arg": "miLinkConfiguration",
        "wire": "miLinkConfiguration",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureArcData",
    "resourceType": "sqlServerInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureArcData/sqlServerInstances/{sqlServerInstanceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sqlServerInstanceName": "name",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2026-01-01",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-05-01-preview",
      "2024-01-01",
      "2023-01-15-preview",
      "2022-06-15-preview",
      "2022-03-01-preview",
      "2021-11-01",
      "2021-08-01",
      "2021-07-01-preview",
      "2021-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-03-01-preview",
        null,
      ],
      [
        "tags",
        "2021-08-01",
        null,
      ],
      [
        "location",
        "2021-08-01",
        null,
      ],
      [
        "properties",
        "2021-08-01",
        null,
      ],
      [
        "properties.version",
        "2021-08-01",
        null,
      ],
      [
        "properties.edition",
        "2021-08-01",
        null,
      ],
      [
        "properties.cores",
        "2024-01-01",
        null,
      ],
      [
        "properties.discoverySource",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.instanceName",
        "2021-08-01",
        null,
      ],
      [
        "properties.hostType",
        "2024-01-01",
        null,
      ],
      [
        "properties.databaseMirroringEndpoint",
        "2026-01-01",
        null,
      ],
      [
        "properties.failoverCluster",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupPolicy",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupPolicy.retentionPeriodDays",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupPolicy.fullBackupDays",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupPolicy.differentialBackupHours",
        "2024-01-01",
        null,
      ],
      [
        "properties.backupPolicy.transactionLogBackupMinutes",
        "2024-01-01",
        null,
      ],
      [
        "properties.upgradeLockedUntil",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoring",
        "2024-01-01",
        null,
      ],
      [
        "properties.monitoring.enabled",
        "2024-01-01",
        null,
      ],
      [
        "properties.migration",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.enabled",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.assessmentViewedTime",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.assessment.settings",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.settings.targetLocation",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.settings.percentile",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.settings.lookbackPeriodInDays",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.settings.comfortFactor",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.assessment.settings.strategy",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.settings.currency",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.settings.discountPercentage",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.settings.costOptions",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.settings.costOptions.computeAndStorageCostOption",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.settings.costOptions.sqlLicenseCostOption",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.settings.costOptions.windowsLicenseCostOption",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.assessment.impactedObjectsSummary",
        "2026-01-01",
        null,
      ],
      [
        "properties.migration.targetSelectedTime",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.migration.targetResourceId",
        "2026-03-01-preview",
        null,
      ],
      [
        "properties.bestPracticesAssessment",
        "2026-01-01",
        null,
      ],
      [
        "properties.bestPracticesAssessment.enabled",
        "2026-01-01",
        null,
      ],
      [
        "properties.bestPracticesAssessment.schedule",
        "2026-01-01",
        null,
      ],
      [
        "properties.bestPracticesAssessment.schedule.enabled",
        "2026-01-01",
        null,
      ],
      [
        "properties.bestPracticesAssessment.schedule.cronTrigger",
        "2026-01-01",
        null,
      ],
      [
        "properties.bestPracticesAssessment.schedule.cronTrigger.startTime",
        "2026-01-01",
        null,
      ],
      [
        "properties.bestPracticesAssessment.schedule.cronTrigger.timeZone",
        "2026-01-01",
        null,
      ],
      [
        "properties.bestPracticesAssessment.schedule.cronTrigger.expression",
        "2026-01-01",
        null,
      ],
      [
        "properties.clientConnection",
        "2026-01-01",
        null,
      ],
      [
        "properties.clientConnection.enabled",
        "2026-01-01",
        null,
      ],
      [
        "properties.serviceType",
        "2026-01-01",
        null,
      ],
      [
        "properties.authentication",
        "2026-01-01",
        null,
      ],
      [
        "properties.authentication.mode",
        "2026-01-01",
        null,
      ],
      [
        "properties.authentication.sqlServerEntraIdentity",
        "2026-01-01",
        null,
      ],
      [
        "properties.authentication.sqlServerEntraIdentity[].identityType",
        "2026-01-01",
        null,
      ],
      [
        "properties.authentication.sqlServerEntraIdentity[].clientId",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DBMEndpointInput = z.object({});

const FailoverClusterInput = z.object({});

const BackupPolicyInput = z.object({
  "retentionPeriodDays": z.number().int().describe(
    "The retention period for all the databases in this managed instance.",
  ).nullish(),
  "fullBackupDays": z.number().int().describe(
    "The value indicating days between full backups.",
  ).nullish(),
  "differentialBackupHours": z.number().describe(
    "The differential backup interval in hours.",
  ).nullish(),
  "transactionLogBackupMinutes": z.number().int().describe(
    "The value indicating minutes between transaction log backups.",
  ).nullish(),
});

const MonitoringInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates if monitoring is enabled for this SQL Server instance.",
  ).nullish(),
});

const CostOptionSelectedValuesInput = z.object({
  "computeAndStorageCostOption": z.string().describe(
    "selected cost saving option e.g. With1YearASPAndDevTest.",
  ).nullish(),
  "sqlLicenseCostOption": z.string().describe(
    "With Azure Hybrid Benefit(AHB) or not for SQL.",
  ).nullish(),
  "windowsLicenseCostOption": z.string().describe(
    "With Azure Hybrid Benefit(AHB) or not for Windows.",
  ).nullish(),
});

const MigrationAssessmentSettingsInput = z.object({
  "targetLocation": z.string().describe(
    "The target location for Azure SQL SKU for migration. Default is West US.",
  ).nullish(),
  "percentile": z.number().describe(
    "Indicate the percentile value for the performance sample. Default is 95th percentile.",
  ).nullish(),
  "lookbackPeriodInDays": z.number().int().describe(
    "How far back to check the performance data - Default is 30 (days).",
  ).nullish(),
  "comfortFactor": z.number().int().describe(
    "Buffer (percentage) to consider while SKU sizing to account for issues such as seasonal usage, short performance history, and likely increases in future usage - This buffer is applied on top of the performance metrics. Default is 100 (percent).",
  ).nullish(),
  "strategy": z.string().describe(
    "Minimize cost or Migrate to PaaS. - to evaluate based on the recommended strategy. Default is Migrate to PaaS",
  ).nullish(),
  "currency": z.string().describe(
    "currency to calculate prices - Default is USD.",
  ).nullish(),
  "discountPercentage": z.number().describe(
    "flat discount percentage to apply for the price - Default is 0",
  ).nullish(),
  "costOptions": CostOptionSelectedValuesInput.describe(
    "Selected cost option value.",
  ).nullish(),
});

const ImpactedObjectsSuitabilitySummaryInput = z.object({});

const MigrationAssessmentInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates if migration assessment is enabled for this SQL Server instance.",
  ).nullish(),
  "assessmentViewedTime": z.string().describe(
    "The time when this migration assessment was last viewed.",
  ).nullish(),
  "settings": MigrationAssessmentSettingsInput.describe(
    "Settings impacting the migration assessment computation - configurable with some default values if not set.",
  ).nullish(),
  "impactedObjectsSummary": ImpactedObjectsSuitabilitySummaryInput.describe(
    "Represents a summary of migration readiness issues/warnings per feature type for Azure SQL DB and SQL MI targets",
  ).nullish(),
});

const MigrationInput = z.object({
  "assessment": MigrationAssessmentInput.describe(
    "Migration assessments related configuration.",
  ).nullish(),
  "targetSelectedTime": z.string().describe(
    "The last time when the target resource was selected for migration.",
  ).nullish(),
  "targetResourceId": z.string().describe(
    "Resource Id of the created or selected target SQL resource for migration.",
  ).nullish(),
});

const CronTriggerInput = z.object({
  "startTime": z.string().describe(
    "Indicates the start time for the trigger. The default value is the time at which the trigger was created.",
  ).nullish(),
  "timeZone": z.string().describe(
    "The time zone in which the trigger is scheduled.",
  ).nullish(),
  "expression": z.string().describe(
    "A cron string representing a CronTab expression. A crontab expression is a very compact way to express a recurring schedule with the following format: '{minutes} {hours} {days} {months} {days-of-week}'.",
  ).nullish(),
});

const ScheduleInput = z.object({
  "enabled": z.boolean().describe("Indicates whether scheduling is enabled.")
    .nullish(),
  "cronTrigger": CronTriggerInput.describe("The cron trigger configuration.")
    .nullish(),
});

const BestPracticesAssessmentInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates if SQL best practices assessment is enabled for the SQL Server instance.",
  ).nullish(),
  "schedule": ScheduleInput.describe("The scheduling configuration.").nullish(),
});

const ClientConnectionInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates if client connection is enabled for this SQL Server instance.",
  ).nullish(),
});

const EntraAuthenticationInput = z.object({
  "identityType": z.string().describe(
    "The method used for Entra authentication Known values: SystemAssignedManagedIdentity, UserAssignedManagedIdentity.",
  ).nullish(),
  "clientId": z.string().describe(
    "The client Id of the Managed Identity to query Microsoft Graph API. An empty string must be used for the system assigned Managed Identity.",
  ).nullish(),
});

const AuthenticationInput = z.object({
  "mode": z.string().describe(
    "Mode of authentication in SqlServer. Known values: Mixed, Windows, Undefined.",
  ).nullish(),
  "sqlServerEntraIdentity": z.array(EntraAuthenticationInput).describe(
    "Entra Authentication configuration for the SQL Server Instance.",
  ).nullish(),
});

const SqlServerInstancePropertiesInput = z.object({
  "version": z.string().describe(
    "SQL Server version. Known values: Unknown, SQL Server 2012, SQL Server 2014, SQL Server 2016, SQL Server 2017, SQL Server 2019, SQL Server 2022, SQL Server 2025.",
  ).nullish(),
  "edition": z.string().describe(
    "SQL Server edition. Known values: Evaluation, Enterprise, Standard, Web, Developer, Express, Business Intelligence, Standard Developer, Unknown.",
  ).nullish(),
  "cores": z.string().describe(
    "The number of total cores of the Operating System Environment (OSE) hosting the SQL Server instance.",
  ).nullish(),
  "discoverySource": z.string().describe(
    "Indicates the discovery agent or client for this instance. Known values: Azure Arc, Azure Migrate, ADS, SSMS, SSMA, Import, DMS-Portal, DMS-PS, DMS-CLI, DMS-SDK, Other.",
  ).nullish(),
  "instanceName": z.string().describe("SQL Server instance name.").nullish(),
  "hostType": z.string().describe(
    "Type of host for Azure Arc SQL Server Known values: Azure Virtual Machine, Azure VMWare Virtual Machine, Azure Kubernetes Service, AWS VMWare Virtual Machine, AWS Kubernetes Service, GCP VMWare Virtual Machine, GCP Kubernetes Service, Container, Virtual Machine, Physical Server, AWS Virtual Machine, GCP Virtual Machine, Hyper-V Virtual Machine, Other.",
  ).nullish(),
  "databaseMirroringEndpoint": DBMEndpointInput.describe(
    "Database mirroring endpoint related properties.",
  ).nullish(),
  "failoverCluster": FailoverClusterInput.describe(
    "Failover Cluster Instance properties.",
  ).nullish(),
  "backupPolicy": BackupPolicyInput.describe(
    "The backup profile for the SQL server.",
  ).nullish(),
  "upgradeLockedUntil": z.string().describe(
    "Upgrade Action for this resource is locked until it expires. The Expiration time indicated by this value. It is not locked when it is empty.",
  ).nullish(),
  "monitoring": MonitoringInput.describe("The monitoring configuration.")
    .nullish(),
  "migration": MigrationInput.describe(
    "Migration related configuration and status.",
  ).nullish(),
  "bestPracticesAssessment": BestPracticesAssessmentInput.describe(
    "The configuration related to SQL best practices assessment.",
  ).nullish(),
  "clientConnection": ClientConnectionInput.describe(
    "Client connection related configuration.",
  ).nullish(),
  "serviceType": z.string().describe(
    "Indicates if the resource represents a SQL Server engine or a SQL Server component service installed on the host. Known values: Engine, SSRS, SSAS, SSIS, PBIRS.",
  ).nullish(),
  "authentication": AuthenticationInput.describe(
    "Authentication related configuration for the SQL Server Instance.",
  ).nullish(),
});

const DBMEndpointCreate: z.ZodType = z.object({});

const FailoverClusterCreate: z.ZodType = z.object({});

const BackupPolicyCreate: z.ZodType = z.object({
  "retentionPeriodDays": z.number().int().nullish(),
  "fullBackupDays": z.number().int().nullish(),
  "differentialBackupHours": z.number().nullish(),
  "transactionLogBackupMinutes": z.number().int().nullish(),
});

const MonitoringCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const CostOptionSelectedValuesCreate: z.ZodType = z.object({
  "computeAndStorageCostOption": z.string().nullish(),
  "sqlLicenseCostOption": z.string().nullish(),
  "windowsLicenseCostOption": z.string().nullish(),
});

const MigrationAssessmentSettingsCreate: z.ZodType = z.object({
  "targetLocation": z.string().nullish(),
  "percentile": z.number().nullish(),
  "lookbackPeriodInDays": z.number().int().nullish(),
  "comfortFactor": z.number().int().nullish(),
  "strategy": z.string().nullish(),
  "currency": z.string().nullish(),
  "discountPercentage": z.number().nullish(),
  "costOptions": CostOptionSelectedValuesCreate.nullish(),
});

const ImpactedObjectsSuitabilitySummaryCreate: z.ZodType = z.object({});

const MigrationAssessmentCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "assessmentViewedTime": z.string().nullish(),
  "settings": MigrationAssessmentSettingsCreate.nullish(),
  "impactedObjectsSummary": ImpactedObjectsSuitabilitySummaryCreate.nullish(),
});

const MigrationCreate: z.ZodType = z.object({
  "assessment": MigrationAssessmentCreate.nullish(),
  "targetSelectedTime": z.string().nullish(),
  "targetResourceId": z.string().nullish(),
});

const CronTriggerCreate: z.ZodType = z.object({
  "startTime": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "expression": z.string().nullish(),
});

const ScheduleCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "cronTrigger": CronTriggerCreate.nullish(),
});

const BestPracticesAssessmentCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "schedule": ScheduleCreate.nullish(),
});

const ClientConnectionCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const EntraAuthenticationCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AuthenticationCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "sqlServerEntraIdentity": z.array(EntraAuthenticationCreate).nullish(),
});

const SqlServerInstancePropertiesCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
  "edition": z.string().nullish(),
  "cores": z.string().nullish(),
  "discoverySource": z.string().nullish(),
  "instanceName": z.string().nullish(),
  "hostType": z.string().nullish(),
  "databaseMirroringEndpoint": DBMEndpointCreate.nullish(),
  "failoverCluster": FailoverClusterCreate.nullish(),
  "backupPolicy": BackupPolicyCreate.nullish(),
  "upgradeLockedUntil": z.string().nullish(),
  "monitoring": MonitoringCreate.nullish(),
  "migration": MigrationCreate.nullish(),
  "bestPracticesAssessment": BestPracticesAssessmentCreate.nullish(),
  "clientConnection": ClientConnectionCreate.nullish(),
  "serviceType": z.string().nullish(),
  "authentication": AuthenticationCreate.nullish(),
});

const FailoverClusterUpdate: z.ZodType = z.object({});

const BackupPolicyUpdate: z.ZodType = z.object({
  "retentionPeriodDays": z.number().int().nullish(),
  "fullBackupDays": z.number().int().nullish(),
  "differentialBackupHours": z.number().nullish(),
  "transactionLogBackupMinutes": z.number().int().nullish(),
});

const MonitoringUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const CostOptionSelectedValuesUpdate: z.ZodType = z.object({
  "computeAndStorageCostOption": z.string().nullish(),
  "sqlLicenseCostOption": z.string().nullish(),
  "windowsLicenseCostOption": z.string().nullish(),
});

const MigrationAssessmentSettingsUpdate: z.ZodType = z.object({
  "targetLocation": z.string().nullish(),
  "percentile": z.number().nullish(),
  "lookbackPeriodInDays": z.number().int().nullish(),
  "comfortFactor": z.number().int().nullish(),
  "strategy": z.string().nullish(),
  "currency": z.string().nullish(),
  "discountPercentage": z.number().nullish(),
  "costOptions": CostOptionSelectedValuesUpdate.nullish(),
});

const ImpactedObjectsSuitabilitySummaryUpdate: z.ZodType = z.object({});

const MigrationAssessmentUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "assessmentViewedTime": z.string().nullish(),
  "settings": MigrationAssessmentSettingsUpdate.nullish(),
  "impactedObjectsSummary": ImpactedObjectsSuitabilitySummaryUpdate.nullish(),
});

const MigrationUpdate: z.ZodType = z.object({
  "assessment": MigrationAssessmentUpdate.nullish(),
  "targetSelectedTime": z.string().nullish(),
  "targetResourceId": z.string().nullish(),
});

const CronTriggerUpdate: z.ZodType = z.object({
  "startTime": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "expression": z.string().nullish(),
});

const ScheduleUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "cronTrigger": CronTriggerUpdate.nullish(),
});

const BestPracticesAssessmentUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "schedule": ScheduleUpdate.nullish(),
});

const ClientConnectionUpdate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const EntraAuthenticationUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "clientId": z.string().nullish(),
});

const AuthenticationUpdate: z.ZodType = z.object({
  "mode": z.string().nullish(),
  "sqlServerEntraIdentity": z.array(EntraAuthenticationUpdate).nullish(),
});

const DBMEndpointUpdate: z.ZodType = z.object({});

const SqlServerInstanceUpdatePropertiesUpdate: z.ZodType = z.object({
  "version": z.string().nullish(),
  "edition": z.string().nullish(),
  "cores": z.string().nullish(),
  "discoverySource": z.string().nullish(),
  "instanceName": z.string().nullish(),
  "hostType": z.string().nullish(),
  "failoverCluster": FailoverClusterUpdate.nullish(),
  "backupPolicy": BackupPolicyUpdate.nullish(),
  "upgradeLockedUntil": z.string().nullish(),
  "monitoring": MonitoringUpdate.nullish(),
  "migration": MigrationUpdate.nullish(),
  "bestPracticesAssessment": BestPracticesAssessmentUpdate.nullish(),
  "clientConnection": ClientConnectionUpdate.nullish(),
  "serviceType": z.string().nullish(),
  "authentication": AuthenticationUpdate.nullish(),
  "databaseMirroringEndpoint": DBMEndpointUpdate.nullish(),
  "isMicrosoftPkiCertTrustConfigured": z.boolean().nullish(),
  "isDigiCertPkiCertTrustConfigured": z.boolean().nullish(),
  "maxServerMemoryMB": z.number().int().nullish(),
});

const AvailabilityGroupCreateUpdateReplicaConfigurationInput = z.object({
  "serverInstance": z.string().describe(
    "the server instance hosting the replica.",
  ).nullish(),
  "endpointName": z.string().describe(
    "Name of the database mirroring endpoint URL for the availability group replica",
  ).nullish(),
  "endpointUrl": z.string().describe(
    "Database mirroring endpoint URL of availability group replica",
  ).nullish(),
  "endpointAuthenticationMode": z.string().describe(
    "Permitted authentication modes for the mirroring endpoint. Known values: Windows_NTLM, Windows_Kerberos, Windows_Negotiate, Certificate, Windows_NTLM_Certificate, Windows_Kerberos_Certificate, Windows_Negotiate_Certificate, Certificate_Windows_NTLM, Certificate_Windows_Kerberos, Certificate_Windows_Negotiate.",
  ).nullish(),
  "certificateName": z.string().describe(
    "Name of certificate to use for authentication. Required if any CERTIFICATE authentication modes are specified.",
  ).nullish(),
  "endpointConnectLogin": z.string().describe(
    "The login which will connect to the mirroring endpoint",
  ).nullish(),
  "availabilityMode": z.string().describe(
    "Property that determines whether a given availability replica can run in synchronous-commit mode Known values: SYNCHRONOUS_COMMIT, ASYNCHRONOUS_COMMIT.",
  ).nullish(),
  "failoverMode": z.string().describe(
    "Property to set the failover mode of the availability group replica Known values: AUTOMATIC, MANUAL, EXTERNAL, NONE.",
  ).nullish(),
  "seedingMode": z.enum(["AUTOMATIC", "MANUAL"]).describe(
    "Specifies how the secondary replica will be initially seeded. AUTOMATIC enables direct seeding. This method will seed the secondary replica over the network. This method does not require you to backup and restore a copy of the primary database on the replica. MANUAL specifies manual seeding (default). This method requires you to create a backup of the database on the primary replica and manually restore that backup on the secondary replica.",
  ).nullish(),
  "backupPriority": z.number().int().describe(
    "Represents the user-specified priority for performing backups on this replica relative to the other replicas in the same availability group.",
  ).nullish(),
  "secondaryRoleAllowConnections": z.enum(["NO", "ALL", "READ_ONLY"]).describe(
    "Whether the secondary replica should allow all connections, no connections, or only ReadOnly connections.",
  ).nullish(),
  "secondaryRoleReadOnlyRoutingUrl": z.string().describe(
    "Connectivity endpoint (URL) of the read only availability replica.",
  ).nullish(),
  "primaryRoleAllowConnections": z.enum(["ALL", "READ_WRITE"]).describe(
    "Whether the primary replica should allow all connections or only READ_WRITE connections (disallowing ReadOnly connections)",
  ).nullish(),
  "primaryRoleReadOnlyRoutingList": z.array(z.string()).describe(
    "List of read only routing URLs.",
  ).nullish(),
  "sessionTimeout": z.number().int().describe(
    "The time-out period of availability group session replica, in seconds.",
  ).nullish(),
});

const SqlAvailabilityGroupIpV4AddressesAndMasksPropertiesItemInput = z.object({
  "ipAddress": z.string().describe("IPV4 address").nullish(),
  "mask": z.string().describe("IPV4 netmask").nullish(),
});

const SqlAvailabilityGroupStaticIPListenerPropertiesInput = z.object({
  "dnsName": z.string().describe("the DNS name for the listener.").nullish(),
  "ipV4AddressesAndMasks": z.array(
    SqlAvailabilityGroupIpV4AddressesAndMasksPropertiesItemInput,
  ).describe("IP V4 Addresses and masks for the listener.").nullish(),
  "ipV6Addresses": z.array(z.string()).describe(
    "IP V6 Addresses for the listener",
  ).nullish(),
  "port": z.number().int().describe(
    "Network port for the listener. Default is 1433.",
  ).nullish(),
});

const DistributedAvailabilityGroupCreateUpdateAvailabilityGroupCertificateConfigurationInput =
  z.object({
    "certificateName": z.string().describe("Name of the certificate.")
      .nullish(),
  });

const DistributedAvailabilityGroupCreateUpdateAvailabilityGroupConfigurationInput =
  z.object({
    "availabilityGroup": z.string().describe(
      "The azure resource identifier for the availability group.",
    ).nullish(),
    "listenerUrl": z.string().describe(
      "The listener URL of the availability group.",
    ).nullish(),
    "availabilityMode": z.string().describe(
      "The availability mode of the availability group. Known values: SYNCHRONOUS_COMMIT, ASYNCHRONOUS_COMMIT.",
    ).nullish(),
    "failoverMode": z.string().describe(
      "The failover mode of the availability group. Known values: AUTOMATIC, MANUAL, EXTERNAL, NONE.",
    ).nullish(),
    "seedingMode": z.enum(["AUTOMATIC", "MANUAL"]).describe(
      "The seeding mode of the availability group.",
    ).nullish(),
    "certificateConfiguration":
      DistributedAvailabilityGroupCreateUpdateAvailabilityGroupCertificateConfigurationInput
        .describe("The certificate configuration for the availability group.")
        .nullish(),
  });

const AvailabilityGroupCreateUpdateConfigurationInput = z.object({
  "availabilityGroupName": z.string().describe(
    "Name of the availability group.",
  ).nullish(),
  "replicas": z.array(AvailabilityGroupCreateUpdateReplicaConfigurationInput)
    .describe("List of availability group replicas.").nullish(),
  "databases": z.array(z.string()).describe(
    "List of databases to include in the availability group.",
  ).nullish(),
  "automatedBackupPreference": z.enum([
    "PRIMARY",
    "SECONDARY_ONLY",
    "SECONDARY",
    "NONE",
  ]).describe("Preferred replica for running automated backups.").nullish(),
  "failureConditionLevel": z.number().describe(
    "User-defined failure condition level under which an automatic failover must be triggered.",
  ).nullish(),
  "healthCheckTimeout": z.number().int().describe(
    "Wait time (in milliseconds) for the sp_server_diagnostics system stored procedure to return server-health information, before the server instance is assumed to be slow or not responding.",
  ).nullish(),
  "dbFailover": z.enum(["ON", "OFF"]).describe(
    "Specifies whether the availability group supports failover for database health conditions.",
  ).nullish(),
  "dtcSupport": z.enum(["PER_DB", "NONE"]).describe(
    "Specifies whether DTC support has been enabled for this availability group.",
  ).nullish(),
  "requiredSynchronizedSecondariesToCommit": z.number().int().describe(
    "The number of secondary replicas that must be in a synchronized state for a commit to complete.",
  ).nullish(),
  "clusterType": z.enum(["WSFC", "NONE"]).describe(
    "Set to WSFC when availability group is on a failover cluster instance on a Windows Server failover cluster. Set to NONE when availability group not using WSFC for cluster coordination.",
  ).nullish(),
  "listener": SqlAvailabilityGroupStaticIPListenerPropertiesInput.describe(
    "The listener for the sql server availability group",
  ).nullish(),
});

const DistributedAvailabilityGroupCreateUpdateConfigurationInput = z.object({
  "availabilityGroupName": z.string().describe(
    "Name of the availability group.",
  ).nullish(),
  "primaryAvailabilityGroup":
    DistributedAvailabilityGroupCreateUpdateAvailabilityGroupConfigurationInput
      .describe(
        "The initial primary availability group for the distributed availability group.",
      ).nullish(),
  "secondaryAvailabilityGroup":
    DistributedAvailabilityGroupCreateUpdateAvailabilityGroupConfigurationInput
      .describe(
        "The initial secondary availability group for the distributed availability group.",
      ).nullish(),
});

const MiLinkCreateUpdateConfigurationInput = z.object({
  "instanceAvailabilityGroupName": z.string().describe(
    "The name of the availability group to be created on the Managed Instance.",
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

const DBMEndpoint = z.looseObject({
  "endpointName": z.string().describe(
    "Name of the database mirroring endpoint.",
  ).nullish(),
  "role": z.string().describe("Mirroring Role").nullish(),
  "isEncryptionEnabled": z.boolean().describe("Is Encryption enabled")
    .nullish(),
  "encryptionAlgorithm": z.string().describe("Encryption Algorithm").nullish(),
  "connectionAuth": z.string().describe(
    "The type of connection authentication required for connections to this endpoint",
  ).nullish(),
  "port": z.number().int().describe(
    "The port number that the endpoint is listening on.",
  ).nullish(),
  "isDynamicPort": z.boolean().describe(
    "Is the port number dynamically assigned.",
  ).nullish(),
  "ipAddress": z.string().describe("Listener IP address.").nullish(),
  "certificateName": z.string().describe("Name of the certificate.").nullish(),
  "certificateExpiryDate": z.string().describe("The certificate expiry date")
    .nullish(),
});

const HostIPAddressInformation = z.looseObject({
  "ipAddress": z.string().describe("IP address").nullish(),
  "subnetMask": z.string().describe("Subnet mask").nullish(),
});

const FailoverCluster = z.looseObject({
  "id": z.string().describe(
    "The GUID of the SQL Server's underlying Failover Cluster.",
  ).nullish(),
  "networkName": z.string().describe(
    "The network name to connect to the SQL FCI.",
  ).nullish(),
  "sqlInstanceIds": z.array(z.string()).describe(
    "The ARM IDs of the Arc SQL Server resources, belonging to the current server's Failover cluster.",
  ).nullish(),
  "hostNames": z.array(z.string()).describe(
    "The host names which are part of the SQL FCI resource group.",
  ).nullish(),
  "hostIPAddresses": z.array(HostIPAddressInformation).describe(
    "The IP addresses and subnet masks associated with the SQL Failover Cluster Instance on this host.",
  ).nullish(),
});

const BackupPolicy = z.looseObject({
  "retentionPeriodDays": z.number().int().describe(
    "The retention period for all the databases in this managed instance.",
  ).nullish(),
  "fullBackupDays": z.number().int().describe(
    "The value indicating days between full backups.",
  ).nullish(),
  "differentialBackupHours": z.number().describe(
    "The differential backup interval in hours.",
  ).nullish(),
  "transactionLogBackupMinutes": z.number().int().describe(
    "The value indicating minutes between transaction log backups.",
  ).nullish(),
});

const Monitoring = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates if monitoring is enabled for this SQL Server instance.",
  ).nullish(),
});

const CostOptionSelectedValues = z.looseObject({
  "computeAndStorageCostOption": z.string().describe(
    "selected cost saving option e.g. With1YearASPAndDevTest.",
  ).nullish(),
  "sqlLicenseCostOption": z.string().describe(
    "With Azure Hybrid Benefit(AHB) or not for SQL.",
  ).nullish(),
  "windowsLicenseCostOption": z.string().describe(
    "With Azure Hybrid Benefit(AHB) or not for Windows.",
  ).nullish(),
});

const MigrationAssessmentSettings = z.looseObject({
  "targetLocation": z.string().describe(
    "The target location for Azure SQL SKU for migration. Default is West US.",
  ).nullish(),
  "percentile": z.number().describe(
    "Indicate the percentile value for the performance sample. Default is 95th percentile.",
  ).nullish(),
  "lookbackPeriodInDays": z.number().int().describe(
    "How far back to check the performance data - Default is 30 (days).",
  ).nullish(),
  "comfortFactor": z.number().int().describe(
    "Buffer (percentage) to consider while SKU sizing to account for issues such as seasonal usage, short performance history, and likely increases in future usage - This buffer is applied on top of the performance metrics. Default is 100 (percent).",
  ).nullish(),
  "strategy": z.string().describe(
    "Minimize cost or Migrate to PaaS. - to evaluate based on the recommended strategy. Default is Migrate to PaaS",
  ).nullish(),
  "currency": z.string().describe(
    "currency to calculate prices - Default is USD.",
  ).nullish(),
  "discountPercentage": z.number().describe(
    "flat discount percentage to apply for the price - Default is 0",
  ).nullish(),
  "costOptions": CostOptionSelectedValues.describe(
    "Selected cost option value.",
  ).nullish(),
});

const ServerAssessmentsPropertiesItemsItem = z.looseObject({
  "impactDetail": z.string().nullish(),
  "name": z.string().nullish(),
  "objectType": z.string().nullish(),
});

const ServerAssessmentsItem = z.looseObject({
  "appliesToMigrationTargetPlatform": z.string().nullish(),
  "featureId": z.string().nullish(),
  "impactedObjects": z.array(ServerAssessmentsPropertiesItemsItem).nullish(),
  "issueCategory": z.string().nullish(),
  "moreInformation": z.string().nullish(),
});

const SkuRecommendationResultsMonthlyCost = z.looseObject({
  "computeCost": z.number().describe("Represents the Cost of Compute.")
    .nullish(),
  "storageCost": z.number().describe("Represents the Cost of Storage.")
    .nullish(),
  "iopsCost": z.number().describe("Represents the Cost of IOPS.").nullish(),
  "sqlLicenseCost": z.number().describe("Represents the Cost of SQL license.")
    .nullish(),
  "windowsLicenseCost": z.number().describe(
    "Represents the Cost of Windows license.",
  ).nullish(),
  "totalCost": z.number().describe("Represents the Total Cost.").nullish(),
});

const CostTypeValues = z.looseObject({
  "computeCost": z.number().describe("Represents the Cost of Compute.")
    .nullish(),
  "storageCost": z.number().describe("Represents the Cost of Storage.")
    .nullish(),
  "iopsCost": z.number().describe("Represents the Cost of IOPS.").nullish(),
});

const SkuRecommendationResultsMonthlyCostOptionItem = z.looseObject({
  "keyName": z.string().describe(
    "The unique combination of saving options for a price e.g. With1YearASPAndProd.",
  ).nullish(),
  "keyValue": CostTypeValues.describe("The Monthly cost of the particular SKU.")
    .nullish(),
});

const SkuRecommendationResultsAzureSqlDatabaseTargetSkuCategory = z.looseObject(
  {
    "computeTier": z.string().describe("The compute tier of the target SKU.")
      .nullish(),
    "hardwareType": z.string().describe("The hardware type of the target SKU.")
      .nullish(),
    "sqlPurchasingModel": z.string().describe(
      "The SQL purchasing model of the target SKU.",
    ).nullish(),
    "sqlServiceTier": z.string().describe(
      "The SQL service tier of the target SKU.",
    ).nullish(),
    "zoneRedundancyAvailable": z.boolean().describe(
      "Indicates if zone redundancy is available for the target SKU.",
    ).nullish(),
  },
);

const SkuRecommendationResultsAzureSqlDatabaseTargetSku = z.looseObject({
  "category": SkuRecommendationResultsAzureSqlDatabaseTargetSkuCategory
    .nullish(),
  "computeSize": z.number().int().describe("Compute Size in vCores.").nullish(),
  "storageMaxSizeInMb": z.number().describe(
    "maximum storage for this particular SKU, in MB.",
  ).nullish(),
  "predictedDataSizeInMb": z.number().describe(
    "The predicted data size in MB in Azure SQL, will impact the billing cost.",
  ).nullish(),
  "predictedLogSizeInMb": z.number().describe(
    "The predicted log size in MB in Azure SQL, will impact the billing cost.",
  ).nullish(),
  "maxStorageIops": z.number().describe(
    "The maximum storage IOPS in Azure SQL, will impact the billing cost.",
  ).nullish(),
  "maxThroughputMBps": z.number().describe(
    "The maximum throughput in Azure SQL, will impact the billing cost.",
  ).nullish(),
});

const SkuRecommendationResultsAzureSqlDatabase = z.looseObject({
  "recommendationStatus": z.string().describe(
    "The target recommendation Status for this database.",
  ).nullish(),
  "numberOfServerBlockerIssues": z.number().int().describe(
    "Number of blocker issues to fix before migrating to the target platform.",
  ).nullish(),
  "monthlyCost": SkuRecommendationResultsMonthlyCost.describe(
    "The monthly cost of the particular SKU.",
  ).nullish(),
  "monthlyCostOptions": z.array(SkuRecommendationResultsMonthlyCostOptionItem)
    .describe(
      "The monthly cost for all different savings options applicable for the particular SKU.",
    ).nullish(),
  "targetSku": SkuRecommendationResultsAzureSqlDatabaseTargetSku.nullish(),
});

const SkuRecommendationResultsAzureSqlManagedInstanceTargetSkuCategory = z
  .looseObject({
    "computeTier": z.string().describe("The compute tier of the target SKU.")
      .nullish(),
    "hardwareType": z.string().describe("The hardware type of the target SKU.")
      .nullish(),
    "sqlPurchasingModel": z.string().describe(
      "The SQL purchasing model of the target SKU.",
    ).nullish(),
    "sqlServiceTier": z.string().describe(
      "The SQL service tier of the target SKU.",
    ).nullish(),
    "zoneRedundancyAvailable": z.boolean().describe(
      "Indicates if zone redundancy is available for the target SKU.",
    ).nullish(),
  });

const SkuRecommendationResultsAzureSqlManagedInstanceTargetSku = z.looseObject({
  "category": SkuRecommendationResultsAzureSqlManagedInstanceTargetSkuCategory
    .nullish(),
  "computeSize": z.number().int().describe("Compute Size in vCores.").nullish(),
  "storageMaxSizeInMb": z.number().describe(
    "maximum storage for this particular SKU, in MB.",
  ).nullish(),
  "predictedDataSizeInMb": z.number().describe(
    "The predicted data size in MB in Azure SQL, will impact the billing cost.",
  ).nullish(),
  "predictedLogSizeInMb": z.number().describe(
    "The predicted log size in MB in Azure SQL, will impact the billing cost.",
  ).nullish(),
  "maxStorageIops": z.number().describe(
    "The maximum storage IOPS in Azure SQL, will impact the billing cost.",
  ).nullish(),
  "maxThroughputMBps": z.number().describe(
    "The maximum throughput in Azure SQL, will impact the billing cost.",
  ).nullish(),
});

const SkuRecommendationResultsAzureSqlManagedInstance = z.looseObject({
  "recommendationStatus": z.string().describe(
    "The target recommendation Status for this database.",
  ).nullish(),
  "numberOfServerBlockerIssues": z.number().int().describe(
    "Number of blocker issues to fix before migrating to the target platform.",
  ).nullish(),
  "monthlyCost": SkuRecommendationResultsMonthlyCost.describe(
    "The monthly cost of the particular SKU.",
  ).nullish(),
  "monthlyCostOptions": z.array(SkuRecommendationResultsMonthlyCostOptionItem)
    .describe(
      "The monthly cost for all different savings options applicable for the particular SKU.",
    ).nullish(),
  "targetSku": SkuRecommendationResultsAzureSqlManagedInstanceTargetSku
    .nullish(),
});

const SkuRecommendationResultsAzureSqlVirtualMachineTargetSkuCategory = z
  .looseObject({
    "availableVmSkus": z.array(z.string()).describe(
      "Available VM SKUs for the Azure SQL Virtual Machine.",
    ).nullish(),
    "virtualMachineFamily": z.string().describe(
      "The virtual machine family of the target SKU.",
    ).nullish(),
  });

const SkuRecommendationResultsAzureSqlVirtualMachineTargetSkuVirtualMachineSize =
  z.looseObject({
    "virtualMachineFamily": z.string().describe(
      "Virtual Machine Family, for example : standardMSFamily",
    ).nullish(),
    "sizeName": z.string().describe("VM Size, for example : M64ls").nullish(),
    "computeSize": z.number().int().describe("Compute Size in vCores.")
      .nullish(),
    "azureSkuName": z.string().describe(
      "Virtual Machine SKU name,: Eg : Standard_F16s.",
    ).nullish(),
    "vCPUsAvailable": z.number().int().describe(
      "Available vCores. This can be less than the vCores in the Constrained vCPU VM Sizes.",
    ).nullish(),
    "maxNetworkInterfaces": z.number().int().describe(
      "maximum network interfaces.",
    ).nullish(),
  });

const DiskSizes = z.looseObject({
  "diskType": z.string().describe("Type of managed disk.").nullish(),
  "redundancy": z.string().describe("Redundancy option.").nullish(),
  "size": z.string().describe("Size of the managed disk - e.g. P30, P40.")
    .nullish(),
  "caching": z.string().describe(
    "Caching configuration - e.g. read only caching",
  ).nullish(),
  "maxSizeInGib": z.number().describe("maximum disk size in GiB.").nullish(),
  "maxThroughputInMbps": z.number().describe("maximum throughput in MB/s.")
    .nullish(),
  "maxIops": z.number().describe("maximum IO requirements/s (IOPS).").nullish(),
});

const SkuRecommendationResultsAzureSqlVirtualMachineTargetSku = z.looseObject({
  "category": SkuRecommendationResultsAzureSqlVirtualMachineTargetSkuCategory
    .nullish(),
  "computeSize": z.number().int().describe("Compute Size in vCores.").nullish(),
  "predictedDataSizeInMb": z.number().describe(
    "The predicted data size in MB in Azure SQL, will impact the billing cost.",
  ).nullish(),
  "predictedLogSizeInMb": z.number().describe(
    "The predicted log size in MB in Azure SQL, will impact the billing cost.",
  ).nullish(),
  "virtualMachineSize":
    SkuRecommendationResultsAzureSqlVirtualMachineTargetSkuVirtualMachineSize
      .describe("size parameters for VM size.").nullish(),
  "dataDiskSizes": z.array(DiskSizes).describe("Data disk sizes.").nullish(),
  "logDiskSizes": z.array(DiskSizes).describe("Log disk sizes.").nullish(),
  "tempDbDiskSizes": z.array(DiskSizes).describe("temp db disk sizes.")
    .nullish(),
});

const SkuRecommendationResultsAzureSqlVirtualMachine = z.looseObject({
  "recommendationStatus": z.string().describe(
    "The target recommendation Status for this database.",
  ).nullish(),
  "numberOfServerBlockerIssues": z.number().int().describe(
    "Number of blocker issues to fix before migrating to the target platform.",
  ).nullish(),
  "monthlyCost": SkuRecommendationResultsMonthlyCost.describe(
    "The monthly cost of the particular SKU.",
  ).nullish(),
  "monthlyCostOptions": z.array(SkuRecommendationResultsMonthlyCostOptionItem)
    .describe(
      "The monthly cost for all different savings options applicable for the particular SKU.",
    ).nullish(),
  "targetSku": SkuRecommendationResultsAzureSqlVirtualMachineTargetSku
    .nullish(),
});

const SkuRecommendationResults = z.looseObject({
  "azureSqlDatabase": SkuRecommendationResultsAzureSqlDatabase.describe(
    "SKU Recommendation results for Azure SQL Database.",
  ).nullish(),
  "azureSqlManagedInstance": SkuRecommendationResultsAzureSqlManagedInstance
    .describe("SKU Recommendation results for Azure SQL Managed Instance.")
    .nullish(),
  "azureSqlVirtualMachine": SkuRecommendationResultsAzureSqlVirtualMachine
    .describe("SKU Recommendation results for Azure SQL Virtual Machine.")
    .nullish(),
});

const ImpactedObjectsInfo = z.looseObject({
  "featureId": z.string().describe(
    "Represents the feature id from https://learn.microsoft.com/en-us/data-migration/sql-server/database/assessment-rules?view=azuresql. OR https://learn.microsoft.com/en-us/data-migration/sql-server/managed-instance/assessment-rules?view=azuresql",
  ).nullish(),
  "numberImpacted": z.number().int().describe(
    "Represents the number of issues/warnings.",
  ).nullish(),
  "issueCategory": z.string().describe("Issue or Warning").nullish(),
});

const ImpactedObjectsSuitabilitySummary = z.looseObject({
  "azureSqlDatabase": z.array(ImpactedObjectsInfo).nullish(),
  "azureSqlManagedInstance": z.array(ImpactedObjectsInfo).nullish(),
});

const MigrationAssessment = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates if migration assessment is enabled for this SQL Server instance.",
  ).nullish(),
  "assessmentUploadTime": z.string().describe(
    "The time when Migration Assessment Report upload was last performed.",
  ).nullish(),
  "assessmentViewedTime": z.string().describe(
    "The time when this migration assessment was last viewed.",
  ).nullish(),
  "targetRecommendationGenerationTime": z.string().describe(
    "The UTC timestamp in ISO 8601 format indicating when the latest target recommendations were generated for this SQL Server instance. This value is set as part of a successful RunTargetRecommendation job and is independent of when the migration readiness results were uploaded (assessmentUploadTime).",
  ).nullish(),
  "version": z.string().describe(
    "version of this migration assessment report - to be passed by the migration assessment engine.",
  ).nullish(),
  "settings": MigrationAssessmentSettings.describe(
    "Settings impacting the migration assessment computation - configurable with some default values if not set.",
  ).nullish(),
  "serverAssessments": z.array(ServerAssessmentsItem).describe(
    "Issues and warnings impacting the migration of SQL Server instance to particular Azure Migration Target.",
  ).nullish(),
  "skuRecommendationResults": SkuRecommendationResults.describe(
    "SKU Recommendation results for Azure migration targets for SQL Server.",
  ).nullish(),
  "impactedObjectsSummary": ImpactedObjectsSuitabilitySummary.describe(
    "Represents a summary of migration readiness issues/warnings per feature type for Azure SQL DB and SQL MI targets",
  ).nullish(),
});

const Migration = z.looseObject({
  "assessment": MigrationAssessment.describe(
    "Migration assessments related configuration.",
  ).nullish(),
  "targetSelectedTime": z.string().describe(
    "The last time when the target resource was selected for migration.",
  ).nullish(),
  "targetResourceId": z.string().describe(
    "Resource Id of the created or selected target SQL resource for migration.",
  ).nullish(),
});

const CronTrigger = z.looseObject({
  "startTime": z.string().describe(
    "Indicates the start time for the trigger. The default value is the time at which the trigger was created.",
  ).nullish(),
  "timeZone": z.string().describe(
    "The time zone in which the trigger is scheduled.",
  ).nullish(),
  "expression": z.string().describe(
    "A cron string representing a CronTab expression. A crontab expression is a very compact way to express a recurring schedule with the following format: '{minutes} {hours} {days} {months} {days-of-week}'.",
  ).nullish(),
});

const Schedule = z.looseObject({
  "enabled": z.boolean().describe("Indicates whether scheduling is enabled.")
    .nullish(),
  "cronTrigger": CronTrigger.describe("The cron trigger configuration.")
    .nullish(),
});

const BestPracticesAssessment = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates if SQL best practices assessment is enabled for the SQL Server instance.",
  ).nullish(),
  "schedule": Schedule.describe("The scheduling configuration.").nullish(),
});

const ClientConnection = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates if client connection is enabled for this SQL Server instance.",
  ).nullish(),
});

const EntraAuthentication = z.looseObject({
  "identityType": z.string().describe(
    "The method used for Entra authentication",
  ).nullish(),
  "clientId": z.string().describe(
    "The client Id of the Managed Identity to query Microsoft Graph API. An empty string must be used for the system assigned Managed Identity.",
  ).nullish(),
});

const Authentication = z.looseObject({
  "mode": z.string().describe("Mode of authentication in SqlServer.").nullish(),
  "sqlServerEntraIdentity": z.array(EntraAuthentication).describe(
    "Entra Authentication configuration for the SQL Server Instance.",
  ).nullish(),
});

const SqlServerInstanceProperties = z.looseObject({
  "version": z.string().describe("SQL Server version.").nullish(),
  "edition": z.string().describe("SQL Server edition.").nullish(),
  "containerResourceId": z.string().describe(
    "ARM Resource id of the container resource (Azure Arc for Servers).",
  ).nullish(),
  "vmId": z.string().describe(
    "The unique ID of the hybrid machine that this resource belongs to.",
  ).nullish(),
  "createTime": z.string().describe("The time when the resource was created.")
    .nullish(),
  "vCore": z.string().describe(
    "The number of logical processors used by the SQL Server instance.",
  ).nullish(),
  "cores": z.string().describe(
    "The number of total cores of the Operating System Environment (OSE) hosting the SQL Server instance.",
  ).nullish(),
  "status": z.string().describe("The cloud connectivity status.").nullish(),
  "discoverySource": z.string().describe(
    "Indicates the discovery agent or client for this instance.",
  ).nullish(),
  "patchLevel": z.string().describe("SQL Server update level.").nullish(),
  "collation": z.string().describe("SQL Server collation.").nullish(),
  "dbMasterKeyExists": z.boolean().describe(
    "Indicates whether database master key exists in SQL Server.",
  ).nullish(),
  "isHadrEnabled": z.boolean().describe(
    "Indicates whether always On availability groups is enabled in SQL Server.",
  ).nullish(),
  "traceFlags": z.array(z.number().int()).describe(
    "An array of integers, where each value represents the enabled trace flags in SQL Server.",
  ).nullish(),
  "currentVersion": z.string().describe("SQL Server current version.")
    .nullish(),
  "instanceName": z.string().describe("SQL Server instance name.").nullish(),
  "tcpDynamicPorts": z.string().describe(
    "Dynamic TCP ports used by SQL Server.",
  ).nullish(),
  "tcpStaticPorts": z.string().describe("Static TCP ports used by SQL Server.")
    .nullish(),
  "productId": z.string().describe("SQL Server product ID.").nullish(),
  "licenseType": z.string().describe("SQL Server license type.").nullish(),
  "azureDefenderStatusLastUpdated": z.string().describe(
    "Timestamp of last Azure Defender status update.",
  ).nullish(),
  "azureDefenderStatus": z.string().describe("Status of Azure Defender.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the Arc-enabled SQL Server resource.",
  ).nullish(),
  "lastInventoryUploadTime": z.string().describe(
    "The time when last successful inventory upload was performed.",
  ).nullish(),
  "lastUsageUploadTime": z.string().describe(
    "The time when last successful usage upload was performed.",
  ).nullish(),
  "hostType": z.string().describe("Type of host for Azure Arc SQL Server")
    .nullish(),
  "alwaysOnRole": z.string().describe(
    "The role of the SQL Server, based on availability.",
  ).nullish(),
  "databaseMirroringEndpoint": DBMEndpoint.describe(
    "Database mirroring endpoint related properties.",
  ).nullish(),
  "failoverCluster": FailoverCluster.describe(
    "Failover Cluster Instance properties.",
  ).nullish(),
  "backupPolicy": BackupPolicy.describe(
    "The backup profile for the SQL server.",
  ).nullish(),
  "upgradeLockedUntil": z.string().describe(
    "Upgrade Action for this resource is locked until it expires. The Expiration time indicated by this value. It is not locked when it is empty.",
  ).nullish(),
  "monitoring": Monitoring.describe("The monitoring configuration.").nullish(),
  "migration": Migration.describe("Migration related configuration and status.")
    .nullish(),
  "bestPracticesAssessment": BestPracticesAssessment.describe(
    "The configuration related to SQL best practices assessment.",
  ).nullish(),
  "clientConnection": ClientConnection.describe(
    "Client connection related configuration.",
  ).nullish(),
  "serviceType": z.string().describe(
    "Indicates if the resource represents a SQL Server engine or a SQL Server component service installed on the host.",
  ).nullish(),
  "maxServerMemoryMB": z.number().int().describe(
    "maximum server memory (MB) value configured for this instance.",
  ).nullish(),
  "isMicrosoftPkiCertTrustConfigured": z.boolean().describe(
    "Indicates whether Microsoft PKI root-authority certificate (trusted by Azure) exists in SQL Server and trusted for Azure database.windows.net domains.",
  ).nullish(),
  "isDigiCertPkiCertTrustConfigured": z.boolean().describe(
    "Indicates whether DigiCert PKI root-authority certificate (trusted by Azure) exists in SQL Server and trusted for Azure database.windows.net domains.",
  ).nullish(),
  "authentication": Authentication.describe(
    "Authentication related configuration for the SQL Server Instance.",
  ).nullish(),
});

const SqlServerInstance = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of SQL Server Instance").nullish(),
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
  "properties": SqlServerInstanceProperties.describe("null").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SqlServerInstancePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": SqlServerInstanceUpdatePropertiesUpdate.nullish(),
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
    "Name of the sql-server-instance (path parameter sqlServerInstanceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "version": z.string().describe(
      "SQL Server version. Known values: Unknown, SQL Server 2012, SQL Server 2014, SQL Server 2016, SQL Server 2017, SQL Server 2019, SQL Server 2022, SQL Server 2025.",
    ).nullish(),
    "edition": z.string().describe(
      "SQL Server edition. Known values: Evaluation, Enterprise, Standard, Web, Developer, Express, Business Intelligence, Standard Developer, Unknown.",
    ).nullish(),
    "cores": z.string().describe(
      "The number of total cores of the Operating System Environment (OSE) hosting the SQL Server instance.",
    ).nullish(),
    "discoverySource": z.string().describe(
      "Indicates the discovery agent or client for this instance. Known values: Azure Arc, Azure Migrate, ADS, SSMS, SSMA, Import, DMS-Portal, DMS-PS, DMS-CLI, DMS-SDK, Other.",
    ).nullish(),
    "instanceName": z.string().describe("SQL Server instance name.").nullish(),
    "hostType": z.string().describe(
      "Type of host for Azure Arc SQL Server Known values: Azure Virtual Machine, Azure VMWare Virtual Machine, Azure Kubernetes Service, AWS VMWare Virtual Machine, AWS Kubernetes Service, GCP VMWare Virtual Machine, GCP Kubernetes Service, Container, Virtual Machine, Physical Server, AWS Virtual Machine, GCP Virtual Machine, Hyper-V Virtual Machine, Other.",
    ).nullish(),
    "databaseMirroringEndpoint": DBMEndpointInput.describe(
      "Database mirroring endpoint related properties.",
    ).nullish(),
    "failoverCluster": FailoverClusterInput.describe(
      "Failover Cluster Instance properties.",
    ).nullish(),
    "backupPolicy": BackupPolicyInput.describe(
      "The backup profile for the SQL server.",
    ).nullish(),
    "upgradeLockedUntil": z.string().describe(
      "Upgrade Action for this resource is locked until it expires. The Expiration time indicated by this value. It is not locked when it is empty.",
    ).nullish(),
    "monitoring": MonitoringInput.describe("The monitoring configuration.")
      .nullish(),
    "migration": MigrationInput.describe(
      "Migration related configuration and status.",
    ).nullish(),
    "bestPracticesAssessment": BestPracticesAssessmentInput.describe(
      "The configuration related to SQL best practices assessment.",
    ).nullish(),
    "clientConnection": ClientConnectionInput.describe(
      "Client connection related configuration.",
    ).nullish(),
    "serviceType": z.string().describe(
      "Indicates if the resource represents a SQL Server engine or a SQL Server component service installed on the host. Known values: Engine, SSRS, SSAS, SSIS, PBIRS.",
    ).nullish(),
    "authentication": AuthenticationInput.describe(
      "Authentication related configuration for the SQL Server Instance.",
    ).nullish(),
    "isMicrosoftPkiCertTrustConfigured": z.boolean().describe(
      "Indicates whether Microsoft PKI root-authority certificate (trusted by Azure) exists in SQL Server and trusted for Azure database.windows.net domains.",
    ).nullish(),
    "isDigiCertPkiCertTrustConfigured": z.boolean().describe(
      "Indicates whether DigiCert PKI root-authority certificate (trusted by Azure) exists in SQL Server and trusted for Azure database.windows.net domains.",
    ).nullish(),
    "maxServerMemoryMB": z.number().int().describe(
      "maximum server memory (MB) value configured for this instance.",
    ).nullish(),
  }).describe("null").nullish(),
});

/** Swamp extension model for Microsoft.AzureArcData/sqlServerInstances. Registered at `@swamp/azure/azurearcdata/sql-server-instance`. */
export const model = {
  type: "@swamp/azure/azurearcdata/sql-server-instance",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.AzureArcData/sqlServerInstances as last read from Azure",
      schema: SqlServerInstance,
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
      description: "A sql-server-instance found by list, named from its ARM ID",
      schema: SqlServerInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sql-server-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves a SQL Server Instance resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sql-server-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a SQL Server Instance resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a SQL Server Instance resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sql-server-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "getTelemetry": {
      description: "Retrieves SQL Server instance telemetry",
      arguments: z.object({
        "datasetName": z.string().describe(
          "The name of the telemetry dataset to retrieve.",
        ).nullish(),
        "startTime": z.string().describe(
          "The start time for the time range to fetch telemetry for. If not specified, the current time minus 1 hour is used.",
        ).nullish(),
        "endTime": z.string().describe(
          "The end time for the time range to fetch telemetry for. If not specified, the current time is used.",
        ).nullish(),
        "interval": z.string().describe(
          "The time granularity to fetch telemetry for. This is an ISO8601 duration. Examples: PT15M, PT1H, P1D",
        ).nullish(),
        "aggregationType": z.string().describe(
          "The aggregation type to use for the numerical columns in the dataset. Known values: Average, Minimum, Maximum, Sum, Count.",
        ).nullish(),
        "databaseNames": z.array(z.string()).describe(
          "The list of database names to return telemetry for. If not specified, telemetry for all databases will be aggregated and returned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getTelemetry"],
          "getTelemetry",
          args,
          false,
        ),
    },
    "getBestPracticesAssessment": {
      description:
        "Retrieves SQL best practices assessment results for the SQL Server instance.",
      arguments: z.object({
        "reportType": z.string().describe(
          "The report type that needs to be fetched. If not specified, the default is AssessmentSummary. Known values: AssessmentDataPoint, AssessmentSummary.",
        ).nullish(),
        "reportId": z.string().describe(
          "The GUID of the report to return best practices assessment results for. If not specified, summaries for all reports will be returned.",
        ).nullish(),
        "skipToken": z.string().describe(
          "The opaque token to use to skip to a specific page of the report. If not specified, the first page will be returned.",
        ).nullish(),
        "queryType": z.string().describe(
          "The type of query to run for summarizing the best practices assessment results. If not specified, the default is 'Basic'. Known values: Basic, HistoricalTrends.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getBestPracticesAssessment"],
          "getBestPracticesAssessment",
          args,
          false,
        ),
    },
    "runMigrationAssessment": {
      description: "Runs migration assessment for SQL Server instance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runMigrationAssessment"],
          "runMigrationAssessment",
          args,
          true,
        ),
    },
    "runTargetRecommendationJob": {
      description:
        "Starts a target recommendation job for the SQL Server instance. Only one job can run at a time. If the previous job is in a non-terminal state (NotStarted or InProgress), calling this operation again returns the existing job status without creating a new job. A new job is created only when the previous job has reached a terminal state (Succeeded or Failed). This operation does not return recommendations directly. Use the GetTargetRecommendationReports API to check the job status and retrieve the target recommendation report if the jobStatus is Succeeded.",
      arguments: z.object({
        "resourceUpdateMode": z.string().describe(
          "Controls whether the SQL Server instance resource is updated with the target recommendation details after the job completes. Known values: UpdateAllTargetRecommendationDetails, SkipResourceUpdate.",
        ).nullish(),
        "includeFileLevelRequirements": z.boolean().describe(
          "Specifies whether to include file-level requirements in the target recommendation report.",
        ).nullish(),
        "targetLocation": z.string().describe(
          "The Azure region used for target SKU pricing and availability (e.g., 'westus', 'eastus2', 'westeurope').",
        ).nullish(),
        "percentile": z.number().int().describe(
          "The percentile of performance data points used for aggregation (Range: 1-100).",
        ).nullish(),
        "lookbackPeriodInDays": z.number().int().describe(
          "The lookback period in days for performance data used in the target recommendation.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runTargetRecommendationJob"],
          "runTargetRecommendationJob",
          args,
          true,
        ),
    },
    "getTargetRecommendationReports": {
      description:
        "Retrieves the current job status and the latest target recommendation report for the SQL Server instance. The response always includes the jobStatus field, which indicates the state of the most recent target recommendation job (NotStarted, InProgress, Succeeded, or Failed). The report data is included in the response only when the jobStatus is Succeeded. A target recommendation job must be started using the RunTargetRecommendationJob API before calling this API. Only the most recent report is returned. If the report contains more sections than can be returned in a single response, use the nextReportOffset and nextSectionOffset values from the response to retrieve the remaining data.",
      arguments: z.object({
        "reportOffset": z.number().int().describe(
          "Zero-based offset indicating where to continue reading reports in the overall list of reports. Defaults to 0 if not provided. This value must be used together with the corresponding sectionOffset to resume pagination. The reportOffset advances only after all sections of the current report have been retrieved. To retrieve subsequent pages, use the nextReportOffset and nextSectionOffset values from the previous response.",
        ).nullish(),
        "sectionOffset": z.number().int().describe(
          "Zero-based offset indicating where to continue reading sections within the current report. Defaults to 0 if not provided. This value must be used together with the corresponding reportOffset to resume pagination. To retrieve subsequent pages, use the nextReportOffset and nextSectionOffset values from the previous response.",
        ).nullish(),
        "sectionType": z.string().describe(
          "Filters the report to a specific section type. If not specified, all section types are returned. Section types are grouped into two categories: requirements sections contain performance and resource metrics collected from the source SQL Server, while recommendation sections contain suggested Azure target SKUs derived from those requirements. Known values: RequirementsPerInstance, RequirementsPerDatabase, FileRequirementsPerDatabase, SqlVmTargetRecommendationPerInstance, SqlMiTargetRecommendationPerInstance, SqlDbTargetRecommendationPerDatabase.",
        ).nullish(),
        "databaseNames": z.array(z.string()).describe(
          "The list of database names to filter the report sections by. If not specified, sections for all databases are returned.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getTargetRecommendationReports"],
          "getTargetRecommendationReports",
          args,
          false,
        ),
    },
    "getMigrationReadinessReport": {
      description:
        "Retrieves the migration readiness report for the SQL Server instance. The report contains an assessment of the instance's readiness for migration to Azure SQL targets.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getMigrationReadinessReport"],
          "getMigrationReadinessReport",
          args,
          false,
        ),
    },
    "runBestPracticesAssessment": {
      description: "The request to run SQL best practices assessment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runBestPracticesAssessment"],
          "runBestPracticesAssessment",
          args,
          true,
        ),
    },
    "runBestPracticeAssessment": {
      description:
        "The request to run SQL best practices assessment asynchronously.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runBestPracticeAssessment"],
          "runBestPracticeAssessment",
          args,
          true,
        ),
    },
    "runMigrationReadinessAssessment": {
      description:
        "The request to run migration readiness assessment asynchronously.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runMigrationReadinessAssessment"],
          "runMigrationReadinessAssessment",
          args,
          true,
        ),
    },
    "getJobsStatus": {
      description: "Gets jobs status details for sql arc resource",
      arguments: z.object({
        "featureName": z.string().describe(
          "The name of the feature to retrieve the job status for.",
        ).nullish(),
        "jobType": z.string().describe(
          "The type of the job to retrieve the status for.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getJobsStatus"],
          "getJobsStatus",
          args,
          false,
        ),
    },
    "getJobs": {
      description: "Gets job details for sql arc resource asynchronously",
      arguments: z.object({
        "featureName": z.string().describe(
          "The name of the feature to retrieve the jobs for.",
        ).nullish(),
        "jobType": z.string().describe(
          "The type of the job to retrieve the jobs for.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["getJobs"], "getJobs", args, false),
    },
    "preUpgrade": {
      description: "Request Upgrade Permission before upgrading.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["preUpgrade"],
          "preUpgrade",
          args,
          true,
        ),
    },
    "postUpgrade": {
      description: "Clean up after upgrading.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["postUpgrade"],
          "postUpgrade",
          args,
          true,
        ),
    },
    "runManagedInstanceLinkAssessment": {
      description:
        "Runs Managed Instance Link assessment for SQL Server instance",
      arguments: z.object({
        "azureManagedInstanceResourceId": z.string().describe(
          "The Azure SQL Managed Instance resource ID to link with the SQL Server instance.",
        ).nullish(),
        "azureManagedInstanceRole": z.string().describe(
          "The role of managed instance in a distributed availability group, can be Primary or Secondary. Known values: Primary, Secondary.",
        ).nullish(),
        "databaseNames": z.array(z.string()).describe(
          "An array of strings, where each value represents the name of a database to be replicated to the Azure SQL Managed Instance.",
        ).nullish(),
        "availabilityGroupName": z.string().describe(
          "The name of the availability group to be used for the database replication.",
        ).nullish(),
        "distributedAvailabilityGroupName": z.string().describe(
          "The name of the DAG to be used for the database replication. Also referred to as Link Name.",
        ).nullish(),
        "assessmentCategories": z.array(z.string()).describe(
          "An array of strings, where each value represents the category of the assessment to be run. If this field is not provided, all assessment categories will be run.",
        ).nullish(),
        "sqlServerIpAddress": z.string().describe(
          "The IP address of the SQL Server instance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["runManagedInstanceLinkAssessment"],
          "runManagedInstanceLinkAssessment",
          args,
          true,
        ),
    },
    "getAllAvailabilityGroups": {
      description:
        "Retrieves full properties of all the Availability Groups in a SQL Server instance.",
      arguments: z.object({
        "availabilityGroupTypeFilter": z.string().describe(
          "Filter retrieval based on availability group type. Known values: CONTAINED, DISTRIBUTED, DEFAULT.",
        ).nullish(),
        "replicationPartnerTypeFilter": z.enum([
          "SQLServer",
          "AzureSQLVM",
          "AzureSQLManagedInstance",
          "Unknown",
        ]).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getAllAvailabilityGroups"],
          "getAllAvailabilityGroups",
          args,
          false,
        ),
    },
    "createAvailabilityGroup": {
      description: "Create a SQL Server availability group",
      arguments: z.object({
        "availabilityGroupName": z.string().describe(
          "Name of the availability group.",
        ).nullish(),
        "replicas": z.array(
          AvailabilityGroupCreateUpdateReplicaConfigurationInput,
        ).describe("List of availability group replicas.").nullish(),
        "databases": z.array(z.string()).describe(
          "List of databases to include in the availability group.",
        ).nullish(),
        "automatedBackupPreference": z.enum([
          "PRIMARY",
          "SECONDARY_ONLY",
          "SECONDARY",
          "NONE",
        ]).describe("Preferred replica for running automated backups.")
          .nullish(),
        "failureConditionLevel": z.number().describe(
          "User-defined failure condition level under which an automatic failover must be triggered.",
        ).nullish(),
        "healthCheckTimeout": z.number().int().describe(
          "Wait time (in milliseconds) for the sp_server_diagnostics system stored procedure to return server-health information, before the server instance is assumed to be slow or not responding.",
        ).nullish(),
        "dbFailover": z.enum(["ON", "OFF"]).describe(
          "Specifies whether the availability group supports failover for database health conditions.",
        ).nullish(),
        "dtcSupport": z.enum(["PER_DB", "NONE"]).describe(
          "Specifies whether DTC support has been enabled for this availability group.",
        ).nullish(),
        "requiredSynchronizedSecondariesToCommit": z.number().int().describe(
          "The number of secondary replicas that must be in a synchronized state for a commit to complete.",
        ).nullish(),
        "clusterType": z.enum(["WSFC", "NONE"]).describe(
          "Set to WSFC when availability group is on a failover cluster instance on a Windows Server failover cluster. Set to NONE when availability group not using WSFC for cluster coordination.",
        ).nullish(),
        "listener": SqlAvailabilityGroupStaticIPListenerPropertiesInput
          .describe("The listener for the sql server availability group")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createAvailabilityGroup"],
          "createAvailabilityGroup",
          args,
          true,
        ),
    },
    "createDistributedAvailabilityGroup": {
      description: "Create a SQL Server distributed availability group",
      arguments: z.object({
        "availabilityGroupName": z.string().describe(
          "Name of the availability group.",
        ).nullish(),
        "primaryAvailabilityGroup":
          DistributedAvailabilityGroupCreateUpdateAvailabilityGroupConfigurationInput
            .describe(
              "The initial primary availability group for the distributed availability group.",
            ).nullish(),
        "secondaryAvailabilityGroup":
          DistributedAvailabilityGroupCreateUpdateAvailabilityGroupConfigurationInput
            .describe(
              "The initial secondary availability group for the distributed availability group.",
            ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createDistributedAvailabilityGroup"],
          "createDistributedAvailabilityGroup",
          args,
          true,
        ),
    },
    "createManagedInstanceLink": {
      description: "Create an Managed Instance Link",
      arguments: z.object({
        "availabilityGroup": AvailabilityGroupCreateUpdateConfigurationInput
          .describe(
            "The configuration for the SQL Server availability group resource.",
          ).nullish(),
        "distributedAvailabilityGroup":
          DistributedAvailabilityGroupCreateUpdateConfigurationInput.describe(
            "The distributed availability group configuration for the MI link.",
          ).nullish(),
        "miLinkConfiguration": MiLinkCreateUpdateConfigurationInput.describe(
          "The MI Link specific distributed availability group configuration.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["createManagedInstanceLink"],
          "createManagedInstanceLink",
          args,
          true,
        ),
    },
  },
};
