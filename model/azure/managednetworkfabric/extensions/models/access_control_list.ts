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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/access-control-list
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/accessControlLists.
 *
 * The Access Control List resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/accessControlLists/{accessControlListName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/accessControlLists/{accessControlListName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/accessControlLists/{accessControlListName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/accessControlLists/{accessControlListName}",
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
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/accessControlLists",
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
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/accessControlLists",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/accessControlLists/{accessControlListName}/updateAdministrativeState",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/accessControlLists/{accessControlListName}/updateAdministrativeState",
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
  "resync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/accessControlLists/{accessControlListName}/resync",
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
  "validateConfigurationDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/accessControlLists/{accessControlListName}/validateConfiguration",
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
  "validateConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/accessControlLists/{accessControlListName}/validateConfiguration",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManagedNetworkFabric",
    "resourceType": "accessControlLists",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/accessControlLists/{accessControlListName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "accessControlListName": "name",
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
        "tags",
        "2023-06-15",
        null,
      ],
      [
        "location",
        "2023-06-15",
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
        "properties.configurationType",
        "2023-06-15",
        null,
      ],
      [
        "properties.aclsUrl",
        "2023-06-15",
        null,
      ],
      [
        "properties.defaultAction",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConfigurationName",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].sequenceNumber",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].ipAddressType",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].protocolTypes",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].vlanMatchCondition",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].vlanMatchCondition.vlans",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].vlanMatchCondition.innerVlans",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].vlanMatchCondition.vlanGroupNames",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].ipCondition",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].ipCondition.type",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].ipCondition.prefixType",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].ipCondition.ipPrefixValues",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].ipCondition.ipGroupNames",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].etherTypes",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].fragments",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].ipLengths",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].ttlValues",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].dscpMarkings",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].protocolNeighbors",
        "2025-07-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].portCondition",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].portCondition.portType",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].portCondition.layer4Protocol",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].portCondition.ports",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].portCondition.portGroupNames",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].portCondition.flags",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].icmpConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.matchConfigurations[].matchConditions[].icmpConfiguration.icmpTypes",
        "2025-07-15",
        null,
      ],
      [
        "properties.matchConfigurations[].actions",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].actions[].type",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].actions[].counterName",
        "2023-06-15",
        null,
      ],
      [
        "properties.matchConfigurations[].actions[].remarkComment",
        "2025-07-15",
        null,
      ],
      [
        "properties.matchConfigurations[].actions[].policeRateConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.matchConfigurations[].actions[].policeRateConfiguration.bitRate",
        "2025-07-15",
        null,
      ],
      [
        "properties.matchConfigurations[].actions[].policeRateConfiguration.bitRate.rate",
        "2025-07-15",
        null,
      ],
      [
        "properties.matchConfigurations[].actions[].policeRateConfiguration.bitRate.unit",
        "2025-07-15",
        null,
      ],
      [
        "properties.matchConfigurations[].actions[].policeRateConfiguration.burstSize",
        "2025-07-15",
        null,
      ],
      [
        "properties.matchConfigurations[].actions[].policeRateConfiguration.burstSize.size",
        "2025-07-15",
        null,
      ],
      [
        "properties.matchConfigurations[].actions[].policeRateConfiguration.burstSize.unit",
        "2025-07-15",
        null,
      ],
      [
        "properties.dynamicMatchConfigurations",
        "2023-06-15",
        null,
      ],
      [
        "properties.dynamicMatchConfigurations[].ipGroups",
        "2023-06-15",
        null,
      ],
      [
        "properties.dynamicMatchConfigurations[].ipGroups[].name",
        "2023-06-15",
        null,
      ],
      [
        "properties.dynamicMatchConfigurations[].ipGroups[].ipAddressType",
        "2023-06-15",
        null,
      ],
      [
        "properties.dynamicMatchConfigurations[].ipGroups[].ipPrefixes",
        "2023-06-15",
        null,
      ],
      [
        "properties.dynamicMatchConfigurations[].vlanGroups",
        "2023-06-15",
        null,
      ],
      [
        "properties.dynamicMatchConfigurations[].vlanGroups[].name",
        "2023-06-15",
        null,
      ],
      [
        "properties.dynamicMatchConfigurations[].vlanGroups[].vlans",
        "2023-06-15",
        null,
      ],
      [
        "properties.dynamicMatchConfigurations[].portGroups",
        "2023-06-15",
        null,
      ],
      [
        "properties.dynamicMatchConfigurations[].portGroups[].name",
        "2023-06-15",
        null,
      ],
      [
        "properties.dynamicMatchConfigurations[].portGroups[].ports",
        "2023-06-15",
        null,
      ],
      [
        "properties.aclType",
        "2025-07-15",
        null,
      ],
      [
        "properties.deviceRole",
        "2025-07-15",
        null,
      ],
      [
        "properties.globalAccessControlListActions",
        "2025-07-15",
        null,
      ],
      [
        "properties.globalAccessControlListActions.enableCount",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].ipAddressType",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchConfigurationName",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].sequenceNumber",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.protocolTypes",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.ipCondition",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.ipCondition.sourceIpPrefix",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.ipCondition.destinationIpPrefix",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.ttlMatchCondition",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.ttlMatchCondition.ttlValue",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.ttlMatchCondition.ttlMatchType",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.portCondition",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.portCondition.sourcePorts",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.portCondition.sourcePorts.ports",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.portCondition.sourcePorts.portMatchType",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.portCondition.destinationPorts",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.portCondition.destinationPorts.ports",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.portCondition.destinationPorts.portMatchType",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.flags",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.icmpConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].matchCondition.icmpConfiguration.icmpTypes",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].action",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].action.type",
        "2025-07-15",
        null,
      ],
      [
        "properties.controlPlaneAclConfiguration[].matchConfigurations[].action.remarkComment",
        "2025-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VlanMatchConditionInput = z.object({
  "vlans": z.array(z.string()).describe(
    "List of vlans that need to be matched. Inputs can be single vlan or the range of vlans.",
  ).nullish(),
  "innerVlans": z.array(z.string()).describe(
    "List of inner vlans that need to be matched.Inputs can be single vlan or the range of vlans.",
  ).nullish(),
  "vlanGroupNames": z.array(z.string()).describe(
    "List of vlan group names that need to be matched.",
  ).nullish(),
});

const IpMatchConditionInput = z.object({
  "type": z.string().describe(
    "IP Address type that needs to be matched. Known values: SourceIP, DestinationIP, Bidirectional.",
  ).nullish(),
  "prefixType": z.string().describe(
    "IP Prefix Type that needs to be matched. Known values: Prefix, LongestPrefix.",
  ).nullish(),
  "ipPrefixValues": z.array(z.string()).describe(
    "The list of IP Prefixes that need to be matched.",
  ).nullish(),
  "ipGroupNames": z.array(z.string()).describe(
    "The List of IP Group Names that need to be matched.",
  ).nullish(),
});

const AccessControlListPortConditionInput = z.object({
  "portType": z.string().describe(
    "Port type that needs to be matched. Known values: SourcePort, DestinationPort, Bidirectional.",
  ).nullish(),
  "layer4Protocol": z.string().describe(
    "Layer4 protocol type that needs to be matched. Known values: TCP, UDP, SCTP.",
  ),
  "ports": z.array(z.string()).describe(
    "List of the Ports that need to be matched.",
  ).nullish(),
  "portGroupNames": z.array(z.string()).describe(
    "List of the port Group Names that need to be matched.",
  ).nullish(),
  "flags": z.array(z.string()).describe(
    "List of protocol flags that need to be matched. Example: established | initial | <List-of-TCP-flags>. List of eligible TCP Flags are ack, fin, not-ack, not-fin, not-psh, not-rst, not-syn, not-urg, psh, rst, syn, urg",
  ).nullish(),
});

const IcmpConfigurationPropertiesInput = z.object({
  "icmpTypes": z.array(z.string()).describe(
    "Internet Control Message Protocol (ICMP) types",
  ).nullish(),
});

const AccessControlListMatchConditionInput = z.object({
  "protocolTypes": z.array(z.string()).describe(
    "List of the protocols that need to be matched.",
  ).nullish(),
  "vlanMatchCondition": VlanMatchConditionInput.describe(
    "Vlan match condition that needs to be matched.",
  ).nullish(),
  "ipCondition": IpMatchConditionInput.describe(
    "IP condition that needs to be matched.",
  ).nullish(),
  "etherTypes": z.array(z.string()).describe(
    "List of ether type values that need to be matched.",
  ).nullish(),
  "fragments": z.array(z.string()).describe(
    "List of IP fragment packets that need to be matched.",
  ).nullish(),
  "ipLengths": z.array(z.string()).describe(
    "List of IP Lengths that need to be matched.",
  ).nullish(),
  "ttlValues": z.array(z.string()).describe(
    "List of TTL [Time To Live] values that need to be matched.",
  ).nullish(),
  "dscpMarkings": z.array(z.string()).describe(
    "List of DSCP Markings that need to be matched.",
  ).nullish(),
  "protocolNeighbors": z.array(z.string()).describe(
    "Protocol neighbors that need to be matched.",
  ).nullish(),
  "portCondition": AccessControlListPortConditionInput.describe(
    "Defines the port condition that needs to be matched.",
  ).nullish(),
  "icmpConfiguration": IcmpConfigurationPropertiesInput.describe(
    "Internet Control Message Protocol (ICMP) configuration",
  ).nullish(),
});

const BitRateInput = z.object({
  "rate": z.number().int().describe("Bitrate.").nullish(),
  "unit": z.string().describe(
    "Bitrate unit. Known values: bps, Kbps, Mbps, Gbps, Pps.",
  ).nullish(),
});

const BurstSizeInput = z.object({
  "size": z.number().int().describe("Burst size.").nullish(),
  "unit": z.string().describe(
    "Burst size unit. Known values: Bytes, KBytes, MBytes, GBytes, Packets.",
  ).nullish(),
});

const PoliceRateConfigurationPropertiesInput = z.object({
  "bitRate": BitRateInput.describe("Rate limit in bits per second.").nullish(),
  "burstSize": BurstSizeInput.describe("Burst size in packets.").nullish(),
});

const AccessControlListActionInput = z.object({
  "type": z.string().describe(
    "Type of actions that can be performed. Known values: Drop, Count, Log, Remark, PoliceRate.",
  ).nullish(),
  "counterName": z.string().describe(
    "Name of the counter block to get match count information.",
  ).nullish(),
  "remarkComment": z.string().describe("Remark comment").nullish(),
  "policeRateConfiguration": PoliceRateConfigurationPropertiesInput.describe(
    "Police rate configuration",
  ).nullish(),
});

const AccessControlListMatchConfigurationInput = z.object({
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration.",
  ).nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence Number of the match configuration.",
  ).nullish(),
  "ipAddressType": z.string().describe(
    "Type of IP Address. IPv4 or IPv6 Known values: IPv4, IPv6.",
  ).nullish(),
  "matchConditions": z.array(AccessControlListMatchConditionInput).describe(
    "List of the match conditions.",
  ).nullish(),
  "actions": z.array(AccessControlListActionInput).describe(
    "List of actions that need to be performed for the matched conditions.",
  ).nullish(),
});

const IpGroupPropertiesInput = z.object({
  "name": z.string().describe("IP Group name.").nullish(),
  "ipAddressType": z.string().describe(
    "IP Address type. Known values: IPv4, IPv6.",
  ).nullish(),
  "ipPrefixes": z.array(z.string()).describe("List of IP Prefixes.").nullish(),
});

const VlanGroupPropertiesInput = z.object({
  "name": z.string().describe("Vlan group name.").nullish(),
  "vlans": z.array(z.string()).describe("List of vlans.").nullish(),
});

const PortGroupPropertiesInput = z.object({
  "name": z.string().describe("The name of the port group.").nullish(),
  "ports": z.array(z.string()).describe(
    "List of the ports that need to be matched.",
  ).nullish(),
});

const CommonDynamicMatchConfigurationInput = z.object({
  "ipGroups": z.array(IpGroupPropertiesInput).describe("List of IP Groups.")
    .nullish(),
  "vlanGroups": z.array(VlanGroupPropertiesInput).describe(
    "List of vlan groups.",
  ).nullish(),
  "portGroups": z.array(PortGroupPropertiesInput).describe(
    "List of the port groups.",
  ).nullish(),
});

const GlobalAccessControlListActionPropertiesInput = z.object({
  "enableCount": z.string().describe(
    "Configuration to enable or disable ACL action count. Known values: True, False.",
  ).nullish(),
});

const ControlPlanAclIpMatchConditionInput = z.object({
  "sourceIpPrefix": z.string().describe(
    "List of the source IP addresses that need to be matched.",
  ).nullish(),
  "destinationIpPrefix": z.string().describe(
    "List of the destination IP addresses that need to be matched.",
  ).nullish(),
});

const ControlPlaneAclTtlMatchConditionInput = z.object({
  "ttlValue": z.string().describe(
    "TTL [Time To Live] values that need to be matched.",
  ).nullish(),
  "ttlMatchType": z.string().describe(
    "TTL [Time To Live] match type. Example: eq | neq | gt | lt | range Known values: eq, neq, gt, lt.",
  ).nullish(),
});

const ControlPlaneAclPortConditionInput = z.object({
  "ports": z.array(z.string()).describe(
    "List of the ports that need to be matched. Possible values: 1234, 1234-1235, 1234,1235,1236",
  ).nullish(),
  "portMatchType": z.string().describe(
    "Port match type. Example: eq | neq | gt | lt | range Known values: eq, neq, gt, lt, range.",
  ).nullish(),
});

const ControlPlaneAclPortMatchConditionInput = z.object({
  "sourcePorts": ControlPlaneAclPortConditionInput.describe(
    "List of the ports that need to be matched.",
  ).nullish(),
  "destinationPorts": ControlPlaneAclPortConditionInput.describe(
    "List of the destination ports that need to be matched.",
  ).nullish(),
});

const ControlPlaneAclMatchConditionInput = z.object({
  "protocolTypes": z.string().describe("Protocols that need to be matched.")
    .nullish(),
  "ipCondition": ControlPlanAclIpMatchConditionInput.describe(
    "IP condition that needs to be matched.",
  ).nullish(),
  "ttlMatchCondition": ControlPlaneAclTtlMatchConditionInput.describe(
    "TTL [Time To Live] values that need to be matched.",
  ).nullish(),
  "portCondition": ControlPlaneAclPortMatchConditionInput.describe(
    "Port condition that needs to be matched.",
  ).nullish(),
  "flags": z.array(z.string()).describe(
    "Flags that need to be matched. Example: established | initial | <List-of-TCP-flags>. List of eligible TCP Flags are ack, cwr, ece, fin, psh, rst, syn, urg, established",
  ).nullish(),
  "icmpConfiguration": IcmpConfigurationPropertiesInput.describe(
    "Internet Control Message Protocol (ICMP) configuration",
  ).nullish(),
});

const ControlPlaneAclActionInput = z.object({
  "type": z.string().describe(
    "Type of actions that can be performed. Known values: Permit, Deny, Remark.",
  ).nullish(),
  "remarkComment": z.string().describe("Remark comment").nullish(),
});

const ControlPlaneAclMatchConfigurationPropertiesInput = z.object({
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration.",
  ).nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence Number of the match configuration.",
  ).nullish(),
  "matchCondition": ControlPlaneAclMatchConditionInput.describe(
    "Match conditions",
  ).nullish(),
  "action": ControlPlaneAclActionInput.describe(
    "Action that need to be performed for the matched conditions.",
  ).nullish(),
});

const ControlPlaneAclPropertiesInput = z.object({
  "ipAddressType": z.string().describe(
    "IP Address Type. IPv4 or IPv6 Known values: IPv4, IPv6.",
  ).nullish(),
  "matchConfigurations": z.array(
    ControlPlaneAclMatchConfigurationPropertiesInput,
  ).describe("Access Control List (ACL) match configurations.").nullish(),
});

const AccessControlListPropertiesInput = z.object({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "configurationType": z.string().describe(
    "Input method to configure Access Control List. Known values: File, Inline.",
  ),
  "aclsUrl": z.string().describe("Access Control List file URL.").nullish(),
  "defaultAction": z.string().describe(
    "Default action that needs to be applied when no condition is matched. Example: Permit | Deny. Known values: Permit, Deny.",
  ).nullish(),
  "matchConfigurations": z.array(AccessControlListMatchConfigurationInput)
    .describe("List of match configurations.").nullish(),
  "dynamicMatchConfigurations": z.array(CommonDynamicMatchConfigurationInput)
    .describe("List of dynamic match configurations.").nullish(),
  "aclType": z.string().describe(
    "Access Control List (ACL) Type Known values: ControlPlaneTrafficPolicy, Tenant, Management, ControlPlaneAcl.",
  ).nullish(),
  "deviceRole": z.string().describe(
    "Device Role Known values: CE, ToR, NPB, ManagementSwitch, TerminalServer.",
  ).nullish(),
  "globalAccessControlListActions": GlobalAccessControlListActionPropertiesInput
    .describe("Global Access Control List (ACL) actions").nullish(),
  "controlPlaneAclConfiguration": z.array(ControlPlaneAclPropertiesInput)
    .describe("Access Control List (ACL) configurations.").nullish(),
});

const VlanMatchConditionPatchInput = z.object({
  "vlans": z.array(z.string()).describe(
    "List of vlans that need to be matched. Inputs can be single vlan or the range of vlans.",
  ).nullish(),
  "innerVlans": z.array(z.string()).describe(
    "List of inner vlans that need to be matched.Inputs can be single vlan or the range of vlans.",
  ).nullish(),
  "vlanGroupNames": z.array(z.string()).describe(
    "List of vlan group names that need to be matched.",
  ).nullish(),
});

const IpMatchConditionPatchInput = z.object({
  "type": z.string().describe(
    "IP Address type that needs to be matched. Known values: SourceIP, DestinationIP, Bidirectional.",
  ).nullish(),
  "prefixType": z.string().describe(
    "IP Prefix Type that needs to be matched. Known values: Prefix, LongestPrefix.",
  ).nullish(),
  "ipPrefixValues": z.array(z.string()).describe(
    "The list of IP Prefixes that need to be matched.",
  ).nullish(),
  "ipGroupNames": z.array(z.string()).describe(
    "The List of IP Group Names that need to be matched.",
  ).nullish(),
});

const AccessControlListPortConditionPatchInput = z.object({
  "portType": z.string().describe(
    "Port type that needs to be matched. Known values: SourcePort, DestinationPort, Bidirectional.",
  ).nullish(),
  "layer4Protocol": z.string().describe(
    "Layer4 protocol type that needs to be matched. Known values: TCP, UDP, SCTP.",
  ).nullish(),
  "ports": z.array(z.string()).describe(
    "List of the Ports that need to be matched.",
  ).nullish(),
  "portGroupNames": z.array(z.string()).describe(
    "List of the port Group Names that need to be matched.",
  ).nullish(),
  "flags": z.array(z.string()).describe(
    "List of protocol flags that need to be matched. Example: established | initial | <List-of-TCP-flags>. List of eligible TCP Flags are ack, fin, not-ack, not-fin, not-psh, not-rst, not-syn, not-urg, psh, rst, syn, urg",
  ).nullish(),
});

const IcmpConfigurationPatchPropertiesInput = z.object({
  "icmpTypes": z.array(z.string()).describe(
    "Internet Control Message Protocol (ICMP) types",
  ).nullish(),
});

const AccessControlListMatchConditionPatchInput = z.object({
  "protocolTypes": z.array(z.string()).describe(
    "List of the protocols that need to be matched.",
  ).nullish(),
  "vlanMatchCondition": VlanMatchConditionPatchInput.describe(
    "Vlan match condition that needs to be matched.",
  ).nullish(),
  "ipCondition": IpMatchConditionPatchInput.describe(
    "IP condition that needs to be matched.",
  ).nullish(),
  "etherTypes": z.array(z.string()).describe(
    "List of ether type values that need to be matched.",
  ).nullish(),
  "fragments": z.array(z.string()).describe(
    "List of IP fragment packets that need to be matched.",
  ).nullish(),
  "ipLengths": z.array(z.string()).describe(
    "List of IP Lengths that need to be matched.",
  ).nullish(),
  "ttlValues": z.array(z.string()).describe(
    "List of TTL [Time To Live] values that need to be matched.",
  ).nullish(),
  "dscpMarkings": z.array(z.string()).describe(
    "List of DSCP Markings that need to be matched.",
  ).nullish(),
  "portCondition": AccessControlListPortConditionPatchInput.describe(
    "Defines the port condition that needs to be matched.",
  ).nullish(),
  "protocolNeighbors": z.array(z.string()).describe(
    "Protocol neighbors that need to be matched.",
  ).nullish(),
  "icmpConfiguration": IcmpConfigurationPatchPropertiesInput.describe(
    "Internet Control Message Protocol (ICMP) configuration",
  ).nullish(),
});

const AccessControlListActionPatchInput = z.object({
  "type": z.string().describe(
    "Type of actions that can be performed. Known values: Drop, Count, Log, Remark, PoliceRate.",
  ).nullish(),
  "counterName": z.string().describe(
    "Name of the counter block to get match count information.",
  ).nullish(),
  "remarkComment": z.string().describe("Remark comment").nullish(),
  "policeRateConfiguration": PoliceRateConfigurationPropertiesInput.describe(
    "Police rate configuration",
  ).nullish(),
});

const AccessControlListMatchConfigurationPatchInput = z.object({
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration.",
  ).nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence Number of the match configuration.",
  ).nullish(),
  "ipAddressType": z.string().describe(
    "Type of IP Address. IPv4 or IPv6 Known values: IPv4, IPv6.",
  ).nullish(),
  "matchConditions": z.array(AccessControlListMatchConditionPatchInput)
    .describe("List of the match conditions.").nullish(),
  "actions": z.array(AccessControlListActionPatchInput).describe(
    "List of actions that need to be performed for the matched conditions.",
  ).nullish(),
});

const IpGroupPatchPropertiesInput = z.object({
  "name": z.string().describe("IP Group name.").nullish(),
  "ipAddressType": z.string().describe(
    "IP Address type. Known values: IPv4, IPv6.",
  ).nullish(),
  "ipPrefixes": z.array(z.string()).describe("List of IP Prefixes.").nullish(),
});

const VlanGroupPatchPropertiesInput = z.object({
  "name": z.string().describe("Vlan group name.").nullish(),
  "vlans": z.array(z.string()).describe("List of vlans.").nullish(),
});

const PortGroupPatchPropertiesInput = z.object({
  "name": z.string().describe("The name of the port group.").nullish(),
  "ports": z.array(z.string()).describe(
    "List of the ports that need to be matched.",
  ).nullish(),
});

const CommonDynamicMatchConfigurationPatchInput = z.object({
  "ipGroups": z.array(IpGroupPatchPropertiesInput).describe(
    "List of IP Groups.",
  ).nullish(),
  "vlanGroups": z.array(VlanGroupPatchPropertiesInput).describe(
    "List of vlan groups.",
  ).nullish(),
  "portGroups": z.array(PortGroupPatchPropertiesInput).describe(
    "List of the port groups.",
  ).nullish(),
});

const ControlPlaneAclIpMatchConditionPatchInput = z.object({
  "sourceIpPrefix": z.string().describe(
    "List of the source IP addresses that need to be matched.",
  ).nullish(),
  "destinationIpPrefix": z.string().describe(
    "List of the destination IP addresses that need to be matched.",
  ).nullish(),
});

const ControlPlaneAclTtlMatchConditionPatchInput = z.object({
  "ttlValue": z.string().describe(
    "TTL [Time To Live] values that need to be matched.",
  ).nullish(),
  "ttlMatchType": z.string().describe(
    "TTL [Time To Live] match type. Example: eq | neq | gt | lt | range Known values: eq, neq, gt, lt.",
  ).nullish(),
});

const ControlPlaneAclPortMatchConditionPatchInput = z.object({
  "sourcePorts": ControlPlaneAclPortConditionInput.describe(
    "List of the ports that need to be matched.",
  ).nullish(),
  "destinationPorts": ControlPlaneAclPortConditionInput.describe(
    "List of the destination ports that need to be matched.",
  ).nullish(),
});

const ControlPlaneAclMatchConditionPatchInput = z.object({
  "protocolTypes": z.string().describe("Protocols that need to be matched.")
    .nullish(),
  "ipCondition": ControlPlaneAclIpMatchConditionPatchInput.describe(
    "IP condition that needs to be matched.",
  ).nullish(),
  "ttlMatchCondition": ControlPlaneAclTtlMatchConditionPatchInput.describe(
    "TTL [Time To Live] values that need to be matched.",
  ).nullish(),
  "portCondition": ControlPlaneAclPortMatchConditionPatchInput.describe(
    "Port condition that needs to be matched.",
  ).nullish(),
  "flags": z.array(z.string()).describe(
    "Flags that need to be matched. Example: established | initial | <List-of-TCP-flags>. List of eligible TCP Flags are ack, cwr, ece, fin, psh, rst, syn, urg, established",
  ).nullish(),
  "icmpConfiguration": IcmpConfigurationPatchPropertiesInput.describe(
    "Internet Control Message Protocol (ICMP) configuration",
  ).nullish(),
});

const ControlPlaneAclActionPatchInput = z.object({
  "type": z.string().describe(
    "Type of actions that can be performed. Known values: Permit, Deny, Remark.",
  ).nullish(),
  "remarkComment": z.string().describe("Remark comment").nullish(),
});

const ControlPlaneAclMatchConfigurationPatchPropertiesInput = z.object({
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration.",
  ).nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence Number of the match configuration.",
  ).nullish(),
  "matchCondition": ControlPlaneAclMatchConditionPatchInput.describe(
    "Match conditions",
  ).nullish(),
  "action": ControlPlaneAclActionPatchInput.describe(
    "Action that need to be performed for the matched conditions.",
  ).nullish(),
});

const ControlPlaneAclPatchPropertiesInput = z.object({
  "ipAddressType": z.string().describe(
    "IP Address Type. IPv4 or IPv6 Known values: IPv4, IPv6.",
  ).nullish(),
  "matchConfigurations": z.array(
    ControlPlaneAclMatchConfigurationPatchPropertiesInput,
  ).describe("Access Control List (ACL) match configurations.").nullish(),
});

const VlanMatchConditionCreate: z.ZodType = z.object({
  "vlans": z.array(z.string()).nullish(),
  "innerVlans": z.array(z.string()).nullish(),
  "vlanGroupNames": z.array(z.string()).nullish(),
});

const IpMatchConditionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "prefixType": z.string().nullish(),
  "ipPrefixValues": z.array(z.string()).nullish(),
  "ipGroupNames": z.array(z.string()).nullish(),
});

const AccessControlListPortConditionCreate: z.ZodType = z.object({
  "portType": z.string().nullish(),
  "layer4Protocol": z.string().nullish(),
  "ports": z.array(z.string()).nullish(),
  "portGroupNames": z.array(z.string()).nullish(),
  "flags": z.array(z.string()).nullish(),
});

const IcmpConfigurationPropertiesCreate: z.ZodType = z.object({
  "icmpTypes": z.array(z.string()).nullish(),
});

const AccessControlListMatchConditionCreate: z.ZodType = z.object({
  "protocolTypes": z.array(z.string()).nullish(),
  "vlanMatchCondition": VlanMatchConditionCreate.nullish(),
  "ipCondition": IpMatchConditionCreate.nullish(),
  "etherTypes": z.array(z.string()).nullish(),
  "fragments": z.array(z.string()).nullish(),
  "ipLengths": z.array(z.string()).nullish(),
  "ttlValues": z.array(z.string()).nullish(),
  "dscpMarkings": z.array(z.string()).nullish(),
  "protocolNeighbors": z.array(z.string()).nullish(),
  "portCondition": AccessControlListPortConditionCreate.nullish(),
  "icmpConfiguration": IcmpConfigurationPropertiesCreate.nullish(),
});

const BitRateCreate: z.ZodType = z.object({
  "rate": z.number().int().nullish(),
  "unit": z.string().nullish(),
});

const BurstSizeCreate: z.ZodType = z.object({
  "size": z.number().int().nullish(),
  "unit": z.string().nullish(),
});

const PoliceRateConfigurationPropertiesCreate: z.ZodType = z.object({
  "bitRate": BitRateCreate.nullish(),
  "burstSize": BurstSizeCreate.nullish(),
});

const AccessControlListActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "counterName": z.string().nullish(),
  "remarkComment": z.string().nullish(),
  "policeRateConfiguration": PoliceRateConfigurationPropertiesCreate.nullish(),
});

const AccessControlListMatchConfigurationCreate: z.ZodType = z.object({
  "matchConfigurationName": z.string().nullish(),
  "sequenceNumber": z.number().int().nullish(),
  "ipAddressType": z.string().nullish(),
  "matchConditions": z.array(AccessControlListMatchConditionCreate).nullish(),
  "actions": z.array(AccessControlListActionCreate).nullish(),
});

const IpGroupPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "ipAddressType": z.string().nullish(),
  "ipPrefixes": z.array(z.string()).nullish(),
});

const VlanGroupPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "vlans": z.array(z.string()).nullish(),
});

const PortGroupPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "ports": z.array(z.string()).nullish(),
});

const CommonDynamicMatchConfigurationCreate: z.ZodType = z.object({
  "ipGroups": z.array(IpGroupPropertiesCreate).nullish(),
  "vlanGroups": z.array(VlanGroupPropertiesCreate).nullish(),
  "portGroups": z.array(PortGroupPropertiesCreate).nullish(),
});

const GlobalAccessControlListActionPropertiesCreate: z.ZodType = z.object({
  "enableCount": z.string().nullish(),
});

const ControlPlanAclIpMatchConditionCreate: z.ZodType = z.object({
  "sourceIpPrefix": z.string().nullish(),
  "destinationIpPrefix": z.string().nullish(),
});

const ControlPlaneAclTtlMatchConditionCreate: z.ZodType = z.object({
  "ttlValue": z.string().nullish(),
  "ttlMatchType": z.string().nullish(),
});

const ControlPlaneAclPortConditionCreate: z.ZodType = z.object({
  "ports": z.array(z.string()).nullish(),
  "portMatchType": z.string().nullish(),
});

const ControlPlaneAclPortMatchConditionCreate: z.ZodType = z.object({
  "sourcePorts": ControlPlaneAclPortConditionCreate.nullish(),
  "destinationPorts": ControlPlaneAclPortConditionCreate.nullish(),
});

const ControlPlaneAclMatchConditionCreate: z.ZodType = z.object({
  "protocolTypes": z.string().nullish(),
  "ipCondition": ControlPlanAclIpMatchConditionCreate.nullish(),
  "ttlMatchCondition": ControlPlaneAclTtlMatchConditionCreate.nullish(),
  "portCondition": ControlPlaneAclPortMatchConditionCreate.nullish(),
  "flags": z.array(z.string()).nullish(),
  "icmpConfiguration": IcmpConfigurationPropertiesCreate.nullish(),
});

const ControlPlaneAclActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "remarkComment": z.string().nullish(),
});

const ControlPlaneAclMatchConfigurationPropertiesCreate: z.ZodType = z.object({
  "matchConfigurationName": z.string().nullish(),
  "sequenceNumber": z.number().int().nullish(),
  "matchCondition": ControlPlaneAclMatchConditionCreate.nullish(),
  "action": ControlPlaneAclActionCreate.nullish(),
});

const ControlPlaneAclPropertiesCreate: z.ZodType = z.object({
  "ipAddressType": z.string().nullish(),
  "matchConfigurations": z.array(
    ControlPlaneAclMatchConfigurationPropertiesCreate,
  ).nullish(),
});

const AccessControlListPropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "configurationType": z.string().nullish(),
  "aclsUrl": z.string().nullish(),
  "defaultAction": z.string().nullish(),
  "matchConfigurations": z.array(AccessControlListMatchConfigurationCreate)
    .nullish(),
  "dynamicMatchConfigurations": z.array(CommonDynamicMatchConfigurationCreate)
    .nullish(),
  "aclType": z.string().nullish(),
  "deviceRole": z.string().nullish(),
  "globalAccessControlListActions":
    GlobalAccessControlListActionPropertiesCreate.nullish(),
  "controlPlaneAclConfiguration": z.array(ControlPlaneAclPropertiesCreate)
    .nullish(),
});

const VlanMatchConditionPatchUpdate: z.ZodType = z.object({
  "vlans": z.array(z.string()).nullish(),
  "innerVlans": z.array(z.string()).nullish(),
  "vlanGroupNames": z.array(z.string()).nullish(),
});

const IpMatchConditionPatchUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "prefixType": z.string().nullish(),
  "ipPrefixValues": z.array(z.string()).nullish(),
  "ipGroupNames": z.array(z.string()).nullish(),
});

const AccessControlListPortConditionPatchUpdate: z.ZodType = z.object({
  "portType": z.string().nullish(),
  "layer4Protocol": z.string().nullish(),
  "ports": z.array(z.string()).nullish(),
  "portGroupNames": z.array(z.string()).nullish(),
  "flags": z.array(z.string()).nullish(),
});

const IcmpConfigurationPatchPropertiesUpdate: z.ZodType = z.object({
  "icmpTypes": z.array(z.string()).nullish(),
});

const AccessControlListMatchConditionPatchUpdate: z.ZodType = z.object({
  "protocolTypes": z.array(z.string()).nullish(),
  "vlanMatchCondition": VlanMatchConditionPatchUpdate.nullish(),
  "ipCondition": IpMatchConditionPatchUpdate.nullish(),
  "etherTypes": z.array(z.string()).nullish(),
  "fragments": z.array(z.string()).nullish(),
  "ipLengths": z.array(z.string()).nullish(),
  "ttlValues": z.array(z.string()).nullish(),
  "dscpMarkings": z.array(z.string()).nullish(),
  "portCondition": AccessControlListPortConditionPatchUpdate.nullish(),
  "protocolNeighbors": z.array(z.string()).nullish(),
  "icmpConfiguration": IcmpConfigurationPatchPropertiesUpdate.nullish(),
});

const BitRateUpdate: z.ZodType = z.object({
  "rate": z.number().int().nullish(),
  "unit": z.string().nullish(),
});

const BurstSizeUpdate: z.ZodType = z.object({
  "size": z.number().int().nullish(),
  "unit": z.string().nullish(),
});

const PoliceRateConfigurationPropertiesUpdate: z.ZodType = z.object({
  "bitRate": BitRateUpdate.nullish(),
  "burstSize": BurstSizeUpdate.nullish(),
});

const AccessControlListActionPatchUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "counterName": z.string().nullish(),
  "remarkComment": z.string().nullish(),
  "policeRateConfiguration": PoliceRateConfigurationPropertiesUpdate.nullish(),
});

const AccessControlListMatchConfigurationPatchUpdate: z.ZodType = z.object({
  "matchConfigurationName": z.string().nullish(),
  "sequenceNumber": z.number().int().nullish(),
  "ipAddressType": z.string().nullish(),
  "matchConditions": z.array(AccessControlListMatchConditionPatchUpdate)
    .nullish(),
  "actions": z.array(AccessControlListActionPatchUpdate).nullish(),
});

const IpGroupPatchPropertiesUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "ipAddressType": z.string().nullish(),
  "ipPrefixes": z.array(z.string()).nullish(),
});

const VlanGroupPatchPropertiesUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "vlans": z.array(z.string()).nullish(),
});

const PortGroupPatchPropertiesUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "ports": z.array(z.string()).nullish(),
});

const CommonDynamicMatchConfigurationPatchUpdate: z.ZodType = z.object({
  "ipGroups": z.array(IpGroupPatchPropertiesUpdate).nullish(),
  "vlanGroups": z.array(VlanGroupPatchPropertiesUpdate).nullish(),
  "portGroups": z.array(PortGroupPatchPropertiesUpdate).nullish(),
});

const ControlPlaneAclIpMatchConditionPatchUpdate: z.ZodType = z.object({
  "sourceIpPrefix": z.string().nullish(),
  "destinationIpPrefix": z.string().nullish(),
});

const ControlPlaneAclTtlMatchConditionPatchUpdate: z.ZodType = z.object({
  "ttlValue": z.string().nullish(),
  "ttlMatchType": z.string().nullish(),
});

const ControlPlaneAclPortConditionUpdate: z.ZodType = z.object({
  "ports": z.array(z.string()).nullish(),
  "portMatchType": z.string().nullish(),
});

const ControlPlaneAclPortMatchConditionPatchUpdate: z.ZodType = z.object({
  "sourcePorts": ControlPlaneAclPortConditionUpdate.nullish(),
  "destinationPorts": ControlPlaneAclPortConditionUpdate.nullish(),
});

const ControlPlaneAclMatchConditionPatchUpdate: z.ZodType = z.object({
  "protocolTypes": z.string().nullish(),
  "ipCondition": ControlPlaneAclIpMatchConditionPatchUpdate.nullish(),
  "ttlMatchCondition": ControlPlaneAclTtlMatchConditionPatchUpdate.nullish(),
  "portCondition": ControlPlaneAclPortMatchConditionPatchUpdate.nullish(),
  "flags": z.array(z.string()).nullish(),
  "icmpConfiguration": IcmpConfigurationPatchPropertiesUpdate.nullish(),
});

const ControlPlaneAclActionPatchUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "remarkComment": z.string().nullish(),
});

const ControlPlaneAclMatchConfigurationPatchPropertiesUpdate: z.ZodType = z
  .object({
    "matchConfigurationName": z.string().nullish(),
    "sequenceNumber": z.number().int().nullish(),
    "matchCondition": ControlPlaneAclMatchConditionPatchUpdate.nullish(),
    "action": ControlPlaneAclActionPatchUpdate.nullish(),
  });

const ControlPlaneAclPatchPropertiesUpdate: z.ZodType = z.object({
  "ipAddressType": z.string().nullish(),
  "matchConfigurations": z.array(
    ControlPlaneAclMatchConfigurationPatchPropertiesUpdate,
  ).nullish(),
});

const GlobalAccessControlListActionPatchPropertiesUpdate: z.ZodType = z.object({
  "enableCount": z.string().nullish(),
});

const AccessControlListPatchPropertiesUpdate: z.ZodType = z.object({
  "configurationType": z.string().nullish(),
  "aclsUrl": z.string().nullish(),
  "defaultAction": z.string().nullish(),
  "matchConfigurations": z.array(AccessControlListMatchConfigurationPatchUpdate)
    .nullish(),
  "dynamicMatchConfigurations": z.array(
    CommonDynamicMatchConfigurationPatchUpdate,
  ).nullish(),
  "controlPlaneAclConfiguration": z.array(ControlPlaneAclPatchPropertiesUpdate)
    .nullish(),
  "aclType": z.string().nullish(),
  "deviceRole": z.string().nullish(),
  "globalAccessControlListActions":
    GlobalAccessControlListActionPatchPropertiesUpdate.nullish(),
  "annotation": z.string().nullish(),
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

const VlanMatchCondition = z.looseObject({
  "vlans": z.array(z.string()).describe(
    "List of vlans that need to be matched. Inputs can be single vlan or the range of vlans.",
  ).nullish(),
  "innerVlans": z.array(z.string()).describe(
    "List of inner vlans that need to be matched.Inputs can be single vlan or the range of vlans.",
  ).nullish(),
  "vlanGroupNames": z.array(z.string()).describe(
    "List of vlan group names that need to be matched.",
  ).nullish(),
});

const IpMatchCondition = z.looseObject({
  "type": z.string().describe("IP Address type that needs to be matched.")
    .nullish(),
  "prefixType": z.string().describe("IP Prefix Type that needs to be matched.")
    .nullish(),
  "ipPrefixValues": z.array(z.string()).describe(
    "The list of IP Prefixes that need to be matched.",
  ).nullish(),
  "ipGroupNames": z.array(z.string()).describe(
    "The List of IP Group Names that need to be matched.",
  ).nullish(),
});

const AccessControlListPortCondition = z.looseObject({
  "portType": z.string().describe("Port type that needs to be matched.")
    .nullish(),
  "layer4Protocol": z.string().describe(
    "Layer4 protocol type that needs to be matched.",
  ).nullish(),
  "ports": z.array(z.string()).describe(
    "List of the Ports that need to be matched.",
  ).nullish(),
  "portGroupNames": z.array(z.string()).describe(
    "List of the port Group Names that need to be matched.",
  ).nullish(),
  "flags": z.array(z.string()).describe(
    "List of protocol flags that need to be matched. Example: established | initial | <List-of-TCP-flags>. List of eligible TCP Flags are ack, fin, not-ack, not-fin, not-psh, not-rst, not-syn, not-urg, psh, rst, syn, urg",
  ).nullish(),
});

const IcmpConfigurationProperties = z.looseObject({
  "icmpTypes": z.array(z.string()).describe(
    "Internet Control Message Protocol (ICMP) types",
  ).nullish(),
});

const AccessControlListMatchCondition = z.looseObject({
  "protocolTypes": z.array(z.string()).describe(
    "List of the protocols that need to be matched.",
  ).nullish(),
  "vlanMatchCondition": VlanMatchCondition.describe(
    "Vlan match condition that needs to be matched.",
  ).nullish(),
  "ipCondition": IpMatchCondition.describe(
    "IP condition that needs to be matched.",
  ).nullish(),
  "etherTypes": z.array(z.string()).describe(
    "List of ether type values that need to be matched.",
  ).nullish(),
  "fragments": z.array(z.string()).describe(
    "List of IP fragment packets that need to be matched.",
  ).nullish(),
  "ipLengths": z.array(z.string()).describe(
    "List of IP Lengths that need to be matched.",
  ).nullish(),
  "ttlValues": z.array(z.string()).describe(
    "List of TTL [Time To Live] values that need to be matched.",
  ).nullish(),
  "dscpMarkings": z.array(z.string()).describe(
    "List of DSCP Markings that need to be matched.",
  ).nullish(),
  "protocolNeighbors": z.array(z.string()).describe(
    "Protocol neighbors that need to be matched.",
  ).nullish(),
  "portCondition": AccessControlListPortCondition.describe(
    "Defines the port condition that needs to be matched.",
  ).nullish(),
  "icmpConfiguration": IcmpConfigurationProperties.describe(
    "Internet Control Message Protocol (ICMP) configuration",
  ).nullish(),
});

const BitRate = z.looseObject({
  "rate": z.number().int().describe("Bitrate.").nullish(),
  "unit": z.string().describe("Bitrate unit.").nullish(),
});

const BurstSize = z.looseObject({
  "size": z.number().int().describe("Burst size.").nullish(),
  "unit": z.string().describe("Burst size unit.").nullish(),
});

const PoliceRateConfigurationProperties = z.looseObject({
  "bitRate": BitRate.describe("Rate limit in bits per second.").nullish(),
  "burstSize": BurstSize.describe("Burst size in packets.").nullish(),
});

const AccessControlListAction = z.looseObject({
  "type": z.string().describe("Type of actions that can be performed.")
    .nullish(),
  "counterName": z.string().describe(
    "Name of the counter block to get match count information.",
  ).nullish(),
  "remarkComment": z.string().describe("Remark comment").nullish(),
  "policeRateConfiguration": PoliceRateConfigurationProperties.describe(
    "Police rate configuration",
  ).nullish(),
});

const AccessControlListMatchConfiguration = z.looseObject({
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration.",
  ).nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence Number of the match configuration.",
  ).nullish(),
  "ipAddressType": z.string().describe("Type of IP Address. IPv4 or IPv6")
    .nullish(),
  "matchConditions": z.array(AccessControlListMatchCondition).describe(
    "List of the match conditions.",
  ).nullish(),
  "actions": z.array(AccessControlListAction).describe(
    "List of actions that need to be performed for the matched conditions.",
  ).nullish(),
});

const IpGroupProperties = z.looseObject({
  "name": z.string().describe("IP Group name.").nullish(),
  "ipAddressType": z.string().describe("IP Address type.").nullish(),
  "ipPrefixes": z.array(z.string()).describe("List of IP Prefixes.").nullish(),
});

const VlanGroupProperties = z.looseObject({
  "name": z.string().describe("Vlan group name.").nullish(),
  "vlans": z.array(z.string()).describe("List of vlans.").nullish(),
});

const PortGroupProperties = z.looseObject({
  "name": z.string().describe("The name of the port group.").nullish(),
  "ports": z.array(z.string()).describe(
    "List of the ports that need to be matched.",
  ).nullish(),
});

const CommonDynamicMatchConfiguration = z.looseObject({
  "ipGroups": z.array(IpGroupProperties).describe("List of IP Groups.")
    .nullish(),
  "vlanGroups": z.array(VlanGroupProperties).describe("List of vlan groups.")
    .nullish(),
  "portGroups": z.array(PortGroupProperties).describe(
    "List of the port groups.",
  ).nullish(),
});

const GlobalAccessControlListActionProperties = z.looseObject({
  "enableCount": z.string().describe(
    "Configuration to enable or disable ACL action count.",
  ).nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const ControlPlanAclIpMatchCondition = z.looseObject({
  "sourceIpPrefix": z.string().describe(
    "List of the source IP addresses that need to be matched.",
  ).nullish(),
  "destinationIpPrefix": z.string().describe(
    "List of the destination IP addresses that need to be matched.",
  ).nullish(),
});

const ControlPlaneAclTtlMatchCondition = z.looseObject({
  "ttlValue": z.string().describe(
    "TTL [Time To Live] values that need to be matched.",
  ).nullish(),
  "ttlMatchType": z.string().describe(
    "TTL [Time To Live] match type. Example: eq | neq | gt | lt | range",
  ).nullish(),
});

const ControlPlaneAclPortCondition = z.looseObject({
  "ports": z.array(z.string()).describe(
    "List of the ports that need to be matched. Possible values: 1234, 1234-1235, 1234,1235,1236",
  ).nullish(),
  "portMatchType": z.string().describe(
    "Port match type. Example: eq | neq | gt | lt | range",
  ).nullish(),
});

const ControlPlaneAclPortMatchCondition = z.looseObject({
  "sourcePorts": ControlPlaneAclPortCondition.describe(
    "List of the ports that need to be matched.",
  ).nullish(),
  "destinationPorts": ControlPlaneAclPortCondition.describe(
    "List of the destination ports that need to be matched.",
  ).nullish(),
});

const ControlPlaneAclMatchCondition = z.looseObject({
  "protocolTypes": z.string().describe("Protocols that need to be matched.")
    .nullish(),
  "ipCondition": ControlPlanAclIpMatchCondition.describe(
    "IP condition that needs to be matched.",
  ).nullish(),
  "ttlMatchCondition": ControlPlaneAclTtlMatchCondition.describe(
    "TTL [Time To Live] values that need to be matched.",
  ).nullish(),
  "portCondition": ControlPlaneAclPortMatchCondition.describe(
    "Port condition that needs to be matched.",
  ).nullish(),
  "flags": z.array(z.string()).describe(
    "Flags that need to be matched. Example: established | initial | <List-of-TCP-flags>. List of eligible TCP Flags are ack, cwr, ece, fin, psh, rst, syn, urg, established",
  ).nullish(),
  "icmpConfiguration": IcmpConfigurationProperties.describe(
    "Internet Control Message Protocol (ICMP) configuration",
  ).nullish(),
});

const ControlPlaneAclAction = z.looseObject({
  "type": z.string().describe("Type of actions that can be performed.")
    .nullish(),
  "remarkComment": z.string().describe("Remark comment").nullish(),
});

const ControlPlaneAclMatchConfigurationProperties = z.looseObject({
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration.",
  ).nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence Number of the match configuration.",
  ).nullish(),
  "matchCondition": ControlPlaneAclMatchCondition.describe("Match conditions")
    .nullish(),
  "action": ControlPlaneAclAction.describe(
    "Action that need to be performed for the matched conditions.",
  ).nullish(),
});

const ControlPlaneAclProperties = z.looseObject({
  "ipAddressType": z.string().describe("IP Address Type. IPv4 or IPv6")
    .nullish(),
  "matchConfigurations": z.array(ControlPlaneAclMatchConfigurationProperties)
    .describe("Access Control List (ACL) match configurations.").nullish(),
});

const AccessControlListProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "configurationType": z.string().describe(
    "Input method to configure Access Control List.",
  ).nullish(),
  "aclsUrl": z.string().describe("Access Control List file URL.").nullish(),
  "defaultAction": z.string().describe(
    "Default action that needs to be applied when no condition is matched. Example: Permit | Deny.",
  ).nullish(),
  "matchConfigurations": z.array(AccessControlListMatchConfiguration).describe(
    "List of match configurations.",
  ).nullish(),
  "dynamicMatchConfigurations": z.array(CommonDynamicMatchConfiguration)
    .describe("List of dynamic match configurations.").nullish(),
  "lastSyncedTime": z.string().describe("The last synced timestamp.").nullish(),
  "aclType": z.string().describe("Access Control List (ACL) Type").nullish(),
  "deviceRole": z.string().describe("Device Role").nullish(),
  "globalAccessControlListActions": GlobalAccessControlListActionProperties
    .describe("Global Access Control List (ACL) actions").nullish(),
  "lastOperation": LastOperationProperties.describe(
    "Details of the last operation performed on the resource",
  ).nullish(),
  "networkFabricIds": z.array(z.string()).describe(
    "Associated Network Fabric Resource IDs",
  ).nullish(),
  "controlPlaneAclConfiguration": z.array(ControlPlaneAclProperties).describe(
    "Access Control List (ACL) configurations.",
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

const AccessControlList = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Access Control List.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
  "properties": AccessControlListProperties.describe(
    "The Access ControlList properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": AccessControlListPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": AccessControlListPatchPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the access-control-list (path parameter accessControlListName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "annotation": z.string().describe("Switch configuration description.")
      .nullish(),
    "configurationType": z.string().describe(
      "Input method to configure Access Control List. Known values: File, Inline.",
    ).nullish(),
    "aclsUrl": z.string().describe("Access Control List file URL.").nullish(),
    "defaultAction": z.string().describe(
      "Default action that needs to be applied when no condition is matched. Example: Permit | Deny. Known values: Permit, Deny.",
    ).nullish(),
    "matchConfigurations": z.union([
      z.array(AccessControlListMatchConfigurationInput),
      z.array(AccessControlListMatchConfigurationPatchInput),
    ]).describe("List of match configurations.").nullish(),
    "dynamicMatchConfigurations": z.union([
      z.array(CommonDynamicMatchConfigurationInput),
      z.array(CommonDynamicMatchConfigurationPatchInput),
    ]).describe("List of dynamic match configurations.").nullish(),
    "aclType": z.string().describe(
      "Access Control List (ACL) Type Known values: ControlPlaneTrafficPolicy, Tenant, Management, ControlPlaneAcl.",
    ).nullish(),
    "deviceRole": z.string().describe(
      "Device Role Known values: CE, ToR, NPB, ManagementSwitch, TerminalServer.",
    ).nullish(),
    "globalAccessControlListActions": z.object({
      "enableCount": z.string().describe(
        "Configuration to enable or disable ACL action count. Known values: True, False.",
      ).nullish(),
    }).describe("Global Access Control List (ACL) actions").nullish(),
    "controlPlaneAclConfiguration": z.union([
      z.array(ControlPlaneAclPropertiesInput),
      z.array(ControlPlaneAclPatchPropertiesInput),
    ]).describe("Access Control List (ACL) configurations.").nullish(),
  }).describe("The Access ControlList properties.").nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/accessControlLists. Registered at `@swamp/azure/managednetworkfabric/access-control-list`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/access-control-list",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ManagedNetworkFabric/accessControlLists as last read from Azure",
      schema: AccessControlList,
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
      description: "A access-control-list found by list, named from its ARM ID",
      schema: AccessControlList,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the access-control-list, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements Access Control List GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the access-control-list is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "API to update certain properties of the Access Control List resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Implements Access Control List DELETE method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List access-control-list resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
      description: "Implements the operation to the underlying resources.",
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
      description: "Implements the operation to the underlying resources.",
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
    "resync": {
      description: "Implements the operation to the underlying resources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["resync"], "resync", args, true),
    },
    "validateConfigurationDeprecated": {
      description: "Implements the operation to the underlying resources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateConfigurationDeprecated"],
          "validateConfigurationDeprecated",
          args,
          true,
        ),
    },
    "validateConfiguration": {
      description: "Implements the operation to the underlying resources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateConfiguration"],
          "validateConfiguration",
          args,
          true,
        ),
    },
  },
};
