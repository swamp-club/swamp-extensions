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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/network-tap-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/networkTapRules.
 *
 * The NetworkTapRule resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTapRules/{networkTapRuleName}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTapRules/{networkTapRuleName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTapRules/{networkTapRuleName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTapRules/{networkTapRuleName}",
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
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTapRules",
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
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/networkTapRules",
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
    ],
  },
  "updateAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTapRules/{networkTapRuleName}/updateAdministrativeState",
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
  "resyncDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTapRules/{networkTapRuleName}/resync",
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
  "resync": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTapRules/{networkTapRuleName}/resync",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTapRules/{networkTapRuleName}/validateConfiguration",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTapRules/{networkTapRuleName}/validateConfiguration",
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
    "resourceType": "networkTapRules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/networkTapRules/{networkTapRuleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "networkTapRuleName": "name",
    },
    "knownApiVersions": [
      "2026-01-15-preview",
      "2025-07-15",
      "2024-06-15-preview",
      "2024-02-15-preview",
      "2023-06-15",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-07-15",
        null,
      ],
      [
        "properties.identitySelector",
        "2025-07-15",
        null,
      ],
      [
        "properties.identitySelector.identityType",
        "2025-07-15",
        null,
      ],
      [
        "properties.identitySelector.userAssignedIdentityResourceId",
        "2025-07-15",
        null,
      ],
      [
        "properties.globalNetworkTapRuleActions",
        "2025-07-15",
        null,
      ],
      [
        "properties.globalNetworkTapRuleActions.enableCount",
        "2025-07-15",
        null,
      ],
      [
        "properties.globalNetworkTapRuleActions.truncate",
        "2025-07-15",
        null,
      ],
      [
        "identity",
        "2025-07-15",
        null,
      ],
      [
        "identity.type",
        "2025-07-15",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2025-07-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IdentitySelectorInput = z.object({
  "identityType": z.string().describe(
    "The type of managed identity that is being selected. Known values: SystemAssignedIdentity, UserAssignedIdentity.",
  ),
  "userAssignedIdentityResourceId": z.string().describe(
    "The user assigned managed identity resource ID to use. Mutually exclusive with a system assigned identity type.",
  ).nullish(),
});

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

const PortConditionInput = z.object({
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
});

const NetworkTapRuleMatchConditionInput = z.object({
  "protocolTypes": z.array(z.string()).describe(
    "List of the protocols that need to be matched.",
  ).nullish(),
  "vlanMatchCondition": VlanMatchConditionInput.describe(
    "Vlan match condition that needs to be matched.",
  ).nullish(),
  "ipCondition": IpMatchConditionInput.describe(
    "IP condition that needs to be matched.",
  ).nullish(),
  "encapsulationType": z.string().describe(
    "Encapsulation Type that needs to be matched. Known values: None, GTPv1.",
  ).nullish(),
  "portCondition": PortConditionInput.describe(
    "Defines the port condition that needs to be matched.",
  ).nullish(),
});

const NetworkTapRuleActionInput = z.object({
  "type": z.string().describe(
    "Type of actions that can be performed. Known values: Drop, Count, Log, Replicate, Goto, Redirect, Mirror.",
  ).nullish(),
  "truncate": z.string().describe("Truncate. 0 indicates do not truncate.")
    .nullish(),
  "isTimestampEnabled": z.string().describe(
    "The parameter to enable or disable the timestamp. Known values: True, False.",
  ).nullish(),
  "destinationId": z.string().describe(
    "Destination Id. The ARM resource Id may be either Network To Network Interconnect or NeighborGroup.",
  ).nullish(),
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration. This is used when Goto type is provided.",
  ).nullish(),
});

const NetworkTapRuleMatchConfigurationInput = z.object({
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration.",
  ).nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence Number of the match configuration..",
  ).nullish(),
  "ipAddressType": z.string().describe(
    "Type of IP Address. IPv4 or IPv6 Known values: IPv4, IPv6.",
  ).nullish(),
  "matchConditions": z.array(NetworkTapRuleMatchConditionInput).describe(
    "List of the match conditions.",
  ).nullish(),
  "actions": z.array(NetworkTapRuleActionInput).describe(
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

const GlobalNetworkTapRuleActionPropertiesInput = z.object({
  "enableCount": z.string().describe(
    "Configuration to enable network tap rule counter. Known values: True, False.",
  ).nullish(),
  "truncate": z.string().describe("Truncate. 0 indicates do not truncate.")
    .nullish(),
});

const NetworkTapRulePropertiesInput = z.object({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "configurationType": z.string().describe(
    "Input method to configure Network Tap Rule. Known values: File, Inline.",
  ),
  "tapRulesUrl": z.string().describe("Network Tap Rules file URL.").nullish(),
  "identitySelector": IdentitySelectorInput.describe(
    "The selection of the managed identity to use with this storage account. The identity type must be either system assigned or user assigned.",
  ).nullish(),
  "matchConfigurations": z.array(NetworkTapRuleMatchConfigurationInput)
    .describe("List of match configurations.").nullish(),
  "dynamicMatchConfigurations": z.array(CommonDynamicMatchConfigurationInput)
    .describe("List of dynamic match configurations.").nullish(),
  "pollingIntervalInSeconds": z.number().int().describe(
    "Polling interval in seconds.",
  ).nullish(),
  "globalNetworkTapRuleActions": GlobalNetworkTapRuleActionPropertiesInput
    .describe("Global network tap rule actions").nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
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

const PortConditionPatchInput = z.object({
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
});

const NetworkTapRuleMatchConditionPatchInput = z.object({
  "protocolTypes": z.array(z.string()).describe(
    "List of the protocols that need to be matched.",
  ).nullish(),
  "vlanMatchCondition": VlanMatchConditionPatchInput.describe(
    "Vlan match condition that needs to be matched.",
  ).nullish(),
  "ipCondition": IpMatchConditionPatchInput.describe(
    "IP condition that needs to be matched.",
  ).nullish(),
  "encapsulationType": z.string().describe(
    "Encapsulation Type that needs to be matched. Known values: None, GTPv1.",
  ).nullish(),
  "portCondition": PortConditionPatchInput.describe(
    "Defines the port condition that needs to be matched.",
  ).nullish(),
});

const NetworkTapRuleActionPatchInput = z.object({
  "type": z.string().describe(
    "Type of actions that can be performed. Known values: Drop, Count, Log, Replicate, Goto, Redirect, Mirror.",
  ).nullish(),
  "truncate": z.string().describe("Truncate. 0 indicates do not truncate.")
    .nullish(),
  "isTimestampEnabled": z.string().describe(
    "The parameter to enable or disable the timestamp. Known values: True, False.",
  ).nullish(),
  "destinationId": z.string().describe(
    "Destination Id. The ARM resource Id may be either Network To Network Interconnect or NeighborGroup.",
  ).nullish(),
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration. This is used when Goto type is provided.",
  ).nullish(),
});

const NetworkTapRuleMatchConfigurationPatchInput = z.object({
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration.",
  ).nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence Number of the match configuration..",
  ).nullish(),
  "ipAddressType": z.string().describe(
    "Type of IP Address. IPv4 or IPv6 Known values: IPv4, IPv6.",
  ).nullish(),
  "matchConditions": z.array(NetworkTapRuleMatchConditionPatchInput).describe(
    "List of the match conditions.",
  ).nullish(),
  "actions": z.array(NetworkTapRuleActionPatchInput).describe(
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

const IdentitySelectorCreate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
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

const PortConditionCreate: z.ZodType = z.object({
  "portType": z.string().nullish(),
  "layer4Protocol": z.string().nullish(),
  "ports": z.array(z.string()).nullish(),
  "portGroupNames": z.array(z.string()).nullish(),
});

const NetworkTapRuleMatchConditionCreate: z.ZodType = z.object({
  "protocolTypes": z.array(z.string()).nullish(),
  "vlanMatchCondition": VlanMatchConditionCreate.nullish(),
  "ipCondition": IpMatchConditionCreate.nullish(),
  "encapsulationType": z.string().nullish(),
  "portCondition": PortConditionCreate.nullish(),
});

const NetworkTapRuleActionCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "truncate": z.string().nullish(),
  "isTimestampEnabled": z.string().nullish(),
  "destinationId": z.string().nullish(),
  "matchConfigurationName": z.string().nullish(),
});

const NetworkTapRuleMatchConfigurationCreate: z.ZodType = z.object({
  "matchConfigurationName": z.string().nullish(),
  "sequenceNumber": z.number().int().nullish(),
  "ipAddressType": z.string().nullish(),
  "matchConditions": z.array(NetworkTapRuleMatchConditionCreate).nullish(),
  "actions": z.array(NetworkTapRuleActionCreate).nullish(),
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

const GlobalNetworkTapRuleActionPropertiesCreate: z.ZodType = z.object({
  "enableCount": z.string().nullish(),
  "truncate": z.string().nullish(),
});

const NetworkTapRulePropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "configurationType": z.string().nullish(),
  "tapRulesUrl": z.string().nullish(),
  "identitySelector": IdentitySelectorCreate.nullish(),
  "matchConfigurations": z.array(NetworkTapRuleMatchConfigurationCreate)
    .nullish(),
  "dynamicMatchConfigurations": z.array(CommonDynamicMatchConfigurationCreate)
    .nullish(),
  "pollingIntervalInSeconds": z.number().int().nullish(),
  "globalNetworkTapRuleActions": GlobalNetworkTapRuleActionPropertiesCreate
    .nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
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

const PortConditionPatchUpdate: z.ZodType = z.object({
  "portType": z.string().nullish(),
  "layer4Protocol": z.string().nullish(),
  "ports": z.array(z.string()).nullish(),
  "portGroupNames": z.array(z.string()).nullish(),
});

const NetworkTapRuleMatchConditionPatchUpdate: z.ZodType = z.object({
  "protocolTypes": z.array(z.string()).nullish(),
  "vlanMatchCondition": VlanMatchConditionPatchUpdate.nullish(),
  "ipCondition": IpMatchConditionPatchUpdate.nullish(),
  "encapsulationType": z.string().nullish(),
  "portCondition": PortConditionPatchUpdate.nullish(),
});

const NetworkTapRuleActionPatchUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "truncate": z.string().nullish(),
  "isTimestampEnabled": z.string().nullish(),
  "destinationId": z.string().nullish(),
  "matchConfigurationName": z.string().nullish(),
});

const NetworkTapRuleMatchConfigurationPatchUpdate: z.ZodType = z.object({
  "matchConfigurationName": z.string().nullish(),
  "sequenceNumber": z.number().int().nullish(),
  "ipAddressType": z.string().nullish(),
  "matchConditions": z.array(NetworkTapRuleMatchConditionPatchUpdate).nullish(),
  "actions": z.array(NetworkTapRuleActionPatchUpdate).nullish(),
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

const IdentitySelectorPatchUpdate: z.ZodType = z.object({
  "identityType": z.string().nullish(),
  "userAssignedIdentityResourceId": z.string().nullish(),
});

const GlobalNetworkTapRuleActionPatchPropertiesUpdate: z.ZodType = z.object({
  "enableCount": z.string().nullish(),
  "truncate": z.string().nullish(),
});

const NetworkTapRulePatchPropertiesUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "configurationType": z.string().nullish(),
  "tapRulesUrl": z.string().nullish(),
  "matchConfigurations": z.array(NetworkTapRuleMatchConfigurationPatchUpdate)
    .nullish(),
  "dynamicMatchConfigurations": z.array(
    CommonDynamicMatchConfigurationPatchUpdate,
  ).nullish(),
  "identitySelector": IdentitySelectorPatchUpdate.nullish(),
  "globalNetworkTapRuleActions": GlobalNetworkTapRuleActionPatchPropertiesUpdate
    .nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityPatchUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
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

const IdentitySelector = z.looseObject({
  "identityType": z.string().describe(
    "The type of managed identity that is being selected.",
  ).nullish(),
  "userAssignedIdentityResourceId": z.string().describe(
    "The user assigned managed identity resource ID to use. Mutually exclusive with a system assigned identity type.",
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

const PortCondition = z.looseObject({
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
});

const NetworkTapRuleMatchCondition = z.looseObject({
  "protocolTypes": z.array(z.string()).describe(
    "List of the protocols that need to be matched.",
  ).nullish(),
  "vlanMatchCondition": VlanMatchCondition.describe(
    "Vlan match condition that needs to be matched.",
  ).nullish(),
  "ipCondition": IpMatchCondition.describe(
    "IP condition that needs to be matched.",
  ).nullish(),
  "encapsulationType": z.string().describe(
    "Encapsulation Type that needs to be matched.",
  ).nullish(),
  "portCondition": PortCondition.describe(
    "Defines the port condition that needs to be matched.",
  ).nullish(),
});

const NetworkTapRuleAction = z.looseObject({
  "type": z.string().describe("Type of actions that can be performed.")
    .nullish(),
  "truncate": z.string().describe("Truncate. 0 indicates do not truncate.")
    .nullish(),
  "isTimestampEnabled": z.string().describe(
    "The parameter to enable or disable the timestamp.",
  ).nullish(),
  "destinationId": z.string().describe(
    "Destination Id. The ARM resource Id may be either Network To Network Interconnect or NeighborGroup.",
  ).nullish(),
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration. This is used when Goto type is provided.",
  ).nullish(),
});

const NetworkTapRuleMatchConfiguration = z.looseObject({
  "matchConfigurationName": z.string().describe(
    "The name of the match configuration.",
  ).nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence Number of the match configuration..",
  ).nullish(),
  "ipAddressType": z.string().describe("Type of IP Address. IPv4 or IPv6")
    .nullish(),
  "matchConditions": z.array(NetworkTapRuleMatchCondition).describe(
    "List of the match conditions.",
  ).nullish(),
  "actions": z.array(NetworkTapRuleAction).describe(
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

const GlobalNetworkTapRuleActionProperties = z.looseObject({
  "enableCount": z.string().describe(
    "Configuration to enable network tap rule counter.",
  ).nullish(),
  "truncate": z.string().describe("Truncate. 0 indicates do not truncate.")
    .nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const NetworkTapRuleProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "configurationType": z.string().describe(
    "Input method to configure Network Tap Rule.",
  ).nullish(),
  "tapRulesUrl": z.string().describe("Network Tap Rules file URL.").nullish(),
  "identitySelector": IdentitySelector.describe(
    "The selection of the managed identity to use with this storage account. The identity type must be either system assigned or user assigned.",
  ).nullish(),
  "matchConfigurations": z.array(NetworkTapRuleMatchConfiguration).describe(
    "List of match configurations.",
  ).nullish(),
  "dynamicMatchConfigurations": z.array(CommonDynamicMatchConfiguration)
    .describe("List of dynamic match configurations.").nullish(),
  "networkTapId": z.string().describe("The ARM resource Id of the NetworkTap.")
    .nullish(),
  "networkTapIds": z.array(z.string()).describe(
    "The ARM resource Id of the NetworkTap Rules.",
  ).nullish(),
  "pollingIntervalInSeconds": z.number().int().describe(
    "Polling interval in seconds.",
  ).nullish(),
  "lastSyncedTime": z.string().describe("The last sync timestamp.").nullish(),
  "globalNetworkTapRuleActions": GlobalNetworkTapRuleActionProperties.describe(
    "Global network tap rule actions",
  ).nullish(),
  "lastOperation": LastOperationProperties.describe(
    "Details of the last operation performed on the resource",
  ).nullish(),
  "networkFabricIds": z.array(z.string()).describe(
    "Associated Network Fabric Resource IDs",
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

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const NetworkTapRule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Network Tap Rule.").nullish(),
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
  "properties": NetworkTapRuleProperties.describe(
    "The NetworkTapRule Properties",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": NetworkTapRulePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkTapRulePatchPropertiesUpdate.nullish(),
  "identity": ManagedServiceIdentityPatchUpdate.nullish(),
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
    "Name of the network-tap-rule (path parameter networkTapRuleName).",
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
      "Input method to configure Network Tap Rule. Known values: File, Inline.",
    ).nullish(),
    "tapRulesUrl": z.string().describe("Network Tap Rules file URL.").nullish(),
    "identitySelector": z.object({
      "identityType": z.string().describe(
        "The type of managed identity that is being selected. Known values: SystemAssignedIdentity, UserAssignedIdentity.",
      ).nullish(),
      "userAssignedIdentityResourceId": z.string().describe(
        "The user assigned managed identity resource ID to use. Mutually exclusive with a system assigned identity type.",
      ).nullish(),
    }).describe(
      "The selection of the managed identity to use with this storage account. The identity type must be either system assigned or user assigned.",
    ).nullish(),
    "matchConfigurations": z.union([
      z.array(NetworkTapRuleMatchConfigurationInput),
      z.array(NetworkTapRuleMatchConfigurationPatchInput),
    ]).describe("List of match configurations.").nullish(),
    "dynamicMatchConfigurations": z.union([
      z.array(CommonDynamicMatchConfigurationInput),
      z.array(CommonDynamicMatchConfigurationPatchInput),
    ]).describe("List of dynamic match configurations.").nullish(),
    "pollingIntervalInSeconds": z.number().int().describe(
      "Polling interval in seconds.",
    ).nullish(),
    "globalNetworkTapRuleActions": z.object({
      "enableCount": z.string().describe(
        "Configuration to enable network tap rule counter. Known values: True, False.",
      ).nullish(),
      "truncate": z.string().describe("Truncate. 0 indicates do not truncate.")
        .nullish(),
    }).describe("Global network tap rule actions").nullish(),
  }).describe("The NetworkTapRule Properties").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable().nullable(),
    ).describe("The identities assigned to this resource by the user.")
      .nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/networkTapRules. Registered at `@swamp/azure/managednetworkfabric/network-tap-rule`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/network-tap-rule",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ManagedNetworkFabric/networkTapRules as last read from Azure",
      schema: NetworkTapRule,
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
      description: "A network-tap-rule found by list, named from its ARM ID",
      schema: NetworkTapRule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the network-tap-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Get Network Tap Rule resource details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the network-tap-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Update certain properties of the Network Tap Rule resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete Network Tap Rule resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List network-tap-rule resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "resyncDeprecated": {
      description: "Implements the operation to the underlying resources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["resyncDeprecated"],
          "resyncDeprecated",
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
