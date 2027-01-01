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

// Auto-generated extension model for @swamp/azure/devopsinfrastructure/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DevOpsInfrastructure operations with no resource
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
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevOpsInfrastructure/checkNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "type",
        "wire": "type",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
    ],
  },
  "usages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevOpsInfrastructure/locations/{location}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DevOpsInfrastructure/locations/{locationName}/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
      "2024-03-26-preview",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "listByImage": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DevOpsInfrastructure/images/{imageName}/versions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "imageName": "imageName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.DevOpsInfrastructure",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.DevOpsInfrastructure/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
    ],
    "fieldVersions": [],
  },
  "usages": {
    "provider": "Microsoft.DevOpsInfrastructure",
    "resourceType": "locations/usages",
    "instancePath": "/providers/Microsoft.DevOpsInfrastructure/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
    ],
    "fieldVersions": [],
  },
  "listByLocation": {
    "provider": "Microsoft.DevOpsInfrastructure",
    "resourceType": "locations/skus",
    "instancePath": "/providers/Microsoft.DevOpsInfrastructure/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
      "2024-03-26-preview",
    ],
    "fieldVersions": [],
  },
  "listByImage": {
    "provider": "Microsoft.DevOpsInfrastructure",
    "resourceType": "images/versions",
    "instancePath": "/providers/Microsoft.DevOpsInfrastructure/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-07-03-preview",
      "2026-06-02",
      "2026-04-17-preview",
      "2025-09-20",
      "2025-01-21",
      "2024-10-19",
      "2024-04-04-preview",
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

/** Swamp extension model for Microsoft.DevOpsInfrastructure operations. Registered at `@swamp/azure/devopsinfrastructure/provider`. */
export const model = {
  type: "@swamp/azure/devopsinfrastructure/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: listByImage",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
    "checkNameAvailability": {
      description:
        "Checks that the pool name is valid and is not already in use.",
      arguments: z.object({
        "name": z.string().describe("The name of the resource.").nullish(),
        "type": z.string().describe(
          "The type of resource that is used as the scope of the availability check. Known values: Microsoft.DevOpsInfrastructure/pools.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkNameAvailability"],
          OPS["checkNameAvailability"],
          "checkNameAvailability",
          args,
          false,
        ),
    },
    "usages": {
      description: "List Quota resources by subscription ID",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["usages"], OPS["usages"], "usages", args, false),
    },
    "listByLocation": {
      description: "List ResourceSku resources by subscription ID",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByLocation"],
          OPS["listByLocation"],
          "listByLocation",
          args,
          false,
        ),
    },
    "listByImage": {
      description: "List ImageVersion resources by Image",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "imageName": z.string().describe("Path parameter imageName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByImage"],
          OPS["listByImage"],
          "listByImage",
          args,
          false,
        ),
    },
  },
};
