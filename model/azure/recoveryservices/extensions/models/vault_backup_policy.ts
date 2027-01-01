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

// Auto-generated extension model for @swamp/azure/recoveryservices/vault-backup-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RecoveryServices/vaults/backupPolicies.
 *
 * Base class for backup policy. Workload-specific backup policies are derived from this class.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupPolicies/{policyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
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
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
      "2016-06-01",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupPolicies/{policyName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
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
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
      "2016-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupPolicies/{policyName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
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
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2016-12-01",
      "2016-06-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupPolicies",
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
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
      "2016-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.RecoveryServices",
    "resourceType": "vaults/backupPolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RecoveryServices/vaults/{vaultName}/backupPolicies/{policyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "vaultName",
      "policyName": "name",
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
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2019-06-15",
      "2019-05-13",
      "2016-06-01",
    ],
    "fieldVersions": [
      [
        "properties.resourceGuardOperationRequests",
        "2021-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ProtectionPolicyInput = z.looseObject({
  "protectedItemsCount": z.number().int().describe(
    "Number of items associated with this policy.",
  ).nullish(),
  "backupManagementType": z.string().describe(
    "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
  ),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuard Operation Requests",
  ).nullish(),
});

const SettingsCreate: z.ZodType = z.object({
  "timeZone": z.string().nullish(),
  "issqlcompression": z.boolean().nullish(),
  "isCompression": z.boolean().nullish(),
});

const LogSchedulePolicyCreate: z.ZodType = z.object({
  "schedulePolicyType": z.literal("LogSchedulePolicy"),
  "scheduleFrequencyInMins": z.number().int().nullish(),
});

const LongTermSchedulePolicyCreate: z.ZodType = z.object({
  "schedulePolicyType": z.literal("LongTermSchedulePolicy"),
});

const HourlyScheduleCreate: z.ZodType = z.object({
  "interval": z.number().int().nullish(),
  "scheduleWindowStartTime": z.string().nullish(),
  "scheduleWindowDuration": z.number().int().nullish(),
});

const SimpleSchedulePolicyCreate: z.ZodType = z.object({
  "schedulePolicyType": z.literal("SimpleSchedulePolicy"),
  "scheduleRunFrequency": z.string().nullish(),
  "scheduleRunDays": z.array(z.string()).nullish(),
  "scheduleRunTimes": z.array(z.string()).nullish(),
  "hourlySchedule": HourlyScheduleCreate.nullish(),
  "scheduleWeeklyFrequency": z.number().int().nullish(),
});

const DailyScheduleCreate: z.ZodType = z.object({
  "scheduleRunTimes": z.array(z.string()).nullish(),
});

const WeeklyScheduleCreate: z.ZodType = z.object({
  "scheduleRunDays": z.array(z.string()).nullish(),
  "scheduleRunTimes": z.array(z.string()).nullish(),
});

const SimpleSchedulePolicyV2Create: z.ZodType = z.object({
  "schedulePolicyType": z.literal("SimpleSchedulePolicyV2"),
  "scheduleRunFrequency": z.string().nullish(),
  "hourlySchedule": HourlyScheduleCreate.nullish(),
  "dailySchedule": DailyScheduleCreate.nullish(),
  "weeklySchedule": WeeklyScheduleCreate.nullish(),
});

const SchedulePolicyCreate: z.ZodType = z.union([
  LogSchedulePolicyCreate,
  LongTermSchedulePolicyCreate,
  SimpleSchedulePolicyCreate,
  SimpleSchedulePolicyV2Create,
  z.object({
    "schedulePolicyType": z.string().nullish(),
  }),
]);

const RetentionDurationCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "durationType": z.string().nullish(),
});

const DailyRetentionScheduleCreate: z.ZodType = z.object({
  "retentionTimes": z.array(z.string()).nullish(),
  "retentionDuration": RetentionDurationCreate.nullish(),
});

const WeeklyRetentionScheduleCreate: z.ZodType = z.object({
  "daysOfTheWeek": z.array(z.string()).nullish(),
  "retentionTimes": z.array(z.string()).nullish(),
  "retentionDuration": RetentionDurationCreate.nullish(),
});

const DayCreate: z.ZodType = z.object({
  "date": z.number().int().nullish(),
  "isLast": z.boolean().nullish(),
});

const DailyRetentionFormatCreate: z.ZodType = z.object({
  "daysOfTheMonth": z.array(DayCreate).nullish(),
});

const WeeklyRetentionFormatCreate: z.ZodType = z.object({
  "daysOfTheWeek": z.array(z.string()).nullish(),
  "weeksOfTheMonth": z.array(z.string()).nullish(),
});

const MonthlyRetentionScheduleCreate: z.ZodType = z.object({
  "retentionScheduleFormatType": z.string().nullish(),
  "retentionScheduleDaily": DailyRetentionFormatCreate.nullish(),
  "retentionScheduleWeekly": WeeklyRetentionFormatCreate.nullish(),
  "retentionTimes": z.array(z.string()).nullish(),
  "retentionDuration": RetentionDurationCreate.nullish(),
});

const YearlyRetentionScheduleCreate: z.ZodType = z.object({
  "retentionScheduleFormatType": z.string().nullish(),
  "monthsOfYear": z.array(z.string()).nullish(),
  "retentionScheduleDaily": DailyRetentionFormatCreate.nullish(),
  "retentionScheduleWeekly": WeeklyRetentionFormatCreate.nullish(),
  "retentionTimes": z.array(z.string()).nullish(),
  "retentionDuration": RetentionDurationCreate.nullish(),
});

const LongTermRetentionPolicyCreate: z.ZodType = z.object({
  "retentionPolicyType": z.literal("LongTermRetentionPolicy"),
  "dailySchedule": DailyRetentionScheduleCreate.nullish(),
  "weeklySchedule": WeeklyRetentionScheduleCreate.nullish(),
  "monthlySchedule": MonthlyRetentionScheduleCreate.nullish(),
  "yearlySchedule": YearlyRetentionScheduleCreate.nullish(),
});

const SimpleRetentionPolicyCreate: z.ZodType = z.object({
  "retentionPolicyType": z.literal("SimpleRetentionPolicy"),
  "retentionDuration": RetentionDurationCreate.nullish(),
});

const RetentionPolicyCreate: z.ZodType = z.union([
  LongTermRetentionPolicyCreate,
  SimpleRetentionPolicyCreate,
  z.object({
    "retentionPolicyType": z.string().nullish(),
  }),
]);

const TieringPolicyCreate: z.ZodType = z.object({
  "tieringMode": z.string().nullish(),
  "duration": z.number().int().nullish(),
  "durationType": z.string().nullish(),
});

const UserAssignedIdentityPropertiesCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "principalId": z.string().nullish(),
});

const UserAssignedManagedIdentityDetailsCreate: z.ZodType = z.object({
  "identityArmId": z.string().nullish(),
  "identityName": z.string().nullish(),
  "userAssignedIdentityProperties": UserAssignedIdentityPropertiesCreate
    .nullish(),
});

const SnapshotBackupAdditionalDetailsCreate: z.ZodType = z.object({
  "instantRpRetentionRangeInDays": z.number().int().nullish(),
  "instantRPDetails": z.string().nullish(),
  "userAssignedManagedIdentityDetails": UserAssignedManagedIdentityDetailsCreate
    .nullish(),
});

const SubProtectionPolicyCreate: z.ZodType = z.object({
  "policyType": z.string().nullish(),
  "schedulePolicy": SchedulePolicyCreate.nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
  "tieringPolicy": z.record(z.string(), TieringPolicyCreate.nullable())
    .nullish(),
  "snapshotBackupAdditionalDetails": SnapshotBackupAdditionalDetailsCreate
    .nullish(),
});

const AzureVmWorkloadProtectionPolicyCreate: z.ZodType = z.object({
  "protectedItemsCount": z.number().int().nullish(),
  "backupManagementType": z.literal("AzureWorkload"),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "workLoadType": z.string().nullish(),
  "vmWorkloadPolicyType": z.string().nullish(),
  "settings": SettingsCreate.nullish(),
  "subProtectionPolicy": z.array(SubProtectionPolicyCreate).nullish(),
  "makePolicyConsistent": z.boolean().nullish(),
});

const VaultRetentionPolicyCreate: z.ZodType = z.object({
  "vaultRetention": RetentionPolicyCreate.nullish(),
  "snapshotRetentionInDays": z.number().int().nullish(),
});

const AzureFileShareProtectionPolicyCreate: z.ZodType = z.object({
  "protectedItemsCount": z.number().int().nullish(),
  "backupManagementType": z.literal("AzureStorage"),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "workLoadType": z.string().nullish(),
  "schedulePolicy": SchedulePolicyCreate.nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
  "vaultRetentionPolicy": VaultRetentionPolicyCreate.nullish(),
  "timeZone": z.string().nullish(),
});

const InstantRPAdditionalDetailsCreate: z.ZodType = z.object({
  "azureBackupRGNamePrefix": z.string().nullish(),
  "azureBackupRGNameSuffix": z.string().nullish(),
});

const AzureIaaSVMProtectionPolicyCreate: z.ZodType = z.object({
  "protectedItemsCount": z.number().int().nullish(),
  "backupManagementType": z.literal("AzureIaasVM"),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "instantRPDetails": InstantRPAdditionalDetailsCreate.nullish(),
  "schedulePolicy": SchedulePolicyCreate.nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
  "tieringPolicy": z.record(z.string(), TieringPolicyCreate.nullable())
    .nullish(),
  "instantRpRetentionRangeInDays": z.number().int().nullish(),
  "instantAccessSnapshotEnabled": z.boolean().nullish(),
  "instantAccessDurationMinutes": z.number().int().nullish(),
  "timeZone": z.string().nullish(),
  "policyType": z.string().nullish(),
  "snapshotConsistencyType": z.string().nullish(),
});

const AzureSqlProtectionPolicyCreate: z.ZodType = z.object({
  "protectedItemsCount": z.number().int().nullish(),
  "backupManagementType": z.literal("AzureSql"),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
});

const GenericProtectionPolicyCreate: z.ZodType = z.object({
  "protectedItemsCount": z.number().int().nullish(),
  "backupManagementType": z.literal("GenericProtectionPolicy"),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "subProtectionPolicy": z.array(SubProtectionPolicyCreate).nullish(),
  "timeZone": z.string().nullish(),
  "fabricName": z.string().nullish(),
});

const MabProtectionPolicyCreate: z.ZodType = z.object({
  "protectedItemsCount": z.number().int().nullish(),
  "backupManagementType": z.literal("MAB"),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "schedulePolicy": SchedulePolicyCreate.nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
});

const ProtectionPolicyCreate: z.ZodType = z.union([
  AzureVmWorkloadProtectionPolicyCreate,
  AzureFileShareProtectionPolicyCreate,
  AzureIaaSVMProtectionPolicyCreate,
  AzureSqlProtectionPolicyCreate,
  GenericProtectionPolicyCreate,
  MabProtectionPolicyCreate,
  z.object({
    "protectedItemsCount": z.number().int().nullish(),
    "backupManagementType": z.string().nullish(),
    "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  }),
]);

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

const ProtectionPolicy = z.looseObject({
  "protectedItemsCount": z.number().int().describe(
    "Number of items associated with this policy.",
  ).nullish(),
  "backupManagementType": z.string().describe(
    "This property will be used as the discriminator for deciding the specific types in the polymorphic chain of types.",
  ).nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuard Operation Requests",
  ).nullish(),
});

const ProtectionPolicyResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Backup policy information to be fetched.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ProtectionPolicy.describe("ProtectionPolicyResource properties")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ProtectionPolicyCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "eTag": z.string().nullish(),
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
  "vaultName": z.string().describe("Path parameter vaultName.").optional(),
  "name": z.string().describe(
    "Name of the vault-backup-policy (path parameter policyName).",
  ).optional(),
  "properties": ProtectionPolicyInput.describe(
    "ProtectionPolicyResource properties",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

/** Swamp extension model for Microsoft.RecoveryServices/vaults/backupPolicies. Registered at `@swamp/azure/recoveryservices/vault-backup-policy`. */
export const model = {
  type: "@swamp/azure/recoveryservices/vault-backup-policy",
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
        "Microsoft.RecoveryServices/vaults/backupPolicies as last read from Azure",
      schema: ProtectionPolicyResource,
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
      description: "A vault-backup-policy found by list, named from its ARM ID",
      schema: ProtectionPolicyResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vault-backup-policy, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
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
        "Provides the details of the backup policies associated to Recovery Services Vault. This is an asynchronous",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vault-backup-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes specified backup policy from your Recovery Services Vault. This is an asynchronous operation. Status of the",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vault-backup-policy resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$filter": z.string().describe("OData filter options.").optional(),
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
