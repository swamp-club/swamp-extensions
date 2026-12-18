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

// Auto-generated extension model for @swamp/azure/oracle-database/cloud-exadata-infrastructure
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Oracle.Database/cloudExadataInfrastructures.
 *
 * CloudExadataInfrastructure resource definition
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudExadataInfrastructures/{cloudexadatainfrastructurename}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudExadataInfrastructures/{cloudexadatainfrastructurename}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudExadataInfrastructures/{cloudexadatainfrastructurename}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudExadataInfrastructures/{cloudexadatainfrastructurename}",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Oracle.Database/cloudExadataInfrastructures",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudExadataInfrastructures",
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
  "addStorageCapacity": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudExadataInfrastructures/{cloudexadatainfrastructurename}/addStorageCapacity",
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
  "configureExascale": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudExadataInfrastructures/{cloudexadatainfrastructurename}/configureExascale",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "totalStorageInGbs",
        "wire": "totalStorageInGbs",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Oracle.Database",
    "resourceType": "cloudExadataInfrastructures",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Oracle.Database/cloudExadataInfrastructures/{cloudexadatainfrastructurename}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudexadatainfrastructurename": "name",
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
        "properties.resourceAnchorId",
        "2026-06-01",
        null,
      ],
      [
        "properties.proximityPlacementGroup",
        "2026-06-01",
        null,
      ],
      [
        "properties.databaseServerType",
        "2025-03-01",
        null,
      ],
      [
        "properties.storageServerType",
        "2025-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MonthInput = z.object({
  "name": z.string().describe(
    "Name of the month of the year. Known values: January, February, March, April, May, June, July, August, September, October, November, December.",
  ),
});

const DayOfWeekInput = z.object({
  "name": z.string().describe(
    "Name of the day of the week. Known values: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
  ),
});

const MaintenanceWindowInput = z.object({
  "preference": z.string().describe(
    "The maintenance window scheduling preference. Known values: NoPreference, CustomPreference.",
  ).nullish(),
  "months": z.array(MonthInput).describe(
    "Months during the year when maintenance should be performed.",
  ).nullish(),
  "weeksOfMonth": z.array(z.number().int()).describe(
    "Weeks during the month when maintenance should be performed. Weeks start on the 1st, 8th, 15th, and 22nd days of the month, and have a duration of 7 days. Weeks start and end based on calendar dates, not days of the week. For example, to allow maintenance during the 2nd week of the month (from the 8th day to the 14th day of the month), use the value 2. Maintenance cannot be scheduled for the fifth week of months that contain more than 28 days. Note that this parameter works in conjunction with the  daysOfWeek and hoursOfDay parameters to allow you to specify specific days of the week and hours that maintenance will be performed. ",
  ).nullish(),
  "daysOfWeek": z.array(DayOfWeekInput).describe(
    "Days during the week when maintenance should be performed.",
  ).nullish(),
  "hoursOfDay": z.array(z.number().int()).describe(
    "The window of hours during the day when maintenance should be performed. The window is a 4 hour slot. Valid values are - 0 - represents time slot 0:00 - 3:59 UTC - 4 - represents time slot 4:00 - 7:59 UTC - 8 - represents time slot 8:00 - 11:59 UTC - 12 - represents time slot 12:00 - 15:59 UTC - 16 - represents time slot 16:00 - 19:59 UTC - 20 - represents time slot 20:00 - 23:59 UTC",
  ).nullish(),
  "leadTimeInWeeks": z.number().int().describe(
    "Lead time window allows user to set a lead time to prepare for a down time. The lead time is in weeks and valid value is between 1 to 4. ",
  ).nullish(),
  "patchingMode": z.string().describe(
    "Cloud Exadata infrastructure node patching method. Known values: Rolling, NonRolling.",
  ).nullish(),
  "customActionTimeoutInMins": z.number().int().describe(
    "Determines the amount of time the system will wait before the start of each database server patching operation. Custom action timeout is in minutes and valid value is between 15 to 120 (inclusive).",
  ).nullish(),
  "isCustomActionTimeoutEnabled": z.boolean().describe(
    "If true, enables the configuration of a custom action timeout (waiting period) between database server patching operations.",
  ).nullish(),
  "isMonthlyPatchingEnabled": z.boolean().describe(
    "is Monthly Patching Enabled",
  ).nullish(),
});

const CustomerContactInput = z.object({
  "email": z.string().describe(
    "The email address used by Oracle to send notifications regarding databases and infrastructure.",
  ),
});

const ProximityPlacementGroupInput = z.object({
  "proximityPlacementGroupId": z.string().describe(
    "Proximity placement group ID Set at create; cannot change.",
  ),
  "proximityAnchorId": z.string().describe(
    "Proximity Anchor ID Set at create; cannot change.",
  ).nullish(),
  "entityTypeIntendedToUse": z.string().describe(
    "Entity type intended to use the proximity placement group Known values: CloudExadataInfrastructure, OtherProducts. Set at create; cannot change.",
  ),
});

const CloudExadataInfrastructurePropertiesInput = z.object({
  "resourceAnchorId": z.string().describe(
    "Azure Resource Anchor ID Set at create; cannot change.",
  ).nullish(),
  "computeCount": z.number().int().describe(
    "The number of compute servers for the cloud Exadata infrastructure.",
  ).nullish(),
  "storageCount": z.number().int().describe(
    "The number of storage servers for the cloud Exadata infrastructure.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindowInput.describe(
    "maintenanceWindow property",
  ).nullish(),
  "customerContacts": z.array(CustomerContactInput).describe(
    "The list of customer email addresses that receive information from Oracle about the specified OCI Database service resource. Oracle uses these email addresses to send notifications about planned and unplanned software maintenance updates, information about system hardware, and other information needed by administrators. Up to 10 email addresses can be added to the customer contacts for a cloud Exadata infrastructure instance. ",
  ).nullish(),
  "shape": z.string().describe(
    "The model name of the cloud Exadata infrastructure resource. Set at create; cannot change.",
  ),
  "proximityPlacementGroup": ProximityPlacementGroupInput.describe(
    "Proximity placement group settings Set at create; cannot change.",
  ).nullish(),
  "displayName": z.string().describe(
    "The name for the Exadata infrastructure.",
  ),
  "databaseServerType": z.string().describe(
    "The database server model type of the cloud Exadata infrastructure resource. Set at create; cannot change.",
  ).nullish(),
  "storageServerType": z.string().describe(
    "The storage server model type of the cloud Exadata infrastructure resource. Set at create; cannot change.",
  ).nullish(),
});

const MonthCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const DayOfWeekCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const MaintenanceWindowCreate: z.ZodType = z.object({
  "preference": z.string().nullish(),
  "months": z.array(MonthCreate).nullish(),
  "weeksOfMonth": z.array(z.number().int()).nullish(),
  "daysOfWeek": z.array(DayOfWeekCreate).nullish(),
  "hoursOfDay": z.array(z.number().int()).nullish(),
  "leadTimeInWeeks": z.number().int().nullish(),
  "patchingMode": z.string().nullish(),
  "customActionTimeoutInMins": z.number().int().nullish(),
  "isCustomActionTimeoutEnabled": z.boolean().nullish(),
  "isMonthlyPatchingEnabled": z.boolean().nullish(),
});

const CustomerContactCreate: z.ZodType = z.object({
  "email": z.string().nullish(),
});

const ProximityPlacementGroupCreate: z.ZodType = z.object({
  "proximityPlacementGroupId": z.string().nullish(),
  "proximityAnchorId": z.string().nullish(),
  "entityTypeIntendedToUse": z.string().nullish(),
});

const CloudExadataInfrastructurePropertiesCreate: z.ZodType = z.object({
  "resourceAnchorId": z.string().nullish(),
  "computeCount": z.number().int().nullish(),
  "storageCount": z.number().int().nullish(),
  "maintenanceWindow": MaintenanceWindowCreate.nullish(),
  "customerContacts": z.array(CustomerContactCreate).nullish(),
  "shape": z.string().nullish(),
  "proximityPlacementGroup": ProximityPlacementGroupCreate.nullish(),
  "displayName": z.string().nullish(),
  "databaseServerType": z.string().nullish(),
  "storageServerType": z.string().nullish(),
});

const MonthUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const DayOfWeekUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const MaintenanceWindowUpdate: z.ZodType = z.object({
  "preference": z.string().nullish(),
  "months": z.array(MonthUpdate).nullish(),
  "weeksOfMonth": z.array(z.number().int()).nullish(),
  "daysOfWeek": z.array(DayOfWeekUpdate).nullish(),
  "hoursOfDay": z.array(z.number().int()).nullish(),
  "leadTimeInWeeks": z.number().int().nullish(),
  "patchingMode": z.string().nullish(),
  "customActionTimeoutInMins": z.number().int().nullish(),
  "isCustomActionTimeoutEnabled": z.boolean().nullish(),
  "isMonthlyPatchingEnabled": z.boolean().nullish(),
});

const CustomerContactUpdate: z.ZodType = z.object({
  "email": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "computeCount": z.number().int().nullish(),
  "storageCount": z.number().int().nullish(),
  "maintenanceWindow": MaintenanceWindowUpdate.nullish(),
  "customerContacts": z.array(CustomerContactUpdate).nullish(),
  "displayName": z.string().nullish(),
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

const DefinedFileSystemConfiguration = z.looseObject({
  "isBackupPartition": z.boolean().describe(
    "Checks if the data can be backed up",
  ).nullish(),
  "isResizable": z.boolean().describe("Checks if the mount path is resizable")
    .nullish(),
  "minSizeGb": z.number().int().describe("Minimum size of mount path in Gb")
    .nullish(),
  "mountPoint": z.string().describe("Mount path for the file system").nullish(),
});

const Month = z.looseObject({
  "name": z.string().describe("Name of the month of the year.").nullish(),
});

const DayOfWeek = z.looseObject({
  "name": z.string().describe("Name of the day of the week.").nullish(),
});

const MaintenanceWindow = z.looseObject({
  "preference": z.string().describe(
    "The maintenance window scheduling preference.",
  ).nullish(),
  "months": z.array(Month).describe(
    "Months during the year when maintenance should be performed.",
  ).nullish(),
  "weeksOfMonth": z.array(z.number().int()).describe(
    "Weeks during the month when maintenance should be performed. Weeks start on the 1st, 8th, 15th, and 22nd days of the month, and have a duration of 7 days. Weeks start and end based on calendar dates, not days of the week. For example, to allow maintenance during the 2nd week of the month (from the 8th day to the 14th day of the month), use the value 2. Maintenance cannot be scheduled for the fifth week of months that contain more than 28 days. Note that this parameter works in conjunction with the  daysOfWeek and hoursOfDay parameters to allow you to specify specific days of the week and hours that maintenance will be performed. ",
  ).nullish(),
  "daysOfWeek": z.array(DayOfWeek).describe(
    "Days during the week when maintenance should be performed.",
  ).nullish(),
  "hoursOfDay": z.array(z.number().int()).describe(
    "The window of hours during the day when maintenance should be performed. The window is a 4 hour slot. Valid values are - 0 - represents time slot 0:00 - 3:59 UTC - 4 - represents time slot 4:00 - 7:59 UTC - 8 - represents time slot 8:00 - 11:59 UTC - 12 - represents time slot 12:00 - 15:59 UTC - 16 - represents time slot 16:00 - 19:59 UTC - 20 - represents time slot 20:00 - 23:59 UTC",
  ).nullish(),
  "leadTimeInWeeks": z.number().int().describe(
    "Lead time window allows user to set a lead time to prepare for a down time. The lead time is in weeks and valid value is between 1 to 4. ",
  ).nullish(),
  "patchingMode": z.string().describe(
    "Cloud Exadata infrastructure node patching method.",
  ).nullish(),
  "customActionTimeoutInMins": z.number().int().describe(
    "Determines the amount of time the system will wait before the start of each database server patching operation. Custom action timeout is in minutes and valid value is between 15 to 120 (inclusive).",
  ).nullish(),
  "isCustomActionTimeoutEnabled": z.boolean().describe(
    "If true, enables the configuration of a custom action timeout (waiting period) between database server patching operations.",
  ).nullish(),
  "isMonthlyPatchingEnabled": z.boolean().describe(
    "is Monthly Patching Enabled",
  ).nullish(),
});

const EstimatedPatchingTime = z.looseObject({
  "estimatedDbServerPatchingTime": z.number().int().describe(
    "The estimated time required in minutes for database server patching.",
  ).nullish(),
  "estimatedNetworkSwitchesPatchingTime": z.number().int().describe(
    "The estimated time required in minutes for network switch patching.",
  ).nullish(),
  "estimatedStorageServerPatchingTime": z.number().int().describe(
    "The estimated time required in minutes for storage server patching.",
  ).nullish(),
  "totalEstimatedPatchingTime": z.number().int().describe(
    "The estimated total time required in minutes for all patching operations.",
  ).nullish(),
});

const CustomerContact = z.looseObject({
  "email": z.string().describe(
    "The email address used by Oracle to send notifications regarding databases and infrastructure.",
  ).nullish(),
});

const ProximityPlacementGroup = z.looseObject({
  "proximityPlacementGroupId": z.string().describe(
    "Proximity placement group ID",
  ).nullish(),
  "proximityAnchorId": z.string().describe("Proximity Anchor ID").nullish(),
  "entityTypeIntendedToUse": z.string().describe(
    "Entity type intended to use the proximity placement group",
  ).nullish(),
});

const ExascaleConfigDetails = z.looseObject({
  "totalStorageInGbs": z.number().int().describe(
    "Storage size needed for Exascale in GBs.",
  ).nullish(),
  "availableStorageInGbs": z.number().int().describe(
    "Available storage size for Exascale in GBs.",
  ).nullish(),
});

const CloudExadataInfrastructureProperties = z.looseObject({
  "definedFileSystemConfiguration": z.array(DefinedFileSystemConfiguration)
    .describe("Defined file system configurations").nullish(),
  "ocid": z.string().describe("Exadata infra ocid").nullish(),
  "resourceAnchorId": z.string().describe("Azure Resource Anchor ID").nullish(),
  "computeCount": z.number().int().describe(
    "The number of compute servers for the cloud Exadata infrastructure.",
  ).nullish(),
  "storageCount": z.number().int().describe(
    "The number of storage servers for the cloud Exadata infrastructure.",
  ).nullish(),
  "totalStorageSizeInGbs": z.number().int().describe(
    "The total storage allocated to the cloud Exadata infrastructure resource, in gigabytes (GB).",
  ).nullish(),
  "availableStorageSizeInGbs": z.number().int().describe(
    "The available storage can be allocated to the cloud Exadata infrastructure resource, in gigabytes (GB).",
  ).nullish(),
  "timeCreated": z.string().describe(
    "The date and time the cloud Exadata infrastructure resource was created.",
  ).nullish(),
  "lifecycleDetails": z.string().describe(
    "Additional information about the current lifecycle state.",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindow.describe("maintenanceWindow property")
    .nullish(),
  "estimatedPatchingTime": EstimatedPatchingTime.describe(
    "The estimated total time required in minutes for all patching operations (database server, storage server, and network switch patching).",
  ).nullish(),
  "customerContacts": z.array(CustomerContact).describe(
    "The list of customer email addresses that receive information from Oracle about the specified OCI Database service resource. Oracle uses these email addresses to send notifications about planned and unplanned software maintenance updates, information about system hardware, and other information needed by administrators. Up to 10 email addresses can be added to the customer contacts for a cloud Exadata infrastructure instance. ",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.literal("Provisioning"),
    z.string(),
  ]).describe("CloudExadataInfrastructure provisioning state").nullish(),
  "lifecycleState": z.string().describe(
    "CloudExadataInfrastructure lifecycle state",
  ).nullish(),
  "shape": z.string().describe(
    "The model name of the cloud Exadata infrastructure resource.",
  ).nullish(),
  "proximityPlacementGroup": ProximityPlacementGroup.describe(
    "Proximity placement group settings",
  ).nullish(),
  "ociUrl": z.string().describe(
    "HTTPS link to OCI resources exposed to Azure Customer via Azure Interface.",
  ).nullish(),
  "cpuCount": z.number().int().describe(
    "The total number of CPU cores allocated.",
  ).nullish(),
  "maxCpuCount": z.number().int().describe(
    "The total number of CPU cores available.",
  ).nullish(),
  "memorySizeInGbs": z.number().int().describe("The memory allocated in GBs.")
    .nullish(),
  "maxMemoryInGbs": z.number().int().describe(
    "The total memory available in GBs.",
  ).nullish(),
  "dbNodeStorageSizeInGbs": z.number().int().describe(
    "The local node storage to be allocated in GBs.",
  ).nullish(),
  "maxDbNodeStorageSizeInGbs": z.number().int().describe(
    "The total local node storage available in GBs.",
  ).nullish(),
  "dataStorageSizeInTbs": z.number().describe(
    "The quantity of data in the database, in terabytes.",
  ).nullish(),
  "maxDataStorageInTbs": z.number().describe(
    "The total available DATA disk group size.",
  ).nullish(),
  "dbServerVersion": z.string().describe(
    "The software version of the database servers (dom0) in the Exadata infrastructure.",
  ).nullish(),
  "storageServerVersion": z.string().describe(
    "The software version of the storage servers (cells) in the Exadata infrastructure.",
  ).nullish(),
  "activatedStorageCount": z.number().int().describe(
    "The requested number of additional storage servers activated for the Exadata infrastructure.",
  ).nullish(),
  "additionalStorageCount": z.number().int().describe(
    "The requested number of additional storage servers for the Exadata infrastructure.",
  ).nullish(),
  "displayName": z.string().describe("The name for the Exadata infrastructure.")
    .nullish(),
  "lastMaintenanceRunId": z.string().describe(
    "The OCID of the last maintenance run.",
  ).nullish(),
  "nextMaintenanceRunId": z.string().describe(
    "The OCID of the next maintenance run.",
  ).nullish(),
  "monthlyDbServerVersion": z.string().describe("Monthly Db Server version")
    .nullish(),
  "monthlyStorageServerVersion": z.string().describe(
    "Monthly Storage Server version",
  ).nullish(),
  "databaseServerType": z.string().describe(
    "The database server model type of the cloud Exadata infrastructure resource.",
  ).nullish(),
  "storageServerType": z.string().describe(
    "The storage server model type of the cloud Exadata infrastructure resource.",
  ).nullish(),
  "computeModel": z.string().describe(
    "The compute model of the Exadata Infrastructure",
  ).nullish(),
  "exascaleConfig": ExascaleConfigDetails.describe(
    "The exascale config details for the cloud Exadata infrastructure",
  ).nullish(),
});

const CloudExadataInfrastructure = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("CloudExadataInfrastructure name").nullish(),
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
  "properties": CloudExadataInfrastructureProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "zones": z.array(z.string()).describe("CloudExadataInfrastructure zones")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CloudExadataInfrastructurePropertiesCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "zones": z.array(z.string()).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "zones"];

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
    "Name of the cloud-exadata-infrastructure (path parameter cloudexadatainfrastructurename).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "resourceAnchorId": z.string().describe(
      "Azure Resource Anchor ID Set at create; cannot change.",
    ).nullish(),
    "computeCount": z.number().int().describe(
      "The number of compute servers for the cloud Exadata infrastructure.",
    ).nullish(),
    "storageCount": z.number().int().describe(
      "The number of storage servers for the cloud Exadata infrastructure.",
    ).nullish(),
    "maintenanceWindow": MaintenanceWindowInput.describe(
      "maintenanceWindow property",
    ).nullish(),
    "customerContacts": z.array(CustomerContactInput).describe(
      "The list of customer email addresses that receive information from Oracle about the specified OCI Database service resource. Oracle uses these email addresses to send notifications about planned and unplanned software maintenance updates, information about system hardware, and other information needed by administrators. Up to 10 email addresses can be added to the customer contacts for a cloud Exadata infrastructure instance. ",
    ).nullish(),
    "shape": z.string().describe(
      "The model name of the cloud Exadata infrastructure resource. Set at create; cannot change.",
    ).nullish(),
    "proximityPlacementGroup": ProximityPlacementGroupInput.describe(
      "Proximity placement group settings Set at create; cannot change.",
    ).nullish(),
    "displayName": z.string().describe(
      "The name for the Exadata infrastructure.",
    ).nullish(),
    "databaseServerType": z.string().describe(
      "The database server model type of the cloud Exadata infrastructure resource. Set at create; cannot change.",
    ).nullish(),
    "storageServerType": z.string().describe(
      "The storage server model type of the cloud Exadata infrastructure resource. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "zones": z.array(z.string()).describe("CloudExadataInfrastructure zones")
    .nullish(),
});

/** Swamp extension model for Oracle.Database/cloudExadataInfrastructures. Registered at `@swamp/azure/oracle-database/cloud-exadata-infrastructure`. */
export const model = {
  type: "@swamp/azure/oracle-database/cloud-exadata-infrastructure",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Oracle.Database/cloudExadataInfrastructures as last read from Azure",
      schema: CloudExadataInfrastructure,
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
        "A cloud-exadata-infrastructure found by list, named from its ARM ID",
      schema: CloudExadataInfrastructure,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-exadata-infrastructure, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CloudExadataInfrastructure",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-exadata-infrastructure is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a CloudExadataInfrastructure",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a CloudExadataInfrastructure",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-exadata-infrastructure resources; each is stored as an item named from its ARM ID. Operations: listBySubscription, listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscription", "listByResourceGroup"])
          .default("listBySubscription")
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
    "addStorageCapacity": {
      description: "Perform add storage capacity on exadata infra",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["addStorageCapacity"],
          "addStorageCapacity",
          args,
          true,
        ),
    },
    "configureExascale": {
      description:
        "Configures Exascale on Cloud exadata infrastructure resource",
      arguments: z.object({
        "totalStorageInGbs": z.number().int().describe(
          "Storage size needed for Exascale in GBs.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["configureExascale"],
          "configureExascale",
          args,
          true,
        ),
    },
  },
};
