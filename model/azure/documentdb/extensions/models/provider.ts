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

// Auto-generated extension model for @swamp/azure/documentdb/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DocumentDB operations with no resource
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/checkMongoClusterNameAvailability",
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
      "2026-10-15-preview",
      "2026-09-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-02-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
      "2024-07-01",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listByLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "restorableDatabaseAccountsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DocumentDB/restorableDatabaseAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-04-01-preview",
      "2021-03-01-preview",
      "2020-06-01-preview",
    ],
  },
  "listByResourceGroupAndLocation": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-04-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "purge": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=PermanentDeleteResource",
    "lro": true,
    "query": [
      {
        "arg": "softDeleteActionKind",
        "wire": "softDeleteActionKind",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
  "restore": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DocumentDB/locations/{location}/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=RestoreSoftDeletedResource",
    "lro": true,
    "query": [
      {
        "arg": "softDeleteActionKind",
        "wire": "softDeleteActionKind",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-04-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "location": "location",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.DocumentDB",
    "resourceType": "locations/checkMongoClusterNameAvailability",
    "instancePath": "/providers/Microsoft.DocumentDB/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-15-preview",
      "2026-09-01",
      "2026-06-15-preview",
      "2026-06-01",
      "2026-02-01-preview",
      "2025-09-01",
      "2025-08-01-preview",
      "2025-07-01-preview",
      "2025-04-01-preview",
      "2024-10-01-preview",
      "2024-07-01",
      "2024-06-01-preview",
      "2024-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByLocation": {
    "provider": "Microsoft.DocumentDB",
    "resourceType": "locations/softDeletedDatabaseAccounts",
    "instancePath": "/providers/Microsoft.DocumentDB/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "restorableDatabaseAccountsList": {
    "provider": "Microsoft.DocumentDB",
    "resourceType": "restorableDatabaseAccounts",
    "instancePath": "/providers/Microsoft.DocumentDB/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-07-15",
      "2026-04-01-preview",
      "2026-03-15",
      "2025-11-01-preview",
      "2025-10-15",
      "2025-05-01-preview",
      "2025-04-15",
      "2024-12-01-preview",
      "2024-11-15",
      "2024-09-01-preview",
      "2024-08-15",
      "2024-05-15-preview",
      "2024-05-15",
      "2024-02-15-preview",
      "2023-11-15-preview",
      "2023-11-15",
      "2023-09-15-preview",
      "2023-09-15",
      "2023-04-15",
      "2023-03-15-preview",
      "2023-03-15",
      "2023-03-01-preview",
      "2022-11-15-preview",
      "2022-11-15",
      "2022-08-15-preview",
      "2022-08-15",
      "2022-05-15-preview",
      "2022-05-15",
      "2022-02-15-preview",
      "2021-11-15-preview",
      "2021-10-15-preview",
      "2021-10-15",
      "2021-07-01-preview",
      "2021-06-15",
      "2021-04-01-preview",
      "2021-03-01-preview",
      "2020-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroupAndLocation": {
    "provider": "Microsoft.DocumentDB",
    "resourceType": "locations/softDeletedDatabaseAccounts",
    "instancePath": "/providers/Microsoft.DocumentDB/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "purge": {
    "provider": "Microsoft.DocumentDB",
    "resourceType":
      "locations/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=PermanentDeleteResource",
    "instancePath": "/providers/Microsoft.DocumentDB/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "restore": {
    "provider": "Microsoft.DocumentDB",
    "resourceType":
      "locations/softDeletedDatabaseAccounts/{accountName}?softDeleteActionKind=RestoreSoftDeletedResource",
    "instancePath": "/providers/Microsoft.DocumentDB/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-04-01-preview",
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

/** Swamp extension model for Microsoft.DocumentDB operations. Registered at `@swamp/azure/documentdb/provider`. */
export const model = {
  type: "@swamp/azure/documentdb/provider",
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
    "checkNameAvailability": {
      description: "Check if DocumentDB cluster name is available for use.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "name": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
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
    "listByLocation": {
      description:
        "Lists all the soft-deleted Azure Cosmos DB database accounts available under the subscription and in a region. This call requires 'Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts/read' permission.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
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
    "restorableDatabaseAccountsList": {
      description:
        "Lists all the restorable Azure Cosmos DB database accounts available under the subscription. This call requires 'Microsoft.DocumentDB/locations/restorableDatabaseAccounts/read' permission.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["restorableDatabaseAccountsList"],
          OPS["restorableDatabaseAccountsList"],
          "restorableDatabaseAccountsList",
          args,
          false,
        ),
    },
    "listByResourceGroupAndLocation": {
      description:
        "Lists all the soft-deleted Azure Cosmos DB database accounts available under the given resource group and in a region. This call requires 'Microsoft.DocumentDB/locations/softDeletedDatabaseAccounts/read' permission.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroupAndLocation"],
          OPS["listByResourceGroupAndLocation"],
          "listByResourceGroupAndLocation",
          args,
          false,
        ),
    },
    "purge": {
      description:
        "Permanently deletes (purges) a soft-deleted Azure Cosmos DB database account.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "softDeleteActionKind": z.string().describe(
          "The kind of soft delete action to perform. Known values: RestoreSoftDeletedResource, PermanentDeleteResource.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RES["purge"], OPS["purge"], "purge", args, false),
    },
    "restore": {
      description: "Restores a soft-deleted Azure Cosmos DB database account.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "location": z.string().describe("Path parameter location."),
        "softDeleteActionKind": z.string().describe(
          "The kind of soft delete action to perform. Known values: RestoreSoftDeletedResource, PermanentDeleteResource.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["restore"],
          OPS["restore"],
          "restore",
          args,
          false,
        ),
    },
  },
};
