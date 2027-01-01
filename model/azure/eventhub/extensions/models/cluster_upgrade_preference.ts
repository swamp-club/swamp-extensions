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

// Auto-generated extension model for @swamp/azure/eventhub/cluster-upgrade-preference
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventHub/clusters/upgradePreferences.
 *
 * Upgrade preferences for an Event Hubs Dedicated cluster.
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
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}/upgradePreferences/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}/upgradePreferences/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
  "upgradeNow": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}/upgradePreferences/default/upgradeNow",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventHub",
    "resourceType": "clusters/upgradePreferences",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventHub/clusters/{clusterName}/upgradePreferences/default",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "clusterName": "clusterName",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const MaintenanceWindowInput = z.object({
  "dayOfWeek": z.enum([
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ]).describe(
    "The UTC day of the week on which the maintenance window starts.",
  ),
  "startTimeOfDay": z.string().describe(
    "The UTC time of day at which the maintenance window starts, represented as an ISO 8601 duration since midnight.",
  ),
  "durationMinutes": z.number().int().describe(
    "The maintenance window duration in minutes. The value must be between 480 and 1440 in 60-minute increments.",
  ),
});

const ExceptionWindowInput = z.object({
  "date": z.string().describe("The UTC date on which the exception starts."),
  "action": z.enum(["Block", "Allow"]).describe(
    "Whether the exception blocks or allows upgrades.",
  ),
  "startTimeOfDay": z.string().describe(
    "The UTC time of day at which the exception starts, represented as an ISO 8601 duration since midnight.",
  ),
  "durationMinutes": z.number().int().describe(
    "The exception duration in minutes. Allow exceptions must be between 480 and 1440 minutes in 60-minute increments. Block exceptions must be 1440 minutes.",
  ),
});

const UpgradePreferencesPropertiesInput = z.object({
  "maintenanceWindows": z.array(MaintenanceWindowInput).describe(
    "Recurring weekly maintenance windows in UTC. At least one window must be supplied when preferences are created or updated. A maximum of two windows can be configured, and their combined duration must be at least 16 hours per week.",
  ).nullish(),
  "exceptionWindows": z.array(ExceptionWindowInput).describe(
    "Date-specific exceptions to the recurring maintenance windows.",
  ).nullish(),
});

const MaintenanceWindowCreate: z.ZodType = z.object({
  "dayOfWeek": z.string().nullish(),
  "startTimeOfDay": z.string().nullish(),
  "durationMinutes": z.number().int().nullish(),
});

const ExceptionWindowCreate: z.ZodType = z.object({
  "date": z.string().nullish(),
  "action": z.string().nullish(),
  "startTimeOfDay": z.string().nullish(),
  "durationMinutes": z.number().int().nullish(),
});

const UpgradePreferencesPropertiesCreate: z.ZodType = z.object({
  "maintenanceWindows": z.array(MaintenanceWindowCreate).nullish(),
  "exceptionWindows": z.array(ExceptionWindowCreate).nullish(),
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

const MaintenanceWindow = z.looseObject({
  "dayOfWeek": z.string().describe(
    "The UTC day of the week on which the maintenance window starts.",
  ).nullish(),
  "startTimeOfDay": z.string().describe(
    "The UTC time of day at which the maintenance window starts, represented as an ISO 8601 duration since midnight.",
  ).nullish(),
  "durationMinutes": z.number().int().describe(
    "The maintenance window duration in minutes. The value must be between 480 and 1440 in 60-minute increments.",
  ).nullish(),
});

const ExceptionWindow = z.looseObject({
  "date": z.string().describe("The UTC date on which the exception starts.")
    .nullish(),
  "action": z.string().describe(
    "Whether the exception blocks or allows upgrades.",
  ).nullish(),
  "startTimeOfDay": z.string().describe(
    "The UTC time of day at which the exception starts, represented as an ISO 8601 duration since midnight.",
  ).nullish(),
  "durationMinutes": z.number().int().describe(
    "The exception duration in minutes. Allow exceptions must be between 480 and 1440 minutes in 60-minute increments. Block exceptions must be 1440 minutes.",
  ).nullish(),
});

const UpgradeStatus = z.looseObject({
  "pendingUpgrade": z.boolean().describe(
    "Whether at least one deferred upgrade is waiting for the cluster.",
  ).nullish(),
  "inProgress": z.boolean().describe(
    "Whether an upgrade-now override is currently active.",
  ).nullish(),
  "completesAt": z.string().describe(
    "The estimated UTC time when the current upgrade will complete.",
  ).nullish(),
});

const UpgradePreferencesProperties = z.looseObject({
  "maintenanceWindows": z.array(MaintenanceWindow).describe(
    "Recurring weekly maintenance windows in UTC. At least one window must be supplied when preferences are created or updated. A maximum of two windows can be configured, and their combined duration must be at least 16 hours per week.",
  ).nullish(),
  "exceptionWindows": z.array(ExceptionWindow).describe(
    "Date-specific exceptions to the recurring maintenance windows.",
  ).nullish(),
  "upgradeStatus": UpgradeStatus.describe("The current cluster upgrade status.")
    .nullish(),
});

const UpgradePreferences = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The upgrade preferences resource name.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": UpgradePreferencesProperties.describe(
    "Upgrade preference properties for the Event Hubs Dedicated cluster.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": UpgradePreferencesPropertiesCreate.nullish(),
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
  "clusterName": z.string().describe("Path parameter clusterName.").optional(),
  "properties": UpgradePreferencesPropertiesInput.describe(
    "Upgrade preference properties for the Event Hubs Dedicated cluster.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.EventHub/clusters/upgradePreferences. Registered at `@swamp/azure/eventhub/cluster-upgrade-preference`. */
export const model = {
  type: "@swamp/azure/eventhub/cluster-upgrade-preference",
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
        "Microsoft.EventHub/clusters/upgradePreferences as last read from Azure",
      schema: UpgradePreferences,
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
        "Create the cluster-upgrade-preference, or converge it to the definition (PUT is idempotent).",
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
        "Gets the upgrade preferences for an Event Hubs Dedicated cluster.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cluster-upgrade-preference is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    "upgradeNow": {
      description:
        "Starts an immediate eight-hour upgrade override when an upgrade is pending.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["upgradeNow"],
          "upgradeNow",
          args,
          true,
        ),
    },
  },
};
