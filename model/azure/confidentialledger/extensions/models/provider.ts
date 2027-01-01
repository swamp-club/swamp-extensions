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

// Auto-generated extension model for @swamp/azure/confidentialledger/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ConfidentialLedger operations with no resource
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ConfidentialLedger/checkNameAvailability",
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
      "2026-05-22-preview",
      "2026-02-23",
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
      "2022-05-13",
      "2021-05-13-preview",
    ],
  },
  "listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ConfidentialLedger/ledgers/",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
      "2021-05-13-preview",
      "2020-12-01-preview",
    ],
  },
  "managedCCFListBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ConfidentialLedger/managedCCFs/",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.ConfidentialLedger",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.ConfidentialLedger/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-05-22-preview",
      "2026-02-23",
      "2025-06-10-preview",
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
      "2022-05-13",
      "2021-05-13-preview",
    ],
    "fieldVersions": [],
  },
  "listBySubscription": {
    "provider": "Microsoft.ConfidentialLedger",
    "resourceType": "ledgers",
    "instancePath": "/providers/Microsoft.ConfidentialLedger/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
      "2021-05-13-preview",
      "2020-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "managedCCFListBySubscription": {
    "provider": "Microsoft.ConfidentialLedger",
    "resourceType": "managedCCFs",
    "instancePath": "/providers/Microsoft.ConfidentialLedger/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2024-09-19-preview",
      "2024-07-09-preview",
      "2023-06-28-preview",
      "2023-01-26-preview",
      "2022-09-08-preview",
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

/** Swamp extension model for Microsoft.ConfidentialLedger operations. Registered at `@swamp/azure/confidentialledger/provider`. */
export const model = {
  type: "@swamp/azure/confidentialledger/provider",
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
      description: "To check whether a resource name is available.",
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
    "listBySubscription": {
      description: "Retrieves the properties of all Confidential Ledgers.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the list operation. eg. $filter=ledgerType eq 'Public'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listBySubscription"],
          OPS["listBySubscription"],
          "listBySubscription",
          args,
          false,
        ),
    },
    "managedCCFListBySubscription": {
      description: "Retrieves the properties of all Managed CCF.",
      arguments: z.object({
        "$filter": z.string().describe(
          "The filter to apply on the list operation. eg. $filter=ledgerType eq 'Public'",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["managedCCFListBySubscription"],
          OPS["managedCCFListBySubscription"],
          "managedCCFListBySubscription",
          args,
          false,
        ),
    },
  },
};
