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

// Auto-generated extension model for @swamp/azure/network-admin/provider
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network.Admin operations with no resource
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
  "onPremLocationsList": {
    "verb": "GET",
    "path": "/providers/Microsoft.Network.Admin/locations",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-06-15",
    ],
  },
  "loadBalancersList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network.Admin/adminLoadBalancers",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$inlineCount",
        "wire": "$inlineCount",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-06-15",
    ],
  },
  "resourceProviderStateGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network.Admin/adminOverview",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-06-15",
    ],
  },
  "publicIPAddressesList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network.Admin/adminPublicIpAddresses",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$inlineCount",
        "wire": "$inlineCount",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-06-15",
    ],
  },
  "virtualNetworkGatewayConnectionsList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network.Admin/adminVirtualNetworkGatewayConnections",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-02-01",
    ],
  },
  "virtualNetworksList": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network.Admin/adminVirtualNetworks",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
      },
      {
        "arg": "$orderBy",
        "wire": "$orderBy",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$inlineCount",
        "wire": "$inlineCount",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-06-15",
    ],
  },
};

/** One descriptor per method: the provider and the type its path names. */
const RES: Record<string, ResourceDescriptor> = {
  "onPremLocationsList": {
    "provider": "Microsoft.Network.Admin",
    "resourceType": "locations",
    "instancePath": "/providers/Microsoft.Network.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  "loadBalancersList": {
    "provider": "Microsoft.Network.Admin",
    "resourceType": "adminLoadBalancers",
    "instancePath": "/providers/Microsoft.Network.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  "resourceProviderStateGet": {
    "provider": "Microsoft.Network.Admin",
    "resourceType": "adminOverview",
    "instancePath": "/providers/Microsoft.Network.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  "publicIPAddressesList": {
    "provider": "Microsoft.Network.Admin",
    "resourceType": "adminPublicIpAddresses",
    "instancePath": "/providers/Microsoft.Network.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-06-15",
    ],
    "fieldVersions": [],
  },
  "virtualNetworkGatewayConnectionsList": {
    "provider": "Microsoft.Network.Admin",
    "resourceType": "adminVirtualNetworkGatewayConnections",
    "instancePath": "/providers/Microsoft.Network.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2022-02-01",
    ],
    "fieldVersions": [],
  },
  "virtualNetworksList": {
    "provider": "Microsoft.Network.Admin",
    "resourceType": "adminVirtualNetworks",
    "instancePath": "/providers/Microsoft.Network.Admin/provider",
    "pathParams": {
      "subscriptionId": "subscriptionId",
    },
    "knownApiVersions": [
      "2015-06-15",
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

/** Swamp extension model for Microsoft.Network.Admin operations. Registered at `@swamp/azure/network-admin/provider`. */
export const model = {
  type: "@swamp/azure/network-admin/provider",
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
    "onPremLocationsList": {
      description: "Returns the list of supported locations",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["onPremLocationsList"],
          OPS["onPremLocationsList"],
          "onPremLocationsList",
          args,
          false,
        ),
    },
    "loadBalancersList": {
      description: "Get a list of all load balancers.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter parameter.").optional(),
        "$orderBy": z.string().describe("OData orderBy parameter.").optional(),
        "$top": z.string().describe("OData top parameter.").optional(),
        "$skip": z.string().describe("OData skip parameter.").optional(),
        "$inlineCount": z.string().describe("OData inline count parameter.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["loadBalancersList"],
          OPS["loadBalancersList"],
          "loadBalancersList",
          args,
          false,
        ),
    },
    "resourceProviderStateGet": {
      description:
        "Get an overview of the state of the network resource provider.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["resourceProviderStateGet"],
          OPS["resourceProviderStateGet"],
          "resourceProviderStateGet",
          args,
          false,
        ),
    },
    "publicIPAddressesList": {
      description: "List of public IP addresses.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter parameter.").optional(),
        "$orderBy": z.string().describe("OData orderBy parameter.").optional(),
        "$top": z.string().describe("OData top parameter.").optional(),
        "$skip": z.string().describe("OData skip parameter.").optional(),
        "$inlineCount": z.string().describe("OData inline count parameter.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["publicIPAddressesList"],
          OPS["publicIPAddressesList"],
          "publicIPAddressesList",
          args,
          false,
        ),
    },
    "virtualNetworkGatewayConnectionsList": {
      description: "Returns a list of all Virtual Network Gateway Connections.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter parameter.").optional(),
        "$orderBy": z.string().describe("OData orderBy parameter.").optional(),
        "$top": z.string().describe("OData top parameter.").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualNetworkGatewayConnectionsList"],
          OPS["virtualNetworkGatewayConnectionsList"],
          "virtualNetworkGatewayConnectionsList",
          args,
          false,
        ),
    },
    "virtualNetworksList": {
      description: "Get a list of all virtual networks.",
      arguments: z.object({
        "$filter": z.string().describe("OData filter parameter.").optional(),
        "$orderBy": z.string().describe("OData orderBy parameter.").optional(),
        "$top": z.string().describe("OData top parameter.").optional(),
        "$skip": z.string().describe("OData skip parameter.").optional(),
        "$inlineCount": z.string().describe("OData inline count parameter.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RES["virtualNetworksList"],
          OPS["virtualNetworksList"],
          "virtualNetworksList",
          args,
          false,
        ),
    },
  },
};
