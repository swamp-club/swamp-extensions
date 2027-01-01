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

// Auto-generated extension model for @swamp/azure/elastic/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Elastic operations with no resource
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
  "elasticVersionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Elastic/elasticVersions",
    "lro": false,
    "query": [
      {
        "arg": "region",
        "wire": "region",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
    ],
  },
  "getElasticToAzureSubscriptionMapping": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Elastic/getElasticOrganizationToAzureSubscriptionMapping",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
    ],
  },
  "getApiKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Elastic/getOrganizationApiKey",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "emailId",
        "wire": "emailId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "elasticVersionsList": {
    "provider": "Microsoft.Elastic",
    "resourceType": "elasticVersions",
    "instancePath": "/providers/Microsoft.Elastic/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
    ],
    "fieldVersions": [],
  },
  "getElasticToAzureSubscriptionMapping": {
    "provider": "Microsoft.Elastic",
    "resourceType": "getElasticOrganizationToAzureSubscriptionMapping",
    "instancePath": "/providers/Microsoft.Elastic/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
    ],
    "fieldVersions": [],
  },
  "getApiKey": {
    "provider": "Microsoft.Elastic",
    "resourceType": "getOrganizationApiKey",
    "instancePath": "/providers/Microsoft.Elastic/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-15-preview",
      "2025-06-01",
      "2025-01-15-preview",
      "2024-10-01-preview",
      "2024-06-15-preview",
      "2024-05-01-preview",
      "2024-03-01",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2023-07-01-preview",
      "2023-06-15-preview",
      "2023-06-01",
      "2023-05-01-preview",
      "2023-02-01-preview",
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

/** Swamp extension model for Microsoft.Elastic operations. Registered at `@swamp/azure/elastic/provider`. */
export const model = {
  type: "@swamp/azure/elastic/provider",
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
    "elasticVersionsList": {
      description:
        "Retrieve a list of all available Elastic versions for a specified region, helping you choose the best version for your deployment.",
      arguments: z.object({
        "region": z.string().describe(
          "Region where elastic deployment will take place.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["elasticVersionsList"],
          OPS["elasticVersionsList"],
          "elasticVersionsList",
          args,
          false,
        ),
    },
    "getElasticToAzureSubscriptionMapping": {
      description: ">;",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getElasticToAzureSubscriptionMapping"],
          OPS["getElasticToAzureSubscriptionMapping"],
          "getElasticToAzureSubscriptionMapping",
          args,
          false,
        ),
    },
    "getApiKey": {
      description:
        "Fetch the User API Key from the internal database, if it was generated and stored during the creation of the Elasticsearch Organization.",
      arguments: z.object({
        "emailId": z.string().describe("The User email Id").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getApiKey"],
          OPS["getApiKey"],
          "getApiKey",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
