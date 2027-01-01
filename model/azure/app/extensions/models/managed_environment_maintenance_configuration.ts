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

// Auto-generated extension model for @swamp/azure/app/managed-environment-maintenance-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/managedEnvironments/maintenanceConfigurations.
 *
 * Information about the Maintenance Configuration resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/maintenanceConfigurations/{configName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/maintenanceConfigurations/{configName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/maintenanceConfigurations/{configName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/maintenanceConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "managedEnvironments/maintenanceConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/maintenanceConfigurations/{configName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
      "configName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-03-02-preview",
      "2026-01-01",
      "2025-10-02-preview",
      "2025-07-01",
      "2025-02-02-preview",
      "2024-10-02-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2025-07-01",
        null,
      ],
      [
        "properties.scheduledEntries",
        "2025-07-01",
        null,
      ],
      [
        "properties.scheduledEntries[].weekDay",
        "2025-07-01",
        null,
      ],
      [
        "properties.scheduledEntries[].startHourUtc",
        "2025-07-01",
        null,
      ],
      [
        "properties.scheduledEntries[].durationHours",
        "2025-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ScheduledEntryInput = z.object({
  "weekDay": z.enum([
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ]).describe("Day of the week when a managed environment can be patched."),
  "startHourUtc": z.number().int().describe(
    "Start hour after which managed environment maintenance can start from 0 to 23 hour.",
  ),
  "durationHours": z.number().int().describe(
    "Length of maintenance window range from 8 to 24 hours.",
  ),
});

const ScheduledEntriesInput = z.object({
  "scheduledEntries": z.array(ScheduledEntryInput).describe(
    "List of maintenance schedules for a managed environment.",
  ),
});

const ScheduledEntryCreate: z.ZodType = z.object({
  "weekDay": z.string().nullish(),
  "startHourUtc": z.number().int().nullish(),
  "durationHours": z.number().int().nullish(),
});

const ScheduledEntriesCreate: z.ZodType = z.object({
  "scheduledEntries": z.array(ScheduledEntryCreate).nullish(),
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

const ScheduledEntry = z.looseObject({
  "weekDay": z.string().describe(
    "Day of the week when a managed environment can be patched.",
  ).nullish(),
  "startHourUtc": z.number().int().describe(
    "Start hour after which managed environment maintenance can start from 0 to 23 hour.",
  ).nullish(),
  "durationHours": z.number().int().describe(
    "Length of maintenance window range from 8 to 24 hours.",
  ).nullish(),
});

const ScheduledEntries = z.looseObject({
  "scheduledEntries": z.array(ScheduledEntry).describe(
    "List of maintenance schedules for a managed environment.",
  ).nullish(),
});

const MaintenanceConfigurationResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the maintenance configuration.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ScheduledEntries.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ScheduledEntriesCreate.nullish(),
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
  "environmentName": z.string().describe("Path parameter environmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-environment-maintenance-configuration (path parameter configName).",
  ).optional(),
  "properties": ScheduledEntriesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/managedEnvironments/maintenanceConfigurations. Registered at `@swamp/azure/app/managed-environment-maintenance-configuration`. */
export const model = {
  type: "@swamp/azure/app/managed-environment-maintenance-configuration",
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
        "Microsoft.App/managedEnvironments/maintenanceConfigurations as last read from Azure",
      schema: MaintenanceConfigurationResource,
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
        "A managed-environment-maintenance-configuration found by list, named from its ARM ID",
      schema: MaintenanceConfigurationResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-environment-maintenance-configuration, or converge it to the definition (PUT is idempotent).",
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
        "Gets the maintenance configuration of a ManagedEnvironment .",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-environment-maintenance-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description:
        "Deletes the maintenance configuration of a ManagedEnvironment .",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-environment-maintenance-configuration resources; each is stored as an item named from its ARM ID. Operations: list.",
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
