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

// Auto-generated extension model for @swamp/azure/network/public-ip-prefix
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/publicIPPrefixes.
 *
 * Public IP prefix resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/publicIPPrefixes/{publicIpPrefixName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/publicIPPrefixes/{publicIpPrefixName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/publicIPPrefixes/{publicIpPrefixName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/publicIPPrefixes/{publicIpPrefixName}",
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
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/publicIPPrefixes",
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
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/publicIPPrefixes",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "publicIPPrefixes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/publicIPPrefixes/{publicIpPrefixName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "publicIpPrefixName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-05-01",
        null,
      ],
      [
        "properties.ipTags[].firstPartyServiceTagId",
        "2025-09-01",
        null,
      ],
      [
        "properties.customIPPrefix",
        "2020-06-01",
        null,
      ],
      [
        "properties.customIPPrefix.id",
        "2020-06-01",
        null,
      ],
      [
        "properties.natGateway",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.id",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.name",
        "2025-05-01",
        null,
      ],
      [
        "properties.natGateway.location",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.tags",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.properties",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.idleTimeoutInMinutes",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.publicIpAddresses",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.publicIpAddresses[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.publicIpAddressesV6",
        "2024-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.publicIpAddressesV6[].id",
        "2024-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.publicIpPrefixes",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.publicIpPrefixes[].id",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.publicIpPrefixesV6",
        "2024-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.publicIpPrefixesV6[].id",
        "2024-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.sourceVirtualNetwork",
        "2024-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.sourceVirtualNetwork.id",
        "2024-07-01",
        null,
      ],
      [
        "properties.natGateway.properties.serviceGateway",
        "2025-05-01",
        null,
      ],
      [
        "properties.natGateway.properties.serviceGateway.id",
        "2025-05-01",
        null,
      ],
      [
        "properties.natGateway.properties.nat64",
        "2025-07-01",
        null,
      ],
      [
        "properties.natGateway.sku",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.sku.name",
        "2020-07-01",
        null,
      ],
      [
        "properties.natGateway.zones",
        "2020-07-01",
        null,
      ],
      [
        "extendedLocation",
        "2020-07-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2020-07-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2020-07-01",
        null,
      ],
      [
        "sku.tier",
        "2020-07-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IpTagInput = z.object({
  "ipTagType": z.string().describe("The IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "The value of the IP tag associated with the public IP. Example: SQL.",
  ).nullish(),
  "firstPartyServiceTagId": z.string().describe(
    "The resource ID of the first party service tag associated with the IP tag.",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const NatGatewayPropertiesFormatInput = z.object({
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the nat gateway.",
  ).nullish(),
  "publicIpAddresses": z.array(SubResourceInput).describe(
    "An array of public ip addresses V4 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpAddressesV6": z.array(SubResourceInput).describe(
    "An array of public ip addresses V6 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpPrefixes": z.array(SubResourceInput).describe(
    "An array of public ip prefixes V4 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpPrefixesV6": z.array(SubResourceInput).describe(
    "An array of public ip prefixes V6 associated with the nat gateway resource.",
  ).nullish(),
  "sourceVirtualNetwork": SubResourceInput.describe(
    "A reference to the source virtual network using this nat gateway resource.",
  ).nullish(),
  "serviceGateway": SubResourceInput.describe(
    "Reference to an existing service gateway.",
  ).nullish(),
  "nat64": z.string().describe(
    "Whether Nat64 is enabled for the NAT gateway resource. Known values: None, Enabled, Disabled.",
  ).nullish(),
});

const NatGatewaySkuInput = z.object({
  "name": z.string().describe(
    "Name of Nat Gateway SKU. Known values: Standard, StandardV2.",
  ).nullish(),
});

const NatGatewayInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the nat gateway.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NatGatewayPropertiesFormatInput.describe(
    "Nat Gateway properties.",
  ).nullish(),
  "sku": NatGatewaySkuInput.describe("The nat gateway SKU.").nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the zone in which Nat Gateway should be deployed.",
  ).nullish(),
});

const PublicIPPrefixPropertiesFormatInput = z.object({
  "publicIPAddressVersion": z.string().describe(
    "The public IP address version. Known values: IPv4, IPv6.",
  ).nullish(),
  "ipTags": z.array(IpTagInput).describe(
    "The list of tags associated with the public IP prefix.",
  ).nullish(),
  "prefixLength": z.number().int().describe(
    "The Length of the Public IP Prefix.",
  ).nullish(),
  "customIPPrefix": SubResourceInput.describe(
    "The customIpPrefix that this prefix is associated with.",
  ).nullish(),
  "natGateway": NatGatewayInput.describe("NatGateway of Public IP Prefix.")
    .nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone.",
  ).nullish(),
});

const PublicIPPrefixSkuInput = z.object({
  "name": z.string().describe(
    "Name of a public IP prefix SKU. Known values: Standard, StandardV2.",
  ).nullish(),
  "tier": z.string().describe(
    "Tier of a public IP prefix SKU. Known values: Regional, Global.",
  ).nullish(),
});

const IpTagCreate: z.ZodType = z.object({
  "ipTagType": z.string().nullish(),
  "tag": z.string().nullish(),
  "firstPartyServiceTagId": z.string().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const NatGatewayPropertiesFormatCreate: z.ZodType = z.object({
  "idleTimeoutInMinutes": z.number().int().nullish(),
  "publicIpAddresses": z.array(SubResourceCreate).nullish(),
  "publicIpAddressesV6": z.array(SubResourceCreate).nullish(),
  "publicIpPrefixes": z.array(SubResourceCreate).nullish(),
  "publicIpPrefixesV6": z.array(SubResourceCreate).nullish(),
  "sourceVirtualNetwork": SubResourceCreate.nullish(),
  "serviceGateway": SubResourceCreate.nullish(),
  "nat64": z.string().nullish(),
});

const NatGatewaySkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const NatGatewayCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NatGatewayPropertiesFormatCreate.nullish(),
  "sku": NatGatewaySkuCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
});

const PublicIPPrefixPropertiesFormatCreate: z.ZodType = z.object({
  "publicIPAddressVersion": z.string().nullish(),
  "ipTags": z.array(IpTagCreate).nullish(),
  "prefixLength": z.number().int().nullish(),
  "customIPPrefix": SubResourceCreate.nullish(),
  "natGateway": NatGatewayCreate.nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const PublicIPPrefixSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const IpTag = z.looseObject({
  "ipTagType": z.string().describe("The IP tag type. Example: FirstPartyUsage.")
    .nullish(),
  "tag": z.string().describe(
    "The value of the IP tag associated with the public IP. Example: SQL.",
  ).nullish(),
  "firstPartyServiceTagId": z.string().describe(
    "The resource ID of the first party service tag associated with the IP tag.",
  ).nullish(),
});

const ReferencedPublicIpAddress = z.looseObject({
  "id": z.string().describe("The PublicIPAddress Reference.").nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const NatGatewayPropertiesFormat = z.looseObject({
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the nat gateway.",
  ).nullish(),
  "publicIpAddresses": z.array(SubResource).describe(
    "An array of public ip addresses V4 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpAddressesV6": z.array(SubResource).describe(
    "An array of public ip addresses V6 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpPrefixes": z.array(SubResource).describe(
    "An array of public ip prefixes V4 associated with the nat gateway resource.",
  ).nullish(),
  "publicIpPrefixesV6": z.array(SubResource).describe(
    "An array of public ip prefixes V6 associated with the nat gateway resource.",
  ).nullish(),
  "subnets": z.array(SubResource).describe(
    "An array of references to the subnets using this nat gateway resource.",
  ).nullish(),
  "sourceVirtualNetwork": SubResource.describe(
    "A reference to the source virtual network using this nat gateway resource.",
  ).nullish(),
  "serviceGateway": SubResource.describe(
    "Reference to an existing service gateway.",
  ).nullish(),
  "nat64": z.string().describe(
    "Whether Nat64 is enabled for the NAT gateway resource.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the NAT gateway resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the NAT gateway resource.",
  ).nullish(),
});

const NatGatewaySku = z.looseObject({
  "name": z.string().describe("Name of Nat Gateway SKU.").nullish(),
});

const NatGateway = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the nat gateway.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NatGatewayPropertiesFormat.describe("Nat Gateway properties.")
    .nullish(),
  "sku": NatGatewaySku.describe("The nat gateway SKU.").nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the zone in which Nat Gateway should be deployed.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PublicIPPrefixPropertiesFormat = z.looseObject({
  "publicIPAddressVersion": z.string().describe(
    "The public IP address version.",
  ).nullish(),
  "ipTags": z.array(IpTag).describe(
    "The list of tags associated with the public IP prefix.",
  ).nullish(),
  "prefixLength": z.number().int().describe(
    "The Length of the Public IP Prefix.",
  ).nullish(),
  "ipPrefix": z.string().describe("The allocated Prefix.").nullish(),
  "publicIPAddresses": z.array(ReferencedPublicIpAddress).describe(
    "The list of all referenced PublicIPAddresses.",
  ).nullish(),
  "loadBalancerFrontendIpConfiguration": SubResource.describe(
    "The reference to load balancer frontend IP configuration associated with the public IP prefix.",
  ).nullish(),
  "customIPPrefix": SubResource.describe(
    "The customIpPrefix that this prefix is associated with.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the public IP prefix resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the public IP prefix resource.",
  ).nullish(),
  "natGateway": NatGateway.describe("NatGateway of Public IP Prefix.")
    .nullish(),
  "upgradedToV2": z.boolean().describe(
    "Whether the public IP prefix SKU has been upgraded from Standard to StandardV2.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const PublicIPPrefixSku = z.looseObject({
  "name": z.string().describe("Name of a public IP prefix SKU.").nullish(),
  "tier": z.string().describe("Tier of a public IP prefix SKU.").nullish(),
});

const PublicIPPrefix = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the public IP prefix.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": PublicIPPrefixPropertiesFormat.describe(
    "Public IP prefix properties.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of the public ip address.",
  ).nullish(),
  "sku": PublicIPPrefixSku.describe("The public IP prefix SKU.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the IP allocated for the resource needs to come from.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": PublicIPPrefixPropertiesFormatCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
  "sku": PublicIPPrefixSkuCreate.nullish(),
  "zones": z.array(z.string()).nullish(),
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
    "Name of the public-ip-prefix (path parameter publicIpPrefixName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": PublicIPPrefixPropertiesFormatInput.describe(
    "Public IP prefix properties.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of the public ip address.",
  ).nullish(),
  "sku": PublicIPPrefixSkuInput.describe("The public IP prefix SKU.").nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the IP allocated for the resource needs to come from.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/publicIPPrefixes. Registered at `@swamp/azure/network/public-ip-prefix`. */
export const model = {
  type: "@swamp/azure/network/public-ip-prefix",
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
      description: "Microsoft.Network/publicIPPrefixes as last read from Azure",
      schema: PublicIPPrefix,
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
      description: "A public-ip-prefix found by list, named from its ARM ID",
      schema: PublicIPPrefix,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the public-ip-prefix, or converge it to the definition (PUT is idempotent).",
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
        "Gets the specified public IP prefix in a specified resource group.",
      arguments: z.object({
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the public-ip-prefix is gone.",
      arguments: z.object({
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates public IP prefix tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified public IP prefix.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List public-ip-prefix resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
      arguments: z.object({
        listOperation: z.enum(["list", "listAll"]).default("list")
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
