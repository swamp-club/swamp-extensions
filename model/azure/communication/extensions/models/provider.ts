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

// Auto-generated extension model for @swamp/azure/communication/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Communication operations with no resource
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Communication/checkNameAvailability",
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
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
  },
  "listVerifiedExchangeOnlineDomains": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Communication/listVerifiedExchangeOnlineDomains",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.Communication",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.Communication/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
      "2020-08-20-preview",
      "2020-08-20",
    ],
    "fieldVersions": [],
  },
  "listVerifiedExchangeOnlineDomains": {
    "provider": "Microsoft.Communication",
    "resourceType": "listVerifiedExchangeOnlineDomains",
    "instancePath": "/providers/Microsoft.Communication/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-18",
      "2025-09-01",
      "2025-05-01-preview",
      "2025-05-01",
      "2024-09-01-preview",
      "2023-06-01-preview",
      "2023-04-01-preview",
      "2023-04-01",
      "2023-03-31",
      "2023-03-01-preview",
      "2022-07-01-preview",
      "2021-10-01-preview",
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

/** Swamp extension model for Microsoft.Communication operations. Registered at `@swamp/azure/communication/provider`. */
export const model = {
  type: "@swamp/azure/communication/provider",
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
      description:
        "Checks that the CommunicationService name is valid and is not already in use.",
      arguments: z.object({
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
    "listVerifiedExchangeOnlineDomains": {
      description:
        "Get a list of domains that are fully verified in Exchange Online.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listVerifiedExchangeOnlineDomains"],
          OPS["listVerifiedExchangeOnlineDomains"],
          "listVerifiedExchangeOnlineDomains",
          args,
          false,
        ),
    },
  },
};
