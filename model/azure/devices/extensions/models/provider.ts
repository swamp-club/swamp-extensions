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

// Auto-generated extension model for @swamp/azure/devices/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Devices operations with no resource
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.Devices/checkNameAvailability",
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
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
      "2017-01-19",
      "2016-02-03",
    ],
  },
  "checkProvisioningServiceNameAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Devices/checkProvisioningServiceNameAvailability",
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
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
  },
  "getSubscriptionQuota": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Devices/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkNameAvailability": {
    "provider": "Microsoft.Devices",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.Devices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
      "2018-01-22",
      "2017-07-01",
      "2017-01-19",
      "2016-02-03",
    ],
    "fieldVersions": [],
  },
  "checkProvisioningServiceNameAvailability": {
    "provider": "Microsoft.Devices",
    "resourceType": "checkProvisioningServiceNameAvailability",
    "instancePath": "/providers/Microsoft.Devices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-08-31",
      "2026-06-01-preview",
      "2026-03-01-preview",
      "2025-02-01-preview",
      "2023-03-01-preview",
      "2022-12-12",
      "2022-02-05",
      "2021-10-15",
      "2020-09-01-preview",
      "2020-03-01",
      "2020-01-01",
      "2018-01-22",
      "2017-11-15",
      "2017-08-21-preview",
    ],
    "fieldVersions": [],
  },
  "getSubscriptionQuota": {
    "provider": "Microsoft.Devices",
    "resourceType": "usages",
    "instancePath": "/providers/Microsoft.Devices/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-01-preview",
      "2026-05-01-preview",
      "2026-03-01-preview",
      "2025-08-01-preview",
      "2023-06-30-preview",
      "2023-06-30",
      "2022-11-15-preview",
      "2022-04-30-preview",
      "2021-07-02-preview",
      "2021-07-02",
      "2021-07-01-preview",
      "2021-07-01",
      "2021-03-31",
      "2021-03-03-preview",
      "2021-02-01-preview",
      "2020-08-31-preview",
      "2020-08-31",
      "2020-08-01",
      "2020-07-10-preview",
      "2020-06-15",
      "2020-04-01",
      "2020-03-01",
      "2019-11-04",
      "2019-07-01-preview",
      "2019-03-22-preview",
      "2019-03-22",
      "2018-12-01-preview",
      "2018-04-01",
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

/** Swamp extension model for Microsoft.Devices operations. Registered at `@swamp/azure/devices/provider`. */
export const model = {
  type: "@swamp/azure/devices/provider",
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
      description: "Check if an IoT hub name is available.",
      arguments: z.object({
        "name": z.string().describe("The name of the IoT hub to check.")
          .nullish(),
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
    "checkProvisioningServiceNameAvailability": {
      description:
        "Check if a provisioning service name is available. This will validate if the name is syntactically valid and if the name is usable",
      arguments: z.object({
        "name": z.string().describe(
          "The name of the Provisioning Service to check.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkProvisioningServiceNameAvailability"],
          OPS["checkProvisioningServiceNameAvailability"],
          "checkProvisioningServiceNameAvailability",
          args,
          false,
        ),
    },
    "getSubscriptionQuota": {
      description:
        "Get the number of free and paid iot hubs in the subscription",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getSubscriptionQuota"],
          OPS["getSubscriptionQuota"],
          "getSubscriptionQuota",
          args,
          false,
        ),
    },
  },
};
