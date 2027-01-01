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

// Auto-generated extension model for @swamp/azure/automation/automation-account-software-update-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automation/automationAccounts/softwareUpdateConfigurations.
 *
 * Software update configuration properties.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurations/{softwareUpdateConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurations/{softwareUpdateConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurations/{softwareUpdateConfigurationName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
    "headers": [
      {
        "arg": "clientRequestId",
        "wire": "clientRequestId",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automation",
    "resourceType": "automationAccounts/softwareUpdateConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automation/automationAccounts/{automationAccountName}/softwareUpdateConfigurations/{softwareUpdateConfigurationName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "automationAccountName": "automationAccountName",
      "softwareUpdateConfigurationName": "name",
    },
    "knownApiVersions": [
      "2024-10-23",
      "2023-05-15-preview",
      "2019-06-01",
      "2017-05-15-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-10-23",
        null,
      ],
      [
        "properties",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.operatingSystem",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.windows",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.windows.includedUpdateClassifications",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.windows.excludedKbNumbers",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.windows.includedKbNumbers",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.windows.rebootSetting",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.linux",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.linux.includedPackageClassifications",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.linux.excludedPackageNameMasks",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.linux.includedPackageNameMasks",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.linux.rebootSetting",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.duration",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.azureVirtualMachines",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.nonAzureComputerNames",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.targets",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.targets.azureQueries",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.targets.azureQueries[].scope",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.targets.azureQueries[].locations",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.targets.azureQueries[].tagSettings",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.targets.azureQueries[].tagSettings.tags",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.targets.azureQueries[].tagSettings.filterOperator",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.targets.nonAzureQueries",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.targets.nonAzureQueries[].functionAlias",
        "2019-06-01",
        null,
      ],
      [
        "properties.updateConfiguration.targets.nonAzureQueries[].workspaceId",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.startTime",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.expiryTime",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.expiryTimeOffsetMinutes",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.isEnabled",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.nextRun",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.nextRunOffsetMinutes",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.interval",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.frequency",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.timeZone",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.advancedSchedule",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.advancedSchedule.weekDays",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.advancedSchedule.monthDays",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.advancedSchedule.monthlyOccurrences",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.advancedSchedule.monthlyOccurrences[].occurrence",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.advancedSchedule.monthlyOccurrences[].day",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.creationTime",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.lastModifiedTime",
        "2019-06-01",
        null,
      ],
      [
        "properties.scheduleInfo.description",
        "2019-06-01",
        null,
      ],
      [
        "properties.error",
        "2019-06-01",
        null,
      ],
      [
        "properties.error.code",
        "2019-06-01",
        null,
      ],
      [
        "properties.error.message",
        "2019-06-01",
        null,
      ],
      [
        "properties.tasks",
        "2019-06-01",
        null,
      ],
      [
        "properties.tasks.preTask",
        "2019-06-01",
        null,
      ],
      [
        "properties.tasks.preTask.parameters",
        "2019-06-01",
        null,
      ],
      [
        "properties.tasks.preTask.source",
        "2019-06-01",
        null,
      ],
      [
        "properties.tasks.postTask",
        "2019-06-01",
        null,
      ],
      [
        "properties.tasks.postTask.parameters",
        "2019-06-01",
        null,
      ],
      [
        "properties.tasks.postTask.source",
        "2019-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WindowsPropertiesInput = z.object({
  "includedUpdateClassifications": z.string().describe(
    "Update classification included in the software update configuration. A comma separated string with required values Known values: Unclassified, Critical, Security, UpdateRollup, FeaturePack, ServicePack, Definition, Tools, Updates.",
  ).nullish(),
  "excludedKbNumbers": z.array(z.string()).describe(
    "KB numbers excluded from the software update configuration.",
  ).nullish(),
  "includedKbNumbers": z.array(z.string()).describe(
    "KB numbers included from the software update configuration.",
  ).nullish(),
  "rebootSetting": z.string().describe(
    "Reboot setting for the software update configuration.",
  ).nullish(),
});

const LinuxPropertiesInput = z.object({
  "includedPackageClassifications": z.string().describe(
    "Update classifications included in the software update configuration. Known values: Unclassified, Critical, Security, Other.",
  ).nullish(),
  "excludedPackageNameMasks": z.array(z.string()).describe(
    "packages excluded from the software update configuration.",
  ).nullish(),
  "includedPackageNameMasks": z.array(z.string()).describe(
    "packages included from the software update configuration.",
  ).nullish(),
  "rebootSetting": z.string().describe(
    "Reboot setting for the software update configuration.",
  ).nullish(),
});

const TagSettingsPropertiesInput = z.object({
  "tags": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "Dictionary of tags with its list of values.",
  ).nullish(),
  "filterOperator": z.enum(["All", "Any"]).describe(
    "Filter VMs by Any or All specified tags.",
  ).nullish(),
});

const AzureQueryPropertiesInput = z.object({
  "scope": z.array(z.string()).describe(
    "List of Subscription or Resource Group ARM Ids.",
  ).nullish(),
  "locations": z.array(z.string()).describe(
    "List of locations to scope the query to.",
  ).nullish(),
  "tagSettings": TagSettingsPropertiesInput.describe("Tag settings for the VM.")
    .nullish(),
});

const NonAzureQueryPropertiesInput = z.object({
  "functionAlias": z.string().describe("Log Analytics Saved Search name.")
    .nullish(),
  "workspaceId": z.string().describe(
    "Workspace Id for Log Analytics in which the saved Search is resided.",
  ).nullish(),
});

const TargetPropertiesInput = z.object({
  "azureQueries": z.array(AzureQueryPropertiesInput).describe(
    "List of Azure queries in the software update configuration.",
  ).nullish(),
  "nonAzureQueries": z.array(NonAzureQueryPropertiesInput).describe(
    "List of non Azure queries in the software update configuration.",
  ).nullish(),
});

const UpdateConfigurationInput = z.object({
  "operatingSystem": z.enum(["Windows", "Linux"]).describe(
    "operating system of target machines",
  ),
  "windows": WindowsPropertiesInput.describe(
    "Windows specific update configuration.",
  ).nullish(),
  "linux": LinuxPropertiesInput.describe("Linux specific update configuration.")
    .nullish(),
  "duration": z.string().describe(
    "Maximum time allowed for the software update configuration run. Duration needs to be specified using the format PT[n]H[n]M[n]S as per ISO8601",
  ).nullish(),
  "azureVirtualMachines": z.array(z.string()).describe(
    "List of azure resource Ids for azure virtual machines targeted by the software update configuration.",
  ).nullish(),
  "nonAzureComputerNames": z.array(z.string()).describe(
    "List of names of non-azure machines targeted by the software update configuration.",
  ).nullish(),
  "targets": TargetPropertiesInput.describe(
    "Group targets for the software update configuration.",
  ).nullish(),
});

const AdvancedScheduleMonthlyOccurrenceInput = z.object({
  "occurrence": z.number().int().describe(
    "Occurrence of the week within the month. Must be between 1 and 5",
  ).nullish(),
  "day": z.string().describe(
    "Day of the occurrence. Must be one of monday, tuesday, wednesday, thursday, friday, saturday, sunday. Known values: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.",
  ).nullish(),
});

const AdvancedScheduleInput = z.object({
  "weekDays": z.array(z.string()).describe(
    "Days of the week that the job should execute on.",
  ).nullish(),
  "monthDays": z.array(z.number().int()).describe(
    "Days of the month that the job should execute on. Must be between 1 and 31.",
  ).nullish(),
  "monthlyOccurrences": z.array(AdvancedScheduleMonthlyOccurrenceInput)
    .describe("Occurrences of days within a month.").nullish(),
});

const SUCSchedulePropertiesInput = z.object({
  "startTime": z.string().describe(
    "Gets or sets the start time of the schedule.",
  ).nullish(),
  "expiryTime": z.string().nullable().describe(
    "Gets or sets the end time of the schedule.",
  ).nullish(),
  "expiryTimeOffsetMinutes": z.number().describe(
    "Gets or sets the expiry time's offset in minutes.",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether this schedule is enabled.",
  ).nullish(),
  "nextRun": z.string().nullable().describe(
    "Gets or sets the next run time of the schedule.",
  ).nullish(),
  "nextRunOffsetMinutes": z.number().describe(
    "Gets or sets the next run time's offset in minutes.",
  ).nullish(),
  "interval": z.number().int().describe(
    "Gets or sets the interval of the schedule.",
  ).nullish(),
  "frequency": z.string().describe(
    "Gets or sets the frequency of the schedule. Known values: OneTime, Day, Hour, Week, Month, Minute.",
  ).nullish(),
  "timeZone": z.string().describe("Gets or sets the time zone of the schedule.")
    .nullish(),
  "advancedSchedule": AdvancedScheduleInput.describe(
    "Gets or sets the advanced schedule.",
  ).nullish(),
  "creationTime": z.string().describe("Gets or sets the creation time.")
    .nullish(),
  "lastModifiedTime": z.string().describe(
    "Gets or sets the last modified time.",
  ).nullish(),
  "description": z.string().describe("Gets or sets the description.").nullish(),
});

const AutomationErrorResponseInput = z.object({
  "code": z.string().describe("Error code").nullish(),
  "message": z.string().describe(
    "Error message indicating why the operation failed.",
  ).nullish(),
});

const TaskPropertiesInput = z.object({
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the parameters of the task.",
  ).nullish(),
  "source": z.string().describe("Gets or sets the name of the runbook.")
    .nullish(),
});

const SoftwareUpdateConfigurationTasksInput = z.object({
  "preTask": TaskPropertiesInput.describe("Pre task properties.").nullish(),
  "postTask": TaskPropertiesInput.describe("Post task properties.").nullish(),
});

const SoftwareUpdateConfigurationPropertiesInput = z.object({
  "updateConfiguration": UpdateConfigurationInput.describe(
    "update specific properties for the Software update configuration",
  ),
  "scheduleInfo": SUCSchedulePropertiesInput.describe(
    "Schedule information for the Software update configuration",
  ),
  "error": AutomationErrorResponseInput.describe(
    "Details of provisioning error",
  ).nullish(),
  "tasks": SoftwareUpdateConfigurationTasksInput.describe(
    "Tasks information for the Software update configuration.",
  ).nullish(),
});

const WindowsPropertiesCreate: z.ZodType = z.object({
  "includedUpdateClassifications": z.string().nullish(),
  "excludedKbNumbers": z.array(z.string()).nullish(),
  "includedKbNumbers": z.array(z.string()).nullish(),
  "rebootSetting": z.string().nullish(),
});

const LinuxPropertiesCreate: z.ZodType = z.object({
  "includedPackageClassifications": z.string().nullish(),
  "excludedPackageNameMasks": z.array(z.string()).nullish(),
  "includedPackageNameMasks": z.array(z.string()).nullish(),
  "rebootSetting": z.string().nullish(),
});

const TagSettingsPropertiesCreate: z.ZodType = z.object({
  "tags": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
  "filterOperator": z.string().nullish(),
});

const AzureQueryPropertiesCreate: z.ZodType = z.object({
  "scope": z.array(z.string()).nullish(),
  "locations": z.array(z.string()).nullish(),
  "tagSettings": TagSettingsPropertiesCreate.nullish(),
});

const NonAzureQueryPropertiesCreate: z.ZodType = z.object({
  "functionAlias": z.string().nullish(),
  "workspaceId": z.string().nullish(),
});

const TargetPropertiesCreate: z.ZodType = z.object({
  "azureQueries": z.array(AzureQueryPropertiesCreate).nullish(),
  "nonAzureQueries": z.array(NonAzureQueryPropertiesCreate).nullish(),
});

const UpdateConfigurationCreate: z.ZodType = z.object({
  "operatingSystem": z.string().nullish(),
  "windows": WindowsPropertiesCreate.nullish(),
  "linux": LinuxPropertiesCreate.nullish(),
  "duration": z.string().nullish(),
  "azureVirtualMachines": z.array(z.string()).nullish(),
  "nonAzureComputerNames": z.array(z.string()).nullish(),
  "targets": TargetPropertiesCreate.nullish(),
});

const AdvancedScheduleMonthlyOccurrenceCreate: z.ZodType = z.object({
  "occurrence": z.number().int().nullish(),
  "day": z.string().nullish(),
});

const AdvancedScheduleCreate: z.ZodType = z.object({
  "weekDays": z.array(z.string()).nullish(),
  "monthDays": z.array(z.number().int()).nullish(),
  "monthlyOccurrences": z.array(AdvancedScheduleMonthlyOccurrenceCreate)
    .nullish(),
});

const SUCSchedulePropertiesCreate: z.ZodType = z.object({
  "startTime": z.string().nullish(),
  "expiryTime": z.string().nullable().nullish(),
  "expiryTimeOffsetMinutes": z.number().nullish(),
  "isEnabled": z.boolean().nullish(),
  "nextRun": z.string().nullable().nullish(),
  "nextRunOffsetMinutes": z.number().nullish(),
  "interval": z.number().int().nullish(),
  "frequency": z.string().nullish(),
  "timeZone": z.string().nullish(),
  "advancedSchedule": AdvancedScheduleCreate.nullish(),
  "creationTime": z.string().nullish(),
  "lastModifiedTime": z.string().nullish(),
  "description": z.string().nullish(),
});

const AutomationErrorResponseCreate: z.ZodType = z.object({
  "code": z.string().nullish(),
  "message": z.string().nullish(),
});

const TaskPropertiesCreate: z.ZodType = z.object({
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "source": z.string().nullish(),
});

const SoftwareUpdateConfigurationTasksCreate: z.ZodType = z.object({
  "preTask": TaskPropertiesCreate.nullish(),
  "postTask": TaskPropertiesCreate.nullish(),
});

const SoftwareUpdateConfigurationPropertiesCreate: z.ZodType = z.object({
  "updateConfiguration": UpdateConfigurationCreate.nullish(),
  "scheduleInfo": SUCSchedulePropertiesCreate.nullish(),
  "error": AutomationErrorResponseCreate.nullish(),
  "tasks": SoftwareUpdateConfigurationTasksCreate.nullish(),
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

const WindowsProperties = z.looseObject({
  "includedUpdateClassifications": z.string().describe(
    "Update classification included in the software update configuration. A comma separated string with required values",
  ).nullish(),
  "excludedKbNumbers": z.array(z.string()).describe(
    "KB numbers excluded from the software update configuration.",
  ).nullish(),
  "includedKbNumbers": z.array(z.string()).describe(
    "KB numbers included from the software update configuration.",
  ).nullish(),
  "rebootSetting": z.string().describe(
    "Reboot setting for the software update configuration.",
  ).nullish(),
});

const LinuxProperties = z.looseObject({
  "includedPackageClassifications": z.string().describe(
    "Update classifications included in the software update configuration.",
  ).nullish(),
  "excludedPackageNameMasks": z.array(z.string()).describe(
    "packages excluded from the software update configuration.",
  ).nullish(),
  "includedPackageNameMasks": z.array(z.string()).describe(
    "packages included from the software update configuration.",
  ).nullish(),
  "rebootSetting": z.string().describe(
    "Reboot setting for the software update configuration.",
  ).nullish(),
});

const TagSettingsProperties = z.looseObject({
  "tags": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "Dictionary of tags with its list of values.",
  ).nullish(),
  "filterOperator": z.string().describe(
    "Filter VMs by Any or All specified tags.",
  ).nullish(),
});

const AzureQueryProperties = z.looseObject({
  "scope": z.array(z.string()).describe(
    "List of Subscription or Resource Group ARM Ids.",
  ).nullish(),
  "locations": z.array(z.string()).describe(
    "List of locations to scope the query to.",
  ).nullish(),
  "tagSettings": TagSettingsProperties.describe("Tag settings for the VM.")
    .nullish(),
});

const NonAzureQueryProperties = z.looseObject({
  "functionAlias": z.string().describe("Log Analytics Saved Search name.")
    .nullish(),
  "workspaceId": z.string().describe(
    "Workspace Id for Log Analytics in which the saved Search is resided.",
  ).nullish(),
});

const TargetProperties = z.looseObject({
  "azureQueries": z.array(AzureQueryProperties).describe(
    "List of Azure queries in the software update configuration.",
  ).nullish(),
  "nonAzureQueries": z.array(NonAzureQueryProperties).describe(
    "List of non Azure queries in the software update configuration.",
  ).nullish(),
});

const UpdateConfiguration = z.looseObject({
  "operatingSystem": z.string().describe("operating system of target machines")
    .nullish(),
  "windows": WindowsProperties.describe(
    "Windows specific update configuration.",
  ).nullish(),
  "linux": LinuxProperties.describe("Linux specific update configuration.")
    .nullish(),
  "duration": z.string().describe(
    "Maximum time allowed for the software update configuration run. Duration needs to be specified using the format PT[n]H[n]M[n]S as per ISO8601",
  ).nullish(),
  "azureVirtualMachines": z.array(z.string()).describe(
    "List of azure resource Ids for azure virtual machines targeted by the software update configuration.",
  ).nullish(),
  "nonAzureComputerNames": z.array(z.string()).describe(
    "List of names of non-azure machines targeted by the software update configuration.",
  ).nullish(),
  "targets": TargetProperties.describe(
    "Group targets for the software update configuration.",
  ).nullish(),
});

const AdvancedScheduleMonthlyOccurrence = z.looseObject({
  "occurrence": z.number().int().describe(
    "Occurrence of the week within the month. Must be between 1 and 5",
  ).nullish(),
  "day": z.string().describe(
    "Day of the occurrence. Must be one of monday, tuesday, wednesday, thursday, friday, saturday, sunday.",
  ).nullish(),
});

const AdvancedSchedule = z.looseObject({
  "weekDays": z.array(z.string()).describe(
    "Days of the week that the job should execute on.",
  ).nullish(),
  "monthDays": z.array(z.number().int()).describe(
    "Days of the month that the job should execute on. Must be between 1 and 31.",
  ).nullish(),
  "monthlyOccurrences": z.array(AdvancedScheduleMonthlyOccurrence).describe(
    "Occurrences of days within a month.",
  ).nullish(),
});

const SUCScheduleProperties = z.looseObject({
  "startTime": z.string().describe(
    "Gets or sets the start time of the schedule.",
  ).nullish(),
  "startTimeOffsetMinutes": z.number().describe(
    "Gets the start time's offset in minutes.",
  ).nullish(),
  "expiryTime": z.string().nullable().describe(
    "Gets or sets the end time of the schedule.",
  ).nullish(),
  "expiryTimeOffsetMinutes": z.number().describe(
    "Gets or sets the expiry time's offset in minutes.",
  ).nullish(),
  "isEnabled": z.boolean().describe(
    "Gets or sets a value indicating whether this schedule is enabled.",
  ).nullish(),
  "nextRun": z.string().nullable().describe(
    "Gets or sets the next run time of the schedule.",
  ).nullish(),
  "nextRunOffsetMinutes": z.number().describe(
    "Gets or sets the next run time's offset in minutes.",
  ).nullish(),
  "interval": z.number().int().describe(
    "Gets or sets the interval of the schedule.",
  ).nullish(),
  "frequency": z.string().describe(
    "Gets or sets the frequency of the schedule.",
  ).nullish(),
  "timeZone": z.string().describe("Gets or sets the time zone of the schedule.")
    .nullish(),
  "advancedSchedule": AdvancedSchedule.describe(
    "Gets or sets the advanced schedule.",
  ).nullish(),
  "creationTime": z.string().describe("Gets or sets the creation time.")
    .nullish(),
  "lastModifiedTime": z.string().describe(
    "Gets or sets the last modified time.",
  ).nullish(),
  "description": z.string().describe("Gets or sets the description.").nullish(),
});

const AutomationErrorResponse = z.looseObject({
  "code": z.string().describe("Error code").nullish(),
  "message": z.string().describe(
    "Error message indicating why the operation failed.",
  ).nullish(),
});

const TaskProperties = z.looseObject({
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets the parameters of the task.",
  ).nullish(),
  "source": z.string().describe("Gets or sets the name of the runbook.")
    .nullish(),
});

const SoftwareUpdateConfigurationTasks = z.looseObject({
  "preTask": TaskProperties.describe("Pre task properties.").nullish(),
  "postTask": TaskProperties.describe("Post task properties.").nullish(),
});

const SoftwareUpdateConfigurationProperties = z.looseObject({
  "updateConfiguration": UpdateConfiguration.describe(
    "update specific properties for the Software update configuration",
  ).nullish(),
  "scheduleInfo": SUCScheduleProperties.describe(
    "Schedule information for the Software update configuration",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state for the software update configuration, which only appears in the response.",
  ).nullish(),
  "error": AutomationErrorResponse.describe("Details of provisioning error")
    .nullish(),
  "creationTime": z.string().describe(
    "Creation time of the resource, which only appears in the response.",
  ).nullish(),
  "createdBy": z.string().describe(
    "CreatedBy property, which only appears in the response.",
  ).nullish(),
  "lastModifiedTime": z.string().describe(
    "Last time resource was modified, which only appears in the response.",
  ).nullish(),
  "lastModifiedBy": z.string().describe(
    "LastModifiedBy property, which only appears in the response.",
  ).nullish(),
  "tasks": SoftwareUpdateConfigurationTasks.describe(
    "Tasks information for the Software update configuration.",
  ).nullish(),
});

const SoftwareUpdateConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the software update configuration to be created.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": SoftwareUpdateConfigurationProperties.describe(
    "Software update configuration properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": SoftwareUpdateConfigurationPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "automationAccountName": z.string().describe(
    "Path parameter automationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the automation-account-software-update-configuration (path parameter softwareUpdateConfigurationName).",
  ).optional(),
  "properties": SoftwareUpdateConfigurationPropertiesInput.describe(
    "Software update configuration properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Automation/automationAccounts/softwareUpdateConfigurations. Registered at `@swamp/azure/automation/automation-account-software-update-configuration`. */
export const model = {
  type:
    "@swamp/azure/automation/automation-account-software-update-configuration",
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
        "Microsoft.Automation/automationAccounts/softwareUpdateConfigurations as last read from Azure",
      schema: SoftwareUpdateConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the automation-account-software-update-configuration, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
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
      description: "Get a single software update configuration by name.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the automation-account-software-update-configuration is gone.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "delete a specific software update configuration.",
      arguments: z.object({
        "clientRequestId": z.string().describe(
          "Identifies this specific client request.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
  },
};
