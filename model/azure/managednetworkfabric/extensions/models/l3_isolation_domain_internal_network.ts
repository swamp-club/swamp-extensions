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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/l3-isolation-domain-internal-network
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/l3IsolationDomains/internalNetworks.
 *
 * Defines the Internal Network resource.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "list:listByL3IsolationDomain": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "updateAdministrativeStateDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/updateAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "updateAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/updateAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "updateBgpAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/updateBgpAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "neighborAddress",
        "wire": "neighborAddress",
      },
      {
        "arg": "administrativeState",
        "wire": "administrativeState",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "updateBgpAdministrativeStateDeprecatedV2": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/updateBgpAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "neighborAddress",
        "wire": "neighborAddress",
      },
      {
        "arg": "administrativeState",
        "wire": "administrativeState",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "updateBgpAdministrativeStateDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/updateBgpAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
  },
  "updateStaticRouteBfdAdministrativeStateDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/updateStaticRouteBfdAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "updateStaticRouteBfdAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/updateStaticRouteBfdAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-02-15-preview",
      "2023-06-15",
    ],
  },
  "updateBfdAdministrativeStateDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/updateBfdAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "routeType",
        "wire": "routeType",
      },
      {
        "arg": "neighborAddress",
        "wire": "neighborAddress",
      },
      {
        "arg": "administrativeState",
        "wire": "administrativeState",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "updateBfdAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/updateBfdAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "routeType",
        "wire": "routeType",
      },
      {
        "arg": "neighborAddress",
        "wire": "neighborAddress",
      },
      {
        "arg": "administrativeState",
        "wire": "administrativeState",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
    ],
  },
  "clearArpEntries": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/clearArpEntries",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "clearIpv6Neighbors": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/clearIpv6Neighbors",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "updateBfdForBgpAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/updateBfdForBgpAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-02-01-preview",
    ],
  },
  "updateBfdForStaticRouteAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}/updateBfdForStaticRouteAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "resourceIds",
        "wire": "resourceIds",
      },
      {
        "arg": "state",
        "wire": "state",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-02-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetworkFabric",
    "resourceType": "l3IsolationDomains/internalNetworks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/internalNetworks/{internalNetworkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "l3IsolationDomainName": "l3IsolationDomainName",
      "internalNetworkName": "name",
    },
    "knownApiVersions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
      "2023-02-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-15",
        null,
      ],
      [
        "properties",
        "2023-06-15",
        null,
      ],
      [
        "properties.annotation",
        "2023-06-15",
        null,
      ],
      [
        "properties.extension",
        "2023-06-15",
        null,
      ],
      [
        "properties.mtu",
        "2023-06-15",
        null,
      ],
      [
        "properties.connectedIPv4Subnets",
        "2023-06-15",
        null,
      ],
      [
        "properties.connectedIPv4Subnets[].annotation",
        "2023-06-15",
        null,
      ],
      [
        "properties.connectedIPv4Subnets[].prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.connectedIPv6Subnets",
        "2023-06-15",
        null,
      ],
      [
        "properties.connectedIPv6Subnets[].annotation",
        "2023-06-15",
        null,
      ],
      [
        "properties.connectedIPv6Subnets[].prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.importRoutePolicyId",
        "2023-06-15",
        "2025-07-15",
      ],
      [
        "properties.exportRoutePolicyId",
        "2023-06-15",
        "2025-07-15",
      ],
      [
        "properties.importRoutePolicy",
        "2023-06-15",
        null,
      ],
      [
        "properties.importRoutePolicy.importIpv4RoutePolicyId",
        "2023-06-15",
        null,
      ],
      [
        "properties.importRoutePolicy.importIpv6RoutePolicyId",
        "2023-06-15",
        null,
      ],
      [
        "properties.exportRoutePolicy",
        "2023-06-15",
        null,
      ],
      [
        "properties.exportRoutePolicy.exportIpv4RoutePolicyId",
        "2023-06-15",
        null,
      ],
      [
        "properties.exportRoutePolicy.exportIpv6RoutePolicyId",
        "2023-06-15",
        null,
      ],
      [
        "properties.ingressAclId",
        "2023-06-15",
        null,
      ],
      [
        "properties.egressAclId",
        "2023-06-15",
        null,
      ],
      [
        "properties.isMonitoringEnabled",
        "2023-06-15",
        null,
      ],
      [
        "properties.vlanId",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.annotation",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.bfdConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.bfdConfiguration.intervalInMilliSeconds",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.bfdConfiguration.multiplier",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.defaultRouteOriginate",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.allowAS",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.allowASOverride",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.peerASN",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.ipv4ListenRangePrefixes",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.ipv6ListenRangePrefixes",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.ipv4NeighborAddress",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.ipv4NeighborAddress[].address",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.ipv6NeighborAddress",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.ipv6NeighborAddress[].address",
        "2023-06-15",
        null,
      ],
      [
        "properties.bgpConfiguration.bmpConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.bgpConfiguration.bmpConfiguration.neighborIpExclusions",
        "2025-07-15",
        null,
      ],
      [
        "properties.bgpConfiguration.bmpConfiguration.bmpConfigurationState",
        "2025-07-15",
        null,
      ],
      [
        "properties.bgpConfiguration.bmpConfiguration.exportPolicyConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.bgpConfiguration.bmpConfiguration.exportPolicyConfiguration.exportPolicies",
        "2025-07-15",
        null,
      ],
      [
        "properties.bgpConfiguration.v4OverV6BgpSession",
        "2025-07-15",
        null,
      ],
      [
        "properties.bgpConfiguration.v6OverV4BgpSession",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.bfdConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.bfdConfiguration.intervalInMilliSeconds",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.bfdConfiguration.multiplier",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv4Routes",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv4Routes[].prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv4Routes[].nextHop",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv6Routes",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv6Routes[].prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv6Routes[].nextHop",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.extension",
        "2023-06-15",
        null,
      ],
      [
        "properties.nativeIpv4PrefixLimit",
        "2025-07-15",
        null,
      ],
      [
        "properties.nativeIpv4PrefixLimit.prefixLimits",
        "2025-07-15",
        null,
      ],
      [
        "properties.nativeIpv4PrefixLimit.prefixLimits[].maximumRoutes",
        "2025-07-15",
        null,
      ],
      [
        "properties.nativeIpv4PrefixLimit.prefixLimits[].threshold",
        "2025-07-15",
        null,
      ],
      [
        "properties.nativeIpv4PrefixLimit.prefixLimits[].idleTimeExpiry",
        "2025-07-15",
        null,
      ],
      [
        "properties.nativeIpv6PrefixLimit",
        "2025-07-15",
        null,
      ],
      [
        "properties.nativeIpv6PrefixLimit.prefixLimits",
        "2025-07-15",
        null,
      ],
      [
        "properties.nativeIpv6PrefixLimit.prefixLimits[].maximumRoutes",
        "2025-07-15",
        null,
      ],
      [
        "properties.nativeIpv6PrefixLimit.prefixLimits[].threshold",
        "2025-07-15",
        null,
      ],
      [
        "properties.nativeIpv6PrefixLimit.prefixLimits[].idleTimeExpiry",
        "2025-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConnectedSubnetInput = z.object({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "prefix": z.string().describe("Prefix of the Connected Subnet."),
});

const ConnectedSubnetPatchInput = z.object({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "prefix": z.string().describe("Prefix of the Connected Subnet."),
});

const ImportRoutePolicyInput = z.object({
  "importIpv4RoutePolicyId": z.string().describe(
    "ARM resource ID of RoutePolicy.",
  ).nullish(),
  "importIpv6RoutePolicyId": z.string().describe(
    "ARM resource ID of RoutePolicy.",
  ).nullish(),
});

const ExportRoutePolicyInput = z.object({
  "exportIpv4RoutePolicyId": z.string().describe(
    "ARM resource ID of RoutePolicy.",
  ).nullish(),
  "exportIpv6RoutePolicyId": z.string().describe(
    "ARM resource ID of RoutePolicy.",
  ).nullish(),
});

const NeighborAddressInput = z.object({
  "address": z.string().describe("IP Address.").nullish(),
});

const NeighborAddressPatchInput = z.object({
  "address": z.string().describe("IP Address.").nullish(),
});

const BmpExportPolicyPropertiesInput = z.object({
  "exportPolicies": z.array(z.string()).describe(
    "Export Policy for the BGP Monitoring Protocol (BMP) Configuration.",
  ).nullish(),
});

const StaticRoutePropertiesInput = z.object({
  "prefix": z.string().describe("Prefix of the route."),
  "nextHop": z.array(z.string()).describe("List of next hop addresses."),
});

const StaticRoutePatchPropertiesInput = z.object({
  "prefix": z.string().describe("Prefix of the route."),
  "nextHop": z.array(z.string()).describe("List of next hop addresses."),
});

const PrefixLimitPropertiesInput = z.object({
  "maximumRoutes": z.number().int().describe("Maximum routes allowed.")
    .nullish(),
  "threshold": z.number().int().describe(
    "Limit at which route prefixes a warning is generate.",
  ).nullish(),
  "idleTimeExpiry": z.number().int().describe(
    "Idle Time Expiry in seconds, default is 60.",
  ).nullish(),
});

const PrefixLimitPatchPropertiesInput = z.object({
  "maximumRoutes": z.number().int().describe("Maximum routes allowed.")
    .nullish(),
  "threshold": z.number().int().describe(
    "Limit at which route prefixes a warning is generate.",
  ).nullish(),
  "idleTimeExpiry": z.number().int().describe("Idle time expiry in seconds.")
    .nullish(),
});

const ConnectedSubnetCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "prefix": z.string().nullish(),
});

const ImportRoutePolicyCreate: z.ZodType = z.object({
  "importIpv4RoutePolicyId": z.string().nullish(),
  "importIpv6RoutePolicyId": z.string().nullish(),
});

const ExportRoutePolicyCreate: z.ZodType = z.object({
  "exportIpv4RoutePolicyId": z.string().nullish(),
  "exportIpv6RoutePolicyId": z.string().nullish(),
});

const BfdConfigurationCreate: z.ZodType = z.object({
  "intervalInMilliSeconds": z.number().int().nullish(),
  "multiplier": z.number().int().nullish(),
});

const NeighborAddressCreate: z.ZodType = z.object({
  "address": z.string().nullish(),
});

const BmpExportPolicyPropertiesCreate: z.ZodType = z.object({
  "exportPolicies": z.array(z.string()).nullish(),
});

const InternalNetworkBmpPropertiesCreate: z.ZodType = z.object({
  "neighborIpExclusions": z.array(z.string()).nullish(),
  "bmpConfigurationState": z.string().nullish(),
  "exportPolicyConfiguration": BmpExportPolicyPropertiesCreate.nullish(),
});

const BgpConfigurationCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "bfdConfiguration": BfdConfigurationCreate.nullish(),
  "defaultRouteOriginate": z.string().nullish(),
  "allowAS": z.number().int().nullish(),
  "allowASOverride": z.string().nullish(),
  "peerASN": z.number().int().nullish(),
  "ipv4ListenRangePrefixes": z.array(z.string()).nullish(),
  "ipv6ListenRangePrefixes": z.array(z.string()).nullish(),
  "ipv4NeighborAddress": z.array(NeighborAddressCreate).nullish(),
  "ipv6NeighborAddress": z.array(NeighborAddressCreate).nullish(),
  "bmpConfiguration": InternalNetworkBmpPropertiesCreate.nullish(),
  "v4OverV6BgpSession": z.string().nullish(),
  "v6OverV4BgpSession": z.string().nullish(),
});

const StaticRoutePropertiesCreate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
  "nextHop": z.array(z.string()).nullish(),
});

const StaticRouteConfigurationCreate: z.ZodType = z.object({
  "bfdConfiguration": BfdConfigurationCreate.nullish(),
  "ipv4Routes": z.array(StaticRoutePropertiesCreate).nullish(),
  "ipv6Routes": z.array(StaticRoutePropertiesCreate).nullish(),
  "extension": z.string().nullish(),
});

const PrefixLimitPropertiesCreate: z.ZodType = z.object({
  "maximumRoutes": z.number().int().nullish(),
  "threshold": z.number().int().nullish(),
  "idleTimeExpiry": z.number().int().nullish(),
});

const NativeIpv4PrefixLimitPropertiesCreate: z.ZodType = z.object({
  "prefixLimits": z.array(PrefixLimitPropertiesCreate).nullish(),
});

const NativeIpv6PrefixLimitPropertiesCreate: z.ZodType = z.object({
  "prefixLimits": z.array(PrefixLimitPropertiesCreate).nullish(),
});

const InternalNetworkPropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "extension": z.string().nullish(),
  "mtu": z.number().int().nullish(),
  "connectedIPv4Subnets": z.array(ConnectedSubnetCreate).nullish(),
  "connectedIPv6Subnets": z.array(ConnectedSubnetCreate).nullish(),
  "importRoutePolicyId": z.string().nullish(),
  "exportRoutePolicyId": z.string().nullish(),
  "importRoutePolicy": ImportRoutePolicyCreate.nullish(),
  "exportRoutePolicy": ExportRoutePolicyCreate.nullish(),
  "ingressAclId": z.string().nullish(),
  "egressAclId": z.string().nullish(),
  "isMonitoringEnabled": z.string().nullish(),
  "vlanId": z.number().int().nullish(),
  "bgpConfiguration": BgpConfigurationCreate.nullish(),
  "staticRouteConfiguration": StaticRouteConfigurationCreate.nullish(),
  "nativeIpv4PrefixLimit": NativeIpv4PrefixLimitPropertiesCreate.nullish(),
  "nativeIpv6PrefixLimit": NativeIpv6PrefixLimitPropertiesCreate.nullish(),
});

const ConnectedSubnetPatchUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "prefix": z.string().nullish(),
});

const ImportRoutePolicyUpdate: z.ZodType = z.object({
  "importIpv4RoutePolicyId": z.string().nullish(),
  "importIpv6RoutePolicyId": z.string().nullish(),
});

const ExportRoutePolicyUpdate: z.ZodType = z.object({
  "exportIpv4RoutePolicyId": z.string().nullish(),
  "exportIpv6RoutePolicyId": z.string().nullish(),
});

const BfdPatchConfigurationUpdate: z.ZodType = z.object({
  "intervalInMilliSeconds": z.number().int().nullish(),
  "multiplier": z.number().int().nullish(),
});

const NeighborAddressPatchUpdate: z.ZodType = z.object({
  "address": z.string().nullish(),
});

const InternalNetworkBmpPatchPropertiesUpdate: z.ZodType = z.object({
  "neighborIpExclusions": z.array(z.string()).nullish(),
  "bmpConfigurationState": z.string().nullish(),
});

const BgpPatchConfigurationUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "bfdConfiguration": BfdPatchConfigurationUpdate.nullish(),
  "defaultRouteOriginate": z.string().nullish(),
  "allowAS": z.number().int().nullish(),
  "allowASOverride": z.string().nullish(),
  "peerASN": z.number().int().nullish(),
  "ipv4ListenRangePrefixes": z.array(z.string()).nullish(),
  "ipv6ListenRangePrefixes": z.array(z.string()).nullish(),
  "ipv4NeighborAddress": z.array(NeighborAddressPatchUpdate).nullish(),
  "ipv6NeighborAddress": z.array(NeighborAddressPatchUpdate).nullish(),
  "bmpConfiguration": InternalNetworkBmpPatchPropertiesUpdate.nullish(),
  "v4OverV6BgpSession": z.string().nullish(),
  "v6OverV4BgpSession": z.string().nullish(),
});

const StaticRoutePatchPropertiesUpdate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
  "nextHop": z.array(z.string()).nullish(),
});

const StaticRoutePatchConfigurationUpdate: z.ZodType = z.object({
  "bfdConfiguration": BfdPatchConfigurationUpdate.nullish(),
  "ipv4Routes": z.array(StaticRoutePatchPropertiesUpdate).nullish(),
  "ipv6Routes": z.array(StaticRoutePatchPropertiesUpdate).nullish(),
});

const PrefixLimitPatchPropertiesUpdate: z.ZodType = z.object({
  "maximumRoutes": z.number().int().nullish(),
  "threshold": z.number().int().nullish(),
  "idleTimeExpiry": z.number().int().nullish(),
});

const NativeIpv4PrefixLimitPatchPropertiesUpdate: z.ZodType = z.object({
  "prefixLimits": z.array(PrefixLimitPatchPropertiesUpdate).nullish(),
});

const NativeIpv6PrefixLimitPatchPropertiesUpdate: z.ZodType = z.object({
  "prefixLimits": z.array(PrefixLimitPatchPropertiesUpdate).nullish(),
});

const InternalNetworkPatchPropertiesUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "mtu": z.number().int().nullish(),
  "connectedIPv4Subnets": z.array(ConnectedSubnetPatchUpdate).nullish(),
  "connectedIPv6Subnets": z.array(ConnectedSubnetPatchUpdate).nullish(),
  "importRoutePolicyId": z.string().nullish(),
  "exportRoutePolicyId": z.string().nullish(),
  "importRoutePolicy": ImportRoutePolicyUpdate.nullish(),
  "exportRoutePolicy": ExportRoutePolicyUpdate.nullish(),
  "ingressAclId": z.string().nullish(),
  "egressAclId": z.string().nullish(),
  "isMonitoringEnabled": z.string().nullish(),
  "bgpConfiguration": BgpPatchConfigurationUpdate.nullish(),
  "staticRouteConfiguration": StaticRoutePatchConfigurationUpdate.nullish(),
  "nativeIpv4PrefixLimit": NativeIpv4PrefixLimitPatchPropertiesUpdate.nullish(),
  "nativeIpv6PrefixLimit": NativeIpv6PrefixLimitPatchPropertiesUpdate.nullish(),
});

const SystemData = z.looseObject({
  "createdBy": z.string().describe("The identity that created the resource.")
    .nullish(),
  "createdByType": z.string().describe(
    "The type of identity that created the resource.",
  ).nullish(),
  "createdAt": z.string().describe("The timestamp of resource creation (UTC).")
    .nullish(),
  "lastModifiedBy": z.string().describe(
    "The identity that last modified the resource.",
  ).nullish(),
  "lastModifiedByType": z.string().describe(
    "The type of identity that last modified the resource.",
  ).nullish(),
  "lastModifiedAt": z.string().describe(
    "The timestamp of resource last modification (UTC)",
  ).nullish(),
});

const ConnectedSubnet = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "prefix": z.string().describe("Prefix of the Connected Subnet.").nullish(),
});

const ImportRoutePolicy = z.looseObject({
  "importIpv4RoutePolicyId": z.string().describe(
    "ARM resource ID of RoutePolicy.",
  ).nullish(),
  "importIpv6RoutePolicyId": z.string().describe(
    "ARM resource ID of RoutePolicy.",
  ).nullish(),
});

const ExportRoutePolicy = z.looseObject({
  "exportIpv4RoutePolicyId": z.string().describe(
    "ARM resource ID of RoutePolicy.",
  ).nullish(),
  "exportIpv6RoutePolicyId": z.string().describe(
    "ARM resource ID of RoutePolicy.",
  ).nullish(),
});

const BfdConfiguration = z.looseObject({
  "administrativeState": z.string().describe(
    "Administrative state of the BfdConfiguration. Example: Enabled | Disabled.",
  ).nullish(),
  "intervalInMilliSeconds": z.number().int().describe(
    "Interval in milliseconds. Example: 300.",
  ).nullish(),
  "multiplier": z.number().int().describe(
    "Multiplier for the Bfd Configuration. Example: 5.",
  ).nullish(),
});

const NeighborAddress = z.looseObject({
  "address": z.string().describe("IP Address.").nullish(),
  "bfdAdministrativeState": z.string().describe(
    "BFD Administrative State for each Neighbor Address. Example: Enabled | Disabled.",
  ).nullish(),
  "bgpAdministrativeState": z.string().describe(
    "BGP Administrative State for each Neighbor Address. Example: Enabled | Disabled.",
  ).nullish(),
  "configurationState": z.string().describe(
    "Configuration state of the resource.",
  ).nullish(),
});

const BmpExportPolicyProperties = z.looseObject({
  "exportPolicies": z.array(z.string()).describe(
    "Export Policy for the BGP Monitoring Protocol (BMP) Configuration.",
  ).nullish(),
});

const InternalNetworkBmpProperties = z.looseObject({
  "neighborIpExclusions": z.array(z.string()).describe("BMP Collector Address.")
    .nullish(),
  "bmpConfigurationState": z.string().describe(
    "BMP Monitoring configuration state.",
  ).nullish(),
  "exportPolicyConfiguration": BmpExportPolicyProperties.describe(
    "BMP Export Policy configuration.",
  ).nullish(),
});

const BgpConfiguration = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "bfdConfiguration": BfdConfiguration.describe("BFD configuration properties")
    .nullish(),
  "defaultRouteOriginate": z.string().describe(
    'Originate a defaultRoute. Ex: "True" | "False".',
  ).nullish(),
  "allowAS": z.number().int().describe(
    "Allows for routes to be received and processed even if the router detects its own ASN in the AS-Path. 0 is disable, Possible values are 1-10, default is 2.",
  ).nullish(),
  "allowASOverride": z.string().describe("Enable Or Disable state.").nullish(),
  "fabricASN": z.number().int().describe(
    "ASN of Network Fabric. Example: 65048.",
  ).nullish(),
  "peerASN": z.number().int().describe("Peer ASN. Example: 65047.").nullish(),
  "ipv4ListenRangePrefixes": z.array(z.string()).describe(
    "List of BGP IPv4 Listen Range prefixes.",
  ).nullish(),
  "ipv6ListenRangePrefixes": z.array(z.string()).describe(
    "List of BGP IPv6 Listen Ranges prefixes.",
  ).nullish(),
  "ipv4NeighborAddress": z.array(NeighborAddress).describe(
    "List with stringified IPv4 Neighbor Addresses.",
  ).nullish(),
  "ipv6NeighborAddress": z.array(NeighborAddress).describe(
    "List with stringified IPv6 Neighbor Address.",
  ).nullish(),
  "bmpConfiguration": InternalNetworkBmpProperties.describe(
    "InternalNetwork BMP Configuration",
  ).nullish(),
  "v4OverV6BgpSession": z.string().describe("V4 over V6 bgp session.")
    .nullish(),
  "v6OverV4BgpSession": z.string().describe("v6 over v4 bgp session.")
    .nullish(),
});

const StaticRouteProperties = z.looseObject({
  "prefix": z.string().describe("Prefix of the route.").nullish(),
  "nextHop": z.array(z.string()).describe("List of next hop addresses.")
    .nullish(),
});

const StaticRouteConfiguration = z.looseObject({
  "bfdConfiguration": BfdConfiguration.describe("BFD configuration properties")
    .nullish(),
  "ipv4Routes": z.array(StaticRouteProperties).describe("List of IPv4 Routes.")
    .nullish(),
  "ipv6Routes": z.array(StaticRouteProperties).describe("List of IPv6 Routes.")
    .nullish(),
  "extension": z.string().describe("Extension. Example: NoExtension | NPB.")
    .nullish(),
});

const PrefixLimitProperties = z.looseObject({
  "maximumRoutes": z.number().int().describe("Maximum routes allowed.")
    .nullish(),
  "threshold": z.number().int().describe(
    "Limit at which route prefixes a warning is generate.",
  ).nullish(),
  "idleTimeExpiry": z.number().int().describe(
    "Idle Time Expiry in seconds, default is 60.",
  ).nullish(),
});

const NativeIpv4PrefixLimitProperties = z.looseObject({
  "prefixLimits": z.array(PrefixLimitProperties).describe("Prefix limits")
    .nullish(),
});

const NativeIpv6PrefixLimitProperties = z.looseObject({
  "prefixLimits": z.array(PrefixLimitProperties).describe("Prefix limits")
    .nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const InternalNetworkProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "extension": z.string().describe("Extension. Example: NoExtension | NPB.")
    .nullish(),
  "mtu": z.number().int().describe(
    "Maximum transmission unit. Default value is 1500.",
  ).nullish(),
  "connectedIPv4Subnets": z.array(ConnectedSubnet).describe(
    "List of Connected IPv4 Subnets.",
  ).nullish(),
  "connectedIPv6Subnets": z.array(ConnectedSubnet).describe(
    "List of connected IPv6 Subnets.",
  ).nullish(),
  "importRoutePolicyId": z.string().describe(
    "ARM Resource ID of the RoutePolicy. This is used for the backward compatibility.",
  ).nullish(),
  "exportRoutePolicyId": z.string().describe(
    "ARM Resource ID of the RoutePolicy. This is used for the backward compatibility.",
  ).nullish(),
  "importRoutePolicy": ImportRoutePolicy.describe(
    "Import Route Policy either IPv4 or IPv6.",
  ).nullish(),
  "exportRoutePolicy": ExportRoutePolicy.describe(
    "Export Route Policy either IPv4 or IPv6.",
  ).nullish(),
  "ingressAclId": z.string().describe(
    "Ingress Acl. ARM resource ID of Access Control Lists.",
  ).nullish(),
  "egressAclId": z.string().describe(
    "Egress Acl. ARM resource ID of Access Control Lists.",
  ).nullish(),
  "isMonitoringEnabled": z.string().describe(
    "To check whether monitoring of internal network is enabled or not.",
  ).nullish(),
  "vlanId": z.number().int().describe("Vlan identifier. Example: 1001.")
    .nullish(),
  "bgpConfiguration": BgpConfiguration.describe("BGP configuration properties.")
    .nullish(),
  "staticRouteConfiguration": StaticRouteConfiguration.describe(
    "Static Route Configuration properties.",
  ).nullish(),
  "nativeIpv4PrefixLimit": NativeIpv4PrefixLimitProperties.describe(
    "Native IPv4 Prefix Limit Configuration properties.",
  ).nullish(),
  "nativeIpv6PrefixLimit": NativeIpv6PrefixLimitProperties.describe(
    "Native IPv6 Prefix Limit Configuration properties.",
  ).nullish(),
  "lastOperation": LastOperationProperties.describe(
    "Details of the last operation performed on the resource",
  ).nullish(),
  "networkFabricId": z.string().describe(
    "Associated Network Fabric Resource ID",
  ).nullish(),
  "configurationState": z.string().describe(
    "Configuration state of the resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the resource.",
  ).nullish(),
  "administrativeState": z.string().describe(
    "Administrative state of the resource.",
  ).nullish(),
});

const InternalNetwork = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Internal Network.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": InternalNetworkProperties.describe(
    "The Internal Network Properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InternalNetworkPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": InternalNetworkPatchPropertiesUpdate.nullish(),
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
  "l3IsolationDomainName": z.string().describe(
    "Path parameter l3IsolationDomainName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the l3-isolation-domain-internal-network (path parameter internalNetworkName).",
  ).optional(),
  "properties": z.object({
    "annotation": z.string().describe("Switch configuration description.")
      .nullish(),
    "extension": z.string().describe(
      "Extension. Example: NoExtension | NPB. Known values: NoExtension, NPB.",
    ).nullish(),
    "mtu": z.number().int().describe(
      "Maximum transmission unit. Default value is 1500.",
    ).nullish(),
    "connectedIPv4Subnets": z.union([
      z.array(ConnectedSubnetInput),
      z.array(ConnectedSubnetPatchInput),
    ]).describe("List of Connected IPv4 Subnets.").nullish(),
    "connectedIPv6Subnets": z.union([
      z.array(ConnectedSubnetInput),
      z.array(ConnectedSubnetPatchInput),
    ]).describe("List of connected IPv6 Subnets.").nullish(),
    "importRoutePolicyId": z.string().describe(
      "ARM Resource ID of the RoutePolicy. This is used for the backward compatibility.",
    ).nullish(),
    "exportRoutePolicyId": z.string().describe(
      "ARM Resource ID of the RoutePolicy. This is used for the backward compatibility.",
    ).nullish(),
    "importRoutePolicy": ImportRoutePolicyInput.describe(
      "Import Route Policy either IPv4 or IPv6.",
    ).nullish(),
    "exportRoutePolicy": ExportRoutePolicyInput.describe(
      "Export Route Policy either IPv4 or IPv6.",
    ).nullish(),
    "ingressAclId": z.string().describe(
      "Ingress Acl. ARM resource ID of Access Control Lists.",
    ).nullish(),
    "egressAclId": z.string().describe(
      "Egress Acl. ARM resource ID of Access Control Lists.",
    ).nullish(),
    "isMonitoringEnabled": z.string().describe(
      "To check whether monitoring of internal network is enabled or not. Known values: True, False.",
    ).nullish(),
    "vlanId": z.number().int().describe("Vlan identifier. Example: 1001.")
      .nullish(),
    "bgpConfiguration": z.object({
      "annotation": z.string().describe("Switch configuration description.")
        .nullish(),
      "bfdConfiguration": z.object({
        "intervalInMilliSeconds": z.number().int().describe(
          "Interval in milliseconds. Example: 300.",
        ).nullish(),
        "multiplier": z.number().int().describe(
          "Multiplier for the Bfd Configuration. Example: 5.",
        ).nullish(),
      }).describe("BFD configuration properties").nullish(),
      "defaultRouteOriginate": z.string().describe(
        'Originate a defaultRoute. Ex: "True" | "False". Known values: True, False.',
      ).nullish(),
      "allowAS": z.number().int().describe(
        "Allows for routes to be received and processed even if the router detects its own ASN in the AS-Path. 0 is disable, Possible values are 1-10, default is 2.",
      ).nullish(),
      "allowASOverride": z.string().describe(
        "Enable Or Disable state. Known values: Enable, Disable.",
      ).nullish(),
      "peerASN": z.number().int().describe("Peer ASN. Example: 65047.")
        .nullish(),
      "ipv4ListenRangePrefixes": z.array(z.string()).describe(
        "List of BGP IPv4 Listen Range prefixes.",
      ).nullish(),
      "ipv6ListenRangePrefixes": z.array(z.string()).describe(
        "List of BGP IPv6 Listen Ranges prefixes.",
      ).nullish(),
      "ipv4NeighborAddress": z.union([
        z.array(NeighborAddressInput),
        z.array(NeighborAddressPatchInput),
      ]).describe("List with stringified IPv4 Neighbor Addresses.").nullish(),
      "ipv6NeighborAddress": z.union([
        z.array(NeighborAddressInput),
        z.array(NeighborAddressPatchInput),
      ]).describe("List with stringified IPv6 Neighbor Address.").nullish(),
      "bmpConfiguration": z.object({
        "neighborIpExclusions": z.array(z.string()).describe(
          "BMP Collector Address.",
        ).nullish(),
        "bmpConfigurationState": z.string().describe(
          "BMP Monitoring configuration state. Known values: Enabled, Disabled.",
        ).nullish(),
        "exportPolicyConfiguration": BmpExportPolicyPropertiesInput.describe(
          "BMP Export Policy configuration.",
        ).nullish(),
      }).describe("InternalNetwork BMP Configuration").nullish(),
      "v4OverV6BgpSession": z.string().describe(
        "V4 over V6 bgp session. Known values: Enabled, Disabled.",
      ).nullish(),
      "v6OverV4BgpSession": z.string().describe(
        "v6 over v4 bgp session. Known values: Enabled, Disabled.",
      ).nullish(),
    }).describe("BGP configuration properties.").nullish(),
    "staticRouteConfiguration": z.object({
      "bfdConfiguration": z.object({
        "intervalInMilliSeconds": z.number().int().describe(
          "Interval in milliseconds. Example: 300.",
        ).nullish(),
        "multiplier": z.number().int().describe(
          "Multiplier for the Bfd Configuration. Example: 5.",
        ).nullish(),
      }).describe("BFD configuration properties").nullish(),
      "ipv4Routes": z.union([
        z.array(StaticRoutePropertiesInput),
        z.array(StaticRoutePatchPropertiesInput),
      ]).describe("List of IPv4 Routes.").nullish(),
      "ipv6Routes": z.union([
        z.array(StaticRoutePropertiesInput),
        z.array(StaticRoutePatchPropertiesInput),
      ]).describe("List of IPv6 Routes.").nullish(),
      "extension": z.string().describe(
        "Extension. Example: NoExtension | NPB. Known values: NoExtension, NPB.",
      ).nullish(),
    }).describe("Static Route Configuration properties.").nullish(),
    "nativeIpv4PrefixLimit": z.object({
      "prefixLimits": z.union([
        z.array(PrefixLimitPropertiesInput),
        z.array(PrefixLimitPatchPropertiesInput),
      ]).describe("Prefix limits").nullish(),
    }).describe("Native IPv4 Prefix Limit Configuration properties.").nullish(),
    "nativeIpv6PrefixLimit": z.object({
      "prefixLimits": z.union([
        z.array(PrefixLimitPropertiesInput),
        z.array(PrefixLimitPatchPropertiesInput),
      ]).describe("Prefix limits").nullish(),
    }).describe("Native IPv6 Prefix Limit Configuration properties.").nullish(),
  }).describe("The Internal Network Properties").nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/l3IsolationDomains/internalNetworks. Registered at `@swamp/azure/managednetworkfabric/l3-isolation-domain-internal-network`. */
export const model = {
  type:
    "@swamp/azure/managednetworkfabric/l3-isolation-domain-internal-network",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, l3IsolationDomainName, name, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: clearArpEntries, clearIpv6Neighbors, updateBfdForBgpAdministrativeState, updateBfdForStaticRouteAdministrativeState",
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
        "Microsoft.ManagedNetworkFabric/l3IsolationDomains/internalNetworks as last read from Azure",
      schema: InternalNetwork,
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
        "A l3-isolation-domain-internal-network found by list, named from its ARM ID",
      schema: InternalNetwork,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the l3-isolation-domain-internal-network, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets a InternalNetworks.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the l3-isolation-domain-internal-network is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a InternalNetworks.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Implements InternalNetworks DELETE method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List l3-isolation-domain-internal-network resources; each is stored as an item named from its ARM ID. Operations: listByL3IsolationDomain.",
      arguments: z.object({
        listOperation: z.enum(["listByL3IsolationDomain"]).default(
          "listByL3IsolationDomain",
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
    "updateAdministrativeStateDeprecated": {
      description:
        "Update Administrative state of  InternalNetworks on resources referred by their resource ids.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable, UnderMaintenance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAdministrativeStateDeprecated"],
          "updateAdministrativeStateDeprecated",
          args,
          true,
        ),
    },
    "updateAdministrativeState": {
      description:
        "Executes update operation to enable or disable administrative State for InternalNetwork.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable, UnderMaintenance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateAdministrativeState"],
          "updateAdministrativeState",
          args,
          true,
        ),
    },
    "updateBgpAdministrativeState": {
      description:
        "Update BGP state for internalNetwork. Allowed only on edge devices.",
      arguments: z.object({
        "neighborAddress": z.string().describe(
          "NeighborAddress - Input should be either All or Specific Ipv4 Address or Specific Ipv6 Address.",
        ).nullish(),
        "administrativeState": z.string().describe(
          "BGP Administrative state. Known values: Enabled, Disabled.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateBgpAdministrativeState"],
          "updateBgpAdministrativeState",
          args,
          true,
        ),
    },
    "updateBgpAdministrativeStateDeprecatedV2": {
      description:
        "Update BGP state for internalNetwork. Allowed only on edge devices.",
      arguments: z.object({
        "neighborAddress": z.string().describe(
          "NeighborAddress - Input should be either All or Specific Ipv4 Address or Specific Ipv6 Address.",
        ).nullish(),
        "administrativeState": z.string().describe(
          "BGP Administrative state. Known values: Enabled, Disabled.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateBgpAdministrativeStateDeprecatedV2"],
          "updateBgpAdministrativeStateDeprecatedV2",
          args,
          true,
        ),
    },
    "updateBgpAdministrativeStateDeprecated": {
      description:
        "Update BGP state for internalNetwork. Allowed only on edge devices.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable, UnderMaintenance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateBgpAdministrativeStateDeprecated"],
          "updateBgpAdministrativeStateDeprecated",
          args,
          true,
        ),
    },
    "updateStaticRouteBfdAdministrativeStateDeprecated": {
      description:
        "Update Static Route BFD administrative state for internalNetwork.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable, UnderMaintenance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateStaticRouteBfdAdministrativeStateDeprecated"],
          "updateStaticRouteBfdAdministrativeStateDeprecated",
          args,
          true,
        ),
    },
    "updateStaticRouteBfdAdministrativeState": {
      description:
        "Update Static Route BFD administrative state for internalNetwork.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable, UnderMaintenance.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateStaticRouteBfdAdministrativeState"],
          "updateStaticRouteBfdAdministrativeState",
          args,
          true,
        ),
    },
    "updateBfdAdministrativeStateDeprecated": {
      description:
        "BFD administrative state for either static or bgp for internalNetwork.",
      arguments: z.object({
        "routeType": z.string().describe(
          "Route Type that helps to know which bfd we are updating. Known values: Static, Bgp.",
        ).nullish(),
        "neighborAddress": z.string().describe(
          "NeighborAddress - Input should be either All or Specific Ipv4 Address or Specific Ipv6 Address.",
        ).nullish(),
        "administrativeState": z.string().describe(
          "BFD Administrative state. Known values: Enabled, Disabled, MAT, RMA.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateBfdAdministrativeStateDeprecated"],
          "updateBfdAdministrativeStateDeprecated",
          args,
          true,
        ),
    },
    "updateBfdAdministrativeState": {
      description:
        "BFD administrative state for either static or bgp for internalNetwork.",
      arguments: z.object({
        "routeType": z.string().describe(
          "Route Type that helps to know which bfd we are updating. Known values: Static, Bgp.",
        ).nullish(),
        "neighborAddress": z.string().describe(
          "NeighborAddress - Input should be either All or Specific Ipv4 Address or Specific Ipv6 Address.",
        ).nullish(),
        "administrativeState": z.string().describe(
          "BFD Administrative state. Known values: Enabled, Disabled, MAT, RMA.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateBfdAdministrativeState"],
          "updateBfdAdministrativeState",
          args,
          true,
        ),
    },
    "clearArpEntries": {
      description: "clearArpEntries for internalNetwork.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["clearArpEntries"],
          "clearArpEntries",
          args,
          true,
        ),
    },
    "clearIpv6Neighbors": {
      description: "clearIpv6Neighbors for internalNetwork.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["clearIpv6Neighbors"],
          "clearIpv6Neighbors",
          args,
          true,
        ),
    },
    "updateBfdForBgpAdministrativeState": {
      description: "Update BfdForBgp for internalNetwork.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateBfdForBgpAdministrativeState"],
          "updateBfdForBgpAdministrativeState",
          args,
          true,
        ),
    },
    "updateBfdForStaticRouteAdministrativeState": {
      description: "Update BfdForStaticRoutes for internalNetwork.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
        "state": z.string().describe(
          "Administrative state. Known values: Enable, Disable.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["updateBfdForStaticRouteAdministrativeState"],
          "updateBfdForStaticRouteAdministrativeState",
          args,
          true,
        ),
    },
  },
};
