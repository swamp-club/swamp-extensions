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

// Auto-generated extension model for @swamp/azure/dbforpostgresql/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.DBforPostgreSQL operations with no resource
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
  "privateDnsZoneSuffixGet": {
    "verb": "POST",
    "path": "/providers/Microsoft.DBforPostgreSQL/getPrivateDnsZoneSuffix",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-01",
    ],
  },
  "checkGlobally": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforPostgreSQL/checkNameAvailability",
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
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-02-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-11-08",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-10-05-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
  },
  "execute": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBForPostgreSql/getPrivateDnsZoneSuffix",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": true,
    "versions": [
      "2021-03-31-privatepreview",
    ],
  },
  "capabilitiesByLocationList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforPostgreSQL/locations/{locationName}/capabilities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "checkWithLocation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforPostgreSQL/locations/{locationName}/checkNameAvailability",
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
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "virtualNetworkSubnetUsageList": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforPostgreSQL/locations/{locationName}/checkVirtualNetworkSubnetUsage",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "virtualNetworkArmResourceId",
        "wire": "virtualNetworkArmResourceId",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "locationBasedPerformanceTierList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforPostgreSQL/locations/{locationName}/performanceTiers",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2017-12-01-preview",
      "2017-12-01",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "quotaUsagesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.DBforPostgreSQL/locations/{locationName}/resourceType/flexibleServers/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
    ],
    "pathArgs": {
      "locationName": "locationName",
    },
  },
  "getCachedServerNameExecute": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.DBforPostgreSQL/locations/{locationName}/getCachedServerName",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "version",
        "wire": "version",
      },
      {
        "arg": "storage",
        "wire": "storage",
      },
      {
        "arg": "sku",
        "wire": "sku",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-03-08-privatepreview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "locationName": "locationName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "privateDnsZoneSuffixGet": {
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "getPrivateDnsZoneSuffix",
    "instancePath": "/providers/Microsoft.DBforPostgreSQL/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-01",
    ],
    "fieldVersions": [],
  },
  "checkGlobally": {
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "checkNameAvailability",
    "instancePath": "/providers/Microsoft.DBforPostgreSQL/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-02-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-11-08",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-10-05-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
      "2017-12-01-preview",
      "2017-12-01",
    ],
    "fieldVersions": [],
  },
  "execute": {
    "provider": "Microsoft.DBForPostgreSql",
    "resourceType": "getPrivateDnsZoneSuffix",
    "instancePath": "/providers/Microsoft.DBForPostgreSql/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2021-03-31-privatepreview",
    ],
    "fieldVersions": [],
  },
  "capabilitiesByLocationList": {
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "locations/capabilities",
    "instancePath": "/providers/Microsoft.DBforPostgreSQL/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
    "fieldVersions": [],
  },
  "checkWithLocation": {
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "locations/checkNameAvailability",
    "instancePath": "/providers/Microsoft.DBforPostgreSQL/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
    ],
    "fieldVersions": [],
  },
  "virtualNetworkSubnetUsageList": {
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "locations/checkVirtualNetworkSubnetUsage",
    "instancePath": "/providers/Microsoft.DBforPostgreSQL/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-08-01",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
      "2023-03-01-preview",
      "2022-12-01",
      "2022-03-08-preview",
      "2022-01-20-preview",
      "2021-06-15-privatepreview",
      "2021-06-01-preview",
      "2021-06-01",
      "2021-04-10-privatepreview",
      "2020-02-14-privatepreview",
      "2020-02-14-preview",
    ],
    "fieldVersions": [],
  },
  "locationBasedPerformanceTierList": {
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "locations/performanceTiers",
    "instancePath": "/providers/Microsoft.DBforPostgreSQL/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2017-12-01-preview",
      "2017-12-01",
    ],
    "fieldVersions": [],
  },
  "quotaUsagesList": {
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "locations/resourceType/flexibleServers/usages",
    "instancePath": "/providers/Microsoft.DBforPostgreSQL/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-01-01-preview",
      "2025-08-01",
      "2025-06-01-preview",
      "2025-01-01-preview",
      "2024-11-01-preview",
      "2024-03-01-preview",
      "2023-12-01-preview",
      "2023-06-01-preview",
    ],
    "fieldVersions": [],
  },
  "getCachedServerNameExecute": {
    "provider": "Microsoft.DBforPostgreSQL",
    "resourceType": "locations/getCachedServerName",
    "instancePath": "/providers/Microsoft.DBforPostgreSQL/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-03-08-privatepreview",
    ],
    "fieldVersions": [],
  },
};

const StorageInput = z.object({
  "storageSizeGB": z.number().int().describe(
    "Max storage allowed for a server.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the sku, typically, tier + family + cores, e.g. Standard_D4s_v3.",
  ),
  "tier": z.string().describe(
    "The tier of the particular SKU, e.g. Burstable. Known values: Burstable, GeneralPurpose, MemoryOptimized.",
  ),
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

/** Swamp extension model for Microsoft.DBforPostgreSQL operations. Registered at `@swamp/azure/dbforpostgresql/provider`. */
export const model = {
  type: "@swamp/azure/dbforpostgresql/provider",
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
    "privateDnsZoneSuffixGet": {
      description: "Gets the private DNS zone suffix.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["privateDnsZoneSuffixGet"],
          OPS["privateDnsZoneSuffixGet"],
          "privateDnsZoneSuffixGet",
          args,
          false,
        ),
    },
    "checkGlobally": {
      description:
        "Checks the validity and availability of the given name, to assign it to a new server or to use it as the base name of a new pair of virtual endpoints.",
      arguments: z.object({
        "name": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkGlobally"],
          OPS["checkGlobally"],
          "checkGlobally",
          args,
          false,
        ),
    },
    "execute": {
      description: "Get private DNS zone suffix in the cloud",
      arguments: z.object({
        "body": z.string().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["execute"],
          OPS["execute"],
          "execute",
          args,
          false,
        ),
    },
    "capabilitiesByLocationList": {
      description:
        "Lists the capabilities available in a given location for a specific subscription.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["capabilitiesByLocationList"],
          OPS["capabilitiesByLocationList"],
          "capabilitiesByLocationList",
          args,
          false,
        ),
    },
    "checkWithLocation": {
      description: "Check the availability of name for resource",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
        "name": z.string().describe(
          "The name of the resource for which availability needs to be checked.",
        ).nullish(),
        "type": z.string().describe("The resource type.").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["checkWithLocation"],
          OPS["checkWithLocation"],
          "checkWithLocation",
          args,
          false,
        ),
    },
    "virtualNetworkSubnetUsageList": {
      description:
        "Lists the virtual network subnet usage for a given virtual network.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
        "virtualNetworkArmResourceId": z.string().describe(
          "Virtual network resource id.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualNetworkSubnetUsageList"],
          OPS["virtualNetworkSubnetUsageList"],
          "virtualNetworkSubnetUsageList",
          args,
          false,
        ),
    },
    "locationBasedPerformanceTierList": {
      description:
        "List all the performance tiers at specified location in a given subscription.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["locationBasedPerformanceTierList"],
          OPS["locationBasedPerformanceTierList"],
          "locationBasedPerformanceTierList",
          args,
          false,
        ),
    },
    "quotaUsagesList": {
      description:
        "Get quota usages at specified location in a given subscription.",
      arguments: z.object({
        "locationName": z.string().describe("Path parameter locationName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["quotaUsagesList"],
          OPS["quotaUsagesList"],
          "quotaUsagesList",
          args,
          false,
        ),
    },
    "getCachedServerNameExecute": {
      description: "Get available cached server name for fast provisioning",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "locationName": z.string().describe("Path parameter locationName."),
        "version": z.string().describe(
          "PostgreSQL Server version. Known values: 14, 13, 12, 11.",
        ).nullish(),
        "storage": StorageInput.describe("Storage properties of a server.")
          .nullish(),
        "sku": SkuInput.describe("The SKU (pricing tier) of the server.")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["getCachedServerNameExecute"],
          OPS["getCachedServerNameExecute"],
          "getCachedServerNameExecute",
          args,
          false,
        ),
    },
  },
};
