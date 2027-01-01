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

// Auto-generated extension model for @swamp/azure/hybridnetwork/network-function-vendor-vendor-sku
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HybridNetwork/networkFunctionVendors/vendorSkus.
 *
 * Lists information about network function vendor sku details.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  listResources,
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/networkFunctionVendors/{vendorName}/vendorSkus/{vendorSkuName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
  "list:listByVendor": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/networkFunctionVendors/{vendorName}/vendorSkus",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HybridNetwork",
    "resourceType": "networkFunctionVendors/vendorSkus",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HybridNetwork/networkFunctionVendors/{vendorName}/vendorSkus/{vendorSkuName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "vendorName": "vendorName",
      "vendorSkuName": "name",
    },
    "knownApiVersions": [
      "2022-01-01-preview",
      "2021-05-01",
      "2020-01-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const NetworkInterfaceIPConfiguration = z.looseObject({
  "ipAllocationMethod": z.string().describe("IP address allocation method.")
    .nullish(),
  "ipAddress": z.string().describe("The value of the IP address.").nullish(),
  "subnet": z.string().describe("The value of the subnet.").nullish(),
  "gateway": z.string().describe("The value of the gateway.").nullish(),
  "ipVersion": z.string().describe("IP address version.").nullish(),
  "dnsServers": z.array(z.string()).describe(
    "The list of DNS servers IP addresses.",
  ).nullish(),
});

const NetworkInterface = z.looseObject({
  "networkInterfaceName": z.string().describe(
    "The name of the network interface.",
  ).nullish(),
  "macAddress": z.string().describe("The MAC address of the network interface.")
    .nullish(),
  "ipConfigurations": z.array(NetworkInterfaceIPConfiguration).describe(
    "A list of IP configurations of the network interface.",
  ).nullish(),
  "vmSwitchType": z.string().describe("The type of the VM switch.").nullish(),
});

const NetworkFunctionSkuRoleDetails = z.looseObject({
  "roleName": z.string().describe("The name of the network function role.")
    .nullish(),
  "userDataTemplate": z.unknown().describe(
    "The user data template for customers.",
  ).nullish(),
  "userDataParameters": z.unknown().describe(
    "The user parameters for customers.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterface).describe(
    "The network interface configuration.",
  ).nullish(),
});

const NetworkFunctionSkuDetails = z.looseObject({
  "skuType": z.string().describe("The network function sku type.").nullish(),
  "value": z.array(NetworkFunctionSkuRoleDetails).describe(
    "The network function sku role details.",
  ).nullish(),
  "nextLink": z.string().describe("The URL to get the next set of results.")
    .nullish(),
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
  "vendorName": z.string().describe("Path parameter vendorName.").optional(),
  "name": z.string().describe(
    "Name of the network-function-vendor-vendor-sku (path parameter vendorSkuName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.HybridNetwork/networkFunctionVendors/vendorSkus. Registered at `@swamp/azure/hybridnetwork/network-function-vendor-vendor-sku`. */
export const model = {
  type: "@swamp/azure/hybridnetwork/network-function-vendor-vendor-sku",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, vendorName, name",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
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
    state: {
      description:
        "Microsoft.HybridNetwork/networkFunctionVendors/vendorSkus as last read from Azure",
      schema: NetworkFunctionSkuDetails,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    item: {
      description:
        "A network-function-vendor-vendor-sku found by list, named from its ARM ID",
      schema: NetworkFunctionSkuDetails,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    get: {
      description:
        "Lists information about network function vendor sku details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-function-vendor-vendor-sku is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    list: {
      description:
        "List network-function-vendor-vendor-sku resources; each is stored as an item named from its ARM ID. Operations: listByVendor.",
      arguments: z.object({
        listOperation: z.enum(["listByVendor"]).default("listByVendor")
          .describe("Which list operation to call"),
      }),
      execute: (
        args: Record<string, unknown> & { listOperation: string },
        context: ModelContext,
      ) =>
        listResources(
          context,
          RESOURCE,
          OPS["list:" + args.listOperation],
          args,
        ),
    },
  },
};
