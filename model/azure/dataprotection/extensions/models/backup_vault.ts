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

// Auto-generated extension model for @swamp/azure/dataprotection/backup-vault
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DataProtection/backupVaults.
 *
 * Backup Vault Resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
      {
        "arg": "x-ms-deleted-vault-id",
        "wire": "x-ms-deleted-vault-id",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
    "headers": [
      {
        "arg": "x-ms-authorization-auxiliary",
        "wire": "x-ms-authorization-auxiliary",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "list:getInSubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DataProtection/backupVaults",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "list:getInResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "validateForBackup": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/validateForBackup",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "backupInstance",
        "wire": "backupInstance",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "trigger": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/exportBackupJobs",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
  },
  "check": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}/crossTenantVaultMappingStatus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-31-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DataProtection",
    "resourceType": "backupVaults",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DataProtection/backupVaults/{vaultName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vaultName": "name",
    },
    "knownApiVersions": [
      "2026-08-31-preview",
      "2026-07-01",
      "2026-06-01",
      "2026-04-01-preview",
      "2026-03-01",
      "2025-09-01",
      "2025-07-01",
      "2025-02-01",
      "2025-01-01",
      "2024-04-01",
      "2024-03-01",
      "2024-02-01-preview",
      "2023-12-01",
      "2023-11-01",
      "2023-08-01-preview",
      "2023-06-01-preview",
      "2023-05-01",
      "2023-04-01-preview",
      "2023-01-01",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-10-01-preview",
      "2022-09-01-preview",
      "2022-05-01",
      "2022-04-01",
      "2022-03-31-preview",
      "2022-03-01",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-12-01-preview",
      "2021-10-01-preview",
      "2021-07-01",
      "2021-06-01-preview",
      "2021-02-01-preview",
      "2021-01-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-01",
        null,
      ],
      [
        "properties.monitoringSettings",
        "2022-04-01",
        null,
      ],
      [
        "properties.monitoringSettings.azureMonitorAlertSettings",
        "2022-04-01",
        null,
      ],
      [
        "properties.monitoringSettings.azureMonitorAlertSettings.alertsForAllJobFailures",
        "2022-04-01",
        null,
      ],
      [
        "properties.costManagementSettings",
        "2026-06-01",
        null,
      ],
      [
        "properties.costManagementSettings.granularityLevel",
        "2025-07-01",
        null,
      ],
      [
        "properties.securitySettings",
        "2022-12-01",
        null,
      ],
      [
        "properties.securitySettings.softDeleteSettings",
        "2022-12-01",
        null,
      ],
      [
        "properties.securitySettings.softDeleteSettings.state",
        "2022-12-01",
        null,
      ],
      [
        "properties.securitySettings.softDeleteSettings.retentionDurationInDays",
        "2022-12-01",
        null,
      ],
      [
        "properties.securitySettings.immutabilitySettings",
        "2022-12-01",
        null,
      ],
      [
        "properties.securitySettings.immutabilitySettings.state",
        "2022-12-01",
        null,
      ],
      [
        "properties.securitySettings.immutabilitySettings.configuration",
        "2026-07-01",
        null,
      ],
      [
        "properties.securitySettings.immutabilitySettings.configuration.type",
        "2025-07-01",
        null,
      ],
      [
        "properties.securitySettings.immutabilitySettings.configuration.durationInDays",
        "2025-07-01",
        null,
      ],
      [
        "properties.securitySettings.encryptionSettings",
        "2024-03-01",
        null,
      ],
      [
        "properties.securitySettings.encryptionSettings.state",
        "2024-03-01",
        null,
      ],
      [
        "properties.securitySettings.encryptionSettings.keyVaultProperties",
        "2024-03-01",
        null,
      ],
      [
        "properties.securitySettings.encryptionSettings.keyVaultProperties.keyUri",
        "2024-03-01",
        null,
      ],
      [
        "properties.securitySettings.encryptionSettings.kekIdentity",
        "2024-03-01",
        null,
      ],
      [
        "properties.securitySettings.encryptionSettings.kekIdentity.identityType",
        "2024-03-01",
        null,
      ],
      [
        "properties.securitySettings.encryptionSettings.kekIdentity.identityId",
        "2024-03-01",
        null,
      ],
      [
        "properties.securitySettings.encryptionSettings.infrastructureEncryption",
        "2024-03-01",
        null,
      ],
      [
        "properties.featureSettings",
        "2022-12-01",
        null,
      ],
      [
        "properties.featureSettings.crossSubscriptionRestoreSettings",
        "2022-12-01",
        null,
      ],
      [
        "properties.featureSettings.crossSubscriptionRestoreSettings.state",
        "2022-12-01",
        null,
      ],
      [
        "properties.featureSettings.crossRegionRestoreSettings",
        "2023-05-01",
        null,
      ],
      [
        "properties.featureSettings.crossRegionRestoreSettings.state",
        "2023-05-01",
        null,
      ],
      [
        "properties.resourceGuardOperationRequests",
        "2024-04-01",
        null,
      ],
      [
        "properties.replicatedRegions",
        "2023-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2023-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AzureMonitorAlertSettingsInput = z.object({
  "alertsForAllJobFailures": z.string().describe(
    "Known values: Enabled, Disabled.",
  ).nullish(),
});

const MonitoringSettingsInput = z.object({
  "azureMonitorAlertSettings": AzureMonitorAlertSettingsInput.describe(
    "Settings for Azure Monitor based alerts",
  ).nullish(),
});

const CostManagementSettingsInput = z.object({
  "granularityLevel": z.string().describe(
    "Settings for granularity level Known values: VaultLevel, ProtectedItemLevel, ProtectedItemWithParentTag.",
  ).nullish(),
});

const SoftDeleteSettingsInput = z.object({
  "state": z.string().describe(
    "State of soft delete Known values: Off, On, AlwaysOn.",
  ).nullish(),
  "retentionDurationInDays": z.number().describe(
    "Soft delete retention duration",
  ).nullish(),
});

const ImmutabilityConfigurationInput = z.object({
  "type": z.string().describe(
    "Type of immutability. Supported values: AsPerPolicy or TimeBased. Known values: AsPerPolicy, TimeBased.",
  ).nullish(),
  "durationInDays": z.number().int().describe(
    "Duration in days for time-based immutability.\nRequired when type is TimeBased. Must be null when type is AsPerPolicy.",
  ).nullish(),
});

const ImmutabilitySettingsInput = z.object({
  "state": z.string().describe(
    "Immutability state Known values: Disabled, Unlocked, Locked.",
  ).nullish(),
  "configuration": ImmutabilityConfigurationInput.describe(
    "Immutability configuration containing type and duration.",
  ).nullish(),
});

const CmkKeyVaultPropertiesInput = z.object({
  "keyUri": z.string().describe("The key uri of the Customer Managed Key")
    .nullish(),
});

const CmkKekIdentityInput = z.object({
  "identityType": z.string().describe(
    "The identity type. 'SystemAssigned' and 'UserAssigned' are mutually exclusive. 'SystemAssigned' will use implicitly created managed identity. Known values: SystemAssigned, UserAssigned.",
  ).nullish(),
  "identityId": z.string().describe(
    "The managed identity to be used which has access permissions to the Key Vault. Provide a value here in case identity types: 'UserAssigned' only.",
  ).nullish(),
});

const EncryptionSettingsInput = z.object({
  "state": z.string().describe(
    "Encryption state of the Backup Vault. Known values: Enabled, Disabled, Inconsistent.",
  ).nullish(),
  "keyVaultProperties": CmkKeyVaultPropertiesInput.describe(
    "The properties of the Key Vault which hosts CMK",
  ).nullish(),
  "kekIdentity": CmkKekIdentityInput.describe(
    "The details of the managed identity used for CMK",
  ).nullish(),
  "infrastructureEncryption": z.string().describe(
    "Enabling/Disabling the Double Encryption state Known values: Enabled, Disabled.",
  ).nullish(),
});

const SecuritySettingsInput = z.object({
  "softDeleteSettings": SoftDeleteSettingsInput.describe(
    "Soft delete related settings",
  ).nullish(),
  "immutabilitySettings": ImmutabilitySettingsInput.describe(
    "Immutability Settings at vault level",
  ).nullish(),
  "encryptionSettings": EncryptionSettingsInput.describe(
    "Customer Managed Key details of the resource.",
  ).nullish(),
});

const StorageSettingInput = z.object({
  "datastoreType": z.string().describe(
    "Gets or sets the type of the datastore. Known values: ArchiveStore, OperationalStore, VaultStore.",
  ).nullish(),
  "type": z.string().describe(
    "Gets or sets the type. Known values: GeoRedundant, LocallyRedundant, ZoneRedundant.",
  ).nullish(),
});

const CrossSubscriptionRestoreSettingsInput = z.object({
  "state": z.string().describe(
    "CrossSubscriptionRestore state Known values: Disabled, PermanentlyDisabled, Enabled.",
  ).nullish(),
});

const CrossRegionRestoreSettingsInput = z.object({
  "state": z.string().describe(
    "CrossRegionRestore state Known values: Disabled, Enabled.",
  ).nullish(),
});

const FeatureSettingsInput = z.object({
  "crossSubscriptionRestoreSettings": CrossSubscriptionRestoreSettingsInput
    .describe("CrossSubscriptionRestore Settings").nullish(),
  "crossRegionRestoreSettings": CrossRegionRestoreSettingsInput.nullish(),
});

const UserAssignedIdentityInput = z.object({});

const DppIdentityDetailsInput = z.object({
  "type": z.string().describe(
    "The identityType which can be either SystemAssigned, UserAssigned, 'SystemAssigned,UserAssigned' or None",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe("Gets or sets the user assigned identities.").nullish(),
});

const AzureMonitorAlertSettingsCreate: z.ZodType = z.object({
  "alertsForAllJobFailures": z.string().nullish(),
});

const MonitoringSettingsCreate: z.ZodType = z.object({
  "azureMonitorAlertSettings": AzureMonitorAlertSettingsCreate.nullish(),
});

const CostManagementSettingsCreate: z.ZodType = z.object({
  "granularityLevel": z.string().nullish(),
});

const SoftDeleteSettingsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "retentionDurationInDays": z.number().nullish(),
});

const ImmutabilityConfigurationCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "durationInDays": z.number().int().nullish(),
});

const ImmutabilitySettingsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "configuration": ImmutabilityConfigurationCreate.nullish(),
});

const CmkKeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyUri": z.string().nullish(),
});

const CmkKekIdentityCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "identityId": z.string().nullish(),
});

const EncryptionSettingsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "keyVaultProperties": CmkKeyVaultPropertiesCreate.nullish(),
  "kekIdentity": CmkKekIdentityCreate.nullish(),
  "infrastructureEncryption": z.string().nullish(),
});

const SecuritySettingsCreate: z.ZodType = z.object({
  "softDeleteSettings": SoftDeleteSettingsCreate.nullish(),
  "immutabilitySettings": ImmutabilitySettingsCreate.nullish(),
  "encryptionSettings": EncryptionSettingsCreate.nullish(),
});

const StorageSettingCreate: z.ZodType = z.object({
  "datastoreType": z.string().nullish(),
  "type": z.string().nullish(),
});

const CrossSubscriptionRestoreSettingsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const CrossRegionRestoreSettingsCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const FeatureSettingsCreate: z.ZodType = z.object({
  "crossSubscriptionRestoreSettings": CrossSubscriptionRestoreSettingsCreate
    .nullish(),
  "crossRegionRestoreSettings": CrossRegionRestoreSettingsCreate.nullish(),
});

const BackupVaultCreate: z.ZodType = z.object({
  "monitoringSettings": MonitoringSettingsCreate.nullish(),
  "costManagementSettings": CostManagementSettingsCreate.nullish(),
  "securitySettings": SecuritySettingsCreate.nullish(),
  "storageSettings": z.array(StorageSettingCreate).nullish(),
  "featureSettings": FeatureSettingsCreate.nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
  "replicatedRegions": z.array(z.string()).nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const DppIdentityDetailsCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const DppIdentityDetailsUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
  ).nullish(),
});

const AzureMonitorAlertSettingsUpdate: z.ZodType = z.object({
  "alertsForAllJobFailures": z.string().nullish(),
});

const MonitoringSettingsUpdate: z.ZodType = z.object({
  "azureMonitorAlertSettings": AzureMonitorAlertSettingsUpdate.nullish(),
});

const SoftDeleteSettingsUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "retentionDurationInDays": z.number().nullish(),
});

const ImmutabilityConfigurationUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "durationInDays": z.number().int().nullish(),
});

const ImmutabilitySettingsUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "configuration": ImmutabilityConfigurationUpdate.nullish(),
});

const CmkKeyVaultPropertiesUpdate: z.ZodType = z.object({
  "keyUri": z.string().nullish(),
});

const CmkKekIdentityUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "identityId": z.string().nullish(),
});

const EncryptionSettingsUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "keyVaultProperties": CmkKeyVaultPropertiesUpdate.nullish(),
  "kekIdentity": CmkKekIdentityUpdate.nullish(),
  "infrastructureEncryption": z.string().nullish(),
});

const SecuritySettingsUpdate: z.ZodType = z.object({
  "softDeleteSettings": SoftDeleteSettingsUpdate.nullish(),
  "immutabilitySettings": ImmutabilitySettingsUpdate.nullish(),
  "encryptionSettings": EncryptionSettingsUpdate.nullish(),
});

const CrossSubscriptionRestoreSettingsUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const CrossRegionRestoreSettingsUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
});

const FeatureSettingsUpdate: z.ZodType = z.object({
  "crossSubscriptionRestoreSettings": CrossSubscriptionRestoreSettingsUpdate
    .nullish(),
  "crossRegionRestoreSettings": CrossRegionRestoreSettingsUpdate.nullish(),
});

const CostManagementSettingsUpdate: z.ZodType = z.object({
  "granularityLevel": z.string().nullish(),
});

const PatchBackupVaultInputUpdate: z.ZodType = z.object({
  "monitoringSettings": MonitoringSettingsUpdate.nullish(),
  "securitySettings": SecuritySettingsUpdate.nullish(),
  "featureSettings": FeatureSettingsUpdate.nullish(),
  "costManagementSettings": CostManagementSettingsUpdate.nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).nullish(),
});

const BaseResourcePropertiesInput = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing Known values: DefaultResourceProperties.",
  ),
});

const DatasourceInput = z.object({
  "datasourceType": z.string().describe("DatasourceType of the resource.")
    .nullish(),
  "objectType": z.string().describe(
    "Type of Datasource object, used to initialize the right inherited type",
  ).nullish(),
  "resourceID": z.string().describe(
    "Full ARM ID of the resource. For azure resources, this is ARM ID. For non azure resources, this will be the ID created by backup service via Fabric/Vault.",
  ),
  "resourceLocation": z.string().describe("Location of datasource.").nullish(),
  "resourceName": z.string().describe(
    "Unique identifier of the resource in the context of parent.",
  ).nullish(),
  "resourceType": z.string().describe("Resource Type of Datasource.").nullish(),
  "resourceUri": z.string().describe("Uri of the resource.").nullish(),
  "resourceProperties": BaseResourcePropertiesInput.describe(
    "Properties specific to data source",
  ).nullish(),
});

const DatasourceSetInput = z.object({
  "datasourceType": z.string().describe("DatasourceType of the resource.")
    .nullish(),
  "objectType": z.string().describe(
    "Type of Datasource object, used to initialize the right inherited type",
  ).nullish(),
  "resourceID": z.string().describe(
    "Full ARM ID of the resource. For azure resources, this is ARM ID. For non azure resources, this will be the ID created by backup service via Fabric/Vault.",
  ),
  "resourceLocation": z.string().describe("Location of datasource.").nullish(),
  "resourceName": z.string().describe(
    "Unique identifier of the resource in the context of parent.",
  ).nullish(),
  "resourceType": z.string().describe("Resource Type of Datasource.").nullish(),
  "resourceUri": z.string().describe("Uri of the resource.").nullish(),
  "resourceProperties": BaseResourcePropertiesInput.describe(
    "Properties specific to data source set",
  ).nullish(),
});

const DataStoreParametersInput = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ),
  "dataStoreType": z.string().describe(
    "type of datastore; Operational/Vault/Archive Known values: OperationalStore, VaultStore, ArchiveStore.",
  ),
});

const BackupDatasourceParametersInput = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ),
});

const PolicyParametersInput = z.object({
  "dataStoreParametersList": z.array(DataStoreParametersInput).describe(
    "Gets or sets the DataStore Parameters",
  ).nullish(),
  "backupDatasourceParametersList": z.array(BackupDatasourceParametersInput)
    .describe("Gets or sets the Backup Data Source Parameters").nullish(),
});

const PolicyInfoInput = z.object({
  "policyId": z.string(),
  "policyParameters": PolicyParametersInput.describe(
    "Policy parameters for the backup instance",
  ).nullish(),
});

const AuthCredentialsInput = z.looseObject({
  "objectType": z.string().describe(
    "Type of the specific object - used for deserializing",
  ),
});

const IdentityDetailsInput = z.object({
  "useSystemAssignedIdentity": z.boolean().describe(
    "Specifies if the BI is protected by System Identity.",
  ).nullish(),
  "userAssignedIdentityArmUrl": z.string().describe(
    "ARM URL for User Assigned Identity.",
  ).nullish(),
});

const BackupInstanceInput = z.object({
  "friendlyName": z.string().describe(
    "Gets or sets the Backup Instance friendly name.",
  ).nullish(),
  "dataSourceInfo": DatasourceInput.describe(
    "Gets or sets the data source information.",
  ),
  "dataSourceSetInfo": DatasourceSetInput.describe(
    "Gets or sets the data source set information.",
  ).nullish(),
  "policyInfo": PolicyInfoInput.describe(
    "Gets or sets the policy information.",
  ),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "datasourceAuthCredentials": AuthCredentialsInput.describe(
    "Credentials to use to authenticate with data source provider.",
  ).nullish(),
  "validationType": z.string().describe(
    "Specifies the type of validation. In case of DeepValidation, all validations from /validateForBackup API will run again. Known values: ShallowValidation, DeepValidation.",
  ).nullish(),
  "identityDetails": IdentityDetailsInput.describe(
    "Contains information of the Identity Details for the BI.\nIf it is null, default will be considered as System Assigned.",
  ).nullish(),
  "objectType": z.string(),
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

const AzureMonitorAlertSettings = z.looseObject({
  "alertsForAllJobFailures": z.string().nullish(),
});

const MonitoringSettings = z.looseObject({
  "azureMonitorAlertSettings": AzureMonitorAlertSettings.describe(
    "Settings for Azure Monitor based alerts",
  ).nullish(),
});

const CostManagementSettings = z.looseObject({
  "granularityLevel": z.string().describe("Settings for granularity level")
    .nullish(),
});

const ResourceMoveDetails = z.looseObject({
  "operationId": z.string().describe(
    "CorrelationId of latest ResourceMove operation attempted",
  ).nullish(),
  "startTimeUtc": z.string().describe(
    "Start time in UTC of latest ResourceMove operation attempted. ISO 8601 format.",
  ).nullish(),
  "completionTimeUtc": z.string().describe(
    "Completion time in UTC of latest ResourceMove operation attempted. ISO 8601 format.",
  ).nullish(),
  "sourceResourcePath": z.string().describe(
    "ARM resource path of source resource",
  ).nullish(),
  "targetResourcePath": z.string().describe(
    "ARM resource path of target resource used in latest ResourceMove operation",
  ).nullish(),
});

const SoftDeleteSettings = z.looseObject({
  "state": z.string().describe("State of soft delete").nullish(),
  "retentionDurationInDays": z.number().describe(
    "Soft delete retention duration",
  ).nullish(),
});

const ImmutabilityConfiguration = z.looseObject({
  "type": z.string().describe(
    "Type of immutability. Supported values: AsPerPolicy or TimeBased.",
  ).nullish(),
  "durationInDays": z.number().int().describe(
    "Duration in days for time-based immutability.\nRequired when type is TimeBased. Must be null when type is AsPerPolicy.",
  ).nullish(),
});

const ImmutabilitySettings = z.looseObject({
  "state": z.string().describe("Immutability state").nullish(),
  "configuration": ImmutabilityConfiguration.describe(
    "Immutability configuration containing type and duration.",
  ).nullish(),
});

const CmkKeyVaultProperties = z.looseObject({
  "keyUri": z.string().describe("The key uri of the Customer Managed Key")
    .nullish(),
});

const CmkKekIdentity = z.looseObject({
  "identityType": z.string().describe(
    "The identity type. 'SystemAssigned' and 'UserAssigned' are mutually exclusive. 'SystemAssigned' will use implicitly created managed identity.",
  ).nullish(),
  "identityId": z.string().describe(
    "The managed identity to be used which has access permissions to the Key Vault. Provide a value here in case identity types: 'UserAssigned' only.",
  ).nullish(),
});

const EncryptionSettings = z.looseObject({
  "state": z.string().describe("Encryption state of the Backup Vault.")
    .nullish(),
  "keyVaultProperties": CmkKeyVaultProperties.describe(
    "The properties of the Key Vault which hosts CMK",
  ).nullish(),
  "kekIdentity": CmkKekIdentity.describe(
    "The details of the managed identity used for CMK",
  ).nullish(),
  "infrastructureEncryption": z.string().describe(
    "Enabling/Disabling the Double Encryption state",
  ).nullish(),
});

const SecuritySettings = z.looseObject({
  "softDeleteSettings": SoftDeleteSettings.describe(
    "Soft delete related settings",
  ).nullish(),
  "immutabilitySettings": ImmutabilitySettings.describe(
    "Immutability Settings at vault level",
  ).nullish(),
  "encryptionSettings": EncryptionSettings.describe(
    "Customer Managed Key details of the resource.",
  ).nullish(),
});

const StorageSetting = z.looseObject({
  "datastoreType": z.string().describe(
    "Gets or sets the type of the datastore.",
  ).nullish(),
  "type": z.string().describe("Gets or sets the type.").nullish(),
});

const CrossSubscriptionRestoreSettings = z.looseObject({
  "state": z.string().describe("CrossSubscriptionRestore state").nullish(),
});

const CrossRegionRestoreSettings = z.looseObject({
  "state": z.string().describe("CrossRegionRestore state").nullish(),
});

const FeatureSettings = z.looseObject({
  "crossSubscriptionRestoreSettings": CrossSubscriptionRestoreSettings.describe(
    "CrossSubscriptionRestore Settings",
  ).nullish(),
  "crossRegionRestoreSettings": CrossRegionRestoreSettings.nullish(),
});

const BackupVault = z.looseObject({
  "monitoringSettings": MonitoringSettings.describe("Monitoring Settings")
    .nullish(),
  "costManagementSettings": CostManagementSettings.describe(
    "Cost Management Settings of the vault",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the BackupVault resource",
  ).nullish(),
  "resourceMoveState": z.string().describe(
    "Resource move state for backup vault",
  ).nullish(),
  "resourceMoveDetails": ResourceMoveDetails.describe(
    "Resource move details for backup vault",
  ).nullish(),
  "securitySettings": SecuritySettings.describe("Security Settings").nullish(),
  "storageSettings": z.array(StorageSetting).describe("Storage Settings")
    .nullish(),
  "isVaultProtectedByResourceGuard": z.boolean().describe(
    "Is vault protected by resource guard",
  ).nullish(),
  "featureSettings": FeatureSettings.describe("Feature Settings").nullish(),
  "secureScore": z.string().describe("Secure Score of Backup Vault").nullish(),
  "bcdrSecurityLevel": z.string().describe("Security Level of Backup Vault")
    .nullish(),
  "resourceGuardOperationRequests": z.array(z.string()).describe(
    "ResourceGuardOperationRequests on which LAC check will be performed",
  ).nullish(),
  "replicatedRegions": z.array(z.string()).describe(
    "List of replicated regions for Backup Vault",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const DppIdentityDetails = z.looseObject({
  "principalId": z.string().describe(
    "The object ID of the service principal object for the managed identity that is used to grant role-based access to an Azure resource.",
  ).nullish(),
  "tenantId": z.string().describe(
    "A Globally Unique Identifier (GUID) that represents the Azure AD tenant where the resource is now a member.",
  ).nullish(),
  "type": z.string().describe(
    "The identityType which can be either SystemAssigned, UserAssigned, 'SystemAssigned,UserAssigned' or None",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe("Gets or sets the user assigned identities.").nullish(),
});

const BackupVaultResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the backup vault.").nullish(),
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
  "properties": BackupVault.describe("BackupVaultResource properties")
    .nullish(),
  "identity": DppIdentityDetails.describe("Input Managed Identity Details")
    .nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": BackupVaultCreate.nullish(),
  "identity": DppIdentityDetailsCreate.nullish(),
  "eTag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": DppIdentityDetailsUpdate.nullish(),
  "properties": PatchBackupVaultInputUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the backup-vault (path parameter vaultName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "monitoringSettings": MonitoringSettingsInput.describe(
      "Monitoring Settings",
    ).nullish(),
    "costManagementSettings": CostManagementSettingsInput.describe(
      "Cost Management Settings of the vault",
    ).nullish(),
    "securitySettings": SecuritySettingsInput.describe("Security Settings")
      .nullish(),
    "storageSettings": z.array(StorageSettingInput).describe("Storage Settings")
      .nullish(),
    "featureSettings": FeatureSettingsInput.describe("Feature Settings")
      .nullish(),
    "resourceGuardOperationRequests": z.array(z.string()).describe(
      "ResourceGuardOperationRequests on which LAC check will be performed",
    ).nullish(),
    "replicatedRegions": z.array(z.string()).describe(
      "List of replicated regions for Backup Vault",
    ).nullish(),
  }).describe("BackupVaultResource properties").nullish(),
  "identity": DppIdentityDetailsInput.describe("Input Managed Identity Details")
    .nullish(),
  "eTag": z.string().describe("Optional ETag.").nullish(),
});

/** Swamp extension model for Microsoft.DataProtection/backupVaults. Registered at `@swamp/azure/dataprotection/backup-vault`. */
export const model = {
  type: "@swamp/azure/dataprotection/backup-vault",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity, eTag",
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
        "Microsoft.DataProtection/backupVaults as last read from Azure",
      schema: BackupVaultResource,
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
      description: "A backup-vault found by list, named from its ARM ID",
      schema: BackupVaultResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the backup-vault, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
        "x-ms-deleted-vault-id": z.string().describe(
          "The ID of the deleted backup vault to restore from during undelete flow.",
        ).optional(),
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
      description: "Returns a resource belonging to a resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the backup-vault is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a BackupVault resource belonging to a resource group. For example, updating tags for a resource.",
      arguments: z.object({
        "x-ms-authorization-auxiliary": z.string().optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a BackupVault resource from the resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List backup-vault resources; each is stored as an item named from its ARM ID. Operations: getInSubscription, getInResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["getInSubscription", "getInResourceGroup"])
          .default("getInSubscription")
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
    "validateForBackup": {
      description: "Validate whether adhoc backup will be successful or not",
      arguments: z.object({
        "backupInstance": BackupInstanceInput.describe("Backup Instance")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateForBackup"],
          "validateForBackup",
          args,
          true,
        ),
    },
    "trigger": {
      description:
        "Triggers export of jobs and returns an OperationID to track.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["trigger"], "trigger", args, true),
    },
    "check": {
      description:
        "Gets the status (Active/Inactive) of a cross-tenant vault mapping from the source vault side.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["check"], "check", args, true),
    },
  },
};
