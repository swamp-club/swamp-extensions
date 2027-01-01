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

// Auto-generated extension model for @swamp/azure/network/virtual-network-peering
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/virtualNetworks/virtualNetworkPeerings.
 *
 * Peerings in a virtual network resource.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/virtualNetworkPeerings/{virtualNetworkPeeringName}",
    "lro": true,
    "query": [
      {
        "arg": "syncRemoteAddressSpace",
        "wire": "syncRemoteAddressSpace",
      },
    ],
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/virtualNetworkPeerings/{virtualNetworkPeeringName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/virtualNetworkPeerings/{virtualNetworkPeeringName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/virtualNetworkPeerings",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "virtualNetworks/virtualNetworkPeerings",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/virtualNetworks/{virtualNetworkName}/virtualNetworkPeerings/{virtualNetworkPeeringName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "virtualNetworkName": "virtualNetworkName",
      "virtualNetworkPeeringName": "name",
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
    ],
    "fieldVersions": [
      [
        "properties.localAddressSpace",
        "2023-11-01",
        null,
      ],
      [
        "properties.localAddressSpace.addressPrefixes",
        "2023-11-01",
        null,
      ],
      [
        "properties.localAddressSpace.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.localAddressSpace.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.localAddressSpace.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.localAddressSpace.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.localVirtualNetworkAddressSpace",
        "2023-11-01",
        null,
      ],
      [
        "properties.localVirtualNetworkAddressSpace.addressPrefixes",
        "2023-11-01",
        null,
      ],
      [
        "properties.localVirtualNetworkAddressSpace.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.localVirtualNetworkAddressSpace.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.localVirtualNetworkAddressSpace.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.localVirtualNetworkAddressSpace.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.remoteAddressSpace",
        "2017-09-01",
        null,
      ],
      [
        "properties.remoteAddressSpace.addressPrefixes",
        "2017-09-01",
        null,
      ],
      [
        "properties.remoteAddressSpace.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.remoteAddressSpace.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.remoteAddressSpace.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.remoteAddressSpace.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.remoteVirtualNetworkAddressSpace",
        "2021-02-01",
        null,
      ],
      [
        "properties.remoteVirtualNetworkAddressSpace.addressPrefixes",
        "2021-02-01",
        null,
      ],
      [
        "properties.remoteVirtualNetworkAddressSpace.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.remoteVirtualNetworkAddressSpace.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.remoteVirtualNetworkAddressSpace.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.remoteVirtualNetworkAddressSpace.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.remoteBgpCommunities",
        "2020-06-01",
        null,
      ],
      [
        "properties.remoteBgpCommunities.virtualNetworkCommunity",
        "2020-06-01",
        null,
      ],
      [
        "properties.peeringSyncLevel",
        "2021-02-01",
        null,
      ],
      [
        "properties.doNotVerifyRemoteGateways",
        "2020-08-01",
        null,
      ],
      [
        "properties.peerCompleteVnets",
        "2023-11-01",
        null,
      ],
      [
        "properties.enableOnlyIPv6Peering",
        "2023-11-01",
        null,
      ],
      [
        "properties.localSubnetNames",
        "2023-11-01",
        null,
      ],
      [
        "properties.remoteSubnetNames",
        "2023-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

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

const VirtualNetworkBgpCommunitiesInput = z.object({
  "virtualNetworkCommunity": z.string().describe(
    "The BGP community associated with the virtual network.",
  ),
});

const VirtualNetworkPeeringPropertiesFormatInput = z.object({
  "allowVirtualNetworkAccess": z.boolean().describe(
    "Whether the VMs in the local virtual network space would be able to access the VMs in remote virtual network space.",
  ).nullish(),
  "allowForwardedTraffic": z.boolean().describe(
    "Whether the forwarded traffic from the VMs in the local virtual network will be allowed/disallowed in remote virtual network.",
  ).nullish(),
  "allowGatewayTransit": z.boolean().describe(
    "If gateway links can be used in remote virtual networking to link to this virtual network.",
  ).nullish(),
  "useRemoteGateways": z.boolean().describe(
    "If remote gateways can be used on this virtual network. If the flag is set to true, and allowGatewayTransit on remote peering is also true, virtual network will use gateways of remote virtual network for transit. Only one peering can have this flag set to true. This flag cannot be set if virtual network already has a gateway.",
  ).nullish(),
  "remoteVirtualNetwork": SubResourceInput.describe(
    "The reference to the remote virtual network. The remote virtual network can be in the same or different region (preview). See here to register for the preview and learn more (https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-create-peering).",
  ).nullish(),
  "localAddressSpace": AddressSpaceInput.describe(
    "The local address space of the local virtual network that is peered.",
  ).nullish(),
  "localVirtualNetworkAddressSpace": AddressSpaceInput.describe(
    "The current local address space of the local virtual network that is peered.",
  ).nullish(),
  "remoteAddressSpace": AddressSpaceInput.describe(
    "The reference to the address space peered with the remote virtual network.",
  ).nullish(),
  "remoteVirtualNetworkAddressSpace": AddressSpaceInput.describe(
    "The reference to the current address space of the remote virtual network.",
  ).nullish(),
  "remoteBgpCommunities": VirtualNetworkBgpCommunitiesInput.describe(
    "The reference to the remote virtual network's Bgp Communities.",
  ).nullish(),
  "peeringState": z.string().describe(
    "The status of the virtual network peering. Known values: Initiated, Connected, Disconnected.",
  ).nullish(),
  "peeringSyncLevel": z.string().describe(
    "The peering sync status of the virtual network peering. Known values: FullyInSync, RemoteNotInSync, LocalNotInSync, LocalAndRemoteNotInSync.",
  ).nullish(),
  "doNotVerifyRemoteGateways": z.boolean().describe(
    "If we need to verify the provisioning state of the remote gateway.",
  ).nullish(),
  "peerCompleteVnets": z.boolean().describe(
    "Whether complete virtual network address space is peered.",
  ).nullish(),
  "enableOnlyIPv6Peering": z.boolean().describe(
    "Whether only Ipv6 address space is peered for subnet peering.",
  ).nullish(),
  "localSubnetNames": z.array(z.string()).describe(
    "List of local subnet names that are subnet peered with remote virtual network.",
  ).nullish(),
  "remoteSubnetNames": z.array(z.string()).describe(
    "List of remote subnet names from remote virtual network that are subnet peered.",
  ).nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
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

const VirtualNetworkBgpCommunitiesCreate: z.ZodType = z.object({
  "virtualNetworkCommunity": z.string().nullish(),
});

const VirtualNetworkPeeringPropertiesFormatCreate: z.ZodType = z.object({
  "allowVirtualNetworkAccess": z.boolean().nullish(),
  "allowForwardedTraffic": z.boolean().nullish(),
  "allowGatewayTransit": z.boolean().nullish(),
  "useRemoteGateways": z.boolean().nullish(),
  "remoteVirtualNetwork": SubResourceCreate.nullish(),
  "localAddressSpace": AddressSpaceCreate.nullish(),
  "localVirtualNetworkAddressSpace": AddressSpaceCreate.nullish(),
  "remoteAddressSpace": AddressSpaceCreate.nullish(),
  "remoteVirtualNetworkAddressSpace": AddressSpaceCreate.nullish(),
  "remoteBgpCommunities": VirtualNetworkBgpCommunitiesCreate.nullish(),
  "peeringState": z.string().nullish(),
  "peeringSyncLevel": z.string().nullish(),
  "doNotVerifyRemoteGateways": z.boolean().nullish(),
  "peerCompleteVnets": z.boolean().nullish(),
  "enableOnlyIPv6Peering": z.boolean().nullish(),
  "localSubnetNames": z.array(z.string()).nullish(),
  "remoteSubnetNames": z.array(z.string()).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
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

const VirtualNetworkBgpCommunities = z.looseObject({
  "virtualNetworkCommunity": z.string().describe(
    "The BGP community associated with the virtual network.",
  ).nullish(),
  "regionalCommunity": z.string().describe(
    "The BGP community associated with the region of the virtual network.",
  ).nullish(),
});

const VirtualNetworkEncryption = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates if encryption is enabled on the virtual network.",
  ).nullish(),
  "enforcement": z.string().describe(
    "If the encrypted VNet allows VM that does not support encryption. This field is for future support, AllowUnencrypted is the only supported value at general availability.",
  ).nullish(),
});

const VirtualNetworkPeeringPropertiesFormat = z.looseObject({
  "allowVirtualNetworkAccess": z.boolean().describe(
    "Whether the VMs in the local virtual network space would be able to access the VMs in remote virtual network space.",
  ).nullish(),
  "allowForwardedTraffic": z.boolean().describe(
    "Whether the forwarded traffic from the VMs in the local virtual network will be allowed/disallowed in remote virtual network.",
  ).nullish(),
  "allowGatewayTransit": z.boolean().describe(
    "If gateway links can be used in remote virtual networking to link to this virtual network.",
  ).nullish(),
  "useRemoteGateways": z.boolean().describe(
    "If remote gateways can be used on this virtual network. If the flag is set to true, and allowGatewayTransit on remote peering is also true, virtual network will use gateways of remote virtual network for transit. Only one peering can have this flag set to true. This flag cannot be set if virtual network already has a gateway.",
  ).nullish(),
  "remoteVirtualNetwork": SubResource.describe(
    "The reference to the remote virtual network. The remote virtual network can be in the same or different region (preview). See here to register for the preview and learn more (https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-create-peering).",
  ).nullish(),
  "localAddressSpace": AddressSpace.describe(
    "The local address space of the local virtual network that is peered.",
  ).nullish(),
  "localVirtualNetworkAddressSpace": AddressSpace.describe(
    "The current local address space of the local virtual network that is peered.",
  ).nullish(),
  "remoteAddressSpace": AddressSpace.describe(
    "The reference to the address space peered with the remote virtual network.",
  ).nullish(),
  "remoteVirtualNetworkAddressSpace": AddressSpace.describe(
    "The reference to the current address space of the remote virtual network.",
  ).nullish(),
  "remoteBgpCommunities": VirtualNetworkBgpCommunities.describe(
    "The reference to the remote virtual network's Bgp Communities.",
  ).nullish(),
  "remoteVirtualNetworkEncryption": VirtualNetworkEncryption.describe(
    "The reference to the remote virtual network's encryption",
  ).nullish(),
  "peeringState": z.string().describe(
    "The status of the virtual network peering.",
  ).nullish(),
  "peeringSyncLevel": z.string().describe(
    "The peering sync status of the virtual network peering.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual network peering resource.",
  ).nullish(),
  "doNotVerifyRemoteGateways": z.boolean().describe(
    "If we need to verify the provisioning state of the remote gateway.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resourceGuid property of the Virtual Network peering resource.",
  ).nullish(),
  "peerCompleteVnets": z.boolean().describe(
    "Whether complete virtual network address space is peered.",
  ).nullish(),
  "enableOnlyIPv6Peering": z.boolean().describe(
    "Whether only Ipv6 address space is peered for subnet peering.",
  ).nullish(),
  "localSubnetNames": z.array(z.string()).describe(
    "List of local subnet names that are subnet peered with remote virtual network.",
  ).nullish(),
  "remoteSubnetNames": z.array(z.string()).describe(
    "List of remote subnet names from remote virtual network that are subnet peered.",
  ).nullish(),
});

const VirtualNetworkPeering = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the virtual network peering.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": VirtualNetworkPeeringPropertiesFormat.describe(
    "Properties of the virtual network peering.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": VirtualNetworkPeeringPropertiesFormatCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "virtualNetworkName": z.string().describe(
    "Path parameter virtualNetworkName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the virtual-network-peering (path parameter virtualNetworkPeeringName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": VirtualNetworkPeeringPropertiesFormatInput.describe(
    "Properties of the virtual network peering.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/virtualNetworks/virtualNetworkPeerings. Registered at `@swamp/azure/network/virtual-network-peering`. */
export const model = {
  type: "@swamp/azure/network/virtual-network-peering",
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
        "Microsoft.Network/virtualNetworks/virtualNetworkPeerings as last read from Azure",
      schema: VirtualNetworkPeering,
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
        "A virtual-network-peering found by list, named from its ARM ID",
      schema: VirtualNetworkPeering,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the virtual-network-peering, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "syncRemoteAddressSpace": z.string().describe(
          "Parameter indicates the intention to sync the peering with the current address space on the remote vNet after it's updated. Known values: true.",
        ).optional(),
      }),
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
      description: "Gets the specified virtual network peering.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the virtual-network-peering is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the specified virtual network peering.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List virtual-network-peering resources; each is stored as an item named from its ARM ID. Operations: list.",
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
