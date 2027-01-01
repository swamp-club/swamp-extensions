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

// Auto-generated extension model for @swamp/azure/kubernetesconfiguration/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KubernetesConfiguration operations with no resource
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
  "operationStatusList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/{clusterResourceName}/{clusterName}/providers/Microsoft.KubernetesConfiguration/operations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-06-15-preview",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-09-01",
      "2021-05-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "clusterRp": "clusterRp",
      "clusterResourceName": "clusterResourceName",
      "clusterName": "clusterName",
    },
  },
  "clusterExtensionTypesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{clusterRp}/connectedClusters/{clusterName}/providers/Microsoft.KubernetesConfiguration/extensionTypes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2021-05-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "clusterRp": "clusterRp",
      "clusterName": "clusterName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "operationStatusList": {
    "provider": "Microsoft.KubernetesConfiguration",
    "resourceType": "operations",
    "instancePath": "/providers/Microsoft.KubernetesConfiguration/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-06-15-preview",
      "2025-04-01",
      "2025-03-01",
      "2024-11-01",
      "2023-05-01",
      "2022-11-01",
      "2022-07-01",
      "2022-03-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
      "2021-09-01",
      "2021-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "clusterExtensionTypesList": {
    "provider": "Microsoft.KubernetesConfiguration",
    "resourceType": "extensionTypes",
    "instancePath": "/providers/Microsoft.KubernetesConfiguration/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-05-01-preview",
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

/** Swamp extension model for Microsoft.KubernetesConfiguration operations. Registered at `@swamp/azure/kubernetesconfiguration/provider`. */
export const model = {
  type: "@swamp/azure/kubernetesconfiguration/provider",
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
    "operationStatusList": {
      description: "List Async Operations, currently in progress, in a cluster",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "clusterRp": z.string().describe("Path parameter clusterRp."),
        "clusterResourceName": z.string().describe(
          "Path parameter clusterResourceName.",
        ),
        "clusterName": z.string().describe("Path parameter clusterName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["operationStatusList"],
          OPS["operationStatusList"],
          "operationStatusList",
          args,
          false,
        ),
    },
    "clusterExtensionTypesList": {
      description: "Get Extension Types",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "clusterRp": z.string().describe("Path parameter clusterRp."),
        "clusterName": z.string().describe("Path parameter clusterName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["clusterExtensionTypesList"],
          OPS["clusterExtensionTypesList"],
          "clusterExtensionTypesList",
          args,
          false,
        ),
    },
  },
};
