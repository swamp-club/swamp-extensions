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

// Auto-generated extension model for @swamp/azure/containerinstance/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerInstance operations with no resource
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
  "containerGroupsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerInstance/containerGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2021-07-01",
      "2021-03-01",
      "2020-11-01",
      "2019-12-01",
      "2018-10-01",
      "2018-09-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01-preview",
      "2017-12-01-preview",
      "2017-10-01-preview",
      "2017-08-01-preview",
    ],
  },
  "listCachedImages": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerInstance/locations/{location}/cachedImages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2021-07-01",
      "2021-03-01",
      "2020-11-01",
      "2019-12-01",
      "2018-10-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listCapabilities": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerInstance/locations/{location}/capabilities",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2021-07-01",
      "2021-03-01",
      "2020-11-01",
      "2019-12-01",
      "2018-10-01",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listUsage": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ContainerInstance/locations/{location}/usages",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2021-07-01",
      "2021-03-01",
      "2020-11-01",
      "2019-12-01",
      "2018-10-01",
      "2018-09-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01-preview",
      "2017-12-01-preview",
    ],
    "pathArgs": {
      "location": "location",
    },
  },
  "listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerInstance/containerGroups",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2021-07-01",
      "2021-03-01",
      "2020-11-01",
      "2019-12-01",
      "2018-10-01",
      "2018-09-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01-preview",
      "2017-12-01-preview",
      "2017-10-01-preview",
      "2017-08-01-preview",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
    },
  },
  "subnetServiceAssociationLinkDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/subnets/{subnetName}/providers/Microsoft.ContainerInstance/serviceAssociationLinks/default",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2018-10-01",
    ],
    "pathArgs": {
      "resourceGroupName": "resourceGroupName",
      "virtualNetworkName": "virtualNetworkName",
      "subnetName": "subnetName",
    },
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "containerGroupsList": {
    "provider": "Microsoft.ContainerInstance",
    "resourceType": "containerGroups",
    "instancePath": "/providers/Microsoft.ContainerInstance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2021-07-01",
      "2021-03-01",
      "2020-11-01",
      "2019-12-01",
      "2018-10-01",
      "2018-09-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01-preview",
      "2017-12-01-preview",
      "2017-10-01-preview",
      "2017-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "listCachedImages": {
    "provider": "Microsoft.ContainerInstance",
    "resourceType": "locations/cachedImages",
    "instancePath": "/providers/Microsoft.ContainerInstance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2021-07-01",
      "2021-03-01",
      "2020-11-01",
      "2019-12-01",
      "2018-10-01",
    ],
    "fieldVersions": [],
  },
  "listCapabilities": {
    "provider": "Microsoft.ContainerInstance",
    "resourceType": "locations/capabilities",
    "instancePath": "/providers/Microsoft.ContainerInstance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2021-07-01",
      "2021-03-01",
      "2020-11-01",
      "2019-12-01",
      "2018-10-01",
    ],
    "fieldVersions": [],
  },
  "listUsage": {
    "provider": "Microsoft.ContainerInstance",
    "resourceType": "locations/usages",
    "instancePath": "/providers/Microsoft.ContainerInstance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2021-07-01",
      "2021-03-01",
      "2020-11-01",
      "2019-12-01",
      "2018-10-01",
      "2018-09-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01-preview",
      "2017-12-01-preview",
    ],
    "fieldVersions": [],
  },
  "listByResourceGroup": {
    "provider": "Microsoft.ContainerInstance",
    "resourceType": "containerGroups",
    "instancePath": "/providers/Microsoft.ContainerInstance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2021-07-01",
      "2021-03-01",
      "2020-11-01",
      "2019-12-01",
      "2018-10-01",
      "2018-09-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01-preview",
      "2017-12-01-preview",
      "2017-10-01-preview",
      "2017-08-01-preview",
    ],
    "fieldVersions": [],
  },
  "subnetServiceAssociationLinkDelete": {
    "provider": "Microsoft.ContainerInstance",
    "resourceType": "serviceAssociationLinks/default",
    "instancePath": "/providers/Microsoft.ContainerInstance/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-06-01-preview",
      "2025-09-01",
      "2024-11-01-preview",
      "2024-10-01-preview",
      "2024-09-01-preview",
      "2024-05-01-preview",
      "2023-05-01",
      "2023-02-01-preview",
      "2022-10-01-preview",
      "2022-09-01",
      "2021-10-01",
      "2021-09-01",
      "2018-10-01",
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

/** Swamp extension model for Microsoft.ContainerInstance operations. Registered at `@swamp/azure/containerinstance/provider`. */
export const model = {
  type: "@swamp/azure/containerinstance/provider",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.21.2",
      description: "Methods added: subnetServiceAssociationLinkDelete",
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
    "containerGroupsList": {
      description:
        "Get a list of container groups in the specified subscription. This operation returns properties of each container group including containers, image registry credentials, restart policy, IP address type, OS type, state, and volumes.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["containerGroupsList"],
          OPS["containerGroupsList"],
          "containerGroupsList",
          args,
          false,
          "secretResult",
        ),
    },
    "listCachedImages": {
      description:
        "Get the list of cached images on specific OS type for a subscription in a region.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listCachedImages"],
          OPS["listCachedImages"],
          "listCachedImages",
          args,
          false,
        ),
    },
    "listCapabilities": {
      description: "Get the list of CPU/memory/GPU capabilities of a region.",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listCapabilities"],
          OPS["listCapabilities"],
          "listCapabilities",
          args,
          false,
        ),
    },
    "listUsage": {
      description: "Get the usage for a subscription",
      arguments: z.object({
        "location": z.string().describe("Path parameter location."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listUsage"],
          OPS["listUsage"],
          "listUsage",
          args,
          false,
        ),
    },
    "listByResourceGroup": {
      description:
        "Get a list of container groups in a specified subscription and resource group. This operation returns properties of each container group including containers, image registry credentials, restart policy, IP address type, OS type, state, and volumes.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["listByResourceGroup"],
          OPS["listByResourceGroup"],
          "listByResourceGroup",
          args,
          false,
          "secretResult",
        ),
    },
    "subnetServiceAssociationLinkDelete": {
      description:
        "Delete container group virtual network association links. The operation does not delete other resources provided by the user.",
      arguments: z.object({
        "resourceGroupName": z.string().describe(
          "Path parameter resourceGroupName.",
        ),
        "virtualNetworkName": z.string().describe(
          "Path parameter virtualNetworkName.",
        ),
        "subnetName": z.string().describe("Path parameter subnetName."),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["subnetServiceAssociationLinkDelete"],
          OPS["subnetServiceAssociationLinkDelete"],
          "subnetServiceAssociationLinkDelete",
          args,
          false,
        ),
    },
  },
};
