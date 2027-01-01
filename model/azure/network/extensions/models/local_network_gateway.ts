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

// Auto-generated extension model for @swamp/azure/network/local-network-gateway
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/localNetworkGateways.
 *
 * A common class for general resource information.
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type BodySpec,
  createOrReplace,
  deleteResource,
  listResources,
  type ModelContext,
  type OpDescriptor,
  patchResource,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/localNetworkGateways/{localNetworkGatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/localNetworkGateways/{localNetworkGatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/localNetworkGateways/{localNetworkGatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/localNetworkGateways/{localNetworkGatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/localNetworkGateways",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
      "2015-05-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "localNetworkGateways",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/localNetworkGateways/{localNetworkGatewayName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "localNetworkGatewayName": "name",
    },
    "knownApiVersions": [
      "2026-07-01",
      "2026-05-01",
      "2026-03-01",
      "2026-01-01",
      "2025-09-01",
      "2025-07-01",
      "2025-05-01",
      "2025-03-01",
      "2025-01-01",
      "2024-10-01",
      "2024-07-01",
      "2024-05-01",
      "2024-03-01",
      "2024-01-01",
      "2023-11-01",
      "2023-09-01",
      "2023-06-01",
      "2023-05-01",
      "2023-04-01",
      "2023-02-01",
      "2022-11-01",
      "2022-09-01",
      "2022-07-01",
      "2022-05-01",
      "2022-01-01",
      "2021-08-01",
      "2021-05-01",
      "2021-03-01",
      "2021-02-01",
      "2020-11-01",
      "2020-08-01",
      "2020-07-01",
      "2020-06-01",
      "2020-05-01",
      "2020-04-01",
      "2020-03-01",
      "2019-12-01",
      "2019-11-01",
      "2019-09-01",
      "2019-08-01",
      "2019-07-01",
      "2019-06-01",
      "2019-04-01",
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
      "2018-07-01",
      "2018-06-01",
      "2018-04-01",
      "2018-02-01",
      "2018-01-01",
      "2017-11-01",
      "2017-10-01",
      "2017-09-01",
      "2017-08-01",
      "2017-06-01",
      "2017-03-01",
      "2016-12-01",
      "2016-09-01",
      "2016-06-01",
      "2016-03-30",
      "2015-06-15",
      "2015-05-01-preview",
    ],
    "fieldVersions": [
      [
        "id",
        "2015-06-15",
        null,
      ],
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "location",
        "2015-06-15",
        null,
      ],
      [
        "tags",
        "2015-06-15",
        null,
      ],
      [
        "properties",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkAddressSpace",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkAddressSpace.addressPrefixes",
        "2015-06-15",
        null,
      ],
      [
        "properties.localNetworkAddressSpace.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.localNetworkAddressSpace.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.localNetworkAddressSpace.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.localNetworkAddressSpace.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.gatewayIpAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.fqdn",
        "2019-12-01",
        null,
      ],
      [
        "properties.bgpSettings",
        "2015-06-15",
        null,
      ],
      [
        "properties.bgpSettings.asn",
        "2015-06-15",
        null,
      ],
      [
        "properties.bgpSettings.bgpPeeringAddress",
        "2015-06-15",
        null,
      ],
      [
        "properties.bgpSettings.peerWeight",
        "2015-06-15",
        null,
      ],
      [
        "properties.bgpSettings.bgpPeeringAddresses",
        "2019-12-01",
        null,
      ],
      [
        "properties.bgpSettings.bgpPeeringAddresses[].ipconfigurationId",
        "2019-12-01",
        null,
      ],
      [
        "properties.bgpSettings.bgpPeeringAddresses[].customBgpIpAddresses",
        "2019-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IpamPoolPrefixAllocationPoolInput = z.object({
  "id": z.string().describe(
    "Resource id of the associated Azure IpamPool resource.",
  ).nullish(),
});

const IpamPoolPrefixAllocationInput = z.object({
  "pool": IpamPoolPrefixAllocationPoolInput.nullish(),
  "numberOfIpAddresses": z.string().describe(
    "Number of IP addresses to allocate.",
  ).nullish(),
});

const AddressSpaceInput = z.object({
  "addressPrefixes": z.array(z.string()).describe(
    "A list of address blocks reserved for this virtual network in CIDR notation.",
  ).nullish(),
  "ipamPoolPrefixAllocations": z.array(IpamPoolPrefixAllocationInput).describe(
    "A list of IPAM Pools allocating IP address prefixes.",
  ).nullish(),
});

const IPConfigurationBgpPeeringAddressInput = z.object({
  "ipconfigurationId": z.string().describe(
    "The ID of IP configuration which belongs to gateway.",
  ).nullish(),
  "customBgpIpAddresses": z.array(z.string()).describe(
    "The list of custom BGP peering addresses which belong to IP configuration.",
  ).nullish(),
});

const BgpSettingsInput = z.object({
  "asn": z.number().int().describe("The BGP speaker's ASN.").nullish(),
  "bgpPeeringAddress": z.string().describe(
    "The BGP peering address and BGP identifier of this BGP speaker.",
  ).nullish(),
  "peerWeight": z.number().int().describe(
    "The weight added to routes learned from this BGP speaker.",
  ).nullish(),
  "bgpPeeringAddresses": z.array(IPConfigurationBgpPeeringAddressInput)
    .describe(
      "BGP peering address with IP configuration ID for virtual network gateway.",
    ).nullish(),
});

const LocalNetworkGatewayPropertiesFormatInput = z.object({
  "localNetworkAddressSpace": AddressSpaceInput.describe(
    "Local network site address space.",
  ).nullish(),
  "gatewayIpAddress": z.string().describe(
    "IP address of local network gateway.",
  ).nullish(),
  "fqdn": z.string().describe("FQDN of local network gateway.").nullish(),
  "bgpSettings": BgpSettingsInput.describe(
    "Local network gateway's BGP speaker settings.",
  ).nullish(),
});

const IpamPoolPrefixAllocationPoolCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const IpamPoolPrefixAllocationCreate: z.ZodType = z.object({
  "pool": IpamPoolPrefixAllocationPoolCreate.nullish(),
  "numberOfIpAddresses": z.string().nullish(),
});

const AddressSpaceCreate: z.ZodType = z.object({
  "addressPrefixes": z.array(z.string()).nullish(),
  "ipamPoolPrefixAllocations": z.array(IpamPoolPrefixAllocationCreate)
    .nullish(),
});

const IPConfigurationBgpPeeringAddressCreate: z.ZodType = z.object({
  "ipconfigurationId": z.string().nullish(),
  "customBgpIpAddresses": z.array(z.string()).nullish(),
});

const BgpSettingsCreate: z.ZodType = z.object({
  "asn": z.number().int().nullish(),
  "bgpPeeringAddress": z.string().nullish(),
  "peerWeight": z.number().int().nullish(),
  "bgpPeeringAddresses": z.array(IPConfigurationBgpPeeringAddressCreate)
    .nullish(),
});

const LocalNetworkGatewayPropertiesFormatCreate: z.ZodType = z.object({
  "localNetworkAddressSpace": AddressSpaceCreate.nullish(),
  "gatewayIpAddress": z.string().nullish(),
  "fqdn": z.string().nullish(),
  "bgpSettings": BgpSettingsCreate.nullish(),
});

const IpamPoolPrefixAllocationPool = z.looseObject({
  "id": z.string().describe(
    "Resource id of the associated Azure IpamPool resource.",
  ).nullish(),
});

const IpamPoolPrefixAllocation = z.looseObject({
  "pool": IpamPoolPrefixAllocationPool.nullish(),
  "numberOfIpAddresses": z.string().describe(
    "Number of IP addresses to allocate.",
  ).nullish(),
  "allocatedAddressPrefixes": z.array(z.string()).describe(
    "List of assigned IP address prefixes in the IpamPool of the associated resource.",
  ).nullish(),
});

const AddressSpace = z.looseObject({
  "addressPrefixes": z.array(z.string()).describe(
    "A list of address blocks reserved for this virtual network in CIDR notation.",
  ).nullish(),
  "ipamPoolPrefixAllocations": z.array(IpamPoolPrefixAllocation).describe(
    "A list of IPAM Pools allocating IP address prefixes.",
  ).nullish(),
});

const IPConfigurationBgpPeeringAddress = z.looseObject({
  "ipconfigurationId": z.string().describe(
    "The ID of IP configuration which belongs to gateway.",
  ).nullish(),
  "defaultBgpIpAddresses": z.array(z.string()).describe(
    "The list of default BGP peering addresses which belong to IP configuration.",
  ).nullish(),
  "customBgpIpAddresses": z.array(z.string()).describe(
    "The list of custom BGP peering addresses which belong to IP configuration.",
  ).nullish(),
  "tunnelIpAddresses": z.array(z.string()).describe(
    "The list of tunnel public IP addresses which belong to IP configuration.",
  ).nullish(),
});

const BgpSettings = z.looseObject({
  "asn": z.number().int().describe("The BGP speaker's ASN.").nullish(),
  "bgpPeeringAddress": z.string().describe(
    "The BGP peering address and BGP identifier of this BGP speaker.",
  ).nullish(),
  "peerWeight": z.number().int().describe(
    "The weight added to routes learned from this BGP speaker.",
  ).nullish(),
  "bgpPeeringAddresses": z.array(IPConfigurationBgpPeeringAddress).describe(
    "BGP peering address with IP configuration ID for virtual network gateway.",
  ).nullish(),
});

const LocalNetworkGatewayPropertiesFormat = z.looseObject({
  "localNetworkAddressSpace": AddressSpace.describe(
    "Local network site address space.",
  ).nullish(),
  "gatewayIpAddress": z.string().describe(
    "IP address of local network gateway.",
  ).nullish(),
  "fqdn": z.string().describe("FQDN of local network gateway.").nullish(),
  "bgpSettings": BgpSettings.describe(
    "Local network gateway's BGP speaker settings.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the local network gateway resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the local network gateway resource.",
  ).nullish(),
});

const LocalNetworkGateway = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the local network gateway.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": LocalNetworkGatewayPropertiesFormat.describe(
    "Properties of the local network gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": LocalNetworkGatewayPropertiesFormatCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["properties"];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

/** The PATCH body: the Update-visible fields of the global arguments. */
const UPDATE_BODY: BodySpec = { schema: UpdateBodySchema };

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
  "resourceGroupName": z.string().describe("Path parameter resourceGroupName.")
    .optional(),
  "name": z.string().describe(
    "Name of the local-network-gateway (path parameter localNetworkGatewayName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": LocalNetworkGatewayPropertiesFormatInput.describe(
    "Properties of the local network gateway.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/localNetworkGateways. Registered at `@swamp/azure/network/local-network-gateway`. */
export const model = {
  type: "@swamp/azure/network/local-network-gateway",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "No schema changes",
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
      toVersion: "2026.12.23.1",
      description: "API versions added: 2026-07-01",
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
        "Microsoft.Network/localNetworkGateways as last read from Azure",
      schema: LocalNetworkGateway,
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
        "A local-network-gateway found by list, named from its ARM ID",
      schema: LocalNetworkGateway,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the local-network-gateway, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        createOrReplace(
          context,
          RESOURCE,
          OPS.create,
          CREATE_BODY,
          REQUIRED,
          args,
        ),
    },
    get: {
      description:
        "Gets the specified local network gateway in a resource group.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the local-network-gateway is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a local network gateway tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified local network gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List local-network-gateway resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
