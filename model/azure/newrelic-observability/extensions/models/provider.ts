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

// Auto-generated extension model for @swamp/azure/newrelic-observability/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for NewRelic.Observability operations with no resource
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
  "accountsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/NewRelic.Observability/accounts",
    "lro": false,
    "query": [
      {
        "arg": "userEmail",
        "wire": "userEmail",
      },
      {
        "arg": "location",
        "wire": "location",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "activateResource": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/NewRelic.Observability/activateSaaS",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "saasGuid",
        "wire": "saasGuid",
      },
      {
        "arg": "publisherId",
        "wire": "publisherId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
    ],
  },
  "organizationsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/NewRelic.Observability/organizations",
    "lro": false,
    "query": [
      {
        "arg": "userEmail",
        "wire": "userEmail",
      },
      {
        "arg": "location",
        "wire": "location",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
  "plansList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/NewRelic.Observability/plans",
    "lro": false,
    "query": [
      {
        "arg": "accountId",
        "wire": "accountId",
      },
      {
        "arg": "organizationId",
        "wire": "organizationId",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "accountsList": {
    "provider": "NewRelic.Observability",
    "resourceType": "accounts",
    "instancePath": "/providers/NewRelic.Observability/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
    "fieldVersions": [],
  },
  "activateResource": {
    "provider": "NewRelic.Observability",
    "resourceType": "activateSaaS",
    "instancePath": "/providers/NewRelic.Observability/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-05-01-preview",
    ],
    "fieldVersions": [],
  },
  "organizationsList": {
    "provider": "NewRelic.Observability",
    "resourceType": "organizations",
    "instancePath": "/providers/NewRelic.Observability/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
    ],
    "fieldVersions": [],
  },
  "plansList": {
    "provider": "NewRelic.Observability",
    "resourceType": "plans",
    "instancePath": "/providers/NewRelic.Observability/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-06-01",
      "2025-05-01-preview",
      "2024-10-01",
      "2024-03-01",
      "2024-01-01-preview",
      "2024-01-01",
      "2023-11-01-preview",
      "2023-10-01-preview",
      "2022-07-01-preview",
      "2022-07-01",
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

/** Swamp extension model for NewRelic.Observability operations. Registered at `@swamp/azure/newrelic-observability/provider`. */
export const model = {
  type: "@swamp/azure/newrelic-observability/provider",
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
    "accountsList": {
      description:
        "Lists all the New Relic accounts linked to your email address, helping you understand the existing accounts that have been created",
      arguments: z.object({
        "userEmail": z.string().describe("User Email."),
        "location": z.string().describe("Location for NewRelic."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["accountsList"],
          OPS["accountsList"],
          "accountsList",
          args,
          false,
        ),
    },
    "activateResource": {
      description:
        "Resolve the token to get the SaaS resource ID and activate the SaaS resource",
      arguments: z.object({
        "saasGuid": z.string().describe(
          "SaaS guid for Activate and Validate SaaS Resource",
        ).nullish(),
        "publisherId": z.string().describe("Publisher Id for NewRelic resource")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["activateResource"],
          OPS["activateResource"],
          "activateResource",
          args,
          false,
        ),
    },
    "organizationsList": {
      description:
        "Lists all the New Relic organizations linked to your email address, helping you understand the existing organizations that have been created",
      arguments: z.object({
        "userEmail": z.string().describe("User Email."),
        "location": z.string().describe("Location for NewRelic."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["organizationsList"],
          OPS["organizationsList"],
          "organizationsList",
          args,
          false,
        ),
    },
    "plansList": {
      description:
        "Lists the plans data linked to your organization, providing an overview of the available plans",
      arguments: z.object({
        "accountId": z.string().describe("Account Id.").optional(),
        "organizationId": z.string().describe("Organization Id.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["plansList"],
          OPS["plansList"],
          "plansList",
          args,
          false,
        ),
    },
  },
};
