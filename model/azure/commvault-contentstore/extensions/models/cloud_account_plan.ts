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

// Auto-generated extension model for @swamp/azure/commvault-contentstore/cloud-account-plan
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Commvault.ContentStore/cloudAccounts/plans.
 *
 * Get a CommvaultPlan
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/plans/{planName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/plans/{planName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/plans/{planName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
  "list:listByCloudAccount": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/plans",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Commvault.ContentStore",
    "resourceType": "cloudAccounts/plans",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Commvault.ContentStore/cloudAccounts/{cloudAccountName}/plans/{planName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "cloudAccountName": "cloudAccountName",
      "planName": "name",
    },
    "knownApiVersions": [
      "2026-11-03",
      "2026-10-15-preview",
      "2026-09-30",
      "2026-08-01-preview",
      "2026-07-03-preview",
      "2026-07-01-preview",
      "2026-06-02-preview",
      "2026-06-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-01-01-preview",
      "2024-10-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2026-09-30",
        null,
      ],
      [
        "properties.location",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans[].name",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans[].storagePoolId",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans[].copyName",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans[].copyPrecedence",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans[].retentionPeriod",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans[].retentionTime",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans[].backupRuleType",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans[].extendedRetention",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans[].extendedRetention[].retentionTime",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans[].extendedRetention[].retentionPeriod",
        "2026-09-30",
        null,
      ],
      [
        "properties.storagePlans[].extendedRetention[].backupRuleType",
        "2026-09-30",
        null,
      ],
      [
        "properties.schedules",
        "2026-09-30",
        null,
      ],
      [
        "properties.schedules[].backupType",
        "2026-09-30",
        null,
      ],
      [
        "properties.schedules[].frequency",
        "2026-09-30",
        null,
      ],
      [
        "properties.schedules[].runsEvery",
        "2026-09-30",
        null,
      ],
      [
        "properties.schedules[].weekOfMonth",
        "2026-09-30",
        null,
      ],
      [
        "properties.schedules[].dayOfWeek",
        "2026-09-30",
        null,
      ],
      [
        "properties.schedules[].monthOfYear",
        "2026-09-30",
        null,
      ],
      [
        "properties.schedules[].dayOfMonth",
        "2026-09-30",
        null,
      ],
      [
        "properties.schedules[].weeklyDays",
        "2026-09-30",
        null,
      ],
      [
        "properties.schedules[].time",
        "2026-09-30",
        null,
      ],
      [
        "properties.schedules[].timeZone",
        "2026-09-30",
        null,
      ],
      [
        "properties.retention",
        "2026-09-30",
        null,
      ],
      [
        "properties.retention.numberOfSnapshots",
        "2026-09-30",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ExtendedRetentionTimeInput = z.object({
  "retentionTime": z.string().describe(
    "Retention time for Extended Retention Known values: monthly, yearly.",
  ).nullish(),
  "retentionPeriod": z.number().int().describe(
    "Retention period for Extended Retention",
  ).nullish(),
  "backupRuleType": z.string().describe(
    "Backup Rule Type for Extended Retention Known values: ALL_JOBS, ALL_FULLS, HOURLY_FULLS, DAILY_FULLS, WEEKLY_FULLS, MONTHLY_FULLS, YEARLY_FULLS, QUARTERLY_FULLS, HALF_YEARLY_FULLS.",
  ).nullish(),
});

const StoragePlanInput = z.object({
  "name": z.string().describe("The name of the Storage resource"),
  "storagePoolId": z.string().describe("Id of the Storage Pool").nullish(),
  "copyName": z.string().describe("Copy Name from Commvault").nullish(),
  "copyPrecedence": z.number().int().describe(
    "Precedence of the Storage Plan, 1 is the highest precedence, 2 is the next highest, and so on",
  ).nullish(),
  "retentionPeriod": z.number().int().describe(
    "Indicates the retention period valid only if the type of retention chosen in CUSTOM",
  ).nullish(),
  "retentionTime": z.string().describe(
    "Indicates the retention timeframe valid only if the type of retention chosen in CUSTOM Known values: monthly, yearly.",
  ).nullish(),
  "backupRuleType": z.string().describe(
    "Backup Rule Type Known values: ALL_JOBS, ALL_FULLS, HOURLY_FULLS, DAILY_FULLS, WEEKLY_FULLS, MONTHLY_FULLS, YEARLY_FULLS, QUARTERLY_FULLS, HALF_YEARLY_FULLS.",
  ).nullish(),
  "extendedRetention": z.array(ExtendedRetentionTimeInput).describe(
    "Extended Retention Policy",
  ).nullish(),
});

const ScheduleInput = z.object({
  "backupType": z.string().describe(
    "Type of Backup Known values: INCREMENTAL, FULL, BOTH.",
  ),
  "frequency": z.string().describe(
    "Frequency of Retention Known values: daily, weekly, monthly, yearly, minutes.",
  ).nullish(),
  "runsEvery": z.number().int().describe("Interval of Retention").nullish(),
  "weekOfMonth": z.string().describe(
    "Week of the month Known values: FIRST, SECOND, THIRD, FOURTH, LAST.",
  ).nullish(),
  "dayOfWeek": z.string().describe(
    "Day of the week Known values: SUNDAY, MONDAY, TUESDAY, WEDNESDAY, THURSDAY, FRIDAY, SATURDAY, DAY, WEEKDAY, WEEKEND_DAYS.",
  ).nullish(),
  "monthOfYear": z.string().describe(
    "Month of the year Known values: JANUARY, FEBRUARY, MARCH, APRIL, MAY, JUNE, JULY, AUGUST, SEPTEMBER, OCTOBER, NOVEMBER, DECEMBER.",
  ).nullish(),
  "dayOfMonth": z.number().int().describe("Day of the month").nullish(),
  "weeklyDays": z.array(z.string()).describe("Weekly Days List").nullish(),
  "time": z.string().describe("Time of Retention").nullish(),
  "timeZone": z.string().describe("Time Zone").nullish(),
});

const RetentionInput = z.object({
  "numberOfSnapshots": z.number().int().describe("Number of Snapshots")
    .nullish(),
});

const PlanPropertiesInput = z.object({
  "location": z.string().describe(
    "Location of the Commvault Plan Set at create; cannot change.",
  ),
  "storagePlans": z.array(StoragePlanInput).describe(
    "The storage plans associated with the Commvault Plan Set at create; cannot change.",
  ),
  "schedules": z.array(ScheduleInput).describe("The Commvault Plan Schedule")
    .nullish(),
  "retention": RetentionInput.describe("The Commvault Plan Retention")
    .nullish(),
});

const ExtendedRetentionTimeCreate: z.ZodType = z.object({
  "retentionTime": z.string().nullish(),
  "retentionPeriod": z.number().int().nullish(),
  "backupRuleType": z.string().nullish(),
});

const StoragePlanCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "storagePoolId": z.string().nullish(),
  "copyName": z.string().nullish(),
  "copyPrecedence": z.number().int().nullish(),
  "retentionPeriod": z.number().int().nullish(),
  "retentionTime": z.string().nullish(),
  "backupRuleType": z.string().nullish(),
  "extendedRetention": z.array(ExtendedRetentionTimeCreate).nullish(),
});

const ScheduleCreate: z.ZodType = z.object({
  "backupType": z.string().nullish(),
  "frequency": z.string().nullish(),
  "runsEvery": z.number().int().nullish(),
  "weekOfMonth": z.string().nullish(),
  "dayOfWeek": z.string().nullish(),
  "monthOfYear": z.string().nullish(),
  "dayOfMonth": z.number().int().nullish(),
  "weeklyDays": z.array(z.string()).nullish(),
  "time": z.string().nullish(),
  "timeZone": z.string().nullish(),
});

const RetentionCreate: z.ZodType = z.object({
  "numberOfSnapshots": z.number().int().nullish(),
});

const PlanPropertiesCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "storagePlans": z.array(StoragePlanCreate).nullish(),
  "schedules": z.array(ScheduleCreate).nullish(),
  "retention": RetentionCreate.nullish(),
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

const ExtendedRetentionTime = z.looseObject({
  "retentionTime": z.string().describe("Retention time for Extended Retention")
    .nullish(),
  "retentionPeriod": z.number().int().describe(
    "Retention period for Extended Retention",
  ).nullish(),
  "backupRuleType": z.string().describe(
    "Backup Rule Type for Extended Retention",
  ).nullish(),
});

const StoragePlan = z.looseObject({
  "name": z.string().describe("The name of the Storage resource").nullish(),
  "storagePoolId": z.string().describe("Id of the Storage Pool").nullish(),
  "copyName": z.string().describe("Copy Name from Commvault").nullish(),
  "copyPrecedence": z.number().int().describe(
    "Precedence of the Storage Plan, 1 is the highest precedence, 2 is the next highest, and so on",
  ).nullish(),
  "retentionPeriod": z.number().int().describe(
    "Indicates the retention period valid only if the type of retention chosen in CUSTOM",
  ).nullish(),
  "retentionTime": z.string().describe(
    "Indicates the retention timeframe valid only if the type of retention chosen in CUSTOM",
  ).nullish(),
  "backupRuleType": z.string().describe("Backup Rule Type").nullish(),
  "extendedRetention": z.array(ExtendedRetentionTime).describe(
    "Extended Retention Policy",
  ).nullish(),
});

const Schedule = z.looseObject({
  "backupType": z.string().describe("Type of Backup").nullish(),
  "frequency": z.string().describe("Frequency of Retention").nullish(),
  "runsEvery": z.number().int().describe("Interval of Retention").nullish(),
  "weekOfMonth": z.string().describe("Week of the month").nullish(),
  "dayOfWeek": z.string().describe("Day of the week").nullish(),
  "monthOfYear": z.string().describe("Month of the year").nullish(),
  "dayOfMonth": z.number().int().describe("Day of the month").nullish(),
  "weeklyDays": z.array(z.string()).describe("Weekly Days List").nullish(),
  "time": z.string().describe("Time of Retention").nullish(),
  "timeZone": z.string().describe("Time Zone").nullish(),
});

const Retention = z.looseObject({
  "numberOfSnapshots": z.number().int().describe("Number of Snapshots")
    .nullish(),
});

const PlanProperties = z.looseObject({
  "location": z.string().describe("Location of the Commvault Plan").nullish(),
  "storagePlans": z.array(StoragePlan).describe(
    "The storage plans associated with the Commvault Plan",
  ).nullish(),
  "schedules": z.array(Schedule).describe("The Commvault Plan Schedule")
    .nullish(),
  "retention": Retention.describe("The Commvault Plan Retention").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
});

const CommvaultPlan = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PlanProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": PlanPropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "cloudAccountName": z.string().describe("Path parameter cloudAccountName.")
    .optional(),
  "name": z.string().describe(
    "Name of the cloud-account-plan (path parameter planName).",
  ).optional(),
  "properties": PlanPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Commvault.ContentStore/cloudAccounts/plans. Registered at `@swamp/azure/commvault-contentstore/cloud-account-plan`. */
export const model = {
  type: "@swamp/azure/commvault-contentstore/cloud-account-plan",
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
      description:
        "Commvault.ContentStore/cloudAccounts/plans as last read from Azure",
      schema: CommvaultPlan,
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
      description: "A cloud-account-plan found by list, named from its ARM ID",
      schema: CommvaultPlan,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-account-plan, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CommvaultPlan",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-account-plan is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a CommvaultPlan",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-account-plan resources; each is stored as an item named from its ARM ID. Operations: listByCloudAccount.",
      arguments: z.object({
        listOperation: z.enum(["listByCloudAccount"]).default(
          "listByCloudAccount",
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
  },
};
