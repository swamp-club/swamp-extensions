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

// Auto-generated extension model for @swamp/azure/sqlvirtualmachine/sql-virtual-machine
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.SqlVirtualMachine/sqlVirtualMachines.
 *
 * A SQL virtual machine.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
  },
  "startAssessment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}/startAssessment",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
    ],
  },
  "fetchDCAssessment": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}/fetchDCAssessment",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "runDiskConfigRules",
        "wire": "runDiskConfigRules",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-01",
    ],
  },
  "redeploy": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}/redeploy",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
    ],
  },
  "troubleshoot": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}/troubleshoot",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "startTimeUtc",
        "wire": "startTimeUtc",
      },
      {
        "arg": "endTimeUtc",
        "wire": "endTimeUtc",
      },
      {
        "arg": "troubleshootingScenario",
        "wire": "troubleshootingScenario",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.SqlVirtualMachine",
    "resourceType": "sqlVirtualMachines",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.SqlVirtualMachine/sqlVirtualMachines/{sqlVirtualMachineName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "sqlVirtualMachineName": "name",
    },
    "knownApiVersions": [
      "2023-10-01",
      "2023-01-01-preview",
      "2022-08-01-preview",
      "2022-07-01-preview",
      "2022-02-01-preview",
      "2022-02-01",
      "2021-11-01-preview",
      "2017-03-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-10-01",
        null,
      ],
      [
        "tags",
        "2022-02-01",
        null,
      ],
      [
        "location",
        "2022-02-01",
        null,
      ],
      [
        "properties",
        "2022-02-01",
        null,
      ],
      [
        "properties.virtualMachineResourceId",
        "2022-02-01",
        null,
      ],
      [
        "properties.sqlImageOffer",
        "2022-02-01",
        null,
      ],
      [
        "properties.sqlServerLicenseType",
        "2022-02-01",
        null,
      ],
      [
        "properties.sqlManagement",
        "2022-02-01",
        null,
      ],
      [
        "properties.leastPrivilegeMode",
        "2023-10-01",
        null,
      ],
      [
        "properties.sqlImageSku",
        "2022-02-01",
        null,
      ],
      [
        "properties.sqlVirtualMachineGroupResourceId",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainCredentials",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainCredentials.clusterBootstrapAccountPassword",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainCredentials.clusterOperatorAccountPassword",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcDomainCredentials.sqlServiceAccountPassword",
        "2022-02-01",
        null,
      ],
      [
        "properties.wsfcStaticIp",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoPatchingSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoPatchingSettings.enable",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoPatchingSettings.dayOfWeek",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoPatchingSettings.maintenanceWindowStartingHour",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoPatchingSettings.maintenanceWindowDuration",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoPatchingSettings.additionalVmPatch",
        "2023-10-01",
        null,
      ],
      [
        "properties.autoBackupSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.enable",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.enableEncryption",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.retentionPeriod",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.storageAccountUrl",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.storageContainerName",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.storageAccessKey",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.password",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.backupSystemDbs",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.backupScheduleType",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.fullBackupFrequency",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.daysOfWeek",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.fullBackupStartTime",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.fullBackupWindowHours",
        "2022-02-01",
        null,
      ],
      [
        "properties.autoBackupSettings.logBackupFrequency",
        "2022-02-01",
        null,
      ],
      [
        "properties.keyVaultCredentialSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.keyVaultCredentialSettings.enable",
        "2022-02-01",
        null,
      ],
      [
        "properties.keyVaultCredentialSettings.credentialName",
        "2022-02-01",
        null,
      ],
      [
        "properties.keyVaultCredentialSettings.azureKeyVaultUrl",
        "2022-02-01",
        null,
      ],
      [
        "properties.keyVaultCredentialSettings.servicePrincipalName",
        "2022-02-01",
        null,
      ],
      [
        "properties.keyVaultCredentialSettings.servicePrincipalSecret",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlConnectivityUpdateSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlConnectivityUpdateSettings.connectivityType",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlConnectivityUpdateSettings.port",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlConnectivityUpdateSettings.sqlAuthUpdateUserName",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlConnectivityUpdateSettings.sqlAuthUpdatePassword",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlWorkloadTypeUpdateSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlWorkloadTypeUpdateSettings.sqlWorkloadType",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlStorageUpdateSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlStorageUpdateSettings.diskCount",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlStorageUpdateSettings.startingDeviceId",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlStorageUpdateSettings.diskConfigurationType",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.additionalFeaturesServerConfigurations",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.additionalFeaturesServerConfigurations.isRServicesEnabled",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlInstanceSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlInstanceSettings.collation",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlInstanceSettings.maxDop",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlInstanceSettings.isOptimizeForAdHocWorkloadsEnabled",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlInstanceSettings.minServerMemoryMB",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlInstanceSettings.maxServerMemoryMB",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlInstanceSettings.isLpimEnabled",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.sqlInstanceSettings.isIfiEnabled",
        "2022-02-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.azureAdAuthenticationSettings",
        "2023-10-01",
        null,
      ],
      [
        "properties.serverConfigurationsManagementSettings.azureAdAuthenticationSettings.clientId",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlDataSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlDataSettings.luns",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlDataSettings.defaultFilePath",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlDataSettings.useStoragePool",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlLogSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlLogSettings.luns",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlLogSettings.defaultFilePath",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlLogSettings.useStoragePool",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlTempDbSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlTempDbSettings.dataFileSize",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlTempDbSettings.dataGrowth",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlTempDbSettings.logFileSize",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlTempDbSettings.logGrowth",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlTempDbSettings.dataFileCount",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlTempDbSettings.persistFolder",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlTempDbSettings.persistFolderPath",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlTempDbSettings.luns",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlTempDbSettings.defaultFilePath",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlTempDbSettings.useStoragePool",
        "2023-10-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.sqlSystemDbOnDataDisk",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.diskConfigurationType",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.storageWorkloadType",
        "2022-02-01",
        null,
      ],
      [
        "properties.storageConfigurationSettings.enableStorageConfigBlade",
        "2023-10-01",
        null,
      ],
      [
        "properties.assessmentSettings",
        "2022-02-01",
        null,
      ],
      [
        "properties.assessmentSettings.enable",
        "2022-02-01",
        null,
      ],
      [
        "properties.assessmentSettings.runImmediately",
        "2022-02-01",
        null,
      ],
      [
        "properties.assessmentSettings.schedule",
        "2022-02-01",
        null,
      ],
      [
        "properties.assessmentSettings.schedule.enable",
        "2022-02-01",
        null,
      ],
      [
        "properties.assessmentSettings.schedule.weeklyInterval",
        "2022-02-01",
        null,
      ],
      [
        "properties.assessmentSettings.schedule.monthlyOccurrence",
        "2022-02-01",
        null,
      ],
      [
        "properties.assessmentSettings.schedule.dayOfWeek",
        "2022-02-01",
        null,
      ],
      [
        "properties.assessmentSettings.schedule.startTime",
        "2022-02-01",
        null,
      ],
      [
        "properties.enableAutomaticUpgrade",
        "2023-10-01",
        null,
      ],
      [
        "properties.virtualMachineIdentitySettings",
        "2023-10-01",
        null,
      ],
      [
        "properties.virtualMachineIdentitySettings.type",
        "2023-10-01",
        null,
      ],
      [
        "properties.virtualMachineIdentitySettings.resourceId",
        "2023-10-01",
        null,
      ],
      [
        "identity",
        "2022-02-01",
        null,
      ],
      [
        "identity.type",
        "2022-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WsfcDomainCredentialsInput = z.object({
  "clusterBootstrapAccountPassword": z.string().meta({ sensitive: true })
    .describe("Cluster bootstrap account password.").nullish(),
  "clusterOperatorAccountPassword": z.string().meta({ sensitive: true })
    .describe("Cluster operator account password.").nullish(),
  "sqlServiceAccountPassword": z.string().meta({ sensitive: true }).describe(
    "SQL service account password.",
  ).nullish(),
});

const AutoPatchingSettingsInput = z.object({
  "enable": z.boolean().describe(
    "Enable or disable autopatching on SQL virtual machine.",
  ).nullish(),
  "dayOfWeek": z.enum([
    "Everyday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]).describe("Day of week to apply the patch on.").nullish(),
  "maintenanceWindowStartingHour": z.number().int().describe(
    "Hour of the day when patching is initiated. Local VM time.",
  ).nullish(),
  "maintenanceWindowDuration": z.number().int().describe(
    "Duration of patching.",
  ).nullish(),
  "additionalVmPatch": z.string().describe(
    "Additional Patch to be enable or enabled on the SQL Virtual Machine. Known values: NotSet, MicrosoftUpdate.",
  ).nullish(),
});

const AutoBackupSettingsInput = z.object({
  "enable": z.boolean().describe(
    "Enable or disable autobackup on SQL virtual machine.",
  ).nullish(),
  "enableEncryption": z.boolean().describe(
    "Enable or disable encryption for backup on SQL virtual machine.",
  ).nullish(),
  "retentionPeriod": z.number().int().describe(
    "Retention period of backup: 1-90 days.",
  ).nullish(),
  "storageAccountUrl": z.string().describe(
    "Storage account url where backup will be taken to.",
  ).nullish(),
  "storageContainerName": z.string().describe(
    "Storage container name where backup will be taken to.",
  ).nullish(),
  "storageAccessKey": z.string().meta({ sensitive: true }).describe(
    "Storage account key where backup will be taken to.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password for encryption on backup.",
  ).nullish(),
  "backupSystemDbs": z.boolean().describe(
    "Include or exclude system databases from auto backup.",
  ).nullish(),
  "backupScheduleType": z.string().describe(
    "Backup schedule type. Known values: Manual, Automated.",
  ).nullish(),
  "fullBackupFrequency": z.string().describe(
    "Frequency of full backups. In both cases, full backups begin during the next scheduled time window. Known values: Daily, Weekly.",
  ).nullish(),
  "daysOfWeek": z.array(z.string()).describe(
    "Days of the week for the backups when FullBackupFrequency is set to Weekly.",
  ).nullish(),
  "fullBackupStartTime": z.number().int().describe(
    "Start time of a given day during which full backups can take place. 0-23 hours.",
  ).nullish(),
  "fullBackupWindowHours": z.number().int().describe(
    "Duration of the time window of a given day during which full backups can take place. 1-23 hours.",
  ).nullish(),
  "logBackupFrequency": z.number().int().describe(
    "Frequency of log backups. 5-60 minutes.",
  ).nullish(),
});

const KeyVaultCredentialSettingsInput = z.object({
  "enable": z.boolean().describe(
    "Enable or disable key vault credential setting.",
  ).nullish(),
  "credentialName": z.string().describe("Credential name.").nullish(),
  "azureKeyVaultUrl": z.string().describe("Azure Key Vault url.").nullish(),
  "servicePrincipalName": z.string().describe(
    "Service principal name to access key vault.",
  ).nullish(),
  "servicePrincipalSecret": z.string().meta({ sensitive: true }).describe(
    "Service principal name secret to access key vault.",
  ).nullish(),
});

const SqlConnectivityUpdateSettingsInput = z.object({
  "connectivityType": z.string().describe(
    "SQL Server connectivity option. Known values: LOCAL, PRIVATE, PUBLIC.",
  ).nullish(),
  "port": z.number().int().describe("SQL Server port.").nullish(),
  "sqlAuthUpdateUserName": z.string().describe(
    "SQL Server sysadmin login to create. Set at create; cannot change.",
  ).nullish(),
  "sqlAuthUpdatePassword": z.string().meta({ sensitive: true }).describe(
    "SQL Server sysadmin login password. Set at create; cannot change.",
  ).nullish(),
});

const SqlWorkloadTypeUpdateSettingsInput = z.object({
  "sqlWorkloadType": z.string().describe(
    "SQL Server workload type. Known values: GENERAL, OLTP, DW. Set at create; cannot change.",
  ).nullish(),
});

const SqlStorageUpdateSettingsInput = z.object({
  "diskCount": z.number().int().describe("Virtual machine disk count.")
    .nullish(),
  "startingDeviceId": z.number().int().describe(
    "Device id of the first disk to be updated.",
  ).nullish(),
  "diskConfigurationType": z.string().describe(
    "Disk configuration to apply to SQL Server. Known values: NEW, EXTEND, ADD.",
  ).nullish(),
});

const AdditionalFeaturesServerConfigurationsInput = z.object({
  "isRServicesEnabled": z.boolean().describe(
    "Enable or disable R services (SQL 2016 onwards).",
  ).nullish(),
});

const SQLInstanceSettingsInput = z.object({
  "collation": z.string().describe("SQL Server Collation.").nullish(),
  "maxDop": z.number().int().describe("SQL Server MAXDOP.").nullish(),
  "isOptimizeForAdHocWorkloadsEnabled": z.boolean().describe(
    "SQL Server Optimize for Adhoc workloads.",
  ).nullish(),
  "minServerMemoryMB": z.number().int().describe("SQL Server minimum memory.")
    .nullish(),
  "maxServerMemoryMB": z.number().int().describe("SQL Server maximum memory.")
    .nullish(),
  "isLpimEnabled": z.boolean().describe("SQL Server LPIM.").nullish(),
  "isIfiEnabled": z.boolean().describe("SQL Server IFI.").nullish(),
});

const AADAuthenticationSettingsInput = z.object({
  "clientId": z.string().describe(
    "The client Id of the Managed Identity to query Microsoft Graph API. An empty string must be used for the system assigned Managed Identity",
  ).nullish(),
});

const ServerConfigurationsManagementSettingsInput = z.object({
  "sqlConnectivityUpdateSettings": SqlConnectivityUpdateSettingsInput.describe(
    "SQL connectivity type settings.",
  ).nullish(),
  "sqlWorkloadTypeUpdateSettings": SqlWorkloadTypeUpdateSettingsInput.describe(
    "SQL workload type settings.",
  ).nullish(),
  "sqlStorageUpdateSettings": SqlStorageUpdateSettingsInput.describe(
    "SQL storage update settings.",
  ).nullish(),
  "additionalFeaturesServerConfigurations":
    AdditionalFeaturesServerConfigurationsInput.describe(
      "Additional SQL feature settings.",
    ).nullish(),
  "sqlInstanceSettings": SQLInstanceSettingsInput.describe(
    "SQL Instance settings.",
  ).nullish(),
  "azureAdAuthenticationSettings": AADAuthenticationSettingsInput.describe(
    "Azure AD authentication Settings.",
  ).nullish(),
});

const SQLStorageSettingsInput = z.object({
  "luns": z.array(z.number().int()).describe(
    "Logical Unit Numbers for the disks.",
  ).nullish(),
  "defaultFilePath": z.string().describe("SQL Server default file path")
    .nullish(),
  "useStoragePool": z.boolean().describe(
    "Use storage pool to build a drive if true or not provided",
  ).nullish(),
});

const SQLTempDbSettingsInput = z.object({
  "dataFileSize": z.number().int().describe("SQL Server tempdb data file size")
    .nullish(),
  "dataGrowth": z.number().int().describe(
    "SQL Server tempdb data file autoGrowth size",
  ).nullish(),
  "logFileSize": z.number().int().describe("SQL Server tempdb log file size")
    .nullish(),
  "logGrowth": z.number().int().describe(
    "SQL Server tempdb log file autoGrowth size",
  ).nullish(),
  "dataFileCount": z.number().int().describe(
    "SQL Server tempdb data file count",
  ).nullish(),
  "persistFolder": z.boolean().describe(
    "SQL Server tempdb persist folder choice",
  ).nullish(),
  "persistFolderPath": z.string().describe(
    "SQL Server tempdb persist folder location",
  ).nullish(),
  "luns": z.array(z.number().int()).describe(
    "Logical Unit Numbers for the disks.",
  ).nullish(),
  "defaultFilePath": z.string().describe("SQL Server default file path")
    .nullish(),
  "useStoragePool": z.boolean().describe(
    "Use storage pool to build a drive if true or not provided",
  ).nullish(),
});

const StorageConfigurationSettingsInput = z.object({
  "sqlDataSettings": SQLStorageSettingsInput.describe(
    "SQL Server Data Storage Settings.",
  ).nullish(),
  "sqlLogSettings": SQLStorageSettingsInput.describe(
    "SQL Server Log Storage Settings.",
  ).nullish(),
  "sqlTempDbSettings": SQLTempDbSettingsInput.describe(
    "SQL Server TempDb Storage Settings.",
  ).nullish(),
  "sqlSystemDbOnDataDisk": z.boolean().describe(
    "SQL Server SystemDb Storage on DataPool if true.",
  ).nullish(),
  "diskConfigurationType": z.string().describe(
    "Disk configuration to apply to SQL Server. Known values: NEW, EXTEND, ADD.",
  ).nullish(),
  "storageWorkloadType": z.string().describe(
    "Storage workload type. Known values: GENERAL, OLTP, DW. Set at create; cannot change.",
  ).nullish(),
  "enableStorageConfigBlade": z.boolean().describe(
    "Enable SQL IaaS Agent storage configuration blade in Azure Portal.",
  ).nullish(),
});

const ScheduleInput = z.object({
  "enable": z.boolean().describe(
    "Enable or disable assessment schedule on SQL virtual machine.",
  ).nullish(),
  "weeklyInterval": z.number().int().describe(
    "Number of weeks to schedule between 2 assessment runs. Takes value from 1-6",
  ).nullish(),
  "monthlyOccurrence": z.number().int().describe(
    "Occurrence of the DayOfWeek day within a month to schedule assessment. Takes values: 1,2,3,4 and -1. Use -1 for last DayOfWeek day of the month",
  ).nullish(),
  "dayOfWeek": z.enum([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]).describe("Day of the week to run assessment.").nullish(),
  "startTime": z.string().describe("Time of the day in HH:mm format. Eg. 17:30")
    .nullish(),
});

const AssessmentSettingsInput = z.object({
  "enable": z.boolean().describe(
    "Enable or disable SQL best practices Assessment feature on SQL virtual machine.",
  ).nullish(),
  "runImmediately": z.boolean().describe(
    "Run SQL best practices Assessment immediately on SQL virtual machine.",
  ).nullish(),
  "schedule": ScheduleInput.describe(
    "Schedule for SQL best practices Assessment.",
  ).nullish(),
});

const VirtualMachineIdentityInput = z.object({
  "type": z.string().describe(
    "Identity type of the virtual machine. Specify None to opt-out of Managed Identities. Known values: None, SystemAssigned, UserAssigned.",
  ).nullish(),
  "resourceId": z.string().describe(
    "ARM Resource Id of the identity. Only required when UserAssigned identity is selected.",
  ).nullish(),
});

const SqlVirtualMachinePropertiesInput = z.object({
  "virtualMachineResourceId": z.string().describe(
    "ARM Resource id of underlying virtual machine created from SQL marketplace image. Set at create; cannot change.",
  ).nullish(),
  "sqlImageOffer": z.string().describe(
    "SQL image offer. Examples include SQL2016-WS2016, SQL2017-WS2016. Set at create; cannot change.",
  ).nullish(),
  "sqlServerLicenseType": z.string().describe(
    "SQL Server license type. Known values: PAYG, AHUB, DR.",
  ).nullish(),
  "sqlManagement": z.string().describe(
    "SQL Server Management type. NOTE: This parameter is not used anymore. API will automatically detect the Sql Management, refrain from using it. Known values: Full, LightWeight, NoAgent.",
  ).nullish(),
  "leastPrivilegeMode": z.string().describe(
    "SQL IaaS Agent least privilege mode. Known values: Enabled, NotSet.",
  ).nullish(),
  "sqlImageSku": z.string().describe(
    "SQL Server edition type. Known values: Developer, Express, Standard, Enterprise, Web.",
  ).nullish(),
  "sqlVirtualMachineGroupResourceId": z.string().describe(
    "ARM resource id of the SQL virtual machine group this SQL virtual machine is or will be part of.",
  ).nullish(),
  "wsfcDomainCredentials": WsfcDomainCredentialsInput.describe(
    "Domain credentials for setting up Windows Server Failover Cluster for SQL availability group.",
  ).nullish(),
  "wsfcStaticIp": z.string().describe(
    "Domain credentials for setting up Windows Server Failover Cluster for SQL availability group.",
  ).nullish(),
  "autoPatchingSettings": AutoPatchingSettingsInput.describe(
    "Auto patching settings for applying critical security updates to SQL virtual machine.",
  ).nullish(),
  "autoBackupSettings": AutoBackupSettingsInput.describe(
    "Auto backup settings for SQL Server.",
  ).nullish(),
  "keyVaultCredentialSettings": KeyVaultCredentialSettingsInput.describe(
    "Key vault credential settings.",
  ).nullish(),
  "serverConfigurationsManagementSettings":
    ServerConfigurationsManagementSettingsInput.describe(
      "SQL Server configuration management settings.",
    ).nullish(),
  "storageConfigurationSettings": StorageConfigurationSettingsInput.describe(
    "Storage Configuration Settings.",
  ).nullish(),
  "assessmentSettings": AssessmentSettingsInput.describe(
    "SQL best practices Assessment Settings.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Enable automatic upgrade of Sql IaaS extension Agent.",
  ).nullish(),
  "virtualMachineIdentitySettings": VirtualMachineIdentityInput.describe(
    "Virtual Machine Identity details used for Sql IaaS extension configurations.",
  ).nullish(),
});

const ResourceIdentityInput = z.object({
  "type": z.string().describe(
    "The identity type. Set this to 'SystemAssigned' in order to automatically create and assign an Azure Active Directory principal for the resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ).nullish(),
});

const WsfcDomainCredentialsCreate: z.ZodType = z.object({
  "clusterBootstrapAccountPassword": z.string().nullish(),
  "clusterOperatorAccountPassword": z.string().nullish(),
  "sqlServiceAccountPassword": z.string().nullish(),
});

const AutoPatchingSettingsCreate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
  "dayOfWeek": z.string().nullish(),
  "maintenanceWindowStartingHour": z.number().int().nullish(),
  "maintenanceWindowDuration": z.number().int().nullish(),
  "additionalVmPatch": z.string().nullish(),
});

const AutoBackupSettingsCreate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
  "enableEncryption": z.boolean().nullish(),
  "retentionPeriod": z.number().int().nullish(),
  "storageAccountUrl": z.string().nullish(),
  "storageContainerName": z.string().nullish(),
  "storageAccessKey": z.string().nullish(),
  "password": z.string().nullish(),
  "backupSystemDbs": z.boolean().nullish(),
  "backupScheduleType": z.string().nullish(),
  "fullBackupFrequency": z.string().nullish(),
  "daysOfWeek": z.array(z.string()).nullish(),
  "fullBackupStartTime": z.number().int().nullish(),
  "fullBackupWindowHours": z.number().int().nullish(),
  "logBackupFrequency": z.number().int().nullish(),
});

const KeyVaultCredentialSettingsCreate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
  "credentialName": z.string().nullish(),
  "azureKeyVaultUrl": z.string().nullish(),
  "servicePrincipalName": z.string().nullish(),
  "servicePrincipalSecret": z.string().nullish(),
});

const SqlConnectivityUpdateSettingsCreate: z.ZodType = z.object({
  "connectivityType": z.string().nullish(),
  "port": z.number().int().nullish(),
  "sqlAuthUpdateUserName": z.string().nullish(),
  "sqlAuthUpdatePassword": z.string().nullish(),
});

const SqlWorkloadTypeUpdateSettingsCreate: z.ZodType = z.object({
  "sqlWorkloadType": z.string().nullish(),
});

const SqlStorageUpdateSettingsCreate: z.ZodType = z.object({
  "diskCount": z.number().int().nullish(),
  "startingDeviceId": z.number().int().nullish(),
  "diskConfigurationType": z.string().nullish(),
});

const AdditionalFeaturesServerConfigurationsCreate: z.ZodType = z.object({
  "isRServicesEnabled": z.boolean().nullish(),
});

const SQLInstanceSettingsCreate: z.ZodType = z.object({
  "collation": z.string().nullish(),
  "maxDop": z.number().int().nullish(),
  "isOptimizeForAdHocWorkloadsEnabled": z.boolean().nullish(),
  "minServerMemoryMB": z.number().int().nullish(),
  "maxServerMemoryMB": z.number().int().nullish(),
  "isLpimEnabled": z.boolean().nullish(),
  "isIfiEnabled": z.boolean().nullish(),
});

const AADAuthenticationSettingsCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
});

const ServerConfigurationsManagementSettingsCreate: z.ZodType = z.object({
  "sqlConnectivityUpdateSettings": SqlConnectivityUpdateSettingsCreate
    .nullish(),
  "sqlWorkloadTypeUpdateSettings": SqlWorkloadTypeUpdateSettingsCreate
    .nullish(),
  "sqlStorageUpdateSettings": SqlStorageUpdateSettingsCreate.nullish(),
  "additionalFeaturesServerConfigurations":
    AdditionalFeaturesServerConfigurationsCreate.nullish(),
  "sqlInstanceSettings": SQLInstanceSettingsCreate.nullish(),
  "azureAdAuthenticationSettings": AADAuthenticationSettingsCreate.nullish(),
});

const SQLStorageSettingsCreate: z.ZodType = z.object({
  "luns": z.array(z.number().int()).nullish(),
  "defaultFilePath": z.string().nullish(),
  "useStoragePool": z.boolean().nullish(),
});

const SQLTempDbSettingsCreate: z.ZodType = z.object({
  "dataFileSize": z.number().int().nullish(),
  "dataGrowth": z.number().int().nullish(),
  "logFileSize": z.number().int().nullish(),
  "logGrowth": z.number().int().nullish(),
  "dataFileCount": z.number().int().nullish(),
  "persistFolder": z.boolean().nullish(),
  "persistFolderPath": z.string().nullish(),
  "luns": z.array(z.number().int()).nullish(),
  "defaultFilePath": z.string().nullish(),
  "useStoragePool": z.boolean().nullish(),
});

const StorageConfigurationSettingsCreate: z.ZodType = z.object({
  "sqlDataSettings": SQLStorageSettingsCreate.nullish(),
  "sqlLogSettings": SQLStorageSettingsCreate.nullish(),
  "sqlTempDbSettings": SQLTempDbSettingsCreate.nullish(),
  "sqlSystemDbOnDataDisk": z.boolean().nullish(),
  "diskConfigurationType": z.string().nullish(),
  "storageWorkloadType": z.string().nullish(),
  "enableStorageConfigBlade": z.boolean().nullish(),
});

const ScheduleCreate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
  "weeklyInterval": z.number().int().nullish(),
  "monthlyOccurrence": z.number().int().nullish(),
  "dayOfWeek": z.string().nullish(),
  "startTime": z.string().nullish(),
});

const AssessmentSettingsCreate: z.ZodType = z.object({
  "enable": z.boolean().nullish(),
  "runImmediately": z.boolean().nullish(),
  "schedule": ScheduleCreate.nullish(),
});

const VirtualMachineIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "resourceId": z.string().nullish(),
});

const SqlVirtualMachinePropertiesCreate: z.ZodType = z.object({
  "virtualMachineResourceId": z.string().nullish(),
  "sqlImageOffer": z.string().nullish(),
  "sqlServerLicenseType": z.string().nullish(),
  "sqlManagement": z.string().nullish(),
  "leastPrivilegeMode": z.string().nullish(),
  "sqlImageSku": z.string().nullish(),
  "sqlVirtualMachineGroupResourceId": z.string().nullish(),
  "wsfcDomainCredentials": WsfcDomainCredentialsCreate.nullish(),
  "wsfcStaticIp": z.string().nullish(),
  "autoPatchingSettings": AutoPatchingSettingsCreate.nullish(),
  "autoBackupSettings": AutoBackupSettingsCreate.nullish(),
  "keyVaultCredentialSettings": KeyVaultCredentialSettingsCreate.nullish(),
  "serverConfigurationsManagementSettings":
    ServerConfigurationsManagementSettingsCreate.nullish(),
  "storageConfigurationSettings": StorageConfigurationSettingsCreate.nullish(),
  "assessmentSettings": AssessmentSettingsCreate.nullish(),
  "enableAutomaticUpgrade": z.boolean().nullish(),
  "virtualMachineIdentitySettings": VirtualMachineIdentityCreate.nullish(),
});

const ResourceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const UnhealthyReplicaInfoInput = z.object({
  "availabilityGroupName": z.string().describe(
    "The name of the availability group",
  ).nullish(),
});

const TroubleshootingAdditionalPropertiesInput = z.object({
  "unhealthyReplicaInfo": UnhealthyReplicaInfoInput.describe(
    "The unhealthy replica information",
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

const WsfcDomainCredentials = z.looseObject({
  "clusterBootstrapAccountPassword": z.string().meta({ sensitive: true })
    .describe("Cluster bootstrap account password.").nullish(),
  "clusterOperatorAccountPassword": z.string().meta({ sensitive: true })
    .describe("Cluster operator account password.").nullish(),
  "sqlServiceAccountPassword": z.string().meta({ sensitive: true }).describe(
    "SQL service account password.",
  ).nullish(),
});

const AutoPatchingSettings = z.looseObject({
  "enable": z.boolean().describe(
    "Enable or disable autopatching on SQL virtual machine.",
  ).nullish(),
  "dayOfWeek": z.string().describe("Day of week to apply the patch on.")
    .nullish(),
  "maintenanceWindowStartingHour": z.number().int().describe(
    "Hour of the day when patching is initiated. Local VM time.",
  ).nullish(),
  "maintenanceWindowDuration": z.number().int().describe(
    "Duration of patching.",
  ).nullish(),
  "additionalVmPatch": z.string().describe(
    "Additional Patch to be enable or enabled on the SQL Virtual Machine.",
  ).nullish(),
});

const AutoBackupSettings = z.looseObject({
  "enable": z.boolean().describe(
    "Enable or disable autobackup on SQL virtual machine.",
  ).nullish(),
  "enableEncryption": z.boolean().describe(
    "Enable or disable encryption for backup on SQL virtual machine.",
  ).nullish(),
  "retentionPeriod": z.number().int().describe(
    "Retention period of backup: 1-90 days.",
  ).nullish(),
  "storageAccountUrl": z.string().describe(
    "Storage account url where backup will be taken to.",
  ).nullish(),
  "storageContainerName": z.string().describe(
    "Storage container name where backup will be taken to.",
  ).nullish(),
  "storageAccessKey": z.string().meta({ sensitive: true }).describe(
    "Storage account key where backup will be taken to.",
  ).nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password for encryption on backup.",
  ).nullish(),
  "backupSystemDbs": z.boolean().describe(
    "Include or exclude system databases from auto backup.",
  ).nullish(),
  "backupScheduleType": z.string().describe("Backup schedule type.").nullish(),
  "fullBackupFrequency": z.string().describe(
    "Frequency of full backups. In both cases, full backups begin during the next scheduled time window.",
  ).nullish(),
  "daysOfWeek": z.array(z.string()).describe(
    "Days of the week for the backups when FullBackupFrequency is set to Weekly.",
  ).nullish(),
  "fullBackupStartTime": z.number().int().describe(
    "Start time of a given day during which full backups can take place. 0-23 hours.",
  ).nullish(),
  "fullBackupWindowHours": z.number().int().describe(
    "Duration of the time window of a given day during which full backups can take place. 1-23 hours.",
  ).nullish(),
  "logBackupFrequency": z.number().int().describe(
    "Frequency of log backups. 5-60 minutes.",
  ).nullish(),
});

const KeyVaultCredentialSettings = z.looseObject({
  "enable": z.boolean().describe(
    "Enable or disable key vault credential setting.",
  ).nullish(),
  "credentialName": z.string().describe("Credential name.").nullish(),
  "azureKeyVaultUrl": z.string().describe("Azure Key Vault url.").nullish(),
  "servicePrincipalName": z.string().describe(
    "Service principal name to access key vault.",
  ).nullish(),
  "servicePrincipalSecret": z.string().meta({ sensitive: true }).describe(
    "Service principal name secret to access key vault.",
  ).nullish(),
});

const SqlConnectivityUpdateSettings = z.looseObject({
  "connectivityType": z.string().describe("SQL Server connectivity option.")
    .nullish(),
  "port": z.number().int().describe("SQL Server port.").nullish(),
  "sqlAuthUpdateUserName": z.string().describe(
    "SQL Server sysadmin login to create.",
  ).nullish(),
  "sqlAuthUpdatePassword": z.string().meta({ sensitive: true }).describe(
    "SQL Server sysadmin login password.",
  ).nullish(),
});

const SqlWorkloadTypeUpdateSettings = z.looseObject({
  "sqlWorkloadType": z.string().describe("SQL Server workload type.").nullish(),
});

const SqlStorageUpdateSettings = z.looseObject({
  "diskCount": z.number().int().describe("Virtual machine disk count.")
    .nullish(),
  "startingDeviceId": z.number().int().describe(
    "Device id of the first disk to be updated.",
  ).nullish(),
  "diskConfigurationType": z.string().describe(
    "Disk configuration to apply to SQL Server.",
  ).nullish(),
});

const AdditionalFeaturesServerConfigurations = z.looseObject({
  "isRServicesEnabled": z.boolean().describe(
    "Enable or disable R services (SQL 2016 onwards).",
  ).nullish(),
});

const SQLInstanceSettings = z.looseObject({
  "collation": z.string().describe("SQL Server Collation.").nullish(),
  "maxDop": z.number().int().describe("SQL Server MAXDOP.").nullish(),
  "isOptimizeForAdHocWorkloadsEnabled": z.boolean().describe(
    "SQL Server Optimize for Adhoc workloads.",
  ).nullish(),
  "minServerMemoryMB": z.number().int().describe("SQL Server minimum memory.")
    .nullish(),
  "maxServerMemoryMB": z.number().int().describe("SQL Server maximum memory.")
    .nullish(),
  "isLpimEnabled": z.boolean().describe("SQL Server LPIM.").nullish(),
  "isIfiEnabled": z.boolean().describe("SQL Server IFI.").nullish(),
});

const AADAuthenticationSettings = z.looseObject({
  "clientId": z.string().describe(
    "The client Id of the Managed Identity to query Microsoft Graph API. An empty string must be used for the system assigned Managed Identity",
  ).nullish(),
});

const ServerConfigurationsManagementSettings = z.looseObject({
  "sqlConnectivityUpdateSettings": SqlConnectivityUpdateSettings.describe(
    "SQL connectivity type settings.",
  ).nullish(),
  "sqlWorkloadTypeUpdateSettings": SqlWorkloadTypeUpdateSettings.describe(
    "SQL workload type settings.",
  ).nullish(),
  "sqlStorageUpdateSettings": SqlStorageUpdateSettings.describe(
    "SQL storage update settings.",
  ).nullish(),
  "additionalFeaturesServerConfigurations":
    AdditionalFeaturesServerConfigurations.describe(
      "Additional SQL feature settings.",
    ).nullish(),
  "sqlInstanceSettings": SQLInstanceSettings.describe("SQL Instance settings.")
    .nullish(),
  "azureAdAuthenticationSettings": AADAuthenticationSettings.describe(
    "Azure AD authentication Settings.",
  ).nullish(),
});

const SQLStorageSettings = z.looseObject({
  "luns": z.array(z.number().int()).describe(
    "Logical Unit Numbers for the disks.",
  ).nullish(),
  "defaultFilePath": z.string().describe("SQL Server default file path")
    .nullish(),
  "useStoragePool": z.boolean().describe(
    "Use storage pool to build a drive if true or not provided",
  ).nullish(),
});

const SQLTempDbSettings = z.looseObject({
  "dataFileSize": z.number().int().describe("SQL Server tempdb data file size")
    .nullish(),
  "dataGrowth": z.number().int().describe(
    "SQL Server tempdb data file autoGrowth size",
  ).nullish(),
  "logFileSize": z.number().int().describe("SQL Server tempdb log file size")
    .nullish(),
  "logGrowth": z.number().int().describe(
    "SQL Server tempdb log file autoGrowth size",
  ).nullish(),
  "dataFileCount": z.number().int().describe(
    "SQL Server tempdb data file count",
  ).nullish(),
  "persistFolder": z.boolean().describe(
    "SQL Server tempdb persist folder choice",
  ).nullish(),
  "persistFolderPath": z.string().describe(
    "SQL Server tempdb persist folder location",
  ).nullish(),
  "luns": z.array(z.number().int()).describe(
    "Logical Unit Numbers for the disks.",
  ).nullish(),
  "defaultFilePath": z.string().describe("SQL Server default file path")
    .nullish(),
  "useStoragePool": z.boolean().describe(
    "Use storage pool to build a drive if true or not provided",
  ).nullish(),
});

const StorageConfigurationSettings = z.looseObject({
  "sqlDataSettings": SQLStorageSettings.describe(
    "SQL Server Data Storage Settings.",
  ).nullish(),
  "sqlLogSettings": SQLStorageSettings.describe(
    "SQL Server Log Storage Settings.",
  ).nullish(),
  "sqlTempDbSettings": SQLTempDbSettings.describe(
    "SQL Server TempDb Storage Settings.",
  ).nullish(),
  "sqlSystemDbOnDataDisk": z.boolean().describe(
    "SQL Server SystemDb Storage on DataPool if true.",
  ).nullish(),
  "diskConfigurationType": z.string().describe(
    "Disk configuration to apply to SQL Server.",
  ).nullish(),
  "storageWorkloadType": z.string().describe("Storage workload type.")
    .nullish(),
  "enableStorageConfigBlade": z.boolean().describe(
    "Enable SQL IaaS Agent storage configuration blade in Azure Portal.",
  ).nullish(),
});

const UnhealthyReplicaInfo = z.looseObject({
  "availabilityGroupName": z.string().describe(
    "The name of the availability group",
  ).nullish(),
});

const TroubleshootingAdditionalProperties = z.looseObject({
  "unhealthyReplicaInfo": UnhealthyReplicaInfo.describe(
    "The unhealthy replica information",
  ).nullish(),
});

const TroubleshootingStatus = z.looseObject({
  "rootCause": z.string().describe("Root cause of the issue").nullish(),
  "lastTriggerTimeUtc": z.string().describe(
    "Last troubleshooting trigger time in UTC timezone",
  ).nullish(),
  "startTimeUtc": z.string().describe("Start time in UTC timezone.").nullish(),
  "endTimeUtc": z.string().describe("End time in UTC timezone.").nullish(),
  "troubleshootingScenario": z.string().describe(
    "SQL VM troubleshooting scenario.",
  ).nullish(),
  "properties": TroubleshootingAdditionalProperties.describe(
    "Troubleshooting properties",
  ).nullish(),
});

const Schedule = z.looseObject({
  "enable": z.boolean().describe(
    "Enable or disable assessment schedule on SQL virtual machine.",
  ).nullish(),
  "weeklyInterval": z.number().int().describe(
    "Number of weeks to schedule between 2 assessment runs. Takes value from 1-6",
  ).nullish(),
  "monthlyOccurrence": z.number().int().describe(
    "Occurrence of the DayOfWeek day within a month to schedule assessment. Takes values: 1,2,3,4 and -1. Use -1 for last DayOfWeek day of the month",
  ).nullish(),
  "dayOfWeek": z.string().describe("Day of the week to run assessment.")
    .nullish(),
  "startTime": z.string().describe("Time of the day in HH:mm format. Eg. 17:30")
    .nullish(),
});

const AssessmentSettings = z.looseObject({
  "enable": z.boolean().describe(
    "Enable or disable SQL best practices Assessment feature on SQL virtual machine.",
  ).nullish(),
  "runImmediately": z.boolean().describe(
    "Run SQL best practices Assessment immediately on SQL virtual machine.",
  ).nullish(),
  "schedule": Schedule.describe("Schedule for SQL best practices Assessment.")
    .nullish(),
});

const VirtualMachineIdentity = z.looseObject({
  "type": z.string().describe(
    "Identity type of the virtual machine. Specify None to opt-out of Managed Identities.",
  ).nullish(),
  "resourceId": z.string().describe(
    "ARM Resource Id of the identity. Only required when UserAssigned identity is selected.",
  ).nullish(),
});

const SqlVirtualMachineProperties = z.looseObject({
  "virtualMachineResourceId": z.string().describe(
    "ARM Resource id of underlying virtual machine created from SQL marketplace image.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state to track the async operation status.",
  ).nullish(),
  "sqlImageOffer": z.string().describe(
    "SQL image offer. Examples include SQL2016-WS2016, SQL2017-WS2016.",
  ).nullish(),
  "sqlServerLicenseType": z.string().describe("SQL Server license type.")
    .nullish(),
  "sqlManagement": z.string().describe(
    "SQL Server Management type. NOTE: This parameter is not used anymore. API will automatically detect the Sql Management, refrain from using it.",
  ).nullish(),
  "leastPrivilegeMode": z.string().describe(
    "SQL IaaS Agent least privilege mode.",
  ).nullish(),
  "sqlImageSku": z.string().describe("SQL Server edition type.").nullish(),
  "sqlVirtualMachineGroupResourceId": z.string().describe(
    "ARM resource id of the SQL virtual machine group this SQL virtual machine is or will be part of.",
  ).nullish(),
  "wsfcDomainCredentials": WsfcDomainCredentials.describe(
    "Domain credentials for setting up Windows Server Failover Cluster for SQL availability group.",
  ).nullish(),
  "wsfcStaticIp": z.string().describe(
    "Domain credentials for setting up Windows Server Failover Cluster for SQL availability group.",
  ).nullish(),
  "autoPatchingSettings": AutoPatchingSettings.describe(
    "Auto patching settings for applying critical security updates to SQL virtual machine.",
  ).nullish(),
  "autoBackupSettings": AutoBackupSettings.describe(
    "Auto backup settings for SQL Server.",
  ).nullish(),
  "keyVaultCredentialSettings": KeyVaultCredentialSettings.describe(
    "Key vault credential settings.",
  ).nullish(),
  "serverConfigurationsManagementSettings":
    ServerConfigurationsManagementSettings.describe(
      "SQL Server configuration management settings.",
    ).nullish(),
  "storageConfigurationSettings": StorageConfigurationSettings.describe(
    "Storage Configuration Settings.",
  ).nullish(),
  "troubleshootingStatus": TroubleshootingStatus.describe(
    "Troubleshooting status",
  ).nullish(),
  "assessmentSettings": AssessmentSettings.describe(
    "SQL best practices Assessment Settings.",
  ).nullish(),
  "enableAutomaticUpgrade": z.boolean().describe(
    "Enable automatic upgrade of Sql IaaS extension Agent.",
  ).nullish(),
  "additionalVmPatch": z.string().describe(
    "Additional VM Patching solution enabled on the Virtual Machine",
  ).nullish(),
  "virtualMachineIdentitySettings": VirtualMachineIdentity.describe(
    "Virtual Machine Identity details used for Sql IaaS extension configurations.",
  ).nullish(),
  "osType": z.string().describe(
    "Operating System of the current SQL Virtual Machine.",
  ).nullish(),
});

const ResourceIdentity = z.looseObject({
  "principalId": z.string().describe("The Azure Active Directory principal id.")
    .nullish(),
  "type": z.string().describe(
    "The identity type. Set this to 'SystemAssigned' in order to automatically create and assign an Azure Active Directory principal for the resource.",
  ).nullish(),
  "tenantId": z.string().describe("The Azure Active Directory tenant id.")
    .nullish(),
});

const SqlVirtualMachine = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the SQL virtual machine.").nullish(),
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
  "properties": SqlVirtualMachineProperties.describe("Resource properties.")
    .nullish(),
  "identity": ResourceIdentity.describe(
    "DO NOT USE. This value will be deprecated. Azure Active Directory identity of the server.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SqlVirtualMachinePropertiesCreate.nullish(),
  "identity": ResourceIdentityCreate.nullish(),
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
  "name": z.string().describe(
    "Name of the sql-virtual-machine (path parameter sqlVirtualMachineName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SqlVirtualMachinePropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
  "identity": ResourceIdentityInput.describe(
    "DO NOT USE. This value will be deprecated. Azure Active Directory identity of the server. Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.SqlVirtualMachine/sqlVirtualMachines. Registered at `@swamp/azure/sqlvirtualmachine/sql-virtual-machine`. */
export const model = {
  type: "@swamp/azure/sqlvirtualmachine/sql-virtual-machine",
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
        "Microsoft.SqlVirtualMachine/sqlVirtualMachines as last read from Azure",
      schema: SqlVirtualMachine,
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
      description: "A sql-virtual-machine found by list, named from its ARM ID",
      schema: SqlVirtualMachine,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the sql-virtual-machine, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a SQL virtual machine.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the sql-virtual-machine is gone.",
      arguments: z.object({
        "$expand": z.string().describe(
          "The child resources to include in the response.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates SQL virtual machine tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a SQL virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List sql-virtual-machine resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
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
    "startAssessment": {
      description:
        "Starts SQL best practices Assessment on SQL virtual machine.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startAssessment"],
          "startAssessment",
          args,
          true,
        ),
    },
    "fetchDCAssessment": {
      description:
        "Starts SQL best practices Assessment with Disk Config rules on SQL virtual machine",
      arguments: z.object({
        "runDiskConfigRules": z.boolean().describe(
          "Boolean to run disk config Assessment. Use false to fetch past Assessment.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["fetchDCAssessment"],
          "fetchDCAssessment",
          args,
          true,
        ),
    },
    "redeploy": {
      description: "Uninstalls and reinstalls the SQL IaaS Extension.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["redeploy"], "redeploy", args, true),
    },
    "troubleshoot": {
      description: "Starts SQL virtual machine troubleshooting.",
      arguments: z.object({
        "startTimeUtc": z.string().describe("Start time in UTC timezone.")
          .nullish(),
        "endTimeUtc": z.string().describe("End time in UTC timezone.")
          .nullish(),
        "troubleshootingScenario": z.string().describe(
          "SQL VM troubleshooting scenario. Known values: UnhealthyReplica.",
        ).nullish(),
        "propertiesArg": TroubleshootingAdditionalPropertiesInput.describe(
          "Troubleshooting properties",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["troubleshoot"],
          "troubleshoot",
          args,
          true,
        ),
    },
  },
};
