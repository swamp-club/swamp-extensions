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

// Auto-generated extension model for @swamp/azure/dbformariadb/server-wait-statistic
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforMariaDB/servers/waitStatistics.
 *
 * Retrieve wait statistics for specified identifier.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMariaDB/servers/{serverName}/waitStatistics/{waitStatisticsId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-privatepreview",
      "2018-06-01",
    ],
  },
  "list:listByServer": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMariaDB/servers/{serverName}/waitStatistics",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-06-01-privatepreview",
      "2018-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.DBforMariaDB",
    "resourceType": "servers/waitStatistics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforMariaDB/servers/{serverName}/waitStatistics/{waitStatisticsId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serverName": "serverName",
      "waitStatisticsId": "name",
    },
    "knownApiVersions": [
      "2018-06-01-privatepreview",
      "2018-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const WaitStatisticProperties = z.looseObject({
  "startTime": z.string().describe("Observation start time.").nullish(),
  "endTime": z.string().describe("Observation end time.").nullish(),
  "eventName": z.string().describe("Wait event name.").nullish(),
  "eventTypeName": z.string().describe("Wait event type name.").nullish(),
  "queryId": z.number().int().describe("Database query identifier.").nullish(),
  "databaseName": z.string().describe("Database Name.").nullish(),
  "userId": z.number().int().describe("Database user identifier.").nullish(),
  "count": z.number().int().describe(
    "Wait event count observed in this time interval.",
  ).nullish(),
  "totalTimeInMs": z.number().describe(
    "Total time of wait in milliseconds in this time interval.",
  ).nullish(),
});

const WaitStatistic = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "properties": WaitStatisticProperties.describe(
    "The properties of a wait statistic.",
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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "serverName": z.string().describe("Path parameter serverName.").optional(),
  "name": z.string().describe(
    "Name of the server-wait-statistic (path parameter waitStatisticsId).",
  ).optional(),
});

/** Swamp extension model for Microsoft.DBforMariaDB/servers/waitStatistics. Registered at `@swamp/azure/dbformariadb/server-wait-statistic`. */
export const model = {
  type: "@swamp/azure/dbformariadb/server-wait-statistic",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, resourceGroupName, serverName, name",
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
        "Microsoft.DBforMariaDB/servers/waitStatistics as last read from Azure",
      schema: WaitStatistic,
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
        "A server-wait-statistic found by list, named from its ARM ID",
      schema: WaitStatistic,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description: "Retrieve wait statistics for specified identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the server-wait-statistic is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List server-wait-statistic resources; each is stored as an item named from its ARM ID. Operations: listByServer.",
      arguments: z.object({
        listOperation: z.enum(["listByServer"]).default("listByServer")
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
