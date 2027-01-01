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

// Auto-generated extension model for @swamp/azure/web/hosting-environment-diagnostic
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/hostingEnvironments/diagnostics.
 *
 * Description for Get a diagnostics item for an App Service Environment.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/diagnostics/{diagnosticsName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "hostingEnvironments/diagnostics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/hostingEnvironments/{name}/diagnostics/{diagnosticsName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "hostingEnvironmentName",
      "diagnosticsName": "name",
    },
    "knownApiVersions": [
      "2026-09-01",
      "2026-08-01",
      "2026-07-15",
      "2026-03-15",
      "2026-03-01-preview",
      "2025-05-01",
      "2025-03-01",
      "2024-11-01",
      "2024-04-01",
      "2023-12-01",
      "2023-01-01",
      "2022-09-01",
      "2022-03-01",
      "2021-03-01",
      "2021-02-01",
      "2021-01-15",
      "2021-01-01",
      "2020-12-01",
      "2020-10-01",
      "2020-09-01",
      "2020-06-01",
      "2019-08-01",
      "2018-02-01",
      "2016-09-01",
      "2015-08-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const HostingEnvironmentDiagnostics = z.looseObject({
  "name": z.string().describe("Name/identifier of the diagnostics.").nullish(),
  "diagnosticsOutput": z.string().describe("Diagnostics output.").nullish(),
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
  "hostingEnvironmentName": z.string().describe("Path parameter name.")
    .optional(),
  "name": z.string().describe(
    "Name of the hosting-environment-diagnostic (path parameter diagnosticsName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/hostingEnvironments/diagnostics. Registered at `@swamp/azure/web/hosting-environment-diagnostic`. */
export const model = {
  type: "@swamp/azure/web/hosting-environment-diagnostic",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, hostingEnvironmentName, name",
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
        "Microsoft.Web/hostingEnvironments/diagnostics as last read from Azure",
      schema: HostingEnvironmentDiagnostics,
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
    get: {
      description:
        "Description for Get a diagnostics item for an App Service Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the hosting-environment-diagnostic is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
