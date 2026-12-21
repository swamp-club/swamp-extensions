// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/maintenance/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Maintenance operations with no resource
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
  "applyUpdatesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Maintenance/applyUpdates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
    ],
  },
  "applyUpdateForResourceGroupList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Maintenance/applyUpdates",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "applyUpdatesList": {
    "provider": "Microsoft.Maintenance",
    "resourceType": "applyUpdates",
    "instancePath": "/providers/Microsoft.Maintenance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "applyUpdateForResourceGroupList": {
    "provider": "Microsoft.Maintenance",
    "resourceType": "applyUpdates",
    "instancePath": "/providers/Microsoft.Maintenance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2025-10-01-preview",
      "2023-10-01-preview",
      "2023-09-01-preview",
      "2022-11-01-preview",
      "2022-07-01-preview",
      "2021-09-01-preview",
      "2021-05-01",
      "2021-04-01-preview",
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

/** Swamp extension model for Microsoft.Maintenance operations. Registered at `@swamp/azure/maintenance/provider`. */
export const model = {
  type: "@swamp/azure/maintenance/provider",
  version: "2026.12.21.1",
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
    "applyUpdatesList": {
      description: "Get Configuration records within a subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["applyUpdatesList"],
          OPS["applyUpdatesList"],
          "applyUpdatesList",
          args,
          false,
        ),
    },
    "applyUpdateForResourceGroupList": {
      description:
        "Get Configuration records within a subscription and resource group",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["applyUpdateForResourceGroupList"],
          OPS["applyUpdateForResourceGroupList"],
          "applyUpdateForResourceGroupList",
          args,
          false,
        ),
    },
  },
};
