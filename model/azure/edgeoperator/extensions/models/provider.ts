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

// Auto-generated extension model for @swamp/azure/edgeoperator/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EdgeOperator operations with no resource
 * behind them: name checks, a location's capabilities and usages, queries.
 *
 * Methods only: each calls one operation and stores its response as
 * provider-<method>, one version per run. The API version is chosen at run
 * time from the provider registration.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  type ResourceDescriptor,
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "collectLogs": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOperator/collectLogs",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "logRangeStartTime",
        "wire": "logRangeStartTime",
      },
      {
        "arg": "logRangeEndTime",
        "wire": "logRangeEndTime",
      },
      {
        "arg": "filterRoles",
        "wire": "filterRoles",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01-preview",
    ],
  },
  "collectLogsIndirect": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOperator/collectLogsIndirect",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "logRangeStartTime",
        "wire": "logRangeStartTime",
      },
      {
        "arg": "logRangeEndTime",
        "wire": "logRangeEndTime",
      },
      {
        "arg": "saveToPath",
        "wire": "saveToPath",
      },
      {
        "arg": "userName",
        "wire": "userName",
      },
      {
        "arg": "userPassword",
        "wire": "userPassword",
      },
      {
        "arg": "filterRoles",
        "wire": "filterRoles",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-01-preview",
    ],
  },
  "observabilityConfigurationGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOperator/observabilityConfiguration/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
    ],
  },
  "systemReadinessGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.EdgeOperator/systemReadiness/default",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "collectLogs": {
    "provider": "Microsoft.EdgeOperator",
    "resourceType": "collectLogs",
    "instancePath": "/providers/Microsoft.EdgeOperator/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "collectLogsIndirect": {
    "provider": "Microsoft.EdgeOperator",
    "resourceType": "collectLogsIndirect",
    "instancePath": "/providers/Microsoft.EdgeOperator/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "observabilityConfigurationGet": {
    "provider": "Microsoft.EdgeOperator",
    "resourceType": "observabilityConfiguration/default",
    "instancePath": "/providers/Microsoft.EdgeOperator/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "systemReadinessGet": {
    "provider": "Microsoft.EdgeOperator",
    "resourceType": "systemReadiness/default",
    "instancePath": "/providers/Microsoft.EdgeOperator/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01-preview",
    ],
    "fieldVersions": [],
  },
};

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
});

/** Swamp extension model for Microsoft.EdgeOperator operations. Registered at `@swamp/azure/edgeoperator/provider`. */
export const model = {
  type: "@swamp/azure/edgeoperator/provider",
  version: "2027.01.01.1",
  upgrades: [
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
    result: {
      description:
        "Response body of a method, stored as provider-<method>; each run is a new version",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "collectLogs": {
      description:
        "Starts collecting logs for the specified time range. Returns 202 Accepted with no response body.",
      arguments: z.object({
        "logRangeStartTime": z.string().describe(
          "The start of the log collection time range, in UTC.",
        ).nullish(),
        "logRangeEndTime": z.string().describe(
          "The end of the log collection time range, in UTC. Must be later than logRangeStartTime.",
        ).nullish(),
        "filterRoles": z.array(z.string()).describe(
          "The roles to collect logs from. Omit to use the service's default role selection.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["collectLogs"],
          OPS["collectLogs"],
          "collectLogs",
          args,
          false,
        ),
    },
    "collectLogsIndirect": {
      description:
        "Starts collecting logs to the specified destination path. Returns 202 Accepted with no response body.",
      arguments: z.object({
        "logRangeStartTime": z.string().describe(
          "The start of the log collection time range, in UTC.",
        ).nullish(),
        "logRangeEndTime": z.string().describe(
          "The end of the log collection time range, in UTC. Must be later than logRangeStartTime.",
        ).nullish(),
        "saveToPath": z.string().describe(
          "The absolute UNC path to the destination file share where the collected logs\nare saved, for example `\\\\fileserver\\share\\logs`.\nThe destination must be accessible to the log-collection backend.",
        ).nullish(),
        "userName": z.string().describe(
          "The user name used to access the destination path, when authentication is required.",
        ).nullish(),
        "userPassword": z.string().meta({ sensitive: true }).describe(
          "The password used to access the destination path, when authentication is required.",
        ).nullish(),
        "filterRoles": z.array(z.string()).describe(
          "The roles to collect logs from. Omit to use the service's default role selection.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["collectLogsIndirect"],
          OPS["collectLogsIndirect"],
          "collectLogsIndirect",
          args,
          false,
        ),
    },
    "observabilityConfigurationGet": {
      description:
        "Gets the active observability configuration for the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["observabilityConfigurationGet"],
          OPS["observabilityConfigurationGet"],
          "observabilityConfigurationGet",
          args,
          false,
        ),
    },
    "systemReadinessGet": {
      description:
        "Gets the Azure Local Disconnected Operations (ALDO) system readiness status.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["systemReadinessGet"],
          OPS["systemReadinessGet"],
          "systemReadinessGet",
          args,
          false,
        ),
    },
  },
};
