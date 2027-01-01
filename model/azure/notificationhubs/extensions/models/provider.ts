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

// Auto-generated extension model for @swamp/azure/notificationhubs/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.NotificationHubs operations with no resource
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
  "checkAvailability": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.NotificationHubs/checkNamespaceAvailability",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "name",
        "wire": "name",
      },
      {
        "arg": "location",
        "wire": "location",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "isAvailiable",
        "wire": "isAvailiable",
      },
      {
        "arg": "sku",
        "wire": "sku",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkAvailability": {
    "provider": "Microsoft.NotificationHubs",
    "resourceType": "checkNamespaceAvailability",
    "instancePath": "/providers/Microsoft.NotificationHubs/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2023-10-01-preview",
      "2023-09-01",
      "2023-01-01-preview",
      "2017-04-01",
      "2016-03-01",
      "2014-09-01",
    ],
    "fieldVersions": [],
  },
};

const SkuInput = z.object({
  "name": z.string().describe(
    "Namespace SKU name. Known values: Free, Basic, Standard.",
  ),
  "tier": z.string().describe("Gets or sets the tier of particular sku")
    .nullish(),
  "size": z.string().describe("Gets or sets the Sku size").nullish(),
  "family": z.string().describe("Gets or sets the Sku Family").nullish(),
  "capacity": z.number().int().describe(
    "Gets or sets the capacity of the resource",
  ).nullish(),
});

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

/** Swamp extension model for Microsoft.NotificationHubs operations. Registered at `@swamp/azure/notificationhubs/provider`. */
export const model = {
  type: "@swamp/azure/notificationhubs/provider",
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
    "checkAvailability": {
      description:
        "Checks the availability of the given service namespace across all Azure subscriptions. This is useful because the domain name is created based on the service namespace name.",
      arguments: z.object({
        "name": z.string().describe("Gets or sets resource name").nullish(),
        "location": z.string().describe("Gets or sets resource location")
          .nullish(),
        "tags": z.record(z.string(), z.string().nullable()).describe(
          "Gets or sets resource tags",
        ).nullish(),
        "isAvailiable": z.boolean().describe(
          "Not used and deprecated since API version 2023-01-01-preview",
        ).nullish(),
        "sku": SkuInput.describe("The Sku description for a namespace")
          .nullish(),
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
  },
};
