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

// Auto-generated extension model for @swamp/azure/keyvault/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.KeyVault operations with no resource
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
  "checkMhsmNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/checkMhsmNameAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
    ],
  },
  "checkNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/checkNameAvailability",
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
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
    ],
  },
  "listDeleted": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/deletedManagedHSMs",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
  },
  "vaultsListDeleted": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.KeyVault/deletedVaults",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkMhsmNameAvailability": {
    "provider": "Microsoft.KeyVault",
    "resourceType": "checkMhsmNameAvailability",
    "instancePath": "/providers/Microsoft.KeyVault/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "checkNameAvailability": {
    "provider": "Microsoft.KeyVault",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.KeyVault/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
    ],
    "fieldVersions": [],
  },
  "listDeleted": {
    "provider": "Microsoft.KeyVault",
    "resourceType": "deletedManagedHSMs",
    "instancePath": "/providers/Microsoft.KeyVault/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
    ],
    "fieldVersions": [],
  },
  "vaultsListDeleted": {
    "provider": "Microsoft.KeyVault",
    "resourceType": "deletedVaults",
    "instancePath": "/providers/Microsoft.KeyVault/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01-preview",
      "2026-06-01-preview",
      "2026-05-15",
      "2026-02-01",
      "2025-05-01",
      "2024-12-01-preview",
      "2024-11-01",
      "2024-04-01-preview",
      "2023-07-01",
      "2023-02-01",
      "2022-11-01",
      "2022-07-01",
      "2022-02-01-preview",
      "2021-11-01-preview",
      "2021-10-01",
      "2021-06-01-preview",
      "2021-04-01-preview",
      "2020-04-01-preview",
      "2019-09-01",
      "2018-02-14-preview",
      "2018-02-14",
      "2016-10-01",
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

/** Swamp extension model for Microsoft.KeyVault operations. Registered at `@swamp/azure/keyvault/provider`. */
export const model = {
  type: "@swamp/azure/keyvault/provider",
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
    "checkMhsmNameAvailability": {
      description:
        "Checks that the managed hsm name is valid and is not already in use.",
      arguments: z.object({
        "name": z.string().describe("The managed hsm name.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkMhsmNameAvailability"],
          OPS["checkMhsmNameAvailability"],
          "checkMhsmNameAvailability",
          args,
          false,
        ),
    },
    "checkNameAvailability": {
      description:
        "Checks that the vault name is valid and is not already in use.",
      arguments: z.object({
        "name": z.string().describe("The vault name.").nullish(),
        "type": z.literal("Microsoft.KeyVault/vaults").describe(
          "The type of resource, Microsoft.KeyVault/vaults",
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
    "listDeleted": {
      description:
        "The List operation gets information about the deleted managed HSMs associated with the subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listDeleted"],
          OPS["listDeleted"],
          "listDeleted",
          args,
          false,
        ),
    },
    "vaultsListDeleted": {
      description:
        "Gets information about the deleted vaults in a subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["vaultsListDeleted"],
          OPS["vaultsListDeleted"],
          "vaultsListDeleted",
          args,
          false,
        ),
    },
  },
};
