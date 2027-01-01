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

// Auto-generated extension model for @swamp/azure/network/vpn-site
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/vpnSites.
 *
 * VpnSite Resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnSites/{vpnSiteName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnSites/{vpnSiteName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnSites/{vpnSiteName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnSites/{vpnSiteName}",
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
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnSites",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/vpnSites",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "vpnSites",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/vpnSites/{vpnSiteName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "vpnSiteName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.virtualWan",
        "2018-08-01",
        null,
      ],
      [
        "properties.virtualWan.id",
        "2018-08-01",
        null,
      ],
      [
        "properties.addressSpace.ipamPoolPrefixAllocations",
        "2024-05-01",
        null,
      ],
      [
        "properties.addressSpace.ipamPoolPrefixAllocations[].pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.addressSpace.ipamPoolPrefixAllocations[].pool.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.addressSpace.ipamPoolPrefixAllocations[].numberOfIpAddresses",
        "2024-05-01",
        null,
      ],
      [
        "properties.bgpProperties.bgpPeeringAddresses",
        "2019-12-01",
        null,
      ],
      [
        "properties.bgpProperties.bgpPeeringAddresses[].ipconfigurationId",
        "2019-12-01",
        null,
      ],
      [
        "properties.bgpProperties.bgpPeeringAddresses[].customBgpIpAddresses",
        "2019-12-01",
        null,
      ],
      [
        "properties.isSecuritySite",
        "2018-08-01",
        null,
      ],
      [
        "properties.vpnSiteLinks",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnSiteLinks[].id",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnSiteLinks[].name",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnSiteLinks[].properties",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnSiteLinks[].properties.linkProperties",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnSiteLinks[].properties.linkProperties.linkProviderName",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnSiteLinks[].properties.linkProperties.linkSpeedInMbps",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnSiteLinks[].properties.ipAddress",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnSiteLinks[].properties.fqdn",
        "2019-12-01",
        null,
      ],
      [
        "properties.vpnSiteLinks[].properties.bgpProperties",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnSiteLinks[].properties.bgpProperties.asn",
        "2019-06-01",
        null,
      ],
      [
        "properties.vpnSiteLinks[].properties.bgpProperties.bgpPeeringAddress",
        "2019-06-01",
        null,
      ],
      [
        "properties.o365Policy",
        "2020-06-01",
        null,
      ],
      [
        "properties.o365Policy.breakOutCategories",
        "2020-06-01",
        null,
      ],
      [
        "properties.o365Policy.breakOutCategories.allow",
        "2020-06-01",
        null,
      ],
      [
        "properties.o365Policy.breakOutCategories.optimize",
        "2020-06-01",
        null,
      ],
      [
        "properties.o365Policy.breakOutCategories.default",
        "2020-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const DevicePropertiesInput = z.object({
  "deviceVendor": z.string().describe("Name of the device Vendor.").nullish(),
  "deviceModel": z.string().describe("Model of the device.").nullish(),
  "linkSpeedInMbps": z.number().int().describe("Link speed.").nullish(),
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

const VpnLinkProviderPropertiesInput = z.object({
  "linkProviderName": z.string().describe("Name of the link provider.")
    .nullish(),
  "linkSpeedInMbps": z.number().int().describe("Link speed.").nullish(),
});

const VpnLinkBgpSettingsInput = z.object({
  "asn": z.number().int().describe("The BGP speaker's ASN.").nullish(),
  "bgpPeeringAddress": z.string().describe(
    "The BGP peering address and BGP identifier of this BGP speaker.",
  ).nullish(),
});

const VpnSiteLinkPropertiesInput = z.object({
  "linkProperties": VpnLinkProviderPropertiesInput.describe(
    "The link provider properties.",
  ).nullish(),
  "ipAddress": z.string().describe("The ip-address for the vpn-site-link.")
    .nullish(),
  "fqdn": z.string().describe("FQDN of vpn-site-link.").nullish(),
  "bgpProperties": VpnLinkBgpSettingsInput.describe(
    "The set of bgp properties.",
  ).nullish(),
});

const VpnSiteLinkInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "properties": VpnSiteLinkPropertiesInput.describe(
    "Properties of the VPN site link.",
  ).nullish(),
});

const O365BreakOutCategoryPoliciesInput = z.object({
  "allow": z.boolean().describe("Flag to control allow category.").nullish(),
  "optimize": z.boolean().describe("Flag to control optimize category.")
    .nullish(),
  "default": z.boolean().describe("Flag to control default category.")
    .nullish(),
});

const O365PolicyPropertiesInput = z.object({
  "breakOutCategories": O365BreakOutCategoryPoliciesInput.describe(
    "Office365 breakout categories.",
  ).nullish(),
});

const VpnSitePropertiesInput = z.object({
  "virtualWan": SubResourceInput.describe(
    "The VirtualWAN to which the vpnSite belongs.",
  ).nullish(),
  "deviceProperties": DevicePropertiesInput.describe("The device properties.")
    .nullish(),
  "ipAddress": z.string().describe("The ip-address for the vpn-site.")
    .nullish(),
  "siteKey": z.string().describe(
    "The key for vpn-site that can be used for connections.",
  ).nullish(),
  "addressSpace": AddressSpaceInput.describe(
    "The AddressSpace that contains an array of IP address ranges.",
  ).nullish(),
  "bgpProperties": BgpSettingsInput.describe("The set of bgp properties.")
    .nullish(),
  "isSecuritySite": z.boolean().describe("IsSecuritySite flag.").nullish(),
  "vpnSiteLinks": z.array(VpnSiteLinkInput).describe(
    "List of all vpn site links.",
  ).nullish(),
  "o365Policy": O365PolicyPropertiesInput.describe("Office365 Policy.")
    .nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const DevicePropertiesCreate: z.ZodType = z.object({
  "deviceVendor": z.string().nullish(),
  "deviceModel": z.string().nullish(),
  "linkSpeedInMbps": z.number().int().nullish(),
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

const VpnLinkProviderPropertiesCreate: z.ZodType = z.object({
  "linkProviderName": z.string().nullish(),
  "linkSpeedInMbps": z.number().int().nullish(),
});

const VpnLinkBgpSettingsCreate: z.ZodType = z.object({
  "asn": z.number().int().nullish(),
  "bgpPeeringAddress": z.string().nullish(),
});

const VpnSiteLinkPropertiesCreate: z.ZodType = z.object({
  "linkProperties": VpnLinkProviderPropertiesCreate.nullish(),
  "ipAddress": z.string().nullish(),
  "fqdn": z.string().nullish(),
  "bgpProperties": VpnLinkBgpSettingsCreate.nullish(),
});

const VpnSiteLinkCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "properties": VpnSiteLinkPropertiesCreate.nullish(),
});

const O365BreakOutCategoryPoliciesCreate: z.ZodType = z.object({
  "allow": z.boolean().nullish(),
  "optimize": z.boolean().nullish(),
  "default": z.boolean().nullish(),
});

const O365PolicyPropertiesCreate: z.ZodType = z.object({
  "breakOutCategories": O365BreakOutCategoryPoliciesCreate.nullish(),
});

const VpnSitePropertiesCreate: z.ZodType = z.object({
  "virtualWan": SubResourceCreate.nullish(),
  "deviceProperties": DevicePropertiesCreate.nullish(),
  "ipAddress": z.string().nullish(),
  "siteKey": z.string().nullish(),
  "addressSpace": AddressSpaceCreate.nullish(),
  "bgpProperties": BgpSettingsCreate.nullish(),
  "isSecuritySite": z.boolean().nullish(),
  "vpnSiteLinks": z.array(VpnSiteLinkCreate).nullish(),
  "o365Policy": O365PolicyPropertiesCreate.nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const DeviceProperties = z.looseObject({
  "deviceVendor": z.string().describe("Name of the device Vendor.").nullish(),
  "deviceModel": z.string().describe("Model of the device.").nullish(),
  "linkSpeedInMbps": z.number().int().describe("Link speed.").nullish(),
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

const VpnLinkProviderProperties = z.looseObject({
  "linkProviderName": z.string().describe("Name of the link provider.")
    .nullish(),
  "linkSpeedInMbps": z.number().int().describe("Link speed.").nullish(),
});

const VpnLinkBgpSettings = z.looseObject({
  "asn": z.number().int().describe("The BGP speaker's ASN.").nullish(),
  "bgpPeeringAddress": z.string().describe(
    "The BGP peering address and BGP identifier of this BGP speaker.",
  ).nullish(),
});

const VpnSiteLinkProperties = z.looseObject({
  "linkProperties": VpnLinkProviderProperties.describe(
    "The link provider properties.",
  ).nullish(),
  "ipAddress": z.string().describe("The ip-address for the vpn-site-link.")
    .nullish(),
  "fqdn": z.string().describe("FQDN of vpn-site-link.").nullish(),
  "bgpProperties": VpnLinkBgpSettings.describe("The set of bgp properties.")
    .nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the VPN site link resource.",
  ).nullish(),
});

const VpnSiteLink = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": VpnSiteLinkProperties.describe(
    "Properties of the VPN site link.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const O365BreakOutCategoryPolicies = z.looseObject({
  "allow": z.boolean().describe("Flag to control allow category.").nullish(),
  "optimize": z.boolean().describe("Flag to control optimize category.")
    .nullish(),
  "default": z.boolean().describe("Flag to control default category.")
    .nullish(),
});

const O365PolicyProperties = z.looseObject({
  "breakOutCategories": O365BreakOutCategoryPolicies.describe(
    "Office365 breakout categories.",
  ).nullish(),
});

const VpnSiteProperties = z.looseObject({
  "virtualWan": SubResource.describe(
    "The VirtualWAN to which the vpnSite belongs.",
  ).nullish(),
  "deviceProperties": DeviceProperties.describe("The device properties.")
    .nullish(),
  "ipAddress": z.string().describe("The ip-address for the vpn-site.")
    .nullish(),
  "siteKey": z.string().describe(
    "The key for vpn-site that can be used for connections.",
  ).nullish(),
  "addressSpace": AddressSpace.describe(
    "The AddressSpace that contains an array of IP address ranges.",
  ).nullish(),
  "bgpProperties": BgpSettings.describe("The set of bgp properties.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the VPN site resource.",
  ).nullish(),
  "isSecuritySite": z.boolean().describe("IsSecuritySite flag.").nullish(),
  "vpnSiteLinks": z.array(VpnSiteLink).describe("List of all vpn site links.")
    .nullish(),
  "o365Policy": O365PolicyProperties.describe("Office365 Policy.").nullish(),
});

const VpnSite = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the VpnSite being retrieved.")
    .nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VpnSiteProperties.describe("Properties of the VPN site.")
    .nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": VpnSitePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = [];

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
    "Name of the vpn-site (path parameter vpnSiteName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VpnSitePropertiesInput.describe("Properties of the VPN site.")
    .nullish(),
});

/** Swamp extension model for Microsoft.Network/vpnSites. Registered at `@swamp/azure/network/vpn-site`. */
export const model = {
  type: "@swamp/azure/network/vpn-site",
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
      description: "Microsoft.Network/vpnSites as last read from Azure",
      schema: VpnSite,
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
      description: "A vpn-site found by list, named from its ARM ID",
      schema: VpnSite,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the vpn-site, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the details of a VPN site.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the vpn-site is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates VpnSite tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a VpnSite.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List vpn-site resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
