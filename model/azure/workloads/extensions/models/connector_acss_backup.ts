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

// Auto-generated extension model for @swamp/azure/workloads/connector-acss-backup
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Workloads/connectors/acssBackups.
 *
 * Gets the backup connection resource of virtual instance for SAP.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/connectors/{connectorName}/acssBackups/{backupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/connectors/{connectorName}/acssBackups/{backupName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/connectors/{connectorName}/acssBackups/{backupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/connectors/{connectorName}/acssBackups/{backupName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/connectors/{connectorName}/acssBackups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Workloads",
    "resourceType": "connectors/acssBackups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Workloads/connectors/{connectorName}/acssBackups/{backupName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "connectorName": "connectorName",
      "backupName": "name",
    },
    "knownApiVersions": [
      "2023-10-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const RecoveryServicesVaultPropertiesInput: z.ZodType = z.looseObject({
  "vaultType": z.string().describe(
    "The vault type, whether it is existing or has to be created. Known values: Existing, New.",
  ),
});

const BackupDataInput: z.ZodType = z.looseObject({
  "backupType": z.string().describe(
    "The type of backup, VM, SQL or HANA. Known values: VM, SQL, HANA.",
  ),
  "recoveryServicesVault": RecoveryServicesVaultPropertiesInput.describe(
    "The properties of the recovery services vault used for backup.",
  ),
});

const ACSSBackupConnectionPropertiesInput: z.ZodType = z.object({
  "backupData": BackupDataInput.describe(
    "Information about the recovery services vault and backup policy used for backup.",
  ).nullish(),
});

const NewRecoveryServicesVaultCreate: z.ZodType = z.looseObject({
  "vaultType": z.literal("New"),
  "name": z.string().nullish(),
  "resourceGroup": z.string().nullish(),
});

const ExistingRecoveryServicesVaultCreate: z.ZodType = z.looseObject({
  "vaultType": z.literal("Existing"),
  "id": z.string().nullish(),
});

const RecoveryServicesVaultPropertiesCreate: z.ZodType = z.union([
  NewRecoveryServicesVaultCreate,
  ExistingRecoveryServicesVaultCreate,
  z.object({
    "vaultType": z.string().nullish(),
  }),
]);

const InstantRPAdditionalDetailsCreate: z.ZodType = z.object({
  "azureBackupRGNamePrefix": z.string().nullish(),
  "azureBackupRGNameSuffix": z.string().nullish(),
});

const HourlyScheduleCreate: z.ZodType = z.object({
  "interval": z.number().int().nullish(),
  "scheduleWindowStartTime": z.string().nullish(),
  "scheduleWindowDuration": z.number().int().nullish(),
});

const SimpleSchedulePolicyCreate: z.ZodType = z.looseObject({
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

const SimpleSchedulePolicyV2Create: z.ZodType = z.looseObject({
  "schedulePolicyType": z.literal("SimpleSchedulePolicyV2"),
  "scheduleRunFrequency": z.string().nullish(),
  "hourlySchedule": HourlyScheduleCreate.nullish(),
  "dailySchedule": DailyScheduleCreate.nullish(),
  "weeklySchedule": WeeklyScheduleCreate.nullish(),
});

const LongTermSchedulePolicyCreate: z.ZodType = z.looseObject({
  "schedulePolicyType": z.literal("LongTermSchedulePolicy"),
});

const LogSchedulePolicyCreate: z.ZodType = z.looseObject({
  "schedulePolicyType": z.literal("LogSchedulePolicy"),
  "scheduleFrequencyInMins": z.number().int().nullish(),
});

const SchedulePolicyCreate: z.ZodType = z.union([
  SimpleSchedulePolicyCreate,
  SimpleSchedulePolicyV2Create,
  LongTermSchedulePolicyCreate,
  LogSchedulePolicyCreate,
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

const LongTermRetentionPolicyCreate: z.ZodType = z.looseObject({
  "retentionPolicyType": z.literal("LongTermRetentionPolicy"),
  "dailySchedule": DailyRetentionScheduleCreate.nullish(),
  "weeklySchedule": WeeklyRetentionScheduleCreate.nullish(),
  "monthlySchedule": MonthlyRetentionScheduleCreate.nullish(),
  "yearlySchedule": YearlyRetentionScheduleCreate.nullish(),
});

const SimpleRetentionPolicyCreate: z.ZodType = z.looseObject({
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

const AzureIaaSVMProtectionPolicyCreate: z.ZodType = z.looseObject({
  "protectedItemsCount": z.number().int().nullish(),
  "backupManagementType": z.string().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "instantRPDetails": InstantRPAdditionalDetailsCreate.nullish(),
  "schedulePolicy": SchedulePolicyCreate.nullish(),
  "retentionPolicy": RetentionPolicyCreate.nullish(),
  "tieringPolicy": z.record(z.string(), TieringPolicyCreate.nullable())
    .nullish(),
  "instantRpRetentionRangeInDays": z.number().int().nullish(),
  "timeZone": z.string().nullish(),
  "policyType": z.string().nullish(),
});

const VMBackupPolicyPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": AzureIaaSVMProtectionPolicyCreate.nullish(),
});

const DiskExclusionPropertiesCreate: z.ZodType = z.object({
  "diskLunList": z.array(z.number().int()).nullish(),
  "isInclusionList": z.boolean().nullish(),
});

const VMBackupDataCreate: z.ZodType = z.looseObject({
  "backupType": z.literal("VM"),
  "recoveryServicesVault": RecoveryServicesVaultPropertiesCreate.nullish(),
  "backupPolicy": VMBackupPolicyPropertiesCreate.nullish(),
  "diskExclusionProperties": DiskExclusionPropertiesCreate.nullish(),
});

const SSLConfigurationCreate: z.ZodType = z.object({
  "sslKeyStore": z.string().nullish(),
  "sslTrustStore": z.string().nullish(),
  "sslHostNameInCertificate": z.string().nullish(),
  "sslCryptoProvider": z.string().nullish(),
});

const SettingsCreate: z.ZodType = z.object({
  "timeZone": z.string().nullish(),
  "issqlcompression": z.boolean().nullish(),
  "isCompression": z.boolean().nullish(),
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

const AzureVmWorkloadProtectionPolicyCreate: z.ZodType = z.looseObject({
  "protectedItemsCount": z.number().int().nullish(),
  "backupManagementType": z.string().nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "workLoadType": z.string().nullish(),
  "settings": SettingsCreate.nullish(),
  "subProtectionPolicy": z.array(SubProtectionPolicyCreate).nullish(),
  "makePolicyConsistent": z.boolean().nullish(),
});

const DBBackupPolicyPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": AzureVmWorkloadProtectionPolicyCreate.nullish(),
});

const HanaBackupDataCreate: z.ZodType = z.looseObject({
  "backupType": z.literal("HANA"),
  "recoveryServicesVault": RecoveryServicesVaultPropertiesCreate.nullish(),
  "sslConfiguration": SSLConfigurationCreate.nullish(),
  "backupPolicy": DBBackupPolicyPropertiesCreate.nullish(),
  "hdbuserstoreKeyName": z.string().nullish(),
  "instanceNumber": z.string().nullish(),
  "dbInstanceSnapshotBackupPolicy": DBBackupPolicyPropertiesCreate.nullish(),
});

const SqlBackupDataCreate: z.ZodType = z.looseObject({
  "backupType": z.literal("SQL"),
  "recoveryServicesVault": RecoveryServicesVaultPropertiesCreate.nullish(),
  "backupPolicy": DBBackupPolicyPropertiesCreate.nullish(),
});

const BackupDataCreate: z.ZodType = z.union([
  VMBackupDataCreate,
  HanaBackupDataCreate,
  SqlBackupDataCreate,
  z.object({
    "backupType": z.string().nullish(),
    "recoveryServicesVault": RecoveryServicesVaultPropertiesCreate.nullish(),
  }),
]);

const ACSSBackupConnectionPropertiesCreate: z.ZodType = z.object({
  "backupData": BackupDataCreate.nullish(),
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

const RecoveryServicesVaultProperties: z.ZodType = z.looseObject({
  "vaultType": z.string().describe(
    "The vault type, whether it is existing or has to be created.",
  ).nullish(),
});

const BackupData: z.ZodType = z.looseObject({
  "backupType": z.string().describe("The type of backup, VM, SQL or HANA.")
    .nullish(),
  "recoveryServicesVault": RecoveryServicesVaultProperties.describe(
    "The properties of the recovery services vault used for backup.",
  ).nullish(),
});

const ConnectorErrorDefinition: z.ZodType = z.looseObject({
  "code": z.string().describe(
    "Service specific error code which serves as the substatus for the HTTP error code.",
  ).nullish(),
  "message": z.string().describe("Description of the error.").nullish(),
  "details": z.array(z.lazy(() => ConnectorErrorDefinition)).describe(
    "Internal error details.",
  ).nullish(),
});

const ACSSBackupConnectionProperties: z.ZodType = z.looseObject({
  "backupData": BackupData.describe(
    "Information about the recovery services vault and backup policy used for backup.",
  ).nullish(),
  "provisioningState": z.string().describe("Defines the provisioning states.")
    .nullish(),
  "errors": ConnectorErrorDefinition.describe(
    "Defines the errors related to backup connection resource of virtual instance for SAP.",
  ).nullish(),
});

const ACSSBackupConnection: z.ZodType = z.looseObject({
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
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ACSSBackupConnectionProperties.describe(
    "Defines the backup connection properties for a virtual instance for SAP.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ACSSBackupConnectionPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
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
  "connectorName": z.string().describe("Path parameter connectorName.")
    .optional(),
  "name": z.string().describe(
    "Name of the connector-acss-backup (path parameter backupName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ACSSBackupConnectionPropertiesInput.describe(
    "Defines the backup connection properties for a virtual instance for SAP.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Workloads/connectors/acssBackups. Registered at `@swamp/azure/workloads/connector-acss-backup`. */
export const model = {
  type: "@swamp/azure/workloads/connector-acss-backup",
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
        "Microsoft.Workloads/connectors/acssBackups as last read from Azure",
      schema: ACSSBackupConnection,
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
        "A connector-acss-backup found by list, named from its ARM ID",
      schema: ACSSBackupConnection,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the connector-acss-backup, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the backup connection resource of virtual instance for SAP.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the connector-acss-backup is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the backup connection resource of virtual instance for SAP. <br><br>This can be used to update tags on the resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the backup connection resource of virtual instance for SAP.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List connector-acss-backup resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
