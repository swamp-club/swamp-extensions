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

// Auto-generated extension model for @swamp/azure/redhatopenshift/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.RedHatOpenShift operations with no resource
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
  "machinePoolsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftCluster/{resourceName}/machinePools",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
    },
  },
  "secretsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftCluster/{resourceName}/secrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
    },
  },
  "syncIdentityProvidersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftCluster/{resourceName}/syncIdentityProviders",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
    },
  },
  "syncSetsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.RedHatOpenShift/openShiftCluster/{resourceName}/syncSets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "machinePoolsList": {
    "provider": "Microsoft.RedHatOpenShift",
    "resourceType": "openShiftCluster/machinePools",
    "instancePath": "/providers/Microsoft.RedHatOpenShift/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
    ],
    "fieldVersions": [],
  },
  "secretsList": {
    "provider": "Microsoft.RedHatOpenShift",
    "resourceType": "openShiftCluster/secrets",
    "instancePath": "/providers/Microsoft.RedHatOpenShift/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
    ],
    "fieldVersions": [],
  },
  "syncIdentityProvidersList": {
    "provider": "Microsoft.RedHatOpenShift",
    "resourceType": "openShiftCluster/syncIdentityProviders",
    "instancePath": "/providers/Microsoft.RedHatOpenShift/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
    ],
    "fieldVersions": [],
  },
  "syncSetsList": {
    "provider": "Microsoft.RedHatOpenShift",
    "resourceType": "openShiftCluster/syncSets",
    "instancePath": "/providers/Microsoft.RedHatOpenShift/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-11-22",
      "2023-09-04",
      "2023-07-01-preview",
      "2023-04-01",
      "2022-09-04",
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

/** Swamp extension model for Microsoft.RedHatOpenShift operations. Registered at `@swamp/azure/redhatopenshift/provider`. */
export const model = {
  type: "@swamp/azure/redhatopenshift/provider",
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
    secretResult: {
      description:
        "Response body of a method that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    "machinePoolsList": {
      description: "The operation returns properties of each MachinePool.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["machinePoolsList"],
          OPS["machinePoolsList"],
          "machinePoolsList",
          args,
          false,
        ),
    },
    "secretsList": {
      description: "The operation returns properties of each Secret.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["secretsList"],
          OPS["secretsList"],
          "secretsList",
          args,
          false,
          "secretResult",
        ),
    },
    "syncIdentityProvidersList": {
      description:
        "The operation returns properties of each SyncIdentityProvider.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["syncIdentityProvidersList"],
          OPS["syncIdentityProvidersList"],
          "syncIdentityProvidersList",
          args,
          false,
        ),
    },
    "syncSetsList": {
      description: "The operation returns properties of each SyncSet.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "resourceName": z.string().describe("Path parameter resourceName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["syncSetsList"],
          OPS["syncSetsList"],
          "syncSetsList",
          args,
          false,
        ),
    },
  },
};
