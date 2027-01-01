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

// Auto-generated extension model for @swamp/azure/avs/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AVS operations with no resource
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
  "checkQuotaAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AVS/locations/{location}/checkQuotaAvailability",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "checkTrialAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AVS/locations/{location}/checkTrialAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "tier",
        "wire": "tier",
      },
      {
        "arg": "size",
        "wire": "size",
      },
      {
        "arg": "family",
        "wire": "family",
      },
      {
        "arg": "capacity",
        "wire": "capacity",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "checkAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AVS/locations/{location}/serviceComponents/{serviceComponentName}/checkAvailability",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-01",
      "2025-09-01",
    ],
    "pathArgs": {
      "location": "location",
      "serviceComponentName": "serviceComponentName",
    },
  },
  "skusList": {
    "verb": "GET",
    "path": "/subscriptions/{subscriptionId}/providers/Microsoft.AVS/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkQuotaAvailability": {
    "provider": "Microsoft.AVS",
    "resourceType": "locations/checkQuotaAvailability",
    "instancePath": "/providers/Microsoft.AVS/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
    "fieldVersions": [],
  },
  "checkTrialAvailability": {
    "provider": "Microsoft.AVS",
    "resourceType": "locations/checkTrialAvailability",
    "instancePath": "/providers/Microsoft.AVS/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
      "2023-09-01",
      "2023-03-01",
      "2022-05-01",
      "2021-12-01",
      "2021-06-01",
      "2021-01-01-preview",
      "2020-07-17-preview",
      "2020-03-20",
    ],
    "fieldVersions": [],
  },
  "checkAvailability": {
    "provider": "Microsoft.AVS",
    "resourceType": "locations/serviceComponents/checkAvailability",
    "instancePath": "/providers/Microsoft.AVS/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-09-01",
    ],
    "fieldVersions": [],
  },
  "skusList": {
    "provider": "Microsoft.AVS",
    "resourceType": "skus",
    "instancePath": "/providers/Microsoft.AVS/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01",
      "2025-09-01",
      "2024-09-01",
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

/** Swamp extension model for Microsoft.AVS operations. Registered at `@swamp/azure/avs/provider`. */
export const model = {
  type: "@swamp/azure/avs/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: checkAvailability",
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
    "checkQuotaAvailability": {
      description: "Return quota for subscription by region",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkQuotaAvailability"],
          OPS["checkQuotaAvailability"],
          "checkQuotaAvailability",
          args,
          false,
        ),
    },
    "checkTrialAvailability": {
      description: "Return trial status for subscription by region",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "name": z.string().describe(
          "The name of the SKU. Ex - P3. It is typically a letter+number code",
        ).nullish(),
        "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
          "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
        ).nullish(),
        "size": z.string().describe(
          "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code.",
        ).nullish(),
        "family": z.string().describe(
          "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
        ).nullish(),
        "capacity": z.number().int().describe(
          "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkTrialAvailability"],
          OPS["checkTrialAvailability"],
          "checkTrialAvailability",
          args,
          false,
        ),
    },
    "checkAvailability": {
      description: "Return service component availability",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "serviceComponentName": z.string().describe(
          "Path parameter serviceComponentName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkAvailability"],
          OPS["checkAvailability"],
          "checkAvailability",
          args,
          false,
        ),
    },
    "skusList": {
      description: "A list of SKUs.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["skusList"],
          OPS["skusList"],
          "skusList",
          args,
          false,
        ),
    },
  },
};
