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

// Auto-generated extension model for @swamp/azure/synapse/workspace-sql-pool-maintenancewindow
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Synapse/workspaces/sqlPools/maintenancewindows.
 *
 * Get a SQL pool's Maintenance Windows.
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
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/maintenancewindows/current",
    "lro": false,
    "query": [
      {
        "arg": "maintenanceWindowName",
        "wire": "maintenanceWindowName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/maintenancewindows/current",
    "lro": false,
    "query": [
      {
        "arg": "maintenanceWindowName",
        "wire": "maintenanceWindowName",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Synapse",
    "resourceType": "workspaces/sqlPools/maintenancewindows",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Synapse/workspaces/{workspaceName}/sqlPools/{sqlPoolName}/maintenancewindows/current",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "sqlPoolName": "sqlPoolName",
    },
    "knownApiVersions": [
      "2021-06-01-preview",
      "2021-06-01",
      "2021-05-01",
      "2021-04-01-preview",
      "2021-03-01",
      "2020-12-01",
      "2019-06-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2020-12-01",
        null,
      ],
      [
        "properties.timeRanges",
        "2020-12-01",
        null,
      ],
      [
        "properties.timeRanges[].dayOfWeek",
        "2020-12-01",
        null,
      ],
      [
        "properties.timeRanges[].startTime",
        "2020-12-01",
        null,
      ],
      [
        "properties.timeRanges[].duration",
        "2020-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const MaintenanceWindowTimeRangeInput = z.object({
  "dayOfWeek": z.string().describe(
    "Day of maintenance window. Known values: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
  ).nullish(),
  "startTime": z.string().describe("Start time minutes offset from 12am.")
    .nullish(),
  "duration": z.string().describe("Duration of maintenance window in minutes.")
    .nullish(),
});

const MaintenanceWindowsPropertiesInput = z.object({
  "timeRanges": z.array(MaintenanceWindowTimeRangeInput).nullish(),
});

const MaintenanceWindowTimeRangeCreate: z.ZodType = z.object({
  "dayOfWeek": z.string().nullish(),
  "startTime": z.string().nullish(),
  "duration": z.string().nullish(),
});

const MaintenanceWindowsPropertiesCreate: z.ZodType = z.object({
  "timeRanges": z.array(MaintenanceWindowTimeRangeCreate).nullish(),
});

const MaintenanceWindowTimeRange = z.looseObject({
  "dayOfWeek": z.string().describe("Day of maintenance window.").nullish(),
  "startTime": z.string().describe("Start time minutes offset from 12am.")
    .nullish(),
  "duration": z.string().describe("Duration of maintenance window in minutes.")
    .nullish(),
});

const MaintenanceWindowsProperties = z.looseObject({
  "timeRanges": z.array(MaintenanceWindowTimeRange).nullish(),
});

const MaintenanceWindows = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "properties": MaintenanceWindowsProperties.describe("Resource properties.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": MaintenanceWindowsPropertiesCreate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "sqlPoolName": z.string().describe("Path parameter sqlPoolName.").optional(),
  "properties": MaintenanceWindowsPropertiesInput.describe(
    "Resource properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Synapse/workspaces/sqlPools/maintenancewindows. Registered at `@swamp/azure/synapse/workspace-sql-pool-maintenancewindow`. */
export const model = {
  type: "@swamp/azure/synapse/workspace-sql-pool-maintenancewindow",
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
        "Microsoft.Synapse/workspaces/sqlPools/maintenancewindows as last read from Azure",
      schema: MaintenanceWindows,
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
        "Create the workspace-sql-pool-maintenancewindow, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "maintenanceWindowName": z.string().describe(
          "Maintenance window name.",
        ),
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
      description: "Get a SQL pool's Maintenance Windows.",
      arguments: z.object({
        "maintenanceWindowName": z.string().describe(
          "Maintenance window name.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-sql-pool-maintenancewindow is gone.",
      arguments: z.object({
        "maintenanceWindowName": z.string().describe(
          "Maintenance window name.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
