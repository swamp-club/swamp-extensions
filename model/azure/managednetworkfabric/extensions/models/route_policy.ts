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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/route-policy
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/routePolicies.
 *
 * The RoutePolicy resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/routePolicies/{routePolicyName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/routePolicies/{routePolicyName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/routePolicies/{routePolicyName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/routePolicies/{routePolicyName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/routePolicies",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/routePolicies",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/routePolicies/{routePolicyName}/updateAdministrativeState",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/routePolicies/{routePolicyName}/updateAdministrativeState",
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
  "validateConfigurationDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/routePolicies/{routePolicyName}/validateConfiguration",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/routePolicies/{routePolicyName}/validateConfiguration",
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
  "commitConfiguration": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/routePolicies/{routePolicyName}/commitConfiguration",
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
    "resourceType": "routePolicies",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/routePolicies/{routePolicyName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "routePolicyName": "name",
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
        "properties.defaultAction",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].annotation",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].sequenceNumber",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].condition",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].condition.ipCommunityIds",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].condition.ipExtendedCommunityIds",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].condition.type",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].condition.ipPrefixId",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.localPreference",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.actionType",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipCommunityProperties",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipCommunityProperties.add",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipCommunityProperties.add.ipCommunityIds",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipCommunityProperties.delete",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipCommunityProperties.delete.ipCommunityIds",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipCommunityProperties.set",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipCommunityProperties.set.ipCommunityIds",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipExtendedCommunityProperties",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipExtendedCommunityProperties.add",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipExtendedCommunityProperties.add.ipExtendedCommunityIds",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipExtendedCommunityProperties.delete",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipExtendedCommunityProperties.delete.ipExtendedCommunityIds",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipExtendedCommunityProperties.set",
        "2023-06-15",
        null,
      ],
      [
        "properties.statements[].action.ipExtendedCommunityProperties.set.ipExtendedCommunityIds",
        "2023-06-15",
        null,
      ],
      [
        "properties.networkFabricId",
        "2023-06-15",
        null,
      ],
      [
        "properties.addressFamilyType",
        "2023-06-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const StatementConditionPropertiesInput = z.object({
  "ipCommunityIds": z.array(z.string()).describe(
    "List of IP Community resource IDs.",
  ).nullish(),
  "ipExtendedCommunityIds": z.array(z.string()).describe(
    "List of IP Extended Community resource IDs.",
  ).nullish(),
  "type": z.string().describe(
    "Type of the condition used. Known values: Or, And.",
  ).nullish(),
  "ipPrefixId": z.string().describe("Arm Resource Id of IpPrefix.").nullish(),
});

const IpCommunityIdListInput = z.object({
  "ipCommunityIds": z.array(z.string()).describe(
    "List of IP Community resource IDs.",
  ).nullish(),
});

const ActionIpCommunityPropertiesInput = z.object({
  "add": IpCommunityIdListInput.describe("List of IP Community IDs.").nullish(),
  "delete": IpCommunityIdListInput.describe("List of IP Community IDs.")
    .nullish(),
  "set": IpCommunityIdListInput.describe("List of IP Community IDs.").nullish(),
});

const IpExtendedCommunityIdListInput = z.object({
  "ipExtendedCommunityIds": z.array(z.string()).describe(
    "List of IP Extended Community resource IDs.",
  ).nullish(),
});

const ActionIpExtendedCommunityPropertiesInput = z.object({
  "add": IpExtendedCommunityIdListInput.describe(
    "List of IP Extended Community IDs.",
  ).nullish(),
  "delete": IpExtendedCommunityIdListInput.describe(
    "List of IP Extended Community IDs.",
  ).nullish(),
  "set": IpExtendedCommunityIdListInput.describe(
    "List of IP Extended Community IDs.",
  ).nullish(),
});

const StatementActionPropertiesInput = z.object({
  "localPreference": z.number().int().describe(
    "Local Preference of the route policy.",
  ).nullish(),
  "actionType": z.string().describe(
    "Action type. Example: Permit | Deny | Continue. Known values: Permit, Deny, Continue.",
  ),
  "ipCommunityProperties": ActionIpCommunityPropertiesInput.describe(
    "IP Community Properties.",
  ).nullish(),
  "ipExtendedCommunityProperties": ActionIpExtendedCommunityPropertiesInput
    .describe("IP Extended Community Properties.").nullish(),
});

const RoutePolicyStatementPropertiesInput = z.object({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence to insert to/delete from existing route.",
  ),
  "condition": StatementConditionPropertiesInput.describe(
    "Route policy condition properties.",
  ),
  "action": StatementActionPropertiesInput.describe(
    "Route policy action properties.",
  ),
});

const StatementConditionPatchPropertiesInput = z.object({
  "ipCommunityIds": z.array(z.string()).describe(
    "List of IP Community resource IDs.",
  ).nullish(),
  "ipExtendedCommunityIds": z.array(z.string()).describe(
    "List of IP Extended Community resource IDs.",
  ).nullish(),
  "type": z.string().describe(
    "Type of the condition used. Known values: Or, And.",
  ).nullish(),
  "ipPrefixId": z.string().describe("Arm Resource Id of IpPrefix.").nullish(),
});

const ActionIpCommunityPatchPropertiesInput = z.object({
  "add": IpCommunityIdListInput.describe("List of IP Community IDs.").nullish(),
  "delete": IpCommunityIdListInput.describe("List of IP Community IDs.")
    .nullish(),
  "set": IpCommunityIdListInput.describe("List of IP Community IDs.").nullish(),
});

const ActionIpExtendedCommunityPatchPropertiesInput = z.object({
  "add": IpExtendedCommunityIdListInput.describe(
    "List of IP Extended Community IDs.",
  ).nullish(),
  "delete": IpExtendedCommunityIdListInput.describe(
    "List of IP Extended Community IDs.",
  ).nullish(),
  "set": IpExtendedCommunityIdListInput.describe(
    "List of IP Extended Community IDs.",
  ).nullish(),
});

const StatementActionPatchPropertiesInput = z.object({
  "localPreference": z.number().int().describe(
    "Local Preference of the route policy.",
  ).nullish(),
  "actionType": z.string().describe(
    "Action type. Example: Permit | Deny | Continue. Known values: Permit, Deny, Continue.",
  ),
  "ipCommunityProperties": ActionIpCommunityPatchPropertiesInput.describe(
    "IP Community Properties.",
  ).nullish(),
  "ipExtendedCommunityProperties": ActionIpExtendedCommunityPatchPropertiesInput
    .describe("IP Extended Community Properties.").nullish(),
});

const RoutePolicyStatementPatchPropertiesInput = z.object({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence to insert to/delete from existing route.",
  ),
  "condition": StatementConditionPatchPropertiesInput.describe(
    "Route policy condition properties.",
  ),
  "action": StatementActionPatchPropertiesInput.describe(
    "Route policy action properties.",
  ),
});

const StatementConditionPropertiesCreate: z.ZodType = z.object({
  "ipCommunityIds": z.array(z.string()).nullish(),
  "ipExtendedCommunityIds": z.array(z.string()).nullish(),
  "type": z.string().nullish(),
  "ipPrefixId": z.string().nullish(),
});

const IpCommunityIdListCreate: z.ZodType = z.object({
  "ipCommunityIds": z.array(z.string()).nullish(),
});

const ActionIpCommunityPropertiesCreate: z.ZodType = z.object({
  "add": IpCommunityIdListCreate.nullish(),
  "delete": IpCommunityIdListCreate.nullish(),
  "set": IpCommunityIdListCreate.nullish(),
});

const IpExtendedCommunityIdListCreate: z.ZodType = z.object({
  "ipExtendedCommunityIds": z.array(z.string()).nullish(),
});

const ActionIpExtendedCommunityPropertiesCreate: z.ZodType = z.object({
  "add": IpExtendedCommunityIdListCreate.nullish(),
  "delete": IpExtendedCommunityIdListCreate.nullish(),
  "set": IpExtendedCommunityIdListCreate.nullish(),
});

const StatementActionPropertiesCreate: z.ZodType = z.object({
  "localPreference": z.number().int().nullish(),
  "actionType": z.string().nullish(),
  "ipCommunityProperties": ActionIpCommunityPropertiesCreate.nullish(),
  "ipExtendedCommunityProperties": ActionIpExtendedCommunityPropertiesCreate
    .nullish(),
});

const RoutePolicyStatementPropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "sequenceNumber": z.number().int().nullish(),
  "condition": StatementConditionPropertiesCreate.nullish(),
  "action": StatementActionPropertiesCreate.nullish(),
});

const RoutePolicyPropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "defaultAction": z.string().nullish(),
  "statements": z.array(RoutePolicyStatementPropertiesCreate).nullish(),
  "networkFabricId": z.string().nullish(),
  "addressFamilyType": z.string().nullish(),
});

const StatementConditionPatchPropertiesUpdate: z.ZodType = z.object({
  "ipCommunityIds": z.array(z.string()).nullish(),
  "ipExtendedCommunityIds": z.array(z.string()).nullish(),
  "type": z.string().nullish(),
  "ipPrefixId": z.string().nullish(),
});

const IpCommunityIdListUpdate: z.ZodType = z.object({
  "ipCommunityIds": z.array(z.string()).nullish(),
});

const ActionIpCommunityPatchPropertiesUpdate: z.ZodType = z.object({
  "add": IpCommunityIdListUpdate.nullish(),
  "delete": IpCommunityIdListUpdate.nullish(),
  "set": IpCommunityIdListUpdate.nullish(),
});

const IpExtendedCommunityIdListUpdate: z.ZodType = z.object({
  "ipExtendedCommunityIds": z.array(z.string()).nullish(),
});

const ActionIpExtendedCommunityPatchPropertiesUpdate: z.ZodType = z.object({
  "add": IpExtendedCommunityIdListUpdate.nullish(),
  "delete": IpExtendedCommunityIdListUpdate.nullish(),
  "set": IpExtendedCommunityIdListUpdate.nullish(),
});

const StatementActionPatchPropertiesUpdate: z.ZodType = z.object({
  "localPreference": z.number().int().nullish(),
  "actionType": z.string().nullish(),
  "ipCommunityProperties": ActionIpCommunityPatchPropertiesUpdate.nullish(),
  "ipExtendedCommunityProperties":
    ActionIpExtendedCommunityPatchPropertiesUpdate.nullish(),
});

const RoutePolicyStatementPatchPropertiesUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "sequenceNumber": z.number().int().nullish(),
  "condition": StatementConditionPatchPropertiesUpdate.nullish(),
  "action": StatementActionPatchPropertiesUpdate.nullish(),
});

const RoutePolicyPatchablePropertiesUpdate: z.ZodType = z.object({
  "defaultAction": z.string().nullish(),
  "statements": z.array(RoutePolicyStatementPatchPropertiesUpdate).nullish(),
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

const StatementConditionProperties = z.looseObject({
  "ipCommunityIds": z.array(z.string()).describe(
    "List of IP Community resource IDs.",
  ).nullish(),
  "ipExtendedCommunityIds": z.array(z.string()).describe(
    "List of IP Extended Community resource IDs.",
  ).nullish(),
  "type": z.string().describe("Type of the condition used.").nullish(),
  "ipPrefixId": z.string().describe("Arm Resource Id of IpPrefix.").nullish(),
});

const IpCommunityIdList = z.looseObject({
  "ipCommunityIds": z.array(z.string()).describe(
    "List of IP Community resource IDs.",
  ).nullish(),
});

const ActionIpCommunityProperties = z.looseObject({
  "add": IpCommunityIdList.describe("List of IP Community IDs.").nullish(),
  "delete": IpCommunityIdList.describe("List of IP Community IDs.").nullish(),
  "set": IpCommunityIdList.describe("List of IP Community IDs.").nullish(),
});

const IpExtendedCommunityIdList = z.looseObject({
  "ipExtendedCommunityIds": z.array(z.string()).describe(
    "List of IP Extended Community resource IDs.",
  ).nullish(),
});

const ActionIpExtendedCommunityProperties = z.looseObject({
  "add": IpExtendedCommunityIdList.describe(
    "List of IP Extended Community IDs.",
  ).nullish(),
  "delete": IpExtendedCommunityIdList.describe(
    "List of IP Extended Community IDs.",
  ).nullish(),
  "set": IpExtendedCommunityIdList.describe(
    "List of IP Extended Community IDs.",
  ).nullish(),
});

const StatementActionProperties = z.looseObject({
  "localPreference": z.number().int().describe(
    "Local Preference of the route policy.",
  ).nullish(),
  "actionType": z.string().describe(
    "Action type. Example: Permit | Deny | Continue.",
  ).nullish(),
  "ipCommunityProperties": ActionIpCommunityProperties.describe(
    "IP Community Properties.",
  ).nullish(),
  "ipExtendedCommunityProperties": ActionIpExtendedCommunityProperties.describe(
    "IP Extended Community Properties.",
  ).nullish(),
});

const RoutePolicyStatementProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "sequenceNumber": z.number().int().describe(
    "Sequence to insert to/delete from existing route.",
  ).nullish(),
  "condition": StatementConditionProperties.describe(
    "Route policy condition properties.",
  ).nullish(),
  "action": StatementActionProperties.describe(
    "Route policy action properties.",
  ).nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const RoutePolicyProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "defaultAction": z.string().describe(
    "Default action that needs to be applied when no condition is matched. Example: Permit | Deny.",
  ).nullish(),
  "statements": z.array(RoutePolicyStatementProperties).describe(
    "Route Policy statements.",
  ).nullish(),
  "networkFabricId": z.string().describe("Arm Resource ID of Network Fabric.")
    .nullish(),
  "addressFamilyType": z.string().describe(
    "AddressFamilyType. This parameter decides whether the given ipv4 or ipv6 route policy.",
  ).nullish(),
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

const RoutePolicy = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Route Policy.").nullish(),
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
  "properties": RoutePolicyProperties.describe("The RoutePolicy properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": RoutePolicyPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": RoutePolicyPatchablePropertiesUpdate.nullish(),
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
    "Name of the route-policy (path parameter routePolicyName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "annotation": z.string().describe("Switch configuration description.")
      .nullish(),
    "defaultAction": z.string().describe(
      "Default action that needs to be applied when no condition is matched. Example: Permit | Deny. Known values: Permit, Deny.",
    ).nullish(),
    "statements": z.union([
      z.array(RoutePolicyStatementPropertiesInput),
      z.array(RoutePolicyStatementPatchPropertiesInput),
    ]).describe("Route Policy statements.").nullish(),
    "networkFabricId": z.string().describe("Arm Resource ID of Network Fabric.")
      .nullish(),
    "addressFamilyType": z.string().describe(
      "AddressFamilyType. This parameter decides whether the given ipv4 or ipv6 route policy. Known values: IPv4, IPv6.",
    ).nullish(),
  }).describe("The RoutePolicy properties").nullish(),
});

/** Swamp extension model for Microsoft.ManagedNetworkFabric/routePolicies. Registered at `@swamp/azure/managednetworkfabric/route-policy`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/route-policy",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties",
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
        "Microsoft.ManagedNetworkFabric/routePolicies as last read from Azure",
      schema: RoutePolicy,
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
      description: "A route-policy found by list, named from its ARM ID",
      schema: RoutePolicy,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the route-policy, or converge it to the definition (PUT is idempotent).",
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
      description: "Implements Route Policy GET method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the route-policy is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "API to update certain properties of the Route Policy resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Implements Route Policy DELETE method.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List route-policy resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
      description: "Updated the admin state for this Route Policy.",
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
      description: "Updated the admin state for this Route Policy.",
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
    "validateConfigurationDeprecated": {
      description: "Validates the configuration of the resources.",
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
      description: "Validates the configuration of the resources.",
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
    "commitConfiguration": {
      description: "Commits the configuration of the given resources.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["commitConfiguration"],
          "commitConfiguration",
          args,
          true,
        ),
    },
  },
};
