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

// Auto-generated extension model for @swamp/azure/servicefabric/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceFabric operations with no resource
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
  "clusterVersionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/clusterVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listByEnvironment": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/environments/{environment}/clusterVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
    "pathArgs": {
      "location": "location",
      "environment": "environment",
    },
  },
  "managedClusterVersionListByEnvironment": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/environments/{environment}/managedClusterVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
    ],
    "pathArgs": {
      "location": "location",
      "environment": "environment",
    },
  },
  "managedClusterVersionList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedClusterVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "managedUnsupportedVMSizesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/locations/{location}/managedUnsupportedVMSizes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listByOS": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ServiceFabric/managedclusters/locations/{location}/osType/{osType}/clusterVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2020-01-01-preview",
    ],
    "pathArgs": {
      "location": "location",
      "osType": "osType",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "clusterVersionsList": {
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "locations/clusterVersions",
    "instancePath": "/providers/Microsoft.ServiceFabric/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
    "fieldVersions": [],
  },
  "listByEnvironment": {
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "locations/environments/clusterVersions",
    "instancePath": "/providers/Microsoft.ServiceFabric/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-03-01-preview",
      "2023-11-01-preview",
      "2021-06-01",
      "2020-12-01-preview",
      "2020-03-01",
      "2019-11-01-preview",
      "2019-06-01-preview",
      "2019-03-01-preview",
      "2019-03-01",
      "2018-02-01",
      "2017-07-01-preview",
      "2016-09-01",
    ],
    "fieldVersions": [],
  },
  "managedClusterVersionListByEnvironment": {
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "locations/environments/managedClusterVersions",
    "instancePath": "/providers/Microsoft.ServiceFabric/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
    ],
    "fieldVersions": [],
  },
  "managedClusterVersionList": {
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "locations/managedClusterVersions",
    "instancePath": "/providers/Microsoft.ServiceFabric/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
      "2021-07-01-preview",
      "2021-05-01",
    ],
    "fieldVersions": [],
  },
  "managedUnsupportedVMSizesList": {
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "locations/managedUnsupportedVMSizes",
    "instancePath": "/providers/Microsoft.ServiceFabric/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-05-01-preview",
      "2026-02-01",
      "2025-10-01-preview",
      "2025-06-01-preview",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2024-09-01-preview",
      "2024-06-01-preview",
      "2024-04-01",
      "2024-02-01-preview",
      "2023-12-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-03-01-preview",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-08-01-preview",
      "2022-06-01-preview",
      "2022-02-01-preview",
      "2022-01-01",
      "2021-11-01-preview",
      "2021-09-01-privatepreview",
    ],
    "fieldVersions": [],
  },
  "listByOS": {
    "provider": "Microsoft.ServiceFabric",
    "resourceType": "managedclusters/locations/osType/clusterVersions",
    "instancePath": "/providers/Microsoft.ServiceFabric/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2020-01-01-preview",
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

/** Swamp extension model for Microsoft.ServiceFabric operations. Registered at `@swamp/azure/servicefabric/provider`. */
export const model = {
  type: "@swamp/azure/servicefabric/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: listByEnvironment, managedClusterVersionListByEnvironment, listByOS",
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
    "clusterVersionsList": {
      description:
        "Gets all available code versions for Service Fabric cluster resources by location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["clusterVersionsList"],
          OPS["clusterVersionsList"],
          "clusterVersionsList",
          args,
          false,
        ),
    },
    "listByEnvironment": {
      description:
        "Gets all available code versions for Service Fabric cluster resources by environment.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "environment": z.string().describe("Path parameter environment."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByEnvironment"],
          OPS["listByEnvironment"],
          "listByEnvironment",
          args,
          false,
        ),
    },
    "managedClusterVersionListByEnvironment": {
      description:
        "Gets all available code versions for Service Fabric cluster resources by environment.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "environment": z.string().describe("Path parameter environment."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["managedClusterVersionListByEnvironment"],
          OPS["managedClusterVersionListByEnvironment"],
          "managedClusterVersionListByEnvironment",
          args,
          false,
        ),
    },
    "managedClusterVersionList": {
      description:
        "Gets all available code versions for Service Fabric cluster resources by location.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["managedClusterVersionList"],
          OPS["managedClusterVersionList"],
          "managedClusterVersionList",
          args,
          false,
        ),
    },
    "managedUnsupportedVMSizesList": {
      description:
        "Get the lists of unsupported vm sizes for Service Fabric Managed Clusters.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["managedUnsupportedVMSizesList"],
          OPS["managedUnsupportedVMSizesList"],
          "managedUnsupportedVMSizesList",
          args,
          false,
        ),
    },
    "listByOS": {
      description:
        "Gets all available code versions for Service Fabric cluster resources by OS type.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
        "osType": z.string().describe("Path parameter osType."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByOS"],
          OPS["listByOS"],
          "listByOS",
          args,
          false,
        ),
    },
  },
};
