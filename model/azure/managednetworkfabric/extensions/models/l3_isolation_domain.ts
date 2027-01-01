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

// Auto-generated extension model for @swamp/azure/managednetworkfabric/l3-isolation-domain
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManagedNetworkFabric/l3IsolationDomains.
 *
 * The L3 Isolation Domain resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/updateAdministrativeState",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/updateAdministrativeState",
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
  "validateConfigurationDeprecated": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/validateConfiguration",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/validateConfiguration",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/commitConfiguration",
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
  "clearArpTable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/clearArpTable",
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
  "clearNeighborTable": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/clearNeighborTable",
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
  "updateOptionBAdministrativeState": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}/updateOptionBAdministrativeState",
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
    "resourceType": "l3IsolationDomains",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedNetworkFabric/l3IsolationDomains/{l3IsolationDomainName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "l3IsolationDomainName": "name",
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
        "properties.redistributeConnectedSubnets",
        "2023-06-15",
        null,
      ],
      [
        "properties.redistributeStaticRoutes",
        "2023-06-15",
        null,
      ],
      [
        "properties.aggregateRouteConfiguration",
        "2023-06-15",
        null,
      ],
      [
        "properties.aggregateRouteConfiguration.ipv4Routes",
        "2023-06-15",
        null,
      ],
      [
        "properties.aggregateRouteConfiguration.ipv4Routes[].prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.aggregateRouteConfiguration.ipv6Routes",
        "2023-06-15",
        null,
      ],
      [
        "properties.aggregateRouteConfiguration.ipv6Routes[].prefix",
        "2023-06-15",
        null,
      ],
      [
        "properties.connectedSubnetRoutePolicy",
        "2023-06-15",
        null,
      ],
      [
        "properties.connectedSubnetRoutePolicy.exportRoutePolicyId",
        "2023-06-15",
        "2025-07-15",
      ],
      [
        "properties.connectedSubnetRoutePolicy.exportRoutePolicy",
        "2023-06-15",
        null,
      ],
      [
        "properties.connectedSubnetRoutePolicy.exportRoutePolicy.exportIpv4RoutePolicyId",
        "2023-06-15",
        null,
      ],
      [
        "properties.connectedSubnetRoutePolicy.exportRoutePolicy.exportIpv6RoutePolicyId",
        "2023-06-15",
        null,
      ],
      [
        "properties.networkFabricId",
        "2023-06-15",
        null,
      ],
      [
        "properties.staticRouteRoutePolicy",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteRoutePolicy.exportRoutePolicy",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteRoutePolicy.exportRoutePolicy.exportIpv4RoutePolicyId",
        "2025-07-15",
        null,
      ],
      [
        "properties.staticRouteRoutePolicy.exportRoutePolicy.exportIpv6RoutePolicyId",
        "2025-07-15",
        null,
      ],
      [
        "properties.uniqueRdConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.routePrefixLimit",
        "2025-07-15",
        "2025-07-15",
      ],
      [
        "properties.routePrefixLimit.hardLimit",
        "2025-07-15",
        null,
      ],
      [
        "properties.routePrefixLimit.threshold",
        "2025-07-15",
        null,
      ],
      [
        "properties.v4routePrefixLimit",
        "2025-07-15",
        null,
      ],
      [
        "properties.v4routePrefixLimit.hardLimit",
        "2025-07-15",
        null,
      ],
      [
        "properties.v4routePrefixLimit.threshold",
        "2025-07-15",
        null,
      ],
      [
        "properties.v6routePrefixLimit",
        "2025-07-15",
        null,
      ],
      [
        "properties.v6routePrefixLimit.hardLimit",
        "2025-07-15",
        null,
      ],
      [
        "properties.v6routePrefixLimit.threshold",
        "2025-07-15",
        null,
      ],
      [
        "properties.exportPolicyConfiguration",
        "2025-07-15",
        null,
      ],
      [
        "properties.exportPolicyConfiguration.exportPolicies",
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

const AggregateRouteInput = z.object({
  "prefix": z.string().describe("IPv4 Prefix of the aggregate Ipv4Route."),
});

const L3UniqueRouteDistinguisherPropertiesInput = z.object({});

const UserAssignedIdentityInput = z.object({});

const AggregateRouteCreate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
});

const AggregateRouteConfigurationCreate: z.ZodType = z.object({
  "ipv4Routes": z.array(AggregateRouteCreate).nullish(),
  "ipv6Routes": z.array(AggregateRouteCreate).nullish(),
});

const L3ExportRoutePolicyCreate: z.ZodType = z.object({
  "exportIpv4RoutePolicyId": z.string().nullish(),
  "exportIpv6RoutePolicyId": z.string().nullish(),
});

const ConnectedSubnetRoutePolicyCreate: z.ZodType = z.object({
  "exportRoutePolicyId": z.string().nullish(),
  "exportRoutePolicy": L3ExportRoutePolicyCreate.nullish(),
});

const StaticRouteRoutePolicyCreate: z.ZodType = z.object({
  "exportRoutePolicy": L3ExportRoutePolicyCreate.nullish(),
});

const L3UniqueRouteDistinguisherPropertiesCreate: z.ZodType = z.object({});

const RoutePrefixLimitPropertiesCreate: z.ZodType = z.object({
  "hardLimit": z.number().int().nullish(),
  "threshold": z.number().int().nullish(),
});

const BmpExportPolicyPropertiesCreate: z.ZodType = z.object({
  "exportPolicies": z.array(z.string()).nullish(),
});

const L3IsolationDomainPropertiesCreate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "redistributeConnectedSubnets": z.string().nullish(),
  "redistributeStaticRoutes": z.string().nullish(),
  "aggregateRouteConfiguration": AggregateRouteConfigurationCreate.nullish(),
  "connectedSubnetRoutePolicy": ConnectedSubnetRoutePolicyCreate.nullish(),
  "networkFabricId": z.string().nullish(),
  "staticRouteRoutePolicy": StaticRouteRoutePolicyCreate.nullish(),
  "uniqueRdConfiguration": L3UniqueRouteDistinguisherPropertiesCreate.nullish(),
  "routePrefixLimit": RoutePrefixLimitPropertiesCreate.nullish(),
  "v4routePrefixLimit": RoutePrefixLimitPropertiesCreate.nullish(),
  "v6routePrefixLimit": RoutePrefixLimitPropertiesCreate.nullish(),
  "exportPolicyConfiguration": BmpExportPolicyPropertiesCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const AggregateRouteUpdate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
});

const AggregateRoutePatchConfigurationUpdate: z.ZodType = z.object({
  "ipv4Routes": z.array(AggregateRouteUpdate).nullish(),
  "ipv6Routes": z.array(AggregateRouteUpdate).nullish(),
});

const L3ExportRoutePolicyPatchUpdate: z.ZodType = z.object({
  "exportIpv4RoutePolicyId": z.string().nullish(),
  "exportIpv6RoutePolicyId": z.string().nullish(),
});

const ConnectedSubnetRoutePolicyPatchUpdate: z.ZodType = z.object({
  "exportRoutePolicyId": z.string().nullish(),
  "exportRoutePolicy": L3ExportRoutePolicyPatchUpdate.nullish(),
});

const StaticRouteRoutePolicyPatchUpdate: z.ZodType = z.object({
  "exportRoutePolicy": L3ExportRoutePolicyPatchUpdate.nullish(),
});

const RoutePrefixLimitPatchPropertiesUpdate: z.ZodType = z.object({
  "hardLimit": z.number().int().nullish(),
  "threshold": z.number().int().nullish(),
});

const BmpExportPolicyPatchPropertiesUpdate: z.ZodType = z.object({
  "exportPolicies": z.array(z.string()).nullish(),
});

const L3IsolationDomainPatchPropertiesUpdate: z.ZodType = z.object({
  "annotation": z.string().nullish(),
  "redistributeConnectedSubnets": z.string().nullish(),
  "redistributeStaticRoutes": z.string().nullish(),
  "aggregateRouteConfiguration": AggregateRoutePatchConfigurationUpdate
    .nullish(),
  "connectedSubnetRoutePolicy": ConnectedSubnetRoutePolicyPatchUpdate.nullish(),
  "staticRouteRoutePolicy": StaticRouteRoutePolicyPatchUpdate.nullish(),
  "routePrefixLimit": RoutePrefixLimitPatchPropertiesUpdate.nullish(),
  "v4routePrefixLimit": RoutePrefixLimitPatchPropertiesUpdate.nullish(),
  "v6routePrefixLimit": RoutePrefixLimitPatchPropertiesUpdate.nullish(),
  "exportPolicyConfiguration": BmpExportPolicyPatchPropertiesUpdate.nullish(),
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

const AggregateRoute = z.looseObject({
  "prefix": z.string().describe("IPv4 Prefix of the aggregate Ipv4Route.")
    .nullish(),
});

const AggregateRouteConfiguration = z.looseObject({
  "ipv4Routes": z.array(AggregateRoute).describe("List of IPv4 Route prefixes.")
    .nullish(),
  "ipv6Routes": z.array(AggregateRoute).describe("List of Ipv6Routes prefixes.")
    .nullish(),
});

const L3ExportRoutePolicy = z.looseObject({
  "exportIpv4RoutePolicyId": z.string().describe(
    "ARM Resource ID of the RoutePolicy.",
  ).nullish(),
  "exportIpv6RoutePolicyId": z.string().describe(
    "ARM Resource ID of the RoutePolicy.",
  ).nullish(),
});

const ConnectedSubnetRoutePolicy = z.looseObject({
  "exportRoutePolicyId": z.string().describe(
    "ARM Resource ID of the Route Policy. This is used for the backward compatibility.",
  ).nullish(),
  "exportRoutePolicy": L3ExportRoutePolicy.describe(
    "Array of ARM Resource ID of the RoutePolicies.",
  ).nullish(),
});

const StaticRouteRoutePolicy = z.looseObject({
  "exportRoutePolicy": L3ExportRoutePolicy.describe(
    "Array of ARM Resource ID of the RoutePolicies.",
  ).nullish(),
});

const L3UniqueRouteDistinguisherProperties = z.looseObject({
  "uniqueRds": z.array(z.string()).describe(
    "List of Unique Route Distinguisher addresses.",
  ).nullish(),
});

const RoutePrefixLimitProperties = z.looseObject({
  "hardLimit": z.number().int().describe("Hard limit for the routes.")
    .nullish(),
  "threshold": z.number().int().describe("Threshold for the routes.").nullish(),
});

const LastOperationProperties = z.looseObject({
  "details": z.string().describe(
    "Details status of the last operation performed on the resource.",
  ).nullish(),
});

const BmpExportPolicyProperties = z.looseObject({
  "exportPolicies": z.array(z.string()).describe(
    "Export Policy for the BGP Monitoring Protocol (BMP) Configuration.",
  ).nullish(),
});

const L3IsolationDomainProperties = z.looseObject({
  "annotation": z.string().describe("Switch configuration description.")
    .nullish(),
  "redistributeConnectedSubnets": z.string().describe(
    'Advertise Connected Subnets. Ex: "True" | "False".',
  ).nullish(),
  "redistributeStaticRoutes": z.string().describe(
    'Advertise Static Routes. Ex: "True" | "False".',
  ).nullish(),
  "aggregateRouteConfiguration": AggregateRouteConfiguration.describe(
    "Aggregate route configurations.",
  ).nullish(),
  "connectedSubnetRoutePolicy": ConnectedSubnetRoutePolicy.describe(
    "Connected Subnet RoutePolicy",
  ).nullish(),
  "networkFabricId": z.string().describe(
    "ARM Resource ID of the Network Fabric.",
  ).nullish(),
  "staticRouteRoutePolicy": StaticRouteRoutePolicy.describe(
    "Static Route - route policy.",
  ).nullish(),
  "uniqueRdConfiguration": L3UniqueRouteDistinguisherProperties.describe(
    "Unique Route Distinguisher configuration",
  ).nullish(),
  "routePrefixLimit": RoutePrefixLimitProperties.describe(
    "VRF Limit configuration.",
  ).nullish(),
  "v4routePrefixLimit": RoutePrefixLimitProperties.describe(
    "IPv4 VRF Limit configuration.",
  ).nullish(),
  "v6routePrefixLimit": RoutePrefixLimitProperties.describe(
    "IPv6 VRF Limit configuration.",
  ).nullish(),
  "lastOperation": LastOperationProperties.describe(
    "Details of the last operation performed on the resource",
  ).nullish(),
  "exportPolicyConfiguration": BmpExportPolicyProperties.describe(
    "BMP Export Policy configuration.",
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

const L3IsolationDomain = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the L3 Isolation Domain.").nullish(),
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
  "properties": L3IsolationDomainProperties.describe(
    "The L3 Isolation Domain Properties",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": L3IsolationDomainPropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": L3IsolationDomainPatchPropertiesUpdate.nullish(),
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
    "Name of the l3-isolation-domain (path parameter l3IsolationDomainName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "annotation": z.string().describe("Switch configuration description.")
      .nullish(),
    "redistributeConnectedSubnets": z.string().describe(
      'Advertise Connected Subnets. Ex: "True" | "False". Known values: True, False.',
    ).nullish(),
    "redistributeStaticRoutes": z.string().describe(
      'Advertise Static Routes. Ex: "True" | "False". Known values: True, False.',
    ).nullish(),
    "aggregateRouteConfiguration": z.object({
      "ipv4Routes": z.array(AggregateRouteInput).describe(
        "List of IPv4 Route prefixes.",
      ).nullish(),
      "ipv6Routes": z.array(AggregateRouteInput).describe(
        "List of Ipv6Routes prefixes.",
      ).nullish(),
    }).describe("Aggregate route configurations.").nullish(),
    "connectedSubnetRoutePolicy": z.object({
      "exportRoutePolicyId": z.string().describe(
        "ARM Resource ID of the Route Policy. This is used for the backward compatibility.",
      ).nullish(),
      "exportRoutePolicy": z.object({
        "exportIpv4RoutePolicyId": z.string().describe(
          "ARM Resource ID of the RoutePolicy.",
        ).nullish(),
        "exportIpv6RoutePolicyId": z.string().describe(
          "ARM Resource ID of the RoutePolicy.",
        ).nullish(),
      }).describe("Array of ARM Resource ID of the RoutePolicies.").nullish(),
    }).describe("Connected Subnet RoutePolicy").nullish(),
    "networkFabricId": z.string().describe(
      "ARM Resource ID of the Network Fabric. Set at create; cannot change.",
    ).nullish(),
    "staticRouteRoutePolicy": z.object({
      "exportRoutePolicy": z.object({
        "exportIpv4RoutePolicyId": z.string().describe(
          "ARM Resource ID of the RoutePolicy.",
        ).nullish(),
        "exportIpv6RoutePolicyId": z.string().describe(
          "ARM Resource ID of the RoutePolicy.",
        ).nullish(),
      }).describe("Array of ARM Resource ID of the RoutePolicies.").nullish(),
    }).describe("Static Route - route policy.").nullish(),
    "uniqueRdConfiguration": L3UniqueRouteDistinguisherPropertiesInput.describe(
      "Unique Route Distinguisher configuration",
    ).nullish(),
    "routePrefixLimit": z.object({
      "hardLimit": z.number().int().describe("Hard limit for the routes.")
        .nullish(),
      "threshold": z.number().int().describe("Threshold for the routes.")
        .nullish(),
    }).describe("VRF Limit configuration.").nullish(),
    "v4routePrefixLimit": z.object({
      "hardLimit": z.number().int().describe("Hard limit for the routes.")
        .nullish(),
      "threshold": z.number().int().describe("Threshold for the routes.")
        .nullish(),
    }).describe("IPv4 VRF Limit configuration.").nullish(),
    "v6routePrefixLimit": z.object({
      "hardLimit": z.number().int().describe("Hard limit for the routes.")
        .nullish(),
      "threshold": z.number().int().describe("Threshold for the routes.")
        .nullish(),
    }).describe("IPv6 VRF Limit configuration.").nullish(),
    "exportPolicyConfiguration": z.object({
      "exportPolicies": z.array(z.string()).describe(
        "Export Policy for the BGP Monitoring Protocol (BMP) Configuration.",
      ).nullish(),
    }).describe("BMP Export Policy configuration.").nullish(),
  }).describe("The L3 Isolation Domain Properties").nullish(),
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

/** Swamp extension model for Microsoft.ManagedNetworkFabric/l3IsolationDomains. Registered at `@swamp/azure/managednetworkfabric/l3-isolation-domain`. */
export const model = {
  type: "@swamp/azure/managednetworkfabric/l3-isolation-domain",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, name, tags, location, properties, identity",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description:
        "Methods added: clearArpTable, clearNeighborTable, updateOptionBAdministrativeState",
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
        "Microsoft.ManagedNetworkFabric/l3IsolationDomains as last read from Azure",
      schema: L3IsolationDomain,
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
      description: "A l3-isolation-domain found by list, named from its ARM ID",
      schema: L3IsolationDomain,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the l3-isolation-domain, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves details of this L3 Isolation Domain.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the l3-isolation-domain is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "API to update certain properties of the L3 Isolation Domain resource.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes layer 3 connectivity between compute nodes by managed by named L3 Isolation name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List l3-isolation-domain resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
      description: "Enables racks for this Isolation Domain.",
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
        "Updates the administrative state of the L3 Isolation Domain resource.",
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
    "clearArpTable": {
      description: "Clears ARP tables for this Isolation Domain.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["clearArpTable"],
          "clearArpTable",
          args,
          true,
        ),
    },
    "clearNeighborTable": {
      description: "Clears IPv6 neighbor tables for this Isolation Domain.",
      arguments: z.object({
        "resourceIds": z.array(z.string()).describe(
          "Network Fabrics or Network Rack resource Id.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["clearNeighborTable"],
          "clearNeighborTable",
          args,
          true,
        ),
    },
    "updateOptionBAdministrativeState": {
      description: "Update administrative state of option B on CE devices",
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
          OPS["updateOptionBAdministrativeState"],
          "updateOptionBAdministrativeState",
          args,
          true,
        ),
    },
  },
};
