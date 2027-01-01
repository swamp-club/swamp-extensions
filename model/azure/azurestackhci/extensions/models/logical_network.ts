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

// Auto-generated extension model for @swamp/azure/azurestackhci/logical-network
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/logicalNetworks.
 *
 * The logical network resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/logicalNetworks/{logicalNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/logicalNetworks/{logicalNetworkName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/logicalNetworks/{logicalNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/logicalNetworks/{logicalNetworkName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/logicalNetworks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/logicalNetworks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "logicalNetworks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/logicalNetworks/{logicalNetworkName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "logicalNetworkName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
      "2025-06-01-preview",
      "2025-04-01-preview",
      "2025-02-01-preview",
      "2024-10-01-preview",
      "2024-08-01-preview",
      "2024-07-15-preview",
      "2024-05-01-preview",
      "2024-02-01-preview",
      "2024-01-01",
      "2023-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-02-01-preview",
        null,
      ],
      [
        "tags",
        "2024-01-01",
        null,
      ],
      [
        "location",
        "2024-01-01",
        null,
      ],
      [
        "properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.dhcpOptions",
        "2024-01-01",
        null,
      ],
      [
        "properties.dhcpOptions.dnsServers",
        "2024-01-01",
        null,
      ],
      [
        "properties.fabricNetworkConfiguration",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.fabricNetworkConfiguration.resourceId",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.subnets",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.addressPrefix",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.addressPrefixes",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.ipAllocationMethod",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.ipConfigurationReferences",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.ipConfigurationReferences[].ID",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.networkSecurityGroup",
        "2024-07-15-preview",
        null,
      ],
      [
        "properties.subnets[].properties.networkSecurityGroup.id",
        "2024-07-15-preview",
        null,
      ],
      [
        "properties.subnets[].properties.routeTable",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.routeTable.properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.routeTable.properties.routes",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.routeTable.properties.routes[].properties",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.routeTable.properties.routes[].properties.addressPrefix",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.routeTable.properties.routes[].properties.nextHopIpAddress",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.routeTable.properties.routes[].name",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.ipPools",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.ipPools[].name",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.ipPools[].ipPoolType",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.ipPools[].start",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.ipPools[].end",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.ipPools[].info",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].properties.vlan",
        "2024-01-01",
        null,
      ],
      [
        "properties.subnets[].name",
        "2024-01-01",
        null,
      ],
      [
        "properties.vmSwitchName",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-01-01",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const LogicalNetworkPropertiesDhcpOptionsInput = z.object({
  "dnsServers": z.array(z.string()).describe(
    "The list of DNS servers IP addresses.",
  ).nullish(),
});

const ManagedNetworkFabricArmReferenceInput = z.object({
  "resourceId": z.string().describe(
    "The Azure Resource ID for a Managed Network Fabric L2ISD or L3ISD internal network",
  ).nullish(),
});

const SubnetIpConfigurationReferenceInput = z.object({
  "ID": z.string().describe("The Azure Resource ID for a Network Interface.")
    .nullish(),
});

const NetworkSecurityGroupArmReferenceInput = z.object({
  "id": z.string().describe(
    "The Azure Resource ID for a Network Security Group.",
  ).nullish(),
});

const RoutePropertiesInput = z.object({
  "addressPrefix": z.string().describe(
    "The destination CIDR to which the route applies.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe(
    "The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.",
  ).nullish(),
});

const RouteInput = z.object({
  "properties": RoutePropertiesInput.describe("Properties of the route.")
    .nullish(),
  "name": z.string().describe("Name - name of the subnet").nullish(),
});

const RouteTablePropertiesInput = z.object({
  "routes": z.array(RouteInput).describe(
    "Collection of routes contained within a route table.",
  ).nullish(),
});

const RouteTableInput = z.object({
  "properties": RouteTablePropertiesInput.describe(
    "Properties of the route table.",
  ).nullish(),
});

const IPPoolInfoInput = z.object({});

const IPPoolInput = z.object({
  "name": z.string().describe("Name of the IP-Pool").nullish(),
  "ipPoolType": z.string().describe(
    "Type of the IP Pool [vm, vippool] Known values: vm, vippool.",
  ).nullish(),
  "start": z.string().describe("Start of the IP address pool").nullish(),
  "end": z.string().describe("End of the IP address pool").nullish(),
  "info": IPPoolInfoInput.describe("IPPool info").nullish(),
});

const SubnetPropertiesInput = z.object({
  "addressPrefix": z.string().describe(
    "The address prefix for the subnet: Cidr for this subnet - IPv4, IPv6.",
  ).nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of address prefixes for the subnet.",
  ).nullish(),
  "ipAllocationMethod": z.string().describe(
    "IPAllocationMethod - The IP address allocation method. Possible values include: 'Static', 'Dynamic' Known values: Dynamic, Static.",
  ).nullish(),
  "ipConfigurationReferences": z.array(SubnetIpConfigurationReferenceInput)
    .describe("IPConfigurationReferences - list of IPConfigurationReferences")
    .nullish(),
  "networkSecurityGroup": NetworkSecurityGroupArmReferenceInput.describe(
    "NetworkSecurityGroup - Network Security Group attached to the logical network.",
  ).nullish(),
  "routeTable": RouteTableInput.describe("Route table resource.").nullish(),
  "ipPools": z.array(IPPoolInput).describe(
    "network associated pool of IP Addresses",
  ).nullish(),
  "vlan": z.number().int().describe("Vlan to use for the subnet").nullish(),
});

const SubnetInput = z.object({
  "properties": SubnetPropertiesInput.describe("Properties of the subnet.")
    .nullish(),
  "name": z.string().describe(
    "Name - The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const LogicalNetworkPropertiesInput = z.object({
  "dhcpOptions": LogicalNetworkPropertiesDhcpOptionsInput.describe(
    "DhcpOptions contains an array of DNS servers available to VMs deployed in the logical network. Standard DHCP option for a subnet overrides logical network DHCP options.",
  ).nullish(),
  "fabricNetworkConfiguration": ManagedNetworkFabricArmReferenceInput.describe(
    "Managed network fabric l2/l3 ISD for this logical network. If set empty, the logical network remains entirely local.",
  ).nullish(),
  "subnets": z.array(SubnetInput).describe(
    "Subnet - list of subnets under the logical network",
  ).nullish(),
  "vmSwitchName": z.string().describe(
    "name of the network switch to be used for VMs",
  ).nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const LogicalNetworkPropertiesDhcpOptionsCreate: z.ZodType = z.object({
  "dnsServers": z.array(z.string()).nullish(),
});

const ManagedNetworkFabricArmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const SubnetIpConfigurationReferenceCreate: z.ZodType = z.object({
  "ID": z.string().nullish(),
});

const NetworkSecurityGroupArmReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const RoutePropertiesCreate: z.ZodType = z.object({
  "addressPrefix": z.string().nullish(),
  "nextHopIpAddress": z.string().nullish(),
});

const RouteCreate: z.ZodType = z.object({
  "properties": RoutePropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const RouteTablePropertiesCreate: z.ZodType = z.object({
  "routes": z.array(RouteCreate).nullish(),
});

const RouteTableCreate: z.ZodType = z.object({
  "properties": RouteTablePropertiesCreate.nullish(),
});

const IPPoolInfoCreate: z.ZodType = z.object({});

const IPPoolCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "ipPoolType": z.string().nullish(),
  "start": z.string().nullish(),
  "end": z.string().nullish(),
  "info": IPPoolInfoCreate.nullish(),
});

const SubnetPropertiesCreate: z.ZodType = z.object({
  "addressPrefix": z.string().nullish(),
  "addressPrefixes": z.array(z.string()).nullish(),
  "ipAllocationMethod": z.string().nullish(),
  "ipConfigurationReferences": z.array(SubnetIpConfigurationReferenceCreate)
    .nullish(),
  "networkSecurityGroup": NetworkSecurityGroupArmReferenceCreate.nullish(),
  "routeTable": RouteTableCreate.nullish(),
  "ipPools": z.array(IPPoolCreate).nullish(),
  "vlan": z.number().int().nullish(),
});

const SubnetCreate: z.ZodType = z.object({
  "properties": SubnetPropertiesCreate.nullish(),
  "name": z.string().nullish(),
});

const LogicalNetworkPropertiesCreate: z.ZodType = z.object({
  "dhcpOptions": LogicalNetworkPropertiesDhcpOptionsCreate.nullish(),
  "fabricNetworkConfiguration": ManagedNetworkFabricArmReferenceCreate
    .nullish(),
  "subnets": z.array(SubnetCreate).nullish(),
  "vmSwitchName": z.string().nullish(),
});

const ExtendedLocationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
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

const LogicalNetworkPropertiesDhcpOptions = z.looseObject({
  "dnsServers": z.array(z.string()).describe(
    "The list of DNS servers IP addresses.",
  ).nullish(),
});

const ManagedNetworkFabricArmReference = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure Resource ID for a Managed Network Fabric L2ISD or L3ISD internal network",
  ).nullish(),
});

const SubnetIpConfigurationReference = z.looseObject({
  "ID": z.string().describe("The Azure Resource ID for a Network Interface.")
    .nullish(),
});

const NetworkSecurityGroupArmReference = z.looseObject({
  "id": z.string().describe(
    "The Azure Resource ID for a Network Security Group.",
  ).nullish(),
});

const RouteProperties = z.looseObject({
  "addressPrefix": z.string().describe(
    "The destination CIDR to which the route applies.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe(
    "The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.",
  ).nullish(),
});

const Route = z.looseObject({
  "properties": RouteProperties.describe("Properties of the route.").nullish(),
  "name": z.string().describe("Name - name of the subnet").nullish(),
});

const RouteTableProperties = z.looseObject({
  "routes": z.array(Route).describe(
    "Collection of routes contained within a route table.",
  ).nullish(),
});

const RouteTable = z.looseObject({
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "properties": RouteTableProperties.describe("Properties of the route table.")
    .nullish(),
});

const IPPoolInfo = z.looseObject({
  "used": z.string().describe(
    "Number of IP addresses allocated from the IP Pool",
  ).nullish(),
  "available": z.string().describe(
    "Number of IP addresses available in the IP Pool",
  ).nullish(),
});

const IPPool = z.looseObject({
  "name": z.string().describe("Name of the IP-Pool").nullish(),
  "ipPoolType": z.string().describe("Type of the IP Pool [vm, vippool]")
    .nullish(),
  "start": z.string().describe("Start of the IP address pool").nullish(),
  "end": z.string().describe("End of the IP address pool").nullish(),
  "info": IPPoolInfo.describe("IPPool info").nullish(),
});

const SubnetProperties = z.looseObject({
  "addressPrefix": z.string().describe(
    "The address prefix for the subnet: Cidr for this subnet - IPv4, IPv6.",
  ).nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of address prefixes for the subnet.",
  ).nullish(),
  "ipAllocationMethod": z.string().describe(
    "IPAllocationMethod - The IP address allocation method. Possible values include: 'Static', 'Dynamic'",
  ).nullish(),
  "ipConfigurationReferences": z.array(SubnetIpConfigurationReference).describe(
    "IPConfigurationReferences - list of IPConfigurationReferences",
  ).nullish(),
  "networkSecurityGroup": NetworkSecurityGroupArmReference.describe(
    "NetworkSecurityGroup - Network Security Group attached to the logical network.",
  ).nullish(),
  "routeTable": RouteTable.describe("Route table resource.").nullish(),
  "ipPools": z.array(IPPool).describe("network associated pool of IP Addresses")
    .nullish(),
  "vlan": z.number().int().describe("Vlan to use for the subnet").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the subnet resource.",
  ).nullish(),
});

const Subnet = z.looseObject({
  "properties": SubnetProperties.describe("Properties of the subnet.")
    .nullish(),
  "name": z.string().describe(
    "Name - The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const LogicalNetworkStatusProvisioningStatus = z.looseObject({
  "operationId": z.string().describe(
    "The ID of the operation performed on the logical network",
  ).nullish(),
  "status": z.string().describe(
    "The status of the operation performed on the logical network [Succeeded, Failed, InProgress]",
  ).nullish(),
});

const FabricIssue = z.looseObject({
  "code": z.string().describe("Specific error/warning code.").nullish(),
  "severity": z.string().describe("issue severity").nullish(),
  "message": z.string().describe("Description of the issue").nullish(),
  "target": z.string().describe(
    "specific property or resource that has the issue",
  ).nullish(),
  "timestamp": z.string().describe("Timestamp of the issue as ISO 8601 string")
    .nullish(),
});

const FabricIntegrationStatus = z.looseObject({
  "state": z.string().describe("Current fabric integration state.").nullish(),
  "health": z.string().describe("Health status of the fabric connection.")
    .nullish(),
  "lastChecked": z.string().describe(
    "Timestamp of the last fabric health check as ISO 8601 string",
  ).nullish(),
  "resourceType": z.string().describe("Type of fabric resource referenced.")
    .nullish(),
  "issues": z.array(FabricIssue).describe("Issues raised by fabric").nullish(),
});

const LogicalNetworkStatus = z.looseObject({
  "errorCode": z.string().describe("LogicalNetwork provisioning error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "provisioningStatus": LogicalNetworkStatusProvisioningStatus.describe(
    "Logical network provisioning status",
  ).nullish(),
  "fabricIntegration": FabricIntegrationStatus.describe(
    "Enhanced fabric integration status with detailed health monitoring and connectivity state.",
  ).nullish(),
});

const LogicalNetworkProperties = z.looseObject({
  "dhcpOptions": LogicalNetworkPropertiesDhcpOptions.describe(
    "DhcpOptions contains an array of DNS servers available to VMs deployed in the logical network. Standard DHCP option for a subnet overrides logical network DHCP options.",
  ).nullish(),
  "fabricNetworkConfiguration": ManagedNetworkFabricArmReference.describe(
    "Managed network fabric l2/l3 ISD for this logical network. If set empty, the logical network remains entirely local.",
  ).nullish(),
  "subnets": z.array(Subnet).describe(
    "Subnet - list of subnets under the logical network",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the logical network.",
  ).nullish(),
  "vmSwitchName": z.string().describe(
    "name of the network switch to be used for VMs",
  ).nullish(),
  "status": LogicalNetworkStatus.describe(
    "The observed state of logical networks",
  ).nullish(),
  "networkType": z.string().describe("Type of the Logical Network").nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const LogicalNetwork = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the logical network").nullish(),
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
  "properties": LogicalNetworkProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": LogicalNetworkPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location"];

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
    "Name of the logical-network (path parameter logicalNetworkName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": LogicalNetworkPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/logicalNetworks. Registered at `@swamp/azure/azurestackhci/logical-network`. */
export const model = {
  type: "@swamp/azure/azurestackhci/logical-network",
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
        "Microsoft.AzureStackHCI/logicalNetworks as last read from Azure",
      schema: LogicalNetwork,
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
      description: "A logical-network found by list, named from its ARM ID",
      schema: LogicalNetwork,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the logical-network, or converge it to the definition (PUT is idempotent).",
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
      description: "The operation to get a logical network.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the logical-network is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "The operation to update a logical network.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a logical network.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List logical-network resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listAll.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listAll"]).default(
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
