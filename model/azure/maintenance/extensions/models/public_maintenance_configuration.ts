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

// Auto-generated extension model for @swamp/azure/maintenance/public-maintenance-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Maintenance/publicMaintenanceConfigurations.
 *
 * Maintenance configuration record type
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Maintenance/publicMaintenanceConfigurations/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
      "2020-07-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Maintenance/publicMaintenanceConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
      "2020-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Maintenance",
    "resourceType": "publicMaintenanceConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Maintenance/publicMaintenanceConfigurations/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2023-04-01",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
      "2020-07-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const MaintenanceWindow = z.looseObject({
  "startDateTime": z.string().describe(
    "Effective start date of the maintenance window in YYYY-MM-DD hh:mm format. The start date can be set to either the current date or future date. The window will be created in the time zone provided and adjusted to daylight savings according to that time zone.",
  ).nullish(),
  "expirationDateTime": z.string().describe(
    "Effective expiration date of the maintenance window in YYYY-MM-DD hh:mm format. The window will be created in the time zone provided and adjusted to daylight savings according to that time zone. Expiration date must be set to a future date. If not provided, it will be set to the maximum datetime 9999-12-31 23:59:59.",
  ).nullish(),
  "duration": z.string().describe(
    "Duration of the maintenance window in HH:mm format. If not provided, default value will be used based on maintenance scope provided. Example: 05:00.",
  ).nullish(),
  "timeZone": z.string().describe(
    "Name of the timezone. List of timezones can be obtained by executing [System.TimeZoneInfo]::GetSystemTimeZones() in PowerShell. Example: Pacific Standard Time, UTC, W. Europe Standard Time, Korea Standard Time, Cen. Australia Standard Time.",
  ).nullish(),
  "recurEvery": z.string().describe(
    "Rate at which a Maintenance window is expected to recur. The rate can be expressed as daily, weekly, or monthly schedules. Daily schedule are formatted as recurEvery: [Frequency as integer]['Day(s)']. If no frequency is provided, the default frequency is 1. Daily schedule examples are recurEvery: Day, recurEvery: 3Days.  Weekly schedule are formatted as recurEvery: [Frequency as integer]['Week(s)'] [Optional comma separated list of weekdays Monday-Sunday]. Weekly schedule examples are recurEvery: 3Weeks, recurEvery: Week Saturday,Sunday. Monthly schedules are formatted as [Frequency as integer]['Month(s)'] [Comma separated list of month days] or [Frequency as integer]['Month(s)'] [Week of Month (First, Second, Third, Fourth, Last)] [Weekday Monday-Sunday] [Optional Offset(No. of days)]. Offset value must be between -6 to 6 inclusive. Monthly schedule examples are recurEvery: Month, recurEvery: 2Months, recurEvery: Month day23,day24, recurEvery: Month Last Sunday, recurEvery: Month Fourth Monday, recurEvery: Month Last Sunday Offset-3, recurEvery: Month Third Sunday Offset6.",
  ).nullish(),
});

const InputWindowsParameters = z.looseObject({
  "kbNumbersToExclude": z.array(z.string()).describe(
    "Windows KBID to be excluded for patching.",
  ).nullish(),
  "kbNumbersToInclude": z.array(z.string()).describe(
    "Windows KBID to be included for patching.",
  ).nullish(),
  "classificationsToInclude": z.array(z.string()).describe(
    "Classification category of patches to be patched. Allowed values are 'Critical', 'Security', 'UpdateRollup', 'FeaturePack', 'ServicePack', 'Definition', 'Tools', and 'Updates'.",
  ).nullish(),
  "excludeKbsRequiringReboot": z.boolean().describe(
    "Exclude patches which need reboot",
  ).nullish(),
});

const InputLinuxParameters = z.looseObject({
  "packageNameMasksToExclude": z.array(z.string()).describe(
    "Package names to be excluded for patching.",
  ).nullish(),
  "packageNameMasksToInclude": z.array(z.string()).describe(
    "Package names to be included for patching.",
  ).nullish(),
  "classificationsToInclude": z.array(z.string()).describe(
    "Classification category of patches to be patched. Allowed values are 'Critical', 'Security', and 'Other'.",
  ).nullish(),
});

const InputPatchConfiguration = z.looseObject({
  "rebootSetting": z.string().describe(
    "Possible reboot preference as defined by the user based on which it would be decided to reboot the machine or not after the patch operation is completed.",
  ).nullish(),
  "windowsParameters": InputWindowsParameters.describe(
    "Input parameters specific to patching a Windows machine. For Linux machines, do not pass this property.",
  ).nullish(),
  "linuxParameters": InputLinuxParameters.describe(
    "Input parameters specific to patching Linux machine. For Windows machines, do not pass this property.",
  ).nullish(),
});

const MaintenanceConfigurationProperties = z.looseObject({
  "namespace": z.string().describe("Gets or sets namespace of the resource")
    .nullish(),
  "extensionProperties": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets extensionProperties of the maintenanceConfiguration",
  ).nullish(),
  "maintenanceScope": z.string().describe(
    "Gets or sets maintenanceScope of the configuration",
  ).nullish(),
  "maintenanceWindow": MaintenanceWindow.describe(
    "Definition of a MaintenanceWindow",
  ).nullish(),
  "visibility": z.string().describe(
    "Gets or sets the visibility of the configuration. The default value is 'Custom'",
  ).nullish(),
  "installPatches": InputPatchConfiguration.describe(
    "The input parameters to be passed to the patch run operation.",
  ).nullish(),
});

const MaintenanceConfiguration = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Maintenance Configuration Name").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": MaintenanceConfigurationProperties.describe(
    "Gets or sets properties of the resource",
  ).nullish(),
  "location": z.string().describe("Gets or sets location of the resource")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Gets or sets tags of the resource",
  ).nullish(),
});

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
  "name": z.string().describe(
    "Name of the public-maintenance-configuration (path parameter resourceName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Maintenance/publicMaintenanceConfigurations. Registered at `@swamp/azure/maintenance/public-maintenance-configuration`. */
export const model = {
  type: "@swamp/azure/maintenance/public-maintenance-configuration",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, name",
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
        "Microsoft.Maintenance/publicMaintenanceConfigurations as last read from Azure",
      schema: MaintenanceConfiguration,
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
        "A public-maintenance-configuration found by list, named from its ARM ID",
      schema: MaintenanceConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Get Public Maintenance Configuration record",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the public-maintenance-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List public-maintenance-configuration resources; each is stored as an item named from its ARM ID. Operations: list.",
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
