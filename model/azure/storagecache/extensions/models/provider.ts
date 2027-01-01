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

// Auto-generated extension model for @swamp/azure/storagecache/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.StorageCache operations with no resource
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
  "checkAmlFSSubnets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StorageCache/checkAmlFSSubnets",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "filesystemSubnet",
        "wire": "filesystemSubnet",
      },
      {
        "arg": "storageCapacityTiB",
        "wire": "storageCapacityTiB",
      },
      {
        "arg": "sku",
        "wire": "sku",
      },
      {
        "arg": "location",
        "wire": "location",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
  },
  "getRequiredAmlFSSubnetsSize": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StorageCache/getRequiredAmlFSSubnetsSize",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "storageCapacityTiB",
        "wire": "storageCapacityTiB",
      },
      {
        "arg": "sku",
        "wire": "sku",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
  },
  "ascUsagesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StorageCache/locations/{location}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "skusList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StorageCache/skus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
  "usageModelsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.StorageCache/usageModels",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "checkAmlFSSubnets": {
    "provider": "Microsoft.StorageCache",
    "resourceType": "checkAmlFSSubnets",
    "instancePath": "/providers/Microsoft.StorageCache/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "getRequiredAmlFSSubnetsSize": {
    "provider": "Microsoft.StorageCache",
    "resourceType": "getRequiredAmlFSSubnetsSize",
    "instancePath": "/providers/Microsoft.StorageCache/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
    ],
    "fieldVersions": [],
  },
  "ascUsagesList": {
    "provider": "Microsoft.StorageCache",
    "resourceType": "locations/usages",
    "instancePath": "/providers/Microsoft.StorageCache/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
    ],
    "fieldVersions": [],
  },
  "skusList": {
    "provider": "Microsoft.StorageCache",
    "resourceType": "skus",
    "instancePath": "/providers/Microsoft.StorageCache/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "usageModelsList": {
    "provider": "Microsoft.StorageCache",
    "resourceType": "usageModels",
    "instancePath": "/providers/Microsoft.StorageCache/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-08-01",
      "2026-01-01",
      "2025-07-01",
      "2024-07-01",
      "2024-03-01",
      "2023-11-01-preview",
      "2023-05-01",
      "2023-03-01-preview",
      "2023-01-01",
      "2022-05-01",
      "2022-01-01",
      "2021-09-01",
      "2021-05-01",
      "2021-03-01",
      "2020-10-01",
      "2020-03-01",
      "2019-11-01",
      "2019-08-01-preview",
    ],
    "fieldVersions": [],
  },
};

const SkuNameInput = z.object({
  "name": z.string().describe(
    "SKU name for this resource. Set at create; cannot change.",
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

/** Swamp extension model for Microsoft.StorageCache operations. Registered at `@swamp/azure/storagecache/provider`. */
export const model = {
  type: "@swamp/azure/storagecache/provider",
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
    "checkAmlFSSubnets": {
      description:
        "Check that subnets will be valid for AML file system create calls.",
      arguments: z.object({
        "filesystemSubnet": z.string().describe(
          "Subnet used for managing the AML file system and for client-facing operations. This subnet should have at least a /24 subnet mask within the VNET's address space.",
        ).nullish(),
        "storageCapacityTiB": z.number().describe(
          "The size of the AML file system, in TiB.",
        ).nullish(),
        "sku": SkuNameInput.describe("SKU for the resource.").nullish(),
        "location": z.string().describe(
          "Region that the AML file system will be created in. Set at create; cannot change.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkAmlFSSubnets"],
          OPS["checkAmlFSSubnets"],
          "checkAmlFSSubnets",
          args,
          false,
        ),
    },
    "getRequiredAmlFSSubnetsSize": {
      description:
        "Get the number of available IP addresses needed for the AML file system information provided.",
      arguments: z.object({
        "storageCapacityTiB": z.number().describe(
          "The size of the AML file system, in TiB.",
        ).nullish(),
        "sku": SkuNameInput.describe("SKU for the resource.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getRequiredAmlFSSubnetsSize"],
          OPS["getRequiredAmlFSSubnetsSize"],
          "getRequiredAmlFSSubnetsSize",
          args,
          false,
        ),
    },
    "ascUsagesList": {
      description: "Gets the quantity used and quota limit for resources",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["ascUsagesList"],
          OPS["ascUsagesList"],
          "ascUsagesList",
          args,
          false,
        ),
    },
    "skusList": {
      description:
        "Get the list of StorageCache.Cache SKUs available to this subscription.",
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
    "usageModelsList": {
      description:
        "Get the list of cache usage models available to this subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["usageModelsList"],
          OPS["usageModelsList"],
          "usageModelsList",
          args,
          false,
        ),
    },
  },
};
