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

// Auto-generated extension model for @swamp/azure/automanage/configuration-profile-preference
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Automanage/configurationProfilePreferences.
 *
 * Get information about a configuration profile preference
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automanage/configurationProfilePreferences/{configurationProfilePreferenceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-06-30-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automanage/configurationProfilePreferences/{configurationProfilePreferenceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-06-30-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automanage/configurationProfilePreferences/{configurationProfilePreferenceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-06-30-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automanage/configurationProfilePreferences/{configurationProfilePreferenceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2020-06-30-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automanage/configurationProfilePreferences",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-06-30-preview",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Automanage/configurationProfilePreferences",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-06-30-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Automanage",
    "resourceType": "configurationProfilePreferences",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Automanage/configurationProfilePreferences/{configurationProfilePreferenceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "configurationProfilePreferenceName": "name",
    },
    "knownApiVersions": [
      "2020-06-30-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConfigurationProfilePreferenceVmBackupInput = z.object({
  "timeZone": z.string().describe(
    "TimeZone optional input as string. For example: Pacific Standard Time",
  ).nullish(),
  "instantRpRetentionRangeInDays": z.number().int().describe(
    "Instant RP retention policy range in days",
  ).nullish(),
  "retentionPolicy": z.string().describe(
    "Retention policy with the details on backup copy retention ranges.",
  ).nullish(),
  "schedulePolicy": z.string().describe(
    "Backup schedule specified as part of backup policy.",
  ).nullish(),
});

const ConfigurationProfilePreferenceAntiMalwareInput = z.object({
  "enableRealTimeProtection": z.string().describe(
    "Enables or disables Real Time Protection Known values: True, False.",
  ).nullish(),
  "exclusions": z.unknown().describe(
    "Extensions, Paths and Processes that must be excluded from scan",
  ).nullish(),
  "runScheduledScan": z.string().describe(
    "Enables or disables a periodic scan for antimalware Known values: True, False.",
  ).nullish(),
  "scanType": z.string().describe(
    "Type of scheduled scan Known values: Quick, Full.",
  ).nullish(),
  "scanDay": z.string().describe("Schedule scan settings day").nullish(),
  "scanTimeInMinutes": z.string().describe("Schedule scan settings time")
    .nullish(),
});

const ConfigurationProfilePreferencePropertiesInput = z.object({
  "vmBackup": ConfigurationProfilePreferenceVmBackupInput.describe(
    "The custom preferences for Azure VM Backup.",
  ).nullish(),
  "antiMalware": ConfigurationProfilePreferenceAntiMalwareInput.describe(
    "The custom preferences for Azure Antimalware.",
  ).nullish(),
});

const ConfigurationProfilePreferenceVmBackupCreate: z.ZodType = z.object({
  "timeZone": z.string().nullish(),
  "instantRpRetentionRangeInDays": z.number().int().nullish(),
  "retentionPolicy": z.string().nullish(),
  "schedulePolicy": z.string().nullish(),
});

const ConfigurationProfilePreferenceAntiMalwareCreate: z.ZodType = z.object({
  "enableRealTimeProtection": z.string().nullish(),
  "exclusions": z.unknown().nullish(),
  "runScheduledScan": z.string().nullish(),
  "scanType": z.string().nullish(),
  "scanDay": z.string().nullish(),
  "scanTimeInMinutes": z.string().nullish(),
});

const ConfigurationProfilePreferencePropertiesCreate: z.ZodType = z.object({
  "vmBackup": ConfigurationProfilePreferenceVmBackupCreate.nullish(),
  "antiMalware": ConfigurationProfilePreferenceAntiMalwareCreate.nullish(),
});

const ConfigurationProfilePreferenceVmBackupUpdate: z.ZodType = z.object({
  "timeZone": z.string().nullish(),
  "instantRpRetentionRangeInDays": z.number().int().nullish(),
  "retentionPolicy": z.string().nullish(),
  "schedulePolicy": z.string().nullish(),
});

const ConfigurationProfilePreferenceAntiMalwareUpdate: z.ZodType = z.object({
  "enableRealTimeProtection": z.string().nullish(),
  "exclusions": z.unknown().nullish(),
  "runScheduledScan": z.string().nullish(),
  "scanType": z.string().nullish(),
  "scanDay": z.string().nullish(),
  "scanTimeInMinutes": z.string().nullish(),
});

const ConfigurationProfilePreferencePropertiesUpdate: z.ZodType = z.object({
  "vmBackup": ConfigurationProfilePreferenceVmBackupUpdate.nullish(),
  "antiMalware": ConfigurationProfilePreferenceAntiMalwareUpdate.nullish(),
});

const ConfigurationProfilePreferenceVmBackup = z.looseObject({
  "timeZone": z.string().describe(
    "TimeZone optional input as string. For example: Pacific Standard Time",
  ).nullish(),
  "instantRpRetentionRangeInDays": z.number().int().describe(
    "Instant RP retention policy range in days",
  ).nullish(),
  "retentionPolicy": z.string().describe(
    "Retention policy with the details on backup copy retention ranges.",
  ).nullish(),
  "schedulePolicy": z.string().describe(
    "Backup schedule specified as part of backup policy.",
  ).nullish(),
});

const ConfigurationProfilePreferenceAntiMalware = z.looseObject({
  "enableRealTimeProtection": z.string().describe(
    "Enables or disables Real Time Protection",
  ).nullish(),
  "exclusions": z.unknown().describe(
    "Extensions, Paths and Processes that must be excluded from scan",
  ).nullish(),
  "runScheduledScan": z.string().describe(
    "Enables or disables a periodic scan for antimalware",
  ).nullish(),
  "scanType": z.string().describe("Type of scheduled scan").nullish(),
  "scanDay": z.string().describe("Schedule scan settings day").nullish(),
  "scanTimeInMinutes": z.string().describe("Schedule scan settings time")
    .nullish(),
});

const ConfigurationProfilePreferenceProperties = z.looseObject({
  "vmBackup": ConfigurationProfilePreferenceVmBackup.describe(
    "The custom preferences for Azure VM Backup.",
  ).nullish(),
  "antiMalware": ConfigurationProfilePreferenceAntiMalware.describe(
    "The custom preferences for Azure Antimalware.",
  ).nullish(),
});

const ConfigurationProfilePreference = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": ConfigurationProfilePreferenceProperties.describe(
    "Properties of the configuration profile preference.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ConfigurationProfilePreferencePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ConfigurationProfilePreferencePropertiesUpdate.nullish(),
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
    "Name of the configuration-profile-preference (path parameter configurationProfilePreferenceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ConfigurationProfilePreferencePropertiesInput.describe(
    "Properties of the configuration profile preference.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Automanage/configurationProfilePreferences. Registered at `@swamp/azure/automanage/configuration-profile-preference`. */
export const model = {
  type: "@swamp/azure/automanage/configuration-profile-preference",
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
        "Microsoft.Automanage/configurationProfilePreferences as last read from Azure",
      schema: ConfigurationProfilePreference,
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
        "A configuration-profile-preference found by list, named from its ARM ID",
      schema: ConfigurationProfilePreference,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the configuration-profile-preference, or converge it to the definition (PUT is idempotent).",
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
      description: "Get information about a configuration profile preference",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the configuration-profile-preference is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a configuration profile preference",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a configuration profile preference",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List configuration-profile-preference resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
