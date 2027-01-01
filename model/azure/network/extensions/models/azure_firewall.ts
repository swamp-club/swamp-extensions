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

// Auto-generated extension model for @swamp/azure/network/azure-firewall
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/azureFirewalls.
 *
 * Azure Firewall resource.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/azureFirewalls/{azureFirewallName}",
    "lro": true,
    "query": [
      {
        "arg": "createAfcControlPlane",
        "wire": "createAfcControlPlane",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/azureFirewalls/{azureFirewallName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/azureFirewalls/{azureFirewallName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/azureFirewalls/{azureFirewallName}",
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
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/azureFirewalls",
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
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/azureFirewalls",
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
  "listLearnedPrefixes": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/azureFirewalls/{azureFirewallName}/learnedIPPrefixes",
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
    ],
  },
  "packetCapture": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/azureFirewalls/{azureFirewallName}/packetCapture",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "durationInSeconds",
        "wire": "durationInSeconds",
      },
      {
        "arg": "numberOfPacketsToCapture",
        "wire": "numberOfPacketsToCapture",
      },
      {
        "arg": "sasUrl",
        "wire": "sasUrl",
      },
      {
        "arg": "fileName",
        "wire": "fileName",
      },
      {
        "arg": "protocol",
        "wire": "protocol",
      },
      {
        "arg": "flags",
        "wire": "flags",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "operation",
        "wire": "operation",
      },
    ],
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
    ],
  },
  "packetCaptureOperation": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/azureFirewalls/{azureFirewallName}/packetCaptureOperation",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "durationInSeconds",
        "wire": "durationInSeconds",
      },
      {
        "arg": "numberOfPacketsToCapture",
        "wire": "numberOfPacketsToCapture",
      },
      {
        "arg": "sasUrl",
        "wire": "sasUrl",
      },
      {
        "arg": "fileName",
        "wire": "fileName",
      },
      {
        "arg": "protocol",
        "wire": "protocol",
      },
      {
        "arg": "flags",
        "wire": "flags",
      },
      {
        "arg": "filters",
        "wire": "filters",
      },
      {
        "arg": "operation",
        "wire": "operation",
      },
    ],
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "azureFirewalls",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/azureFirewalls/{azureFirewallName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "azureFirewallName": "name",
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
        "properties.applicationRuleCollections[].properties.rules[].targetFqdns",
        "2018-08-01",
        null,
      ],
      [
        "properties.applicationRuleCollections[].properties.rules[].fqdnTags",
        "2018-08-01",
        null,
      ],
      [
        "properties.applicationRuleCollections[].properties.rules[].sourceIpGroups",
        "2019-09-01",
        null,
      ],
      [
        "properties.natRuleCollections",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].id",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.priority",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.action",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.action.type",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.rules",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.rules[].name",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.rules[].description",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.rules[].sourceAddresses",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.rules[].destinationAddresses",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.rules[].destinationPorts",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.rules[].protocols",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.rules[].translatedAddress",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.rules[].translatedPort",
        "2018-08-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.rules[].translatedFqdn",
        "2019-09-01",
        null,
      ],
      [
        "properties.natRuleCollections[].properties.rules[].sourceIpGroups",
        "2019-09-01",
        null,
      ],
      [
        "properties.natRuleCollections[].name",
        "2018-08-01",
        null,
      ],
      [
        "properties.networkRuleCollections[].properties.rules[].destinationFqdns",
        "2019-09-01",
        null,
      ],
      [
        "properties.networkRuleCollections[].properties.rules[].sourceIpGroups",
        "2019-09-01",
        null,
      ],
      [
        "properties.networkRuleCollections[].properties.rules[].destinationIpGroups",
        "2019-09-01",
        null,
      ],
      [
        "properties.managementIpConfiguration",
        "2019-11-01",
        null,
      ],
      [
        "properties.managementIpConfiguration.id",
        "2019-11-01",
        null,
      ],
      [
        "properties.managementIpConfiguration.properties",
        "2019-11-01",
        null,
      ],
      [
        "properties.managementIpConfiguration.properties.subnet",
        "2019-11-01",
        null,
      ],
      [
        "properties.managementIpConfiguration.properties.subnet.id",
        "2019-11-01",
        null,
      ],
      [
        "properties.managementIpConfiguration.properties.publicIPAddress",
        "2019-11-01",
        null,
      ],
      [
        "properties.managementIpConfiguration.properties.publicIPAddress.id",
        "2019-11-01",
        null,
      ],
      [
        "properties.managementIpConfiguration.name",
        "2019-11-01",
        null,
      ],
      [
        "properties.threatIntelMode",
        "2018-12-01",
        null,
      ],
      [
        "properties.virtualHub",
        "2019-06-01",
        null,
      ],
      [
        "properties.virtualHub.id",
        "2019-06-01",
        null,
      ],
      [
        "properties.firewallPolicy",
        "2019-06-01",
        null,
      ],
      [
        "properties.firewallPolicy.id",
        "2019-06-01",
        null,
      ],
      [
        "properties.hubIPAddresses",
        "2020-05-01",
        null,
      ],
      [
        "properties.hubIPAddresses.publicIPs",
        "2020-05-01",
        null,
      ],
      [
        "properties.hubIPAddresses.publicIPs.addresses",
        "2020-05-01",
        null,
      ],
      [
        "properties.hubIPAddresses.publicIPs.addresses[].address",
        "2020-05-01",
        null,
      ],
      [
        "properties.hubIPAddresses.publicIPs.count",
        "2020-05-01",
        null,
      ],
      [
        "properties.hubIPAddresses.privateIPAddress",
        "2020-05-01",
        null,
      ],
      [
        "properties.hubIPAddresses.publicIPv6s",
        "2026-07-01",
        null,
      ],
      [
        "properties.hubIPAddresses.publicIPv6s.addresses",
        "2025-05-01",
        null,
      ],
      [
        "properties.hubIPAddresses.publicIPv6s.addresses[].address",
        "2025-05-01",
        null,
      ],
      [
        "properties.hubIPAddresses.publicIPv6s.count",
        "2025-05-01",
        null,
      ],
      [
        "properties.hubIPAddresses.privateIPv6Address",
        "2026-07-01",
        null,
      ],
      [
        "properties.sku",
        "2019-08-01",
        null,
      ],
      [
        "properties.sku.name",
        "2019-08-01",
        null,
      ],
      [
        "properties.sku.tier",
        "2019-08-01",
        null,
      ],
      [
        "properties.additionalProperties",
        "2019-09-01",
        null,
      ],
      [
        "properties.autoscaleConfiguration",
        "2024-03-01",
        null,
      ],
      [
        "properties.autoscaleConfiguration.minCapacity",
        "2024-03-01",
        null,
      ],
      [
        "properties.autoscaleConfiguration.maxCapacity",
        "2024-03-01",
        null,
      ],
      [
        "properties.aiSecurityAddOn",
        "2026-01-01",
        null,
      ],
      [
        "properties.tcpIdleTimeoutInMinutes",
        "2026-05-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-10-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-10-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-10-01",
        null,
      ],
      [
        "zones",
        "2019-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const AzureFirewallRCActionInput = z.object({
  "type": z.string().describe("The type of action. Known values: Allow, Deny.")
    .nullish(),
});

const AzureFirewallApplicationRuleProtocolInput = z.object({
  "protocolType": z.string().describe(
    "Protocol type. Known values: Http, Https, Mssql.",
  ).nullish(),
  "port": z.number().int().describe(
    "Port number for the protocol, cannot be greater than 64000. This field is optional.",
  ).nullish(),
});

const AzureFirewallApplicationRuleInput = z.object({
  "name": z.string().describe("Name of the application rule.").nullish(),
  "description": z.string().describe("Description of the rule.").nullish(),
  "sourceAddresses": z.array(z.string()).describe(
    "List of source IP addresses for this rule.",
  ).nullish(),
  "protocols": z.array(AzureFirewallApplicationRuleProtocolInput).describe(
    "Array of ApplicationRuleProtocols.",
  ).nullish(),
  "targetFqdns": z.array(z.string()).describe("List of FQDNs for this rule.")
    .nullish(),
  "fqdnTags": z.array(z.string()).describe("List of FQDN Tags for this rule.")
    .nullish(),
  "sourceIpGroups": z.array(z.string()).describe(
    "List of source IpGroups for this rule.",
  ).nullish(),
});

const AzureFirewallApplicationRuleCollectionPropertiesFormatInput = z.object({
  "priority": z.number().int().describe(
    "Priority of the application rule collection resource.",
  ).nullish(),
  "action": AzureFirewallRCActionInput.describe(
    "The action type of a rule collection.",
  ).nullish(),
  "rules": z.array(AzureFirewallApplicationRuleInput).describe(
    "Collection of rules used by a application rule collection.",
  ).nullish(),
});

const AzureFirewallApplicationRuleCollectionInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": AzureFirewallApplicationRuleCollectionPropertiesFormatInput
    .describe("Properties of the azure firewall application rule collection.")
    .nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.",
  ).nullish(),
});

const AzureFirewallNatRCActionInput = z.object({
  "type": z.string().describe("The type of action. Known values: Snat, Dnat.")
    .nullish(),
});

const AzureFirewallNatRuleInput = z.object({
  "name": z.string().describe("Name of the NAT rule.").nullish(),
  "description": z.string().describe("Description of the rule.").nullish(),
  "sourceAddresses": z.array(z.string()).describe(
    "List of source IP addresses for this rule.",
  ).nullish(),
  "destinationAddresses": z.array(z.string()).describe(
    "List of destination IP addresses for this rule. Supports IP ranges, prefixes, and service tags.",
  ).nullish(),
  "destinationPorts": z.array(z.string()).describe("List of destination ports.")
    .nullish(),
  "protocols": z.array(z.string()).describe(
    "Array of AzureFirewallNetworkRuleProtocols applicable to this NAT rule.",
  ).nullish(),
  "translatedAddress": z.string().describe(
    "The translated address for this NAT rule.",
  ).nullish(),
  "translatedPort": z.string().describe(
    "The translated port for this NAT rule.",
  ).nullish(),
  "translatedFqdn": z.string().describe(
    "The translated FQDN for this NAT rule.",
  ).nullish(),
  "sourceIpGroups": z.array(z.string()).describe(
    "List of source IpGroups for this rule.",
  ).nullish(),
});

const AzureFirewallNatRuleCollectionPropertiesInput = z.object({
  "priority": z.number().int().describe(
    "Priority of the NAT rule collection resource.",
  ).nullish(),
  "action": AzureFirewallNatRCActionInput.describe(
    "The action type of a NAT rule collection.",
  ).nullish(),
  "rules": z.array(AzureFirewallNatRuleInput).describe(
    "Collection of rules used by a NAT rule collection.",
  ).nullish(),
});

const AzureFirewallNatRuleCollectionInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": AzureFirewallNatRuleCollectionPropertiesInput.describe(
    "Properties of the azure firewall NAT rule collection.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.",
  ).nullish(),
});

const AzureFirewallNetworkRuleInput = z.object({
  "name": z.string().describe("Name of the network rule.").nullish(),
  "description": z.string().describe("Description of the rule.").nullish(),
  "protocols": z.array(z.string()).describe(
    "Array of AzureFirewallNetworkRuleProtocols.",
  ).nullish(),
  "sourceAddresses": z.array(z.string()).describe(
    "List of source IP addresses for this rule.",
  ).nullish(),
  "destinationAddresses": z.array(z.string()).describe(
    "List of destination IP addresses.",
  ).nullish(),
  "destinationPorts": z.array(z.string()).describe("List of destination ports.")
    .nullish(),
  "destinationFqdns": z.array(z.string()).describe("List of destination FQDNs.")
    .nullish(),
  "sourceIpGroups": z.array(z.string()).describe(
    "List of source IpGroups for this rule.",
  ).nullish(),
  "destinationIpGroups": z.array(z.string()).describe(
    "List of destination IpGroups for this rule.",
  ).nullish(),
});

const AzureFirewallNetworkRuleCollectionPropertiesFormatInput = z.object({
  "priority": z.number().int().describe(
    "Priority of the network rule collection resource.",
  ).nullish(),
  "action": AzureFirewallRCActionInput.describe(
    "The action type of a rule collection.",
  ).nullish(),
  "rules": z.array(AzureFirewallNetworkRuleInput).describe(
    "Collection of rules used by a network rule collection.",
  ).nullish(),
});

const AzureFirewallNetworkRuleCollectionInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": AzureFirewallNetworkRuleCollectionPropertiesFormatInput
    .describe("Properties of the azure firewall network rule collection.")
    .nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.",
  ).nullish(),
});

const SubResourceInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const AzureFirewallIPConfigurationPropertiesFormatInput = z.object({
  "subnet": SubResourceInput.describe(
    "Reference to the subnet resource. This resource must be named 'AzureFirewallSubnet' or 'AzureFirewallManagementSubnet'.",
  ).nullish(),
  "publicIPAddress": SubResourceInput.describe(
    "Reference to the PublicIP resource. This field is a mandatory input if subnet is not null.",
  ).nullish(),
});

const AzureFirewallIPConfigurationInput = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": AzureFirewallIPConfigurationPropertiesFormatInput.describe(
    "Properties of the azure firewall IP configuration.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const AzureFirewallPublicIPAddressInput = z.object({
  "address": z.string().describe("Public IP Address value.").nullish(),
});

const HubPublicIPAddressesInput = z.object({
  "addresses": z.array(AzureFirewallPublicIPAddressInput).describe(
    "The list of Public IP addresses associated with azure firewall or IP addresses to be retained.",
  ).nullish(),
  "count": z.number().int().describe(
    "The number of Public IP addresses associated with azure firewall.",
  ).nullish(),
});

const HubIPAddressesInput = z.object({
  "publicIPs": HubPublicIPAddressesInput.describe(
    "Public IP addresses associated with azure firewall.",
  ).nullish(),
  "privateIPAddress": z.string().describe(
    "Private IP Address associated with azure firewall.",
  ).nullish(),
  "publicIPv6s": HubPublicIPAddressesInput.describe(
    "Public IPv6 addresses associated with azure firewall. This field is optional.",
  ).nullish(),
  "privateIPv6Address": z.string().describe(
    "Private IPv6 Address associated with azure firewall.",
  ).nullish(),
});

const AzureFirewallSkuInput = z.object({
  "name": z.string().describe(
    "Name of an Azure Firewall SKU. Known values: AZFW_VNet, AZFW_Hub.",
  ).nullish(),
  "tier": z.string().describe(
    "Tier of an Azure Firewall. Known values: Standard, Premium, Basic.",
  ).nullish(),
});

const AzureFirewallAutoscaleConfigurationInput = z.object({
  "minCapacity": z.number().int().nullable().describe(
    "The minimum number of capacity units for this azure firewall. Use null to reset the value to the service default.",
  ).nullish(),
  "maxCapacity": z.number().int().nullable().describe(
    "The maximum number of capacity units for this azure firewall. Use null to reset the value to the service default.",
  ).nullish(),
});

const AzureFirewallPropertiesFormatInput = z.object({
  "applicationRuleCollections": z.array(
    AzureFirewallApplicationRuleCollectionInput,
  ).describe(
    "Collection of application rule collections used by Azure Firewall.",
  ).nullish(),
  "natRuleCollections": z.array(AzureFirewallNatRuleCollectionInput).describe(
    "Collection of NAT rule collections used by Azure Firewall.",
  ).nullish(),
  "networkRuleCollections": z.array(AzureFirewallNetworkRuleCollectionInput)
    .describe("Collection of network rule collections used by Azure Firewall.")
    .nullish(),
  "ipConfigurations": z.array(AzureFirewallIPConfigurationInput).describe(
    "IP configuration of the Azure Firewall resource.",
  ).nullish(),
  "managementIpConfiguration": AzureFirewallIPConfigurationInput.describe(
    "IP configuration of the Azure Firewall used for management traffic.",
  ).nullish(),
  "threatIntelMode": z.string().describe(
    "The operation mode for Threat Intelligence. Known values: Alert, Deny, Off.",
  ).nullish(),
  "virtualHub": SubResourceInput.describe(
    "The virtualHub to which the firewall belongs.",
  ).nullish(),
  "firewallPolicy": SubResourceInput.describe(
    "The firewallPolicy associated with this azure firewall.",
  ).nullish(),
  "hubIPAddresses": HubIPAddressesInput.describe(
    "IP addresses associated with AzureFirewall.",
  ).nullish(),
  "sku": AzureFirewallSkuInput.describe("The Azure Firewall Resource SKU.")
    .nullish(),
  "additionalProperties": z.record(z.string(), z.string().nullable()).describe(
    "The additional properties used to further config this azure firewall.",
  ).nullish(),
  "autoscaleConfiguration": AzureFirewallAutoscaleConfigurationInput.describe(
    "Properties to provide a custom autoscale configuration to this azure firewall.",
  ).nullish(),
  "aiSecurityAddOn": z.boolean().describe(
    "Indicates whether the AI security add-on is enabled for the Azure Firewall.",
  ).nullish(),
  "tcpIdleTimeoutInMinutes": z.number().int().describe(
    "The TCP idle timeout for the Azure Firewall, in minutes. Valid values range from 4 to 64, inclusive.",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: EdgeZone.",
  ).nullish(),
});

const AzureFirewallRCActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const AzureFirewallApplicationRuleProtocolCreate: z.ZodType = z.object({
  "protocolType": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const AzureFirewallApplicationRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "sourceAddresses": z.array(z.string()).nullish(),
  "protocols": z.array(AzureFirewallApplicationRuleProtocolCreate).nullish(),
  "targetFqdns": z.array(z.string()).nullish(),
  "fqdnTags": z.array(z.string()).nullish(),
  "sourceIpGroups": z.array(z.string()).nullish(),
});

const AzureFirewallApplicationRuleCollectionPropertiesFormatCreate: z.ZodType =
  z.object({
    "priority": z.number().int().nullish(),
    "action": AzureFirewallRCActionCreate.nullish(),
    "rules": z.array(AzureFirewallApplicationRuleCreate).nullish(),
  });

const AzureFirewallApplicationRuleCollectionCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": AzureFirewallApplicationRuleCollectionPropertiesFormatCreate
    .nullish(),
  "name": z.string().nullish(),
});

const AzureFirewallNatRCActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const AzureFirewallNatRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "sourceAddresses": z.array(z.string()).nullish(),
  "destinationAddresses": z.array(z.string()).nullish(),
  "destinationPorts": z.array(z.string()).nullish(),
  "protocols": z.array(z.string()).nullish(),
  "translatedAddress": z.string().nullish(),
  "translatedPort": z.string().nullish(),
  "translatedFqdn": z.string().nullish(),
  "sourceIpGroups": z.array(z.string()).nullish(),
});

const AzureFirewallNatRuleCollectionPropertiesCreate: z.ZodType = z.object({
  "priority": z.number().int().nullish(),
  "action": AzureFirewallNatRCActionCreate.nullish(),
  "rules": z.array(AzureFirewallNatRuleCreate).nullish(),
});

const AzureFirewallNatRuleCollectionCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": AzureFirewallNatRuleCollectionPropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const AzureFirewallNetworkRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "protocols": z.array(z.string()).nullish(),
  "sourceAddresses": z.array(z.string()).nullish(),
  "destinationAddresses": z.array(z.string()).nullish(),
  "destinationPorts": z.array(z.string()).nullish(),
  "destinationFqdns": z.array(z.string()).nullish(),
  "sourceIpGroups": z.array(z.string()).nullish(),
  "destinationIpGroups": z.array(z.string()).nullish(),
});

const AzureFirewallNetworkRuleCollectionPropertiesFormatCreate: z.ZodType = z
  .object({
    "priority": z.number().int().nullish(),
    "action": AzureFirewallRCActionCreate.nullish(),
    "rules": z.array(AzureFirewallNetworkRuleCreate).nullish(),
  });

const AzureFirewallNetworkRuleCollectionCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": AzureFirewallNetworkRuleCollectionPropertiesFormatCreate
    .nullish(),
  "name": z.string().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const AzureFirewallIPConfigurationPropertiesFormatCreate: z.ZodType = z.object({
  "subnet": SubResourceCreate.nullish(),
  "publicIPAddress": SubResourceCreate.nullish(),
});

const AzureFirewallIPConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": AzureFirewallIPConfigurationPropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
});

const AzureFirewallPublicIPAddressCreate: z.ZodType = z.object({
  "address": z.string().nullish(),
});

const HubPublicIPAddressesCreate: z.ZodType = z.object({
  "addresses": z.array(AzureFirewallPublicIPAddressCreate).nullish(),
  "count": z.number().int().nullish(),
});

const HubIPAddressesCreate: z.ZodType = z.object({
  "publicIPs": HubPublicIPAddressesCreate.nullish(),
  "privateIPAddress": z.string().nullish(),
  "publicIPv6s": HubPublicIPAddressesCreate.nullish(),
  "privateIPv6Address": z.string().nullish(),
});

const AzureFirewallSkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
});

const AzureFirewallAutoscaleConfigurationCreate: z.ZodType = z.object({
  "minCapacity": z.number().int().nullable().nullish(),
  "maxCapacity": z.number().int().nullable().nullish(),
});

const AzureFirewallPropertiesFormatCreate: z.ZodType = z.object({
  "applicationRuleCollections": z.array(
    AzureFirewallApplicationRuleCollectionCreate,
  ).nullish(),
  "natRuleCollections": z.array(AzureFirewallNatRuleCollectionCreate).nullish(),
  "networkRuleCollections": z.array(AzureFirewallNetworkRuleCollectionCreate)
    .nullish(),
  "ipConfigurations": z.array(AzureFirewallIPConfigurationCreate).nullish(),
  "managementIpConfiguration": AzureFirewallIPConfigurationCreate.nullish(),
  "threatIntelMode": z.string().nullish(),
  "virtualHub": SubResourceCreate.nullish(),
  "firewallPolicy": SubResourceCreate.nullish(),
  "hubIPAddresses": HubIPAddressesCreate.nullish(),
  "sku": AzureFirewallSkuCreate.nullish(),
  "additionalProperties": z.record(z.string(), z.string().nullable()).nullish(),
  "autoscaleConfiguration": AzureFirewallAutoscaleConfigurationCreate.nullish(),
  "aiSecurityAddOn": z.boolean().nullish(),
  "tcpIdleTimeoutInMinutes": z.number().int().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const AzureFirewallPacketCaptureFlagsInput = z.object({
  "type": z.string().describe(
    "Flags to capture Known values: fin, syn, rst, push, ack, urg.",
  ).nullish(),
});

const AzureFirewallPacketCaptureRuleInput = z.object({
  "sources": z.array(z.string()).describe(
    "List of source IP addresses/subnets to be captured.",
  ).nullish(),
  "destinations": z.array(z.string()).describe(
    "List of destination IP addresses/subnets to be captured.",
  ).nullish(),
  "destinationPorts": z.array(z.string()).describe(
    "List of ports to be captured.",
  ).nullish(),
});

const AzureFirewallRCAction = z.looseObject({
  "type": z.string().describe("The type of action.").nullish(),
});

const AzureFirewallApplicationRuleProtocol = z.looseObject({
  "protocolType": z.string().describe("Protocol type.").nullish(),
  "port": z.number().int().describe(
    "Port number for the protocol, cannot be greater than 64000. This field is optional.",
  ).nullish(),
});

const AzureFirewallApplicationRule = z.looseObject({
  "name": z.string().describe("Name of the application rule.").nullish(),
  "description": z.string().describe("Description of the rule.").nullish(),
  "sourceAddresses": z.array(z.string()).describe(
    "List of source IP addresses for this rule.",
  ).nullish(),
  "protocols": z.array(AzureFirewallApplicationRuleProtocol).describe(
    "Array of ApplicationRuleProtocols.",
  ).nullish(),
  "targetFqdns": z.array(z.string()).describe("List of FQDNs for this rule.")
    .nullish(),
  "fqdnTags": z.array(z.string()).describe("List of FQDN Tags for this rule.")
    .nullish(),
  "sourceIpGroups": z.array(z.string()).describe(
    "List of source IpGroups for this rule.",
  ).nullish(),
});

const AzureFirewallApplicationRuleCollectionPropertiesFormat = z.looseObject({
  "priority": z.number().int().describe(
    "Priority of the application rule collection resource.",
  ).nullish(),
  "action": AzureFirewallRCAction.describe(
    "The action type of a rule collection.",
  ).nullish(),
  "rules": z.array(AzureFirewallApplicationRule).describe(
    "Collection of rules used by a application rule collection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the application rule collection resource.",
  ).nullish(),
});

const AzureFirewallApplicationRuleCollection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": AzureFirewallApplicationRuleCollectionPropertiesFormat.describe(
    "Properties of the azure firewall application rule collection.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const AzureFirewallNatRCAction = z.looseObject({
  "type": z.string().describe("The type of action.").nullish(),
});

const AzureFirewallNatRule = z.looseObject({
  "name": z.string().describe("Name of the NAT rule.").nullish(),
  "description": z.string().describe("Description of the rule.").nullish(),
  "sourceAddresses": z.array(z.string()).describe(
    "List of source IP addresses for this rule.",
  ).nullish(),
  "destinationAddresses": z.array(z.string()).describe(
    "List of destination IP addresses for this rule. Supports IP ranges, prefixes, and service tags.",
  ).nullish(),
  "destinationPorts": z.array(z.string()).describe("List of destination ports.")
    .nullish(),
  "protocols": z.array(z.string()).describe(
    "Array of AzureFirewallNetworkRuleProtocols applicable to this NAT rule.",
  ).nullish(),
  "translatedAddress": z.string().describe(
    "The translated address for this NAT rule.",
  ).nullish(),
  "translatedPort": z.string().describe(
    "The translated port for this NAT rule.",
  ).nullish(),
  "translatedFqdn": z.string().describe(
    "The translated FQDN for this NAT rule.",
  ).nullish(),
  "sourceIpGroups": z.array(z.string()).describe(
    "List of source IpGroups for this rule.",
  ).nullish(),
});

const AzureFirewallNatRuleCollectionProperties = z.looseObject({
  "priority": z.number().int().describe(
    "Priority of the NAT rule collection resource.",
  ).nullish(),
  "action": AzureFirewallNatRCAction.describe(
    "The action type of a NAT rule collection.",
  ).nullish(),
  "rules": z.array(AzureFirewallNatRule).describe(
    "Collection of rules used by a NAT rule collection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the NAT rule collection resource.",
  ).nullish(),
});

const AzureFirewallNatRuleCollection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": AzureFirewallNatRuleCollectionProperties.describe(
    "Properties of the azure firewall NAT rule collection.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const AzureFirewallNetworkRule = z.looseObject({
  "name": z.string().describe("Name of the network rule.").nullish(),
  "description": z.string().describe("Description of the rule.").nullish(),
  "protocols": z.array(z.string()).describe(
    "Array of AzureFirewallNetworkRuleProtocols.",
  ).nullish(),
  "sourceAddresses": z.array(z.string()).describe(
    "List of source IP addresses for this rule.",
  ).nullish(),
  "destinationAddresses": z.array(z.string()).describe(
    "List of destination IP addresses.",
  ).nullish(),
  "destinationPorts": z.array(z.string()).describe("List of destination ports.")
    .nullish(),
  "destinationFqdns": z.array(z.string()).describe("List of destination FQDNs.")
    .nullish(),
  "sourceIpGroups": z.array(z.string()).describe(
    "List of source IpGroups for this rule.",
  ).nullish(),
  "destinationIpGroups": z.array(z.string()).describe(
    "List of destination IpGroups for this rule.",
  ).nullish(),
});

const AzureFirewallNetworkRuleCollectionPropertiesFormat = z.looseObject({
  "priority": z.number().int().describe(
    "Priority of the network rule collection resource.",
  ).nullish(),
  "action": AzureFirewallRCAction.describe(
    "The action type of a rule collection.",
  ).nullish(),
  "rules": z.array(AzureFirewallNetworkRule).describe(
    "Collection of rules used by a network rule collection.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the network rule collection resource.",
  ).nullish(),
});

const AzureFirewallNetworkRuleCollection = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": AzureFirewallNetworkRuleCollectionPropertiesFormat.describe(
    "Properties of the azure firewall network rule collection.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within the Azure firewall. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const SubResource = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const AzureFirewallIPConfigurationPropertiesFormat = z.looseObject({
  "privateIPAddress": z.string().describe(
    "The Firewall Internal Load Balancer IP to be used as the next hop in User Defined Routes.",
  ).nullish(),
  "subnet": SubResource.describe(
    "Reference to the subnet resource. This resource must be named 'AzureFirewallSubnet' or 'AzureFirewallManagementSubnet'.",
  ).nullish(),
  "publicIPAddress": SubResource.describe(
    "Reference to the PublicIP resource. This field is a mandatory input if subnet is not null.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the Azure firewall IP configuration resource.",
  ).nullish(),
});

const AzureFirewallIPConfiguration = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": AzureFirewallIPConfigurationPropertiesFormat.describe(
    "Properties of the azure firewall IP configuration.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const AzureFirewallPublicIPAddress = z.looseObject({
  "address": z.string().describe("Public IP Address value.").nullish(),
});

const HubPublicIPAddresses = z.looseObject({
  "addresses": z.array(AzureFirewallPublicIPAddress).describe(
    "The list of Public IP addresses associated with azure firewall or IP addresses to be retained.",
  ).nullish(),
  "count": z.number().int().describe(
    "The number of Public IP addresses associated with azure firewall.",
  ).nullish(),
});

const HubIPAddresses = z.looseObject({
  "publicIPs": HubPublicIPAddresses.describe(
    "Public IP addresses associated with azure firewall.",
  ).nullish(),
  "privateIPAddress": z.string().describe(
    "Private IP Address associated with azure firewall.",
  ).nullish(),
  "publicIPv6s": HubPublicIPAddresses.describe(
    "Public IPv6 addresses associated with azure firewall. This field is optional.",
  ).nullish(),
  "privateIPv6Address": z.string().describe(
    "Private IPv6 Address associated with azure firewall.",
  ).nullish(),
});

const AzureFirewallIpGroups = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "changeNumber": z.string().describe("The iteration number.").nullish(),
});

const AzureFirewallSku = z.looseObject({
  "name": z.string().describe("Name of an Azure Firewall SKU.").nullish(),
  "tier": z.string().describe("Tier of an Azure Firewall.").nullish(),
});

const AzureFirewallAutoscaleConfiguration = z.looseObject({
  "minCapacity": z.number().int().nullable().describe(
    "The minimum number of capacity units for this azure firewall. Use null to reset the value to the service default.",
  ).nullish(),
  "maxCapacity": z.number().int().nullable().describe(
    "The maximum number of capacity units for this azure firewall. Use null to reset the value to the service default.",
  ).nullish(),
});

const AfcConfiguration = z.looseObject({
  "serviceEndpoint": z.string().describe(
    "The endpoint URL of the AFC control plane associated with this Azure Firewall.",
  ).nullish(),
});

const AzureFirewallPropertiesFormat = z.looseObject({
  "applicationRuleCollections": z.array(AzureFirewallApplicationRuleCollection)
    .describe(
      "Collection of application rule collections used by Azure Firewall.",
    ).nullish(),
  "natRuleCollections": z.array(AzureFirewallNatRuleCollection).describe(
    "Collection of NAT rule collections used by Azure Firewall.",
  ).nullish(),
  "networkRuleCollections": z.array(AzureFirewallNetworkRuleCollection)
    .describe("Collection of network rule collections used by Azure Firewall.")
    .nullish(),
  "ipConfigurations": z.array(AzureFirewallIPConfiguration).describe(
    "IP configuration of the Azure Firewall resource.",
  ).nullish(),
  "managementIpConfiguration": AzureFirewallIPConfiguration.describe(
    "IP configuration of the Azure Firewall used for management traffic.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the Azure firewall resource.",
  ).nullish(),
  "threatIntelMode": z.string().describe(
    "The operation mode for Threat Intelligence.",
  ).nullish(),
  "virtualHub": SubResource.describe(
    "The virtualHub to which the firewall belongs.",
  ).nullish(),
  "firewallPolicy": SubResource.describe(
    "The firewallPolicy associated with this azure firewall.",
  ).nullish(),
  "hubIPAddresses": HubIPAddresses.describe(
    "IP addresses associated with AzureFirewall.",
  ).nullish(),
  "ipGroups": z.array(AzureFirewallIpGroups).describe(
    "IpGroups associated with AzureFirewall.",
  ).nullish(),
  "sku": AzureFirewallSku.describe("The Azure Firewall Resource SKU.")
    .nullish(),
  "additionalProperties": z.record(z.string(), z.string().nullable()).describe(
    "The additional properties used to further config this azure firewall.",
  ).nullish(),
  "autoscaleConfiguration": AzureFirewallAutoscaleConfiguration.describe(
    "Properties to provide a custom autoscale configuration to this azure firewall.",
  ).nullish(),
  "afcConfiguration": AfcConfiguration.describe(
    "AFC configuration for the Azure Firewall.",
  ).nullish(),
  "aiSecurityAddOn": z.boolean().describe(
    "Indicates whether the AI security add-on is enabled for the Azure Firewall.",
  ).nullish(),
  "tcpIdleTimeoutInMinutes": z.number().int().describe(
    "The TCP idle timeout for the Azure Firewall, in minutes. Valid values range from 4 to 64, inclusive.",
  ).nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const AzureFirewall = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("The name of the Azure Firewall.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": AzureFirewallPropertiesFormat.describe(
    "Properties of the azure firewall.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extended location of type local virtual network gateway.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting where the resource needs to come from.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AzureFirewallPropertiesFormatCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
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
    "Name of the azure-firewall (path parameter azureFirewallName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": AzureFirewallPropertiesFormatInput.describe(
    "Properties of the azure firewall.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extended location of type local virtual network gateway.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting where the resource needs to come from.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/azureFirewalls. Registered at `@swamp/azure/network/azure-firewall`. */
export const model = {
  type: "@swamp/azure/network/azure-firewall",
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
      description:
        "API versions added: 2026-07-01. Nested fields added: properties.hubIPAddresses.publicIPv6s, properties.hubIPAddresses.privateIPv6Address",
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
      description: "Microsoft.Network/azureFirewalls as last read from Azure",
      schema: AzureFirewall,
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
      description: "A azure-firewall found by list, named from its ARM ID",
      schema: AzureFirewall,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the azure-firewall, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "createAfcControlPlane": z.boolean().describe(
          "When set to true, creates an AFC control plane for the Azure Firewall.",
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
      description: "Gets the specified Azure Firewall.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the azure-firewall is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates tags of an Azure Firewall resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified Azure Firewall.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List azure-firewall resources; each is stored as an item named from its ARM ID. Operations: list, listAll.",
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
    "listLearnedPrefixes": {
      description:
        "Retrieves a list of all IP prefixes that azure firewall has learned to not SNAT.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listLearnedPrefixes"],
          "listLearnedPrefixes",
          args,
          false,
        ),
    },
    "packetCapture": {
      description: "Runs a packet capture on AzureFirewall.",
      arguments: z.object({
        "durationInSeconds": z.number().int().describe(
          "Duration of packet capture in seconds. If the field is not provided, the default value is 60.",
        ).nullish(),
        "numberOfPacketsToCapture": z.number().int().describe(
          "Number of packets to be captured. If the field is not provided, the default value is 1000.",
        ).nullish(),
        "sasUrl": z.string().meta({ sensitive: true }).describe(
          "Upload capture location",
        ).nullish(),
        "fileName": z.string().describe("Name of file to be uploaded to sasURL")
          .nullish(),
        "protocol": z.string().describe(
          "The protocol of packets to capture Known values: TCP, UDP, Any, ICMP.",
        ).nullish(),
        "flags": z.array(AzureFirewallPacketCaptureFlagsInput).describe(
          "The tcp-flag type to be captured. Used with protocol TCP",
        ).nullish(),
        "filters": z.array(AzureFirewallPacketCaptureRuleInput).describe(
          "Rules to filter packet captures.",
        ).nullish(),
        "operation": z.string().describe(
          "The packet capture operation to perform. If the Start operation is selected, please provide all the fields in the firewallPacketCaptureParameters to successfully initiate the packet capture. If the Status or Stop operation is selected, only the operation field is required; all other fields in the firewallPacketCaptureParameters can be omitted to successfully retrieve the capture status or stop the capture. Known values: Start, Status, Stop.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["packetCapture"],
          "packetCapture",
          args,
          true,
        ),
    },
    "packetCaptureOperation": {
      description: "Runs a packet capture operation on AzureFirewall.",
      arguments: z.object({
        "durationInSeconds": z.number().int().describe(
          "Duration of packet capture in seconds. If the field is not provided, the default value is 60.",
        ).nullish(),
        "numberOfPacketsToCapture": z.number().int().describe(
          "Number of packets to be captured. If the field is not provided, the default value is 1000.",
        ).nullish(),
        "sasUrl": z.string().meta({ sensitive: true }).describe(
          "Upload capture location",
        ).nullish(),
        "fileName": z.string().describe("Name of file to be uploaded to sasURL")
          .nullish(),
        "protocol": z.string().describe(
          "The protocol of packets to capture Known values: TCP, UDP, Any, ICMP.",
        ).nullish(),
        "flags": z.array(AzureFirewallPacketCaptureFlagsInput).describe(
          "The tcp-flag type to be captured. Used with protocol TCP",
        ).nullish(),
        "filters": z.array(AzureFirewallPacketCaptureRuleInput).describe(
          "Rules to filter packet captures.",
        ).nullish(),
        "operation": z.string().describe(
          "The packet capture operation to perform. If the Start operation is selected, please provide all the fields in the firewallPacketCaptureParameters to successfully initiate the packet capture. If the Status or Stop operation is selected, only the operation field is required; all other fields in the firewallPacketCaptureParameters can be omitted to successfully retrieve the capture status or stop the capture. Known values: Start, Status, Stop.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["packetCaptureOperation"],
          "packetCaptureOperation",
          args,
          true,
        ),
    },
  },
};
