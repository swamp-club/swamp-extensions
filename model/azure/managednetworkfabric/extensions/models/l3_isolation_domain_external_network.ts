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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/l3-isolation-domain-external-network
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/l3IsolationDomains/externalNetworks.
 *
 * Defines the External Network resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}/updateAdministrativeState",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}/updateAdministrativeState",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}/updateStaticRouteBfdAdministrativeState",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}/updateStaticRouteBfdAdministrativeState",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}/updateBfdAdministrativeState",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}/updateBfdAdministrativeState",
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
  "clearArpEntries": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}/clearArpEntries",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}/clearIpv6Neighbors",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}/updateBfdForBgpAdministrativeState",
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
  "updateBgpAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}/updateBgpAdministrativeState",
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
    "resourceType": "l3IsolationDomains/externalNetworks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/externalNetworks/{externalNetworkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "l3IsolationDomainName": "l3IsolationDomainName",
      "externalNetworkName": "name",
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
        "properties.networkToNetworkInterconnectId",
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
        "properties.peeringOption",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBProperties",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBProperties.importRouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBProperties.exportRouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBProperties.routeTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBProperties.routeTargets.importIpv4RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBProperties.routeTargets.importIpv6RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBProperties.routeTargets.exportIpv4RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionBProperties.routeTargets.exportIpv6RouteTargets",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.primaryIpv4Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.primaryIpv6Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.secondaryIpv4Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.secondaryIpv6Prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.mtu",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.vlanId",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.peerASN",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.bfdConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.bfdConfiguration.intervalInMilliSeconds",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.bfdConfiguration.multiplier",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.ingressAclId",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.bmpConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.bmpConfiguration.configurationState",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.egressAclId",
        "2023-06-15",
        null,
      ],
      [
        "properties.optionAProperties.v4OverV6BgpSession",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.v6OverV4BgpSession",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.nativeIpv4PrefixLimit",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.nativeIpv4PrefixLimit.prefixLimits",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.nativeIpv4PrefixLimit.prefixLimits[].maximumRoutes",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.nativeIpv4PrefixLimit.prefixLimits[].threshold",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.nativeIpv4PrefixLimit.prefixLimits[].idleTimeExpiry",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.nativeIpv6PrefixLimit",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.nativeIpv6PrefixLimit.prefixLimits",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.nativeIpv6PrefixLimit.prefixLimits[].maximumRoutes",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.nativeIpv6PrefixLimit.prefixLimits[].threshold",
        "2025-07-15",
        null,
      ],
      [
        "properties.optionAProperties.nativeIpv6PrefixLimit.prefixLimits[].idleTimeExpiry",
        "2025-07-15",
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
    ],
  },
  read: OPS.get,
};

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

const StaticRoutePropertiesInput = z.object({
  "prefix": z.string().describe("Prefix of the route."),
  "nextHop": z.array(z.string()).describe("List of next hop addresses."),
});

const StaticRoutePatchPropertiesInput = z.object({
  "prefix": z.string().describe("Prefix of the route."),
  "nextHop": z.array(z.string()).describe("List of next hop addresses."),
});

const ImportRoutePolicyCreate: z.ZodType = z.object({
  "importIpv4RoutePolicyId": z.string().nullish(),
  "importIpv6RoutePolicyId": z.string().nullish(),
});

const ExportRoutePolicyCreate: z.ZodType = z.object({
  "exportIpv4RoutePolicyId": z.string().nullish(),
  "exportIpv6RoutePolicyId": z.string().nullish(),
});

const RouteTargetInformationCreate: z.ZodType = z.object({
  "importIpv4RouteTargets": z.array(z.string()).nullish(),
  "importIpv6RouteTargets": z.array(z.string()).nullish(),
  "exportIpv4RouteTargets": z.array(z.string()).nullish(),
  "exportIpv6RouteTargets": z.array(z.string()).nullish(),
});

const L3OptionBPropertiesCreate: z.ZodType = z.object({
  "importRouteTargets": z.array(z.string()).nullish(),
  "exportRouteTargets": z.array(z.string()).nullish(),
  "routeTargets": RouteTargetInformationCreate.nullish(),
});

const BfdConfigurationCreate: z.ZodType = z.object({
  "intervalInMilliSeconds": z.number().int().nullish(),
  "multiplier": z.number().int().nullish(),
});

const ExternalNetworkBmpPropertiesCreate: z.ZodType = z.object({
  "configurationState": z.string().nullish(),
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

const ExternalNetworkPropertiesOptionAPropertiesCreate: z.ZodType = z.object({
  "primaryIpv4Prefix": z.string().nullish(),
  "primaryIpv6Prefix": z.string().nullish(),
  "secondaryIpv4Prefix": z.string().nullish(),
  "secondaryIpv6Prefix": z.string().nullish(),
  "mtu": z.number().int().nullish(),
  "vlanId": z.number().int().nullish(),
  "peerASN": z.number().int().nullish(),
  "bfdConfiguration": BfdConfigurationCreate.nullish(),
  "ingressAclId": z.string().nullish(),
  "bmpConfiguration": ExternalNetworkBmpPropertiesCreate.nullish(),
  "egressAclId": z.string().nullish(),
  "v4OverV6BgpSession": z.string().nullish(),
  "v6OverV4BgpSession": z.string().nullish(),
  "nativeIpv4PrefixLimit": NativeIpv4PrefixLimitPropertiesCreate.nullish(),
  "nativeIpv6PrefixLimit": NativeIpv6PrefixLimitPropertiesCreate.nullish(),
});

const StaticRoutePropertiesCreate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
  "nextHop": z.array(z.string()).nullish(),
});

const ExternalNetworkStaticRouteConfigurationCreate: z.ZodType = z.object({
  "bfdConfiguration": BfdConfigurationCreate.nullish(),
  "ipv4Routes": z.array(StaticRoutePropertiesCreate).nullish(),
  "ipv6Routes": z.array(StaticRoutePropertiesCreate).nullish(),
});

const ExternalNetworkPropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "networkToNetworkInterconnectId": z.string().nullish(),
  "importRoutePolicyId": z.string().nullish(),
  "exportRoutePolicyId": z.string().nullish(),
  "importRoutePolicy": ImportRoutePolicyCreate.nullish(),
  "exportRoutePolicy": ExportRoutePolicyCreate.nullish(),
  "peeringOption": z.string().nullish(),
  "optionBProperties": L3OptionBPropertiesCreate.nullish(),
  "optionAProperties": ExternalNetworkPropertiesOptionAPropertiesCreate
    .nullish(),
  "staticRouteConfiguration": ExternalNetworkStaticRouteConfigurationCreate
    .nullish(),
});

const ImportRoutePolicyPatchUpdate: z.ZodType = z.object({
  "importIpv4RoutePolicyId": z.string().nullish(),
  "importIpv6RoutePolicyId": z.string().nullish(),
});

const ExportRoutePolicyPatchUpdate: z.ZodType = z.object({
  "exportIpv4RoutePolicyId": z.string().nullish(),
  "exportIpv6RoutePolicyId": z.string().nullish(),
});

const RouteTargetPatchInformationUpdate: z.ZodType = z.object({
  "importIpv4RouteTargets": z.array(z.string()).nullish(),
  "importIpv6RouteTargets": z.array(z.string()).nullish(),
  "exportIpv4RouteTargets": z.array(z.string()).nullish(),
  "exportIpv6RouteTargets": z.array(z.string()).nullish(),
});

const L3OptionBPatchPropertiesUpdate: z.ZodType = z.object({
  "importRouteTargets": z.array(z.string()).nullish(),
  "exportRouteTargets": z.array(z.string()).nullish(),
  "routeTargets": RouteTargetPatchInformationUpdate.nullish(),
});

const BfdPatchConfigurationUpdate: z.ZodType = z.object({
  "intervalInMilliSeconds": z.number().int().nullish(),
  "multiplier": z.number().int().nullish(),
});

const ExternalNetworkBmpPatchPropertiesUpdate: z.ZodType = z.object({
  "configurationState": z.string().nullish(),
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

const ExternalNetworkPatchPropertiesOptionAPropertiesUpdate: z.ZodType = z
  .object({
    "primaryIpv4Prefix": z.string().nullish(),
    "primaryIpv6Prefix": z.string().nullish(),
    "secondaryIpv4Prefix": z.string().nullish(),
    "secondaryIpv6Prefix": z.string().nullish(),
    "mtu": z.number().int().nullish(),
    "vlanId": z.number().int().nullish(),
    "peerASN": z.number().int().nullish(),
    "bfdConfiguration": BfdPatchConfigurationUpdate.nullish(),
    "ingressAclId": z.string().nullish(),
    "egressAclId": z.string().nullish(),
    "bmpConfiguration": ExternalNetworkBmpPatchPropertiesUpdate.nullish(),
    "v4OverV6BgpSession": z.string().nullish(),
    "v6OverV4BgpSession": z.string().nullish(),
    "nativeIpv4PrefixLimit": NativeIpv4PrefixLimitPatchPropertiesUpdate
      .nullish(),
    "nativeIpv6PrefixLimit": NativeIpv6PrefixLimitPatchPropertiesUpdate
      .nullish(),
  });

const StaticRoutePatchPropertiesUpdate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
  "nextHop": z.array(z.string()).nullish(),
});

const ExternalNetworkStaticRoutePatchConfigurationUpdate: z.ZodType = z.object({
  "bfdConfiguration": BfdPatchConfigurationUpdate.nullish(),
  "ipv4Routes": z.array(StaticRoutePatchPropertiesUpdate).nullish(),
  "ipv6Routes": z.array(StaticRoutePatchPropertiesUpdate).nullish(),
});

const ExternalNetworkPatchPropertiesUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "networkToNetworkInterconnectId": z.string().nullish(),
  "importRoutePolicyId": z.string().nullish(),
  "exportRoutePolicyId": z.string().nullish(),
  "importRoutePolicy": ImportRoutePolicyPatchUpdate.nullish(),
  "exportRoutePolicy": ExportRoutePolicyPatchUpdate.nullish(),
  "peeringOption": z.string().nullish(),
  "optionBProperties": L3OptionBPatchPropertiesUpdate.nullish(),
  "optionAProperties": ExternalNetworkPatchPropertiesOptionAPropertiesUpdate
    .nullish(),
  "staticRouteConfiguration": ExternalNetworkStaticRoutePatchConfigurationUpdate
    .nullish(),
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

const RouteTargetInformation = z.looseObject({
  "importIpv4RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for incoming routes into CE.",
  ).nullish(),
  "importIpv6RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for incoming routes from CE.",
  ).nullish(),
  "exportIpv4RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for outgoing routes into CE.",
  ).nullish(),
  "exportIpv6RouteTargets": z.array(z.string()).describe(
    "Route Targets to be applied for outgoing routes from CE.",
  ).nullish(),
});

const L3OptionBProperties = z.looseObject({
  "importRouteTargets": z.array(z.string()).describe(
    "RouteTargets to be applied. This is used for the backward compatibility.",
  ).nullish(),
  "exportRouteTargets": z.array(z.string()).describe(
    "RouteTargets to be applied. This is used for the backward compatibility.",
  ).nullish(),
  "routeTargets": RouteTargetInformation.describe("RouteTargets to be applied.")
    .nullish(),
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

const ExternalNetworkBmpProperties = z.looseObject({
  "configurationState": z.string().describe("BMP Configuration State.")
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

const ExternalNetworkPropertiesOptionAProperties = z.looseObject({
  "primaryIpv4Prefix": z.string().describe("IPv4 Address Prefix.").nullish(),
  "primaryIpv6Prefix": z.string().describe("IPv6 Address Prefix.").nullish(),
  "secondaryIpv4Prefix": z.string().describe("Secondary IPv4 Address Prefix.")
    .nullish(),
  "secondaryIpv6Prefix": z.string().describe("Secondary IPv6 Address Prefix.")
    .nullish(),
  "mtu": z.number().int().describe("MTU to use for option A peering.")
    .nullish(),
  "vlanId": z.number().int().describe("Vlan identifier. Example : 501")
    .nullish(),
  "fabricASN": z.number().int().describe("Fabric ASN number. Example 65001")
    .nullish(),
  "peerASN": z.number().int().describe("Peer ASN number.Example : 28")
    .nullish(),
  "bfdConfiguration": BfdConfiguration.describe("BFD configuration properties")
    .nullish(),
  "ingressAclId": z.string().describe(
    "Ingress Acl. ARM resource ID of Access Control Lists.",
  ).nullish(),
  "bmpConfiguration": ExternalNetworkBmpProperties.describe(
    "BMP Monitor Configuration.",
  ).nullish(),
  "egressAclId": z.string().describe(
    "Egress Acl. ARM resource ID of Access Control Lists.",
  ).nullish(),
  "v4OverV6BgpSession": z.string().describe("V4OverV6 BGP Session state")
    .nullish(),
  "v6OverV4BgpSession": z.string().describe("V6OverV4 BGP Session state")
    .nullish(),
  "nativeIpv4PrefixLimit": NativeIpv4PrefixLimitProperties.describe(
    "Native IPv4 prefix limits configuration",
  ).nullish(),
  "nativeIpv6PrefixLimit": NativeIpv6PrefixLimitProperties.describe(
    "Native IPv6 prefix limits configuration",
  ).nullish(),
});

const StaticRouteProperties = z.looseObject({
  "prefix": z.string().describe("Prefix of the route.").nullish(),
  "nextHop": z.array(z.string()).describe("List of next hop addresses.")
    .nullish(),
});

const ExternalNetworkStaticRouteConfiguration = z.looseObject({
  "bfdConfiguration": BfdConfiguration.describe("BFD configuration properties")
    .nullish(),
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

const ExternalNetworkProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "networkToNetworkInterconnectId": z.string().describe(
    "ARM Resource ID of the networkToNetworkInterconnectId of the ExternalNetwork resource.",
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
  "peeringOption": z.string().describe("Peering option list.").nullish(),
  "optionBProperties": L3OptionBProperties.describe(
    "option B properties object",
  ).nullish(),
  "optionAProperties": ExternalNetworkPropertiesOptionAProperties.describe(
    "option A properties object",
  ).nullish(),
  "staticRouteConfiguration": ExternalNetworkStaticRouteConfiguration.describe(
    "Static Route Configuration.",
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

const ExternalNetwork = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the External Network.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ExternalNetworkProperties.describe(
    "External Network Properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ExternalNetworkPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ExternalNetworkPatchPropertiesUpdate.nullish(),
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
    "Name of the l3-isolation-domain-external-network (path parameter externalNetworkName).",
  ).optional(),
  "properties": z.object({
    "annotation": z.string().describe("Switch configuration description.")
      .nullish(),
    "networkToNetworkInterconnectId": z.string().describe(
      "ARM Resource ID of the networkToNetworkInterconnectId of the ExternalNetwork resource.",
    ).nullish(),
    "importRoutePolicyId": z.string().describe(
      "ARM Resource ID of the RoutePolicy. This is used for the backward compatibility.",
    ).nullish(),
    "exportRoutePolicyId": z.string().describe(
      "ARM Resource ID of the RoutePolicy. This is used for the backward compatibility.",
    ).nullish(),
    "importRoutePolicy": z.object({
      "importIpv4RoutePolicyId": z.string().describe(
        "ARM resource ID of RoutePolicy.",
      ).nullish(),
      "importIpv6RoutePolicyId": z.string().describe(
        "ARM resource ID of RoutePolicy.",
      ).nullish(),
    }).describe("Import Route Policy either IPv4 or IPv6.").nullish(),
    "exportRoutePolicy": z.object({
      "exportIpv4RoutePolicyId": z.string().describe(
        "ARM resource ID of RoutePolicy.",
      ).nullish(),
      "exportIpv6RoutePolicyId": z.string().describe(
        "ARM resource ID of RoutePolicy.",
      ).nullish(),
    }).describe("Export Route Policy either IPv4 or IPv6.").nullish(),
    "peeringOption": z.string().describe(
      "Peering option list. Known values: OptionA, OptionB.",
    ).nullish(),
    "optionBProperties": z.object({
      "importRouteTargets": z.array(z.string()).describe(
        "RouteTargets to be applied. This is used for the backward compatibility.",
      ).nullish(),
      "exportRouteTargets": z.array(z.string()).describe(
        "RouteTargets to be applied. This is used for the backward compatibility.",
      ).nullish(),
      "routeTargets": z.object({
        "importIpv4RouteTargets": z.array(z.string()).describe(
          "Route Targets to be applied for incoming routes into CE.",
        ).nullish(),
        "importIpv6RouteTargets": z.array(z.string()).describe(
          "Route Targets to be applied for incoming routes from CE.",
        ).nullish(),
        "exportIpv4RouteTargets": z.array(z.string()).describe(
          "Route Targets to be applied for outgoing routes into CE.",
        ).nullish(),
        "exportIpv6RouteTargets": z.array(z.string()).describe(
          "Route Targets to be applied for outgoing routes from CE.",
        ).nullish(),
      }).describe("RouteTargets to be applied.").nullish(),
    }).describe("option B properties object").nullish(),
    "optionAProperties": z.object({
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
      "mtu": z.number().int().describe("MTU to use for option A peering.")
        .nullish(),
      "vlanId": z.number().int().describe("Vlan identifier. Example : 501")
        .nullish(),
      "peerASN": z.number().int().describe("Peer ASN number.Example : 28")
        .nullish(),
      "bfdConfiguration": z.object({
        "intervalInMilliSeconds": z.number().int().describe(
          "Interval in milliseconds. Example: 300.",
        ).nullish(),
        "multiplier": z.number().int().describe(
          "Multiplier for the Bfd Configuration. Example: 5.",
        ).nullish(),
      }).describe("BFD configuration properties").nullish(),
      "ingressAclId": z.string().describe(
        "Ingress Acl. ARM resource ID of Access Control Lists.",
      ).nullish(),
      "bmpConfiguration": z.object({
        "configurationState": z.string().describe(
          "BMP Configuration State. Known values: Enabled, Disabled.",
        ).nullish(),
      }).describe("BMP Monitor Configuration.").nullish(),
      "egressAclId": z.string().describe(
        "Egress Acl. ARM resource ID of Access Control Lists.",
      ).nullish(),
      "v4OverV6BgpSession": z.string().describe(
        "V4OverV6 BGP Session state Known values: Enabled, Disabled.",
      ).nullish(),
      "v6OverV4BgpSession": z.string().describe(
        "V6OverV4 BGP Session state Known values: Enabled, Disabled.",
      ).nullish(),
      "nativeIpv4PrefixLimit": z.object({
        "prefixLimits": z.union([
          z.array(PrefixLimitPropertiesInput),
          z.array(PrefixLimitPatchPropertiesInput),
        ]).describe("Prefix limits").nullish(),
      }).describe("Native IPv4 prefix limits configuration").nullish(),
      "nativeIpv6PrefixLimit": z.object({
        "prefixLimits": z.union([
          z.array(PrefixLimitPropertiesInput),
          z.array(PrefixLimitPatchPropertiesInput),
        ]).describe("Prefix limits").nullish(),
      }).describe("Native IPv6 prefix limits configuration").nullish(),
    }).describe("option A properties object").nullish(),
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
  }).describe("External Network Properties").nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/l3IsolationDomains/externalNetworks. Registered at `@swamp/azure/managednetworkfabric/l3-isolation-domain-external-network`. */
export const model = {
  type:
    "@swamp/azure/managednetworkfabric/l3-isolation-domain-external-network",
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
        "Methods added: clearArpEntries, clearIpv6Neighbors, updateBfdForBgpAdministrativeState, updateBgpAdministrativeState",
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
        "Microsoft.ManagedNetworkFabric/l3IsolationDomains/externalNetworks as last read from Azure",
      schema: ExternalNetwork,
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
        "A l3-isolation-domain-external-network found by list, named from its ARM ID",
      schema: ExternalNetwork,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the l3-isolation-domain-external-network, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements ExternalNetworks GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the l3-isolation-domain-external-network is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "API to update certain properties of the ExternalNetworks resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Implements ExternalNetworks DELETE method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List l3-isolation-domain-external-network resources; each is stored as an item named from its ARM ID. Operations: listByL3IsolationDomain.",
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
        "Executes update operation to enable or disable administrative State for externalNetwork.",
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
        "Executes update operation to enable or disable administrative State for externalNetwork.",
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
    "updateStaticRouteBfdAdministrativeStateDeprecated": {
      description: "Update Static Route BFD for external Network.",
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
      description: "Update Static Route BFD for external Network.",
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
          "Route Type that helps to know which bfd we are updating. Known values: Static, OptionA.",
        ).nullish(),
        "administrativeState": z.string().describe(
          "Administrative state. Known values: Enabled, Disabled, MAT, RMA.",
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
          "Route Type that helps to know which bfd we are updating. Known values: Static, OptionA.",
        ).nullish(),
        "administrativeState": z.string().describe(
          "Administrative state. Known values: Enabled, Disabled, MAT, RMA.",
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
      description: "clearArpEntries for externalNetwork.",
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
      description: "clearIpv6Neighbors for externalNetwork.",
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
      description: "Update BfdForBgp for externalNetwork.",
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
    "updateBgpAdministrativeState": {
      description: "Update BGP for externalNetwork.",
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
          OPS["updateBgpAdministrativeState"],
          "updateBgpAdministrativeState",
          args,
          true,
        ),
    },
  },
};
