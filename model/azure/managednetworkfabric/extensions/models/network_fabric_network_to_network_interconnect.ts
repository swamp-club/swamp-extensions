// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/network-fabric-network-to-network-interconnect
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/networkFabrics/networkToNetworkInterconnects.
 *
 * The Network To Network Interconnect resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects/{networkToNetworkInterconnectName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects/{networkToNetworkInterconnectName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects/{networkToNetworkInterconnectName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects/{networkToNetworkInterconnectName}",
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
  "list:listByNetworkFabric": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects",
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
  "updateNpbStaticRouteBfdAdministrativeStateDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects/{networkToNetworkInterconnectName}/updateNpbStaticRouteBfdAdministrativeState",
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
  "updateNpbStaticRouteBfdAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects/{networkToNetworkInterconnectName}/updateNpbStaticRouteBfdAdministrativeState",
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
  "updateAdministrativeStateDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects/{networkToNetworkInterconnectName}/updateAdministrativeState",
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
    ],
  },
  "updateAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects/{networkToNetworkInterconnectName}/updateAdministrativeState",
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
    ],
  },
  "updateBfdAdministrativeStateDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects/{networkToNetworkInterconnectName}/updateBfdAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "routeType",
        "wire": "routeType",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects/{networkToNetworkInterconnectName}/updateBfdAdministrativeState",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "routeType",
        "wire": "routeType",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetworkFabric",
    "resourceType": "networkFabrics/networkToNetworkInterconnects",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkFabrics/{networkFabricName}/networkToNetworkInterconnects/{networkToNetworkInterconnectName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkFabricName": "networkFabricName",
      "networkToNetworkInterconnectName": "name",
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
        "properties.nniType",
        "2023-06-15",
        null,
      ],
      [
        "properties.isManagementType",
        "2023-06-15",
        null,
      ],
      [
        "properties.useOptionB",
        "2023-06-15",
        null,
      ],
      [
        "properties.layer2Configuration",
        "2023-06-15",
        null,
      ],
      [
        "properties.layer2Configuration.mtu",
        "2023-06-15",
        null,
      ],
      [
        "properties.layer2Configuration.interfaces",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration.primaryIpv4Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration.primaryIpv6Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration.secondaryIpv4Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration.secondaryIpv6Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration.peerASN",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration.vlanId",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration.peLoopbackIpAddress",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration.bmpConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration.bmpConfiguration.configurationState",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration.prefixLimits",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionBLayer3Configuration.prefixLimits[].maximumRoutes",
        "2025-07-15",
        null,
      ],
      [
        "properties.npbStaticRouteConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.npbStaticRouteConfiguration.bfdConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.npbStaticRouteConfiguration.bfdConfiguration.intervalInMilliSeconds",
        "2023-06-15",
        null,
      ],
      [
        "properties.npbStaticRouteConfiguration.bfdConfiguration.multiplier",
        "2023-06-15",
        null,
      ],
      [
        "properties.npbStaticRouteConfiguration.ipv4Routes",
        "2023-06-15",
        null,
      ],
      [
        "properties.npbStaticRouteConfiguration.ipv4Routes[].prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.npbStaticRouteConfiguration.ipv4Routes[].nextHop",
        "2023-06-15",
        null,
      ],
      [
        "properties.npbStaticRouteConfiguration.ipv6Routes",
        "2023-06-15",
        null,
      ],
      [
        "properties.npbStaticRouteConfiguration.ipv6Routes[].prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.npbStaticRouteConfiguration.ipv6Routes[].nextHop",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.bfdConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.bfdConfiguration.intervalInMilliSeconds",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.bfdConfiguration.multiplier",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv4Routes",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv4Routes[].prefix",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv4Routes[].nextHop",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv6Routes",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv6Routes[].prefix",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteConfiguration.ipv6Routes[].nextHop",
        "2025-07-15",
        null,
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
        "properties.egressAclId",
        "2023-06-15",
        null,
      ],
      [
        "properties.ingressAclId",
        "2023-06-15",
        null,
      ],
      [
        "properties.microBfdState",
        "2025-07-15",
        null,
      ],
      [
        "properties.conditionalDefaultRouteConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.conditionalDefaultRouteConfiguration.ipv4Routes",
        "2025-07-15",
        null,
      ],
      [
        "properties.conditionalDefaultRouteConfiguration.ipv4Routes[].prefix",
        "2025-07-15",
        null,
      ],
      [
        "properties.conditionalDefaultRouteConfiguration.ipv4Routes[].nextHop",
        "2025-07-15",
        null,
      ],
      [
        "properties.conditionalDefaultRouteConfiguration.ipv6Routes",
        "2025-07-15",
        null,
      ],
      [
        "properties.conditionalDefaultRouteConfiguration.ipv6Routes[].prefix",
        "2025-07-15",
        null,
      ],
      [
        "properties.conditionalDefaultRouteConfiguration.ipv6Routes[].nextHop",
        "2025-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const Layer2ConfigurationInput = z.object({
  "mtu": z.number().int().describe("MTU of the packets between PE & CE.")
    .nullish(),
  "interfaces": z.array(z.string()).describe(
    "List of network device interfaces resource IDs.",
  ).nullish(),
});

const NniBmpPropertiesInput = z.object({
  "configurationState": z.string().describe(
    "BGP Monitoring Protocol (BMP) Configuration State. Known values: Enabled, Disabled.",
  ),
});

const OptionBLayer3PrefixLimitPropertiesInput = z.object({
  "maximumRoutes": z.number().int().describe(
    "Maximum number of routes allowed.",
  ).nullish(),
});

const OptionBLayer3ConfigurationInput = z.object({
  "primaryIpv4Prefix": z.string().describe("IPv4 Address Prefix.").nullish(),
  "primaryIpv6Prefix": z.string().describe("IPv6 Address Prefix.").nullish(),
  "secondaryIpv4Prefix": z.string().describe("Secondary IPv4 Address Prefix.")
    .nullish(),
  "secondaryIpv6Prefix": z.string().describe("Secondary IPv6 Address Prefix.")
    .nullish(),
  "peerASN": z.number().int().describe(
    "ASN of PE devices for CE/PE connectivity.Example : 28",
  ),
  "vlanId": z.number().int().describe(
    "VLAN for CE/PE Layer 3 connectivity.Example : 501",
  ),
  "peLoopbackIpAddress": z.array(z.string()).describe(
    "Provider Edge (PE) Loopback IP Address.",
  ).nullish(),
  "bmpConfiguration": NniBmpPropertiesInput.describe(
    "BGP Monitoring Protocol (BMP) Configuration.",
  ).nullish(),
  "prefixLimits": z.array(OptionBLayer3PrefixLimitPropertiesInput).describe(
    "OptionB Layer3 prefix limit configuration.",
  ).nullish(),
});

const BfdConfigurationInput = z.object({
  "intervalInMilliSeconds": z.number().int().describe(
    "Interval in milliseconds. Example: 300.",
  ).nullish(),
  "multiplier": z.number().int().describe(
    "Multiplier for the Bfd Configuration. Example: 5.",
  ).nullish(),
});

const StaticRoutePropertiesInput = z.object({
  "prefix": z.string().describe("Prefix of the route."),
  "nextHop": z.array(z.string()).describe("List of next hop addresses."),
});

const NpbStaticRouteConfigurationInput = z.object({
  "bfdConfiguration": BfdConfigurationInput.describe(
    "BFD Configuration properties.",
  ).nullish(),
  "ipv4Routes": z.array(StaticRoutePropertiesInput).describe(
    "List of IPv4 Routes.",
  ).nullish(),
  "ipv6Routes": z.array(StaticRoutePropertiesInput).describe(
    "List of IPv6 Routes.",
  ).nullish(),
});

const NniStaticRouteConfigurationInput = z.object({
  "bfdConfiguration": BfdConfigurationInput.describe(
    "BFD configuration properties",
  ).nullish(),
  "ipv4Routes": z.array(StaticRoutePropertiesInput).describe(
    "List of IPv4 Routes.",
  ).nullish(),
  "ipv6Routes": z.array(StaticRoutePropertiesInput).describe(
    "List of IPv6 Routes.",
  ).nullish(),
});

const ImportRoutePolicyInformationInput = z.object({
  "importIpv4RoutePolicyId": z.string().describe("Import IPv4 Route Policy Id.")
    .nullish(),
  "importIpv6RoutePolicyId": z.string().describe("Import IPv6 Route Policy Id.")
    .nullish(),
});

const ExportRoutePolicyInformationInput = z.object({
  "exportIpv4RoutePolicyId": z.string().describe("Export IPv4 Route Policy Id.")
    .nullish(),
  "exportIpv6RoutePolicyId": z.string().describe("Export IPv6 Route Policy Id.")
    .nullish(),
});

const ConditionalDefaultRoutePropertiesInput = z.object({
  "ipv4Routes": z.array(StaticRoutePropertiesInput).describe(
    "List of IPv4 Routes.",
  ).nullish(),
  "ipv6Routes": z.array(StaticRoutePropertiesInput).describe(
    "List of IPv6 Routes.",
  ).nullish(),
});

const NetworkToNetworkInterconnectPropertiesInput = z.object({
  "nniType": z.string().describe(
    "Type of NNI used. Example: CE | NPB Known values: CE, NPB.",
  ).nullish(),
  "isManagementType": z.string().describe(
    "Configuration to use NNI for Infrastructure Management. Example: True/False. Known values: True, False.",
  ).nullish(),
  "useOptionB": z.string().describe(
    "Based on this option layer3 parameters are mandatory. Example: True/False Known values: True, False.",
  ),
  "layer2Configuration": Layer2ConfigurationInput.describe(
    "Common properties for Layer2 Configuration.",
  ).nullish(),
  "optionBLayer3Configuration": OptionBLayer3ConfigurationInput.describe(
    "Common properties for Layer3Configuration.",
  ).nullish(),
  "npbStaticRouteConfiguration": NpbStaticRouteConfigurationInput.describe(
    "NPB Static Route Configuration properties.",
  ).nullish(),
  "staticRouteConfiguration": NniStaticRouteConfigurationInput.describe(
    "Static Route Configuration.",
  ).nullish(),
  "importRoutePolicy": ImportRoutePolicyInformationInput.describe(
    "Import Route Policy information.",
  ).nullish(),
  "exportRoutePolicy": ExportRoutePolicyInformationInput.describe(
    "Export Route Policy information",
  ).nullish(),
  "egressAclId": z.string().describe(
    "Egress Acl. ARM resource ID of Access Control Lists.",
  ).nullish(),
  "ingressAclId": z.string().describe(
    "Ingress Acl. ARM resource ID of Access Control Lists.",
  ).nullish(),
  "microBfdState": z.string().describe(
    "Micro Bidirectional Forwarding Detection (BFD) enabled/disabled state. Known values: Enabled, Disabled.",
  ).nullish(),
  "conditionalDefaultRouteConfiguration": ConditionalDefaultRoutePropertiesInput
    .describe("Conditional Default Route Configuration properties.").nullish(),
});

const OptionBLayer3PrefixLimitPatchPropertiesInput = z.object({
  "maximumRoutes": z.number().int().describe(
    "Maximum number of routes allowed.",
  ).nullish(),
});

const StaticRoutePatchPropertiesInput = z.object({
  "prefix": z.string().describe("Prefix of the route."),
  "nextHop": z.array(z.string()).describe("List of next hop addresses."),
});

const Layer2ConfigurationCreate: z.ZodType = z.object({
  "mtu": z.number().int().nullish(),
  "interfaces": z.array(z.string()).nullish(),
});

const NniBmpPropertiesCreate: z.ZodType = z.object({
  "configurationState": z.string().nullish(),
});

const OptionBLayer3PrefixLimitPropertiesCreate: z.ZodType = z.object({
  "maximumRoutes": z.number().int().nullish(),
});

const OptionBLayer3ConfigurationCreate: z.ZodType = z.object({
  "primaryIpv4Prefix": z.string().nullish(),
  "primaryIpv6Prefix": z.string().nullish(),
  "secondaryIpv4Prefix": z.string().nullish(),
  "secondaryIpv6Prefix": z.string().nullish(),
  "peerASN": z.number().int().nullish(),
  "vlanId": z.number().int().nullish(),
  "peLoopbackIpAddress": z.array(z.string()).nullish(),
  "bmpConfiguration": NniBmpPropertiesCreate.nullish(),
  "prefixLimits": z.array(OptionBLayer3PrefixLimitPropertiesCreate).nullish(),
});

const BfdConfigurationCreate: z.ZodType = z.object({
  "intervalInMilliSeconds": z.number().int().nullish(),
  "multiplier": z.number().int().nullish(),
});

const StaticRoutePropertiesCreate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
  "nextHop": z.array(z.string()).nullish(),
});

const NpbStaticRouteConfigurationCreate: z.ZodType = z.object({
  "bfdConfiguration": BfdConfigurationCreate.nullish(),
  "ipv4Routes": z.array(StaticRoutePropertiesCreate).nullish(),
  "ipv6Routes": z.array(StaticRoutePropertiesCreate).nullish(),
});

const NniStaticRouteConfigurationCreate: z.ZodType = z.object({
  "bfdConfiguration": BfdConfigurationCreate.nullish(),
  "ipv4Routes": z.array(StaticRoutePropertiesCreate).nullish(),
  "ipv6Routes": z.array(StaticRoutePropertiesCreate).nullish(),
});

const ImportRoutePolicyInformationCreate: z.ZodType = z.object({
  "importIpv4RoutePolicyId": z.string().nullish(),
  "importIpv6RoutePolicyId": z.string().nullish(),
});

const ExportRoutePolicyInformationCreate: z.ZodType = z.object({
  "exportIpv4RoutePolicyId": z.string().nullish(),
  "exportIpv6RoutePolicyId": z.string().nullish(),
});

const ConditionalDefaultRoutePropertiesCreate: z.ZodType = z.object({
  "ipv4Routes": z.array(StaticRoutePropertiesCreate).nullish(),
  "ipv6Routes": z.array(StaticRoutePropertiesCreate).nullish(),
});

const NetworkToNetworkInterconnectPropertiesCreate: z.ZodType = z.object({
  "nniType": z.string().nullish(),
  "isManagementType": z.string().nullish(),
  "useOptionB": z.string().nullish(),
  "layer2Configuration": Layer2ConfigurationCreate.nullish(),
  "optionBLayer3Configuration": OptionBLayer3ConfigurationCreate.nullish(),
  "npbStaticRouteConfiguration": NpbStaticRouteConfigurationCreate.nullish(),
  "staticRouteConfiguration": NniStaticRouteConfigurationCreate.nullish(),
  "importRoutePolicy": ImportRoutePolicyInformationCreate.nullish(),
  "exportRoutePolicy": ExportRoutePolicyInformationCreate.nullish(),
  "egressAclId": z.string().nullish(),
  "ingressAclId": z.string().nullish(),
  "microBfdState": z.string().nullish(),
  "conditionalDefaultRouteConfiguration":
    ConditionalDefaultRoutePropertiesCreate.nullish(),
});

const Layer2ConfigurationPatchUpdate: z.ZodType = z.object({
  "mtu": z.number().int().nullish(),
  "interfaces": z.array(z.string()).nullish(),
});

const NniBmpPatchPropertiesUpdate: z.ZodType = z.object({
  "configurationState": z.string().nullish(),
});

const OptionBLayer3PrefixLimitPatchPropertiesUpdate: z.ZodType = z.object({
  "maximumRoutes": z.number().int().nullish(),
});

const OptionBLayer3ConfigurationPatchPropertiesUpdate: z.ZodType = z.object({
  "primaryIpv4Prefix": z.string().nullish(),
  "primaryIpv6Prefix": z.string().nullish(),
  "secondaryIpv4Prefix": z.string().nullish(),
  "secondaryIpv6Prefix": z.string().nullish(),
  "peerASN": z.number().int().nullish(),
  "vlanId": z.number().int().nullish(),
  "peLoopbackIpAddress": z.array(z.string()).nullish(),
  "bmpConfiguration": NniBmpPatchPropertiesUpdate.nullish(),
  "prefixLimits": z.array(OptionBLayer3PrefixLimitPatchPropertiesUpdate)
    .nullish(),
});

const BfdPatchConfigurationUpdate: z.ZodType = z.object({
  "intervalInMilliSeconds": z.number().int().nullish(),
  "multiplier": z.number().int().nullish(),
});

const StaticRoutePatchPropertiesUpdate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
  "nextHop": z.array(z.string()).nullish(),
});

const NpbStaticRouteConfigurationPatchUpdate: z.ZodType = z.object({
  "bfdConfiguration": BfdPatchConfigurationUpdate.nullish(),
  "ipv4Routes": z.array(StaticRoutePatchPropertiesUpdate).nullish(),
  "ipv6Routes": z.array(StaticRoutePatchPropertiesUpdate).nullish(),
});

const NniStaticRoutePatchConfigurationUpdate: z.ZodType = z.object({
  "bfdConfiguration": BfdPatchConfigurationUpdate.nullish(),
  "ipv4Routes": z.array(StaticRoutePatchPropertiesUpdate).nullish(),
  "ipv6Routes": z.array(StaticRoutePatchPropertiesUpdate).nullish(),
});

const ImportRoutePolicyInformationPatchUpdate: z.ZodType = z.object({
  "importIpv4RoutePolicyId": z.string().nullish(),
  "importIpv6RoutePolicyId": z.string().nullish(),
});

const ExportRoutePolicyInformationPatchUpdate: z.ZodType = z.object({
  "exportIpv4RoutePolicyId": z.string().nullish(),
  "exportIpv6RoutePolicyId": z.string().nullish(),
});

const NetworkToNetworkInterconnectPatchPropertiesUpdate: z.ZodType = z.object({
  "layer2Configuration": Layer2ConfigurationPatchUpdate.nullish(),
  "optionBLayer3Configuration": OptionBLayer3ConfigurationPatchPropertiesUpdate
    .nullish(),
  "npbStaticRouteConfiguration": NpbStaticRouteConfigurationPatchUpdate
    .nullish(),
  "staticRouteConfiguration": NniStaticRoutePatchConfigurationUpdate.nullish(),
  "importRoutePolicy": ImportRoutePolicyInformationPatchUpdate.nullish(),
  "exportRoutePolicy": ExportRoutePolicyInformationPatchUpdate.nullish(),
  "egressAclId": z.string().nullish(),
  "ingressAclId": z.string().nullish(),
  "microBfdState": z.string().nullish(),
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

const Layer2Configuration = z.looseObject({
  "mtu": z.number().int().describe("MTU of the packets between PE & CE.")
    .nullish(),
  "interfaces": z.array(z.string()).describe(
    "List of network device interfaces resource IDs.",
  ).nullish(),
});

const NniBmpProperties = z.looseObject({
  "configurationState": z.string().describe(
    "BGP Monitoring Protocol (BMP) Configuration State.",
  ).nullish(),
});

const OptionBLayer3PrefixLimitProperties = z.looseObject({
  "maximumRoutes": z.number().int().describe(
    "Maximum number of routes allowed.",
  ).nullish(),
});

const OptionBLayer3Configuration = z.looseObject({
  "primaryIpv4Prefix": z.string().describe("IPv4 Address Prefix.").nullish(),
  "primaryIpv6Prefix": z.string().describe("IPv6 Address Prefix.").nullish(),
  "secondaryIpv4Prefix": z.string().describe("Secondary IPv4 Address Prefix.")
    .nullish(),
  "secondaryIpv6Prefix": z.string().describe("Secondary IPv6 Address Prefix.")
    .nullish(),
  "peerASN": z.number().int().describe(
    "ASN of PE devices for CE/PE connectivity.Example : 28",
  ).nullish(),
  "vlanId": z.number().int().describe(
    "VLAN for CE/PE Layer 3 connectivity.Example : 501",
  ).nullish(),
  "fabricASN": z.number().int().describe(
    "ASN of CE devices for CE/PE connectivity.",
  ).nullish(),
  "peLoopbackIpAddress": z.array(z.string()).describe(
    "Provider Edge (PE) Loopback IP Address.",
  ).nullish(),
  "bmpConfiguration": NniBmpProperties.describe(
    "BGP Monitoring Protocol (BMP) Configuration.",
  ).nullish(),
  "prefixLimits": z.array(OptionBLayer3PrefixLimitProperties).describe(
    "OptionB Layer3 prefix limit configuration.",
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

const StaticRouteProperties = z.looseObject({
  "prefix": z.string().describe("Prefix of the route.").nullish(),
  "nextHop": z.array(z.string()).describe("List of next hop addresses.")
    .nullish(),
});

const NpbStaticRouteConfiguration = z.looseObject({
  "bfdConfiguration": BfdConfiguration.describe("BFD Configuration properties.")
    .nullish(),
  "ipv4Routes": z.array(StaticRouteProperties).describe("List of IPv4 Routes.")
    .nullish(),
  "ipv6Routes": z.array(StaticRouteProperties).describe("List of IPv6 Routes.")
    .nullish(),
});

const NniStaticRouteConfiguration = z.looseObject({
  "bfdConfiguration": BfdConfiguration.describe("BFD configuration properties")
    .nullish(),
  "ipv4Routes": z.array(StaticRouteProperties).describe("List of IPv4 Routes.")
    .nullish(),
  "ipv6Routes": z.array(StaticRouteProperties).describe("List of IPv6 Routes.")
    .nullish(),
});

const ImportRoutePolicyInformation = z.looseObject({
  "importIpv4RoutePolicyId": z.string().describe("Import IPv4 Route Policy Id.")
    .nullish(),
  "importIpv6RoutePolicyId": z.string().describe("Import IPv6 Route Policy Id.")
    .nullish(),
});

const ExportRoutePolicyInformation = z.looseObject({
  "exportIpv4RoutePolicyId": z.string().describe("Export IPv4 Route Policy Id.")
    .nullish(),
  "exportIpv6RoutePolicyId": z.string().describe("Export IPv6 Route Policy Id.")
    .nullish(),
});

const ConditionalDefaultRouteProperties = z.looseObject({
  "ipv4Routes": z.array(StaticRouteProperties).describe("List of IPv4 Routes.")
    .nullish(),
  "ipv6Routes": z.array(StaticRouteProperties).describe("List of IPv6 Routes.")
    .nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const NetworkToNetworkInterconnectProperties = z.looseObject({
  "nniType": z.string().describe("Type of NNI used. Example: CE | NPB")
    .nullish(),
  "isManagementType": z.string().describe(
    "Configuration to use NNI for Infrastructure Management. Example: True/False.",
  ).nullish(),
  "useOptionB": z.string().describe(
    "Based on this option layer3 parameters are mandatory. Example: True/False",
  ).nullish(),
  "layer2Configuration": Layer2Configuration.describe(
    "Common properties for Layer2 Configuration.",
  ).nullish(),
  "optionBLayer3Configuration": OptionBLayer3Configuration.describe(
    "Common properties for Layer3Configuration.",
  ).nullish(),
  "npbStaticRouteConfiguration": NpbStaticRouteConfiguration.describe(
    "NPB Static Route Configuration properties.",
  ).nullish(),
  "staticRouteConfiguration": NniStaticRouteConfiguration.describe(
    "Static Route Configuration.",
  ).nullish(),
  "importRoutePolicy": ImportRoutePolicyInformation.describe(
    "Import Route Policy information.",
  ).nullish(),
  "exportRoutePolicy": ExportRoutePolicyInformation.describe(
    "Export Route Policy information",
  ).nullish(),
  "egressAclId": z.string().describe(
    "Egress Acl. ARM resource ID of Access Control Lists.",
  ).nullish(),
  "ingressAclId": z.string().describe(
    "Ingress Acl. ARM resource ID of Access Control Lists.",
  ).nullish(),
  "microBfdState": z.string().describe(
    "Micro Bidirectional Forwarding Detection (BFD) enabled/disabled state.",
  ).nullish(),
  "conditionalDefaultRouteConfiguration": ConditionalDefaultRouteProperties
    .describe("Conditional Default Route Configuration properties.").nullish(),
  "lastOperation": LastOperationProperties.describe(
    "Details of the last operation performed on the resource",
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

const NetworkToNetworkInterconnect = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Network to Network Interconnect.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NetworkToNetworkInterconnectProperties.describe(
    "The NetworkToNetworkInterconnect Properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NetworkToNetworkInterconnectPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": NetworkToNetworkInterconnectPatchPropertiesUpdate.nullish(),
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
  "networkFabricName": z.string().describe("Path parameter networkFabricName.")
    .optional(),
  "name": z.string().describe(
    "Name of the network-fabric-network-to-network-interconnect (path parameter networkToNetworkInterconnectName).",
  ).optional(),
  "properties": z.object({
    "nniType": z.string().describe(
      "Type of NNI used. Example: CE | NPB Known values: CE, NPB.",
    ).nullish(),
    "isManagementType": z.string().describe(
      "Configuration to use NNI for Infrastructure Management. Example: True/False. Known values: True, False.",
    ).nullish(),
    "useOptionB": z.string().describe(
      "Based on this option layer3 parameters are mandatory. Example: True/False Known values: True, False.",
    ).nullish(),
    "layer2Configuration": z.object({
      "mtu": z.number().int().describe("MTU of the packets between PE & CE.")
        .nullish(),
      "interfaces": z.array(z.string()).describe(
        "List of network device interfaces resource IDs.",
      ).nullish(),
    }).describe("Common properties for Layer2 Configuration.").nullish(),
    "optionBLayer3Configuration": z.object({
      "primaryIpv4Prefix": z.string().describe("IPv4 Address Prefix.")
        .nullish(),
      "primaryIpv6Prefix": z.string().describe("IPv6 Address Prefix.")
        .nullish(),
      "secondaryIpv4Prefix": z.string().describe(
        "Secondary IPv4 Address Prefix.",
      ).nullish(),
      "secondaryIpv6Prefix": z.string().describe(
        "Secondary IPv6 Address Prefix.",
      ).nullish(),
      "peerASN": z.number().int().describe(
        "ASN of PE devices for CE/PE connectivity.Example : 28",
      ).nullish(),
      "vlanId": z.number().int().describe(
        "VLAN for CE/PE Layer 3 connectivity.Example : 501",
      ).nullish(),
      "peLoopbackIpAddress": z.array(z.string()).describe(
        "Provider Edge (PE) Loopback IP Address.",
      ).nullish(),
      "bmpConfiguration": z.object({
        "configurationState": z.string().describe(
          "BGP Monitoring Protocol (BMP) Configuration State. Known values: Enabled, Disabled.",
        ).nullish(),
      }).describe("BGP Monitoring Protocol (BMP) Configuration.").nullish(),
      "prefixLimits": z.union([
        z.array(OptionBLayer3PrefixLimitPropertiesInput),
        z.array(OptionBLayer3PrefixLimitPatchPropertiesInput),
      ]).describe("OptionB Layer3 prefix limit configuration.").nullish(),
    }).describe("Common properties for Layer3Configuration.").nullish(),
    "npbStaticRouteConfiguration": z.object({
      "bfdConfiguration": z.object({
        "intervalInMilliSeconds": z.number().int().describe(
          "Interval in milliseconds. Example: 300.",
        ).nullish(),
        "multiplier": z.number().int().describe(
          "Multiplier for the Bfd Configuration. Example: 5.",
        ).nullish(),
      }).describe("BFD Configuration properties.").nullish(),
      "ipv4Routes": z.union([
        z.array(StaticRoutePropertiesInput),
        z.array(StaticRoutePatchPropertiesInput),
      ]).describe("List of IPv4 Routes.").nullish(),
      "ipv6Routes": z.union([
        z.array(StaticRoutePropertiesInput),
        z.array(StaticRoutePatchPropertiesInput),
      ]).describe("List of IPv6 Routes.").nullish(),
    }).describe("NPB Static Route Configuration properties.").nullish(),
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
    }).describe("Static Route Configuration.").nullish(),
    "importRoutePolicy": z.object({
      "importIpv4RoutePolicyId": z.string().describe(
        "Import IPv4 Route Policy Id.",
      ).nullish(),
      "importIpv6RoutePolicyId": z.string().describe(
        "Import IPv6 Route Policy Id.",
      ).nullish(),
    }).describe("Import Route Policy information.").nullish(),
    "exportRoutePolicy": z.object({
      "exportIpv4RoutePolicyId": z.string().describe(
        "Export IPv4 Route Policy Id.",
      ).nullish(),
      "exportIpv6RoutePolicyId": z.string().describe(
        "Export IPv6 Route Policy Id.",
      ).nullish(),
    }).describe("Export Route Policy information").nullish(),
    "egressAclId": z.string().describe(
      "Egress Acl. ARM resource ID of Access Control Lists.",
    ).nullish(),
    "ingressAclId": z.string().describe(
      "Ingress Acl. ARM resource ID of Access Control Lists.",
    ).nullish(),
    "microBfdState": z.string().describe(
      "Micro Bidirectional Forwarding Detection (BFD) enabled/disabled state. Known values: Enabled, Disabled.",
    ).nullish(),
    "conditionalDefaultRouteConfiguration":
      ConditionalDefaultRoutePropertiesInput.describe(
        "Conditional Default Route Configuration properties.",
      ).nullish(),
  }).describe("The NetworkToNetworkInterconnect Properties").nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/networkFabrics/networkToNetworkInterconnects. Registered at `@swamp/azure/managednetworkfabric/network-fabric-network-to-network-interconnect`. */
export const model = {
  type:
    "@swamp/azure/managednetworkfabric/network-fabric-network-to-network-interconnect",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ManagedNetworkFabric/networkFabrics/networkToNetworkInterconnects as last read from Azure",
      schema: NetworkToNetworkInterconnect,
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
        "A network-fabric-network-to-network-interconnect found by list, named from its ARM ID",
      schema: NetworkToNetworkInterconnect,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-fabric-network-to-network-interconnect, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements NetworkToNetworkInterconnects GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-fabric-network-to-network-interconnect is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update certain properties of the Network To NetworkInterconnects resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Implements NetworkToNetworkInterconnects DELETE method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-fabric-network-to-network-interconnect resources; each is stored as an item named from its ARM ID. Operations: listByNetworkFabric.",
      arguments: z.object({
        listOperation: z.enum(["listByNetworkFabric"]).default(
          "listByNetworkFabric",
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
    "updateNpbStaticRouteBfdAdministrativeStateDeprecated": {
      description: "Updates the NPB Static Route BFD Administrative State.",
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
          OPS["updateNpbStaticRouteBfdAdministrativeStateDeprecated"],
          "updateNpbStaticRouteBfdAdministrativeStateDeprecated",
          args,
          true,
        ),
    },
    "updateNpbStaticRouteBfdAdministrativeState": {
      description: "Updates the NPB Static Route BFD Administrative State.",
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
          OPS["updateNpbStaticRouteBfdAdministrativeState"],
          "updateNpbStaticRouteBfdAdministrativeState",
          args,
          true,
        ),
    },
    "updateAdministrativeStateDeprecated": {
      description: "Updates the Admin State.",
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
      description: "Updates the Admin State.",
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
    "updateBfdAdministrativeStateDeprecated": {
      description: "Updates the Admin State.",
      arguments: z.object({
        "routeType": z.string().describe(
          "Route Type. Choose either Static or OptionA. Known values: Static, OptionA.",
        ).nullish(),
        "administrativeState": z.string().describe(
          "State. Select either enable or disable. Known values: Enabled, Disabled, MAT, RMA.",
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
      description: "Updates the Admin State.",
      arguments: z.object({
        "routeType": z.string().describe(
          "Route Type. Choose either Static or OptionA. Known values: Static, OptionA.",
        ).nullish(),
        "administrativeState": z.string().describe(
          "State. Select either enable or disable. Known values: Enabled, Disabled, MAT, RMA.",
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
  },
};
