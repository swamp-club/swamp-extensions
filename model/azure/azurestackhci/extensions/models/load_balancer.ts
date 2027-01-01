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

// Auto-generated extension model for @swamp/azure/azurestackhci/load-balancer
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AzureStackHCI/loadBalancers.
 *
 * The LoadBalancer resource definition.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/loadBalancers/{loadBalancerName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/loadBalancers/{loadBalancerName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/loadBalancers/{loadBalancerName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/loadBalancers/{loadBalancerName}",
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
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/loadBalancers",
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
    ],
  },
  "list:listAll": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AzureStackHCI/loadBalancers",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AzureStackHCI",
    "resourceType": "loadBalancers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AzureStackHCI/loadBalancers/{loadBalancerName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "loadBalancerName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-04-01-preview",
      "2026-02-01-preview",
      "2025-09-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-02-01-preview",
        null,
      ],
      [
        "tags",
        "2024-02-01-preview",
        null,
      ],
      [
        "location",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.frontendIPConfigurations",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.frontendIPConfigurations[].name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.frontendIPConfigurations[].properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.frontendIPConfigurations[].properties.privateIPAddress",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.frontendIPConfigurations[].properties.privateIPAllocationMethod",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.frontendIPConfigurations[].properties.subnet",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.frontendIPConfigurations[].properties.subnet.resourceId",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.frontendIPConfigurations[].properties.publicIPAddress",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.frontendIPConfigurations[].properties.publicIPAddress.resourceId",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].properties.loadBalancerBackendAddresses",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].properties.loadBalancerBackendAddresses[].name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].properties.loadBalancerBackendAddresses[].properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].properties.loadBalancerBackendAddresses[].properties.adminState",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].properties.loadBalancerBackendAddresses[].properties.networkInterfaceIPConfiguration",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].properties.loadBalancerBackendAddresses[].properties.networkInterfaceIPConfiguration.resourceId",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].properties.virtualNetwork",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].properties.virtualNetwork.resourceId",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].properties.logicalNetwork",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.backendAddressPools[].properties.logicalNetwork.id",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties.frontendIPConfiguration",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties.frontendIPConfiguration.name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties.backendAddressPool",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties.backendAddressPool.name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties.frontendPort",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties.backendPort",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties.protocol",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties.probe",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties.probe.name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties.loadDistribution",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.loadBalancingRules[].properties.idleTimeoutInMinutes",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.probes",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.probes[].name",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.probes[].properties",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.probes[].properties.protocol",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.probes[].properties.port",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.probes[].properties.requestPath",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.probes[].properties.intervalInSeconds",
        "2024-02-01-preview",
        null,
      ],
      [
        "properties.probes[].properties.numberOfProbes",
        "2024-02-01-preview",
        null,
      ],
      [
        "extendedLocation",
        "2024-02-01-preview",
        null,
      ],
      [
        "extendedLocation.name",
        "2024-02-01-preview",
        null,
      ],
      [
        "extendedLocation.type",
        "2024-02-01-preview",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const VirtualNetworkSubnetArmReferenceInput = z.object({
  "resourceId": z.string().describe(
    "The Azure Resource ID for a Virtual Network subnet.",
  ).nullish(),
});

const PublicIPAddressArmReferenceInput = z.object({
  "resourceId": z.string().describe(
    "The Azure Resource ID of a Public IP resource",
  ).nullish(),
});

const FrontendIPConfigurationPropertiesInput = z.object({
  "privateIPAddress": z.string().describe(
    "Private IP Address that was allocated (dynamic) or is to be allocated (static) from the subnet.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "privateIPAllocationMethod - set to Static for requesting a specific IP Known values: Dynamic, Static.",
  ).nullish(),
  "subnet": VirtualNetworkSubnetArmReferenceInput.describe(
    "subnet - the subnet from which to allocate the private IP",
  ).nullish(),
  "publicIPAddress": PublicIPAddressArmReferenceInput.describe("Public IP ")
    .nullish(),
});

const FrontendIPConfigurationInput = z.object({
  "name": z.string().describe(
    "name for the frontend IP configuration. Set at create; cannot change.",
  ),
  "properties": FrontendIPConfigurationPropertiesInput.describe(
    "properties for this frontendIPConfiguration",
  ),
});

const IPConfigurationArmReferenceInput = z.object({
  "resourceId": z.string().describe(
    "The Azure Resource ID of an IPConfiguration resource",
  ).nullish(),
});

const LoadBalancerBackendAddressPropertiesInput = z.object({
  "adminState": z.string().describe(
    "admin state - if set to false, the address is removed from the pool Known values: Up, Down.",
  ).nullish(),
  "networkInterfaceIPConfiguration": IPConfigurationArmReferenceInput.describe(
    "Nic Based backend-ip association",
  ).nullish(),
});

const LoadBalancerBackendAddressInput = z.object({
  "name": z.string().describe(
    "name of the backend address Set at create; cannot change.",
  ),
  "properties": LoadBalancerBackendAddressPropertiesInput.describe(
    "backend address properties",
  ),
});

const VirtualNetworkArmReferenceInput = z.object({
  "resourceId": z.string().describe(
    "The Azure Resource ID for a Virtual Network.",
  ).nullish(),
});

const LogicalNetworkArmReferenceInput = z.object({
  "id": z.string().describe("The Azure Resource ID for a Logical Network.")
    .nullish(),
});

const BackendAddressPoolPropertiesInput = z.object({
  "loadBalancerBackendAddresses": z.array(LoadBalancerBackendAddressInput)
    .describe("List of backend addresses for the backend pool").nullish(),
  "virtualNetwork": VirtualNetworkArmReferenceInput.describe(
    "Reference to the virtual network for this backend pool. Mutually exclusive with logicalNetwork",
  ).nullish(),
  "logicalNetwork": LogicalNetworkArmReferenceInput.describe(
    "Reference to the logical network for this backend pool. Mutually exclusive with virtualNetwork",
  ).nullish(),
});

const BackendAddressPoolInput = z.object({
  "name": z.string().describe(
    "name of the backend pool. Set at create; cannot change.",
  ),
  "properties": BackendAddressPoolPropertiesInput.describe(
    "properties for the backend pool",
  ),
});

const LoadBalancerFrontendIPConfigurationReferenceInput = z.object({
  "name": z.string().describe("name of the frontnedIPConfiguration"),
});

const LoadBalancerBackendAddressPoolReferenceInput = z.object({
  "name": z.string().describe("name of the backend address pool"),
});

const LoadBalancerProbeReferenceInput = z.object({
  "name": z.string().describe("name of the health probe"),
});

const LoadBalancerRulePropertiesInput = z.object({
  "frontendIPConfiguration": LoadBalancerFrontendIPConfigurationReferenceInput
    .describe("arm reference to frontend IP being used by this LB"),
  "backendAddressPool": LoadBalancerBackendAddressPoolReferenceInput.describe(
    "arm reference to backend pool being used by ths pool",
  ),
  "frontendPort": z.number().int().describe(
    "Frontend port to accept connections",
  ),
  "backendPort": z.number().int().describe(
    "backendPort to forward connections",
  ),
  "protocol": z.string().describe(
    "IP Protocol that the rule must load-balance Known values: Tcp, Udp, All.",
  ),
  "probe": LoadBalancerProbeReferenceInput.describe(
    "Reference for the health probe for this connection",
  ).nullish(),
  "loadDistribution": z.string().describe(
    "SessionPersistence: Default (5-tuple), SourceIP(2-tuple), sourceIPProtocol(3-tuple) Known values: Default, SourceIP, SourceIPProtocol.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "Time for which connections are preserved before being torn down.",
  ).nullish(),
});

const LoadBalancerRuleInput = z.object({
  "name": z.string().describe(
    "name of the load balancer rule Set at create; cannot change.",
  ),
  "properties": LoadBalancerRulePropertiesInput.describe(
    "load balancer rule properties",
  ),
});

const ProbePropertiesInput = z.object({
  "protocol": z.string().describe(
    "Protocol for this probe: Can be Tcp or Http - Diverges from Azure where Https is also an option Known values: Tcp, Http.",
  ),
  "port": z.number().int().describe("Port on the backend address to probe"),
  "requestPath": z.string().describe(
    "For http probes, specify the request path e.g. /health",
  ).nullish(),
  "intervalInSeconds": z.number().int().describe(
    "Probe interval in seconds (5-300) default 15",
  ).nullish(),
  "numberOfProbes": z.number().int().describe(
    "number of consecutive probe failures before marking unhealthy (1-20) default 2",
  ).nullish(),
});

const ProbeInput = z.object({
  "name": z.string().describe(
    "name of the load balancer health probe Set at create; cannot change.",
  ),
  "properties": ProbePropertiesInput.describe("load balancer rule properties"),
});

const LoadBalancerPropertiesInput = z.object({
  "frontendIPConfigurations": z.array(FrontendIPConfigurationInput).describe(
    "Frontend IPs for the loadbalancer.",
  ),
  "backendAddressPools": z.array(BackendAddressPoolInput).describe(
    "backendAddressPools for the loadbalancer",
  ).nullish(),
  "loadBalancingRules": z.array(LoadBalancerRuleInput).describe(
    "load balancer rules",
  ).nullish(),
  "probes": z.array(ProbeInput).describe("load balancer health probes")
    .nullish(),
});

const ExtendedLocationInput = z.object({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe(
    "The type of the extended location. Known values: CustomLocation.",
  ).nullish(),
});

const VirtualNetworkSubnetArmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const PublicIPAddressArmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const FrontendIPConfigurationPropertiesCreate: z.ZodType = z.object({
  "privateIPAddress": z.string().nullish(),
  "privateIPAllocationMethod": z.string().nullish(),
  "subnet": VirtualNetworkSubnetArmReferenceCreate.nullish(),
  "publicIPAddress": PublicIPAddressArmReferenceCreate.nullish(),
});

const FrontendIPConfigurationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": FrontendIPConfigurationPropertiesCreate.nullish(),
});

const IPConfigurationArmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const LoadBalancerBackendAddressPropertiesCreate: z.ZodType = z.object({
  "adminState": z.string().nullish(),
  "networkInterfaceIPConfiguration": IPConfigurationArmReferenceCreate
    .nullish(),
});

const LoadBalancerBackendAddressCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": LoadBalancerBackendAddressPropertiesCreate.nullish(),
});

const VirtualNetworkArmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const LogicalNetworkArmReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const BackendAddressPoolPropertiesCreate: z.ZodType = z.object({
  "loadBalancerBackendAddresses": z.array(LoadBalancerBackendAddressCreate)
    .nullish(),
  "virtualNetwork": VirtualNetworkArmReferenceCreate.nullish(),
  "logicalNetwork": LogicalNetworkArmReferenceCreate.nullish(),
});

const BackendAddressPoolCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": BackendAddressPoolPropertiesCreate.nullish(),
});

const LoadBalancerFrontendIPConfigurationReferenceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const LoadBalancerBackendAddressPoolReferenceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const LoadBalancerProbeReferenceCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const LoadBalancerRulePropertiesCreate: z.ZodType = z.object({
  "frontendIPConfiguration": LoadBalancerFrontendIPConfigurationReferenceCreate
    .nullish(),
  "backendAddressPool": LoadBalancerBackendAddressPoolReferenceCreate.nullish(),
  "frontendPort": z.number().int().nullish(),
  "backendPort": z.number().int().nullish(),
  "protocol": z.string().nullish(),
  "probe": LoadBalancerProbeReferenceCreate.nullish(),
  "loadDistribution": z.string().nullish(),
  "idleTimeoutInMinutes": z.number().int().nullish(),
});

const LoadBalancerRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": LoadBalancerRulePropertiesCreate.nullish(),
});

const ProbePropertiesCreate: z.ZodType = z.object({
  "protocol": z.string().nullish(),
  "port": z.number().int().nullish(),
  "requestPath": z.string().nullish(),
  "intervalInSeconds": z.number().int().nullish(),
  "numberOfProbes": z.number().int().nullish(),
});

const ProbeCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "properties": ProbePropertiesCreate.nullish(),
});

const LoadBalancerPropertiesCreate: z.ZodType = z.object({
  "frontendIPConfigurations": z.array(FrontendIPConfigurationCreate).nullish(),
  "backendAddressPools": z.array(BackendAddressPoolCreate).nullish(),
  "loadBalancingRules": z.array(LoadBalancerRuleCreate).nullish(),
  "probes": z.array(ProbeCreate).nullish(),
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

const VirtualNetworkSubnetArmReference = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure Resource ID for a Virtual Network subnet.",
  ).nullish(),
});

const PublicIPAddressArmReference = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure Resource ID of a Public IP resource",
  ).nullish(),
});

const FrontendIPConfigurationProperties = z.looseObject({
  "privateIPAddress": z.string().describe(
    "Private IP Address that was allocated (dynamic) or is to be allocated (static) from the subnet.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "privateIPAllocationMethod - set to Static for requesting a specific IP",
  ).nullish(),
  "subnet": VirtualNetworkSubnetArmReference.describe(
    "subnet - the subnet from which to allocate the private IP",
  ).nullish(),
  "publicIPAddress": PublicIPAddressArmReference.describe("Public IP ")
    .nullish(),
});

const FrontendIPConfiguration = z.looseObject({
  "name": z.string().describe("name for the frontend IP configuration.")
    .nullish(),
  "properties": FrontendIPConfigurationProperties.describe(
    "properties for this frontendIPConfiguration",
  ).nullish(),
});

const VirtualNetworkArmReference = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure Resource ID for a Virtual Network.",
  ).nullish(),
});

const LogicalNetworkArmReference = z.looseObject({
  "id": z.string().describe("The Azure Resource ID for a Logical Network.")
    .nullish(),
});

const IPConfigurationArmReference = z.looseObject({
  "resourceId": z.string().describe(
    "The Azure Resource ID of an IPConfiguration resource",
  ).nullish(),
});

const LoadBalancerBackendAddressProperties = z.looseObject({
  "adminState": z.string().describe(
    "admin state - if set to false, the address is removed from the pool",
  ).nullish(),
  "ipAddress": z.string().describe(
    "IP address of the backend target. Populated automatically from the referenced IP configuration.",
  ).nullish(),
  "subnet": VirtualNetworkSubnetArmReference.describe(
    "Reference to the subnet containing the backend address. Populated automatically from the referenced IP configuration. Mutually exclusive with logicalNetwork.",
  ).nullish(),
  "virtualNetwork": VirtualNetworkArmReference.describe(
    "Reference to the virtual network containing the backend address. Populated automatically from the referenced IP configuration. Mutually exclusive with logicalNetwork.",
  ).nullish(),
  "logicalNetwork": LogicalNetworkArmReference.describe(
    "Reference to the logical network containing this backend address. Populated automatically from the referenced IP configuration. Mutually exclusive with subnet and virtualNetwork.",
  ).nullish(),
  "networkInterfaceIPConfiguration": IPConfigurationArmReference.describe(
    "Nic Based backend-ip association",
  ).nullish(),
});

const LoadBalancerBackendAddress = z.looseObject({
  "name": z.string().describe("name of the backend address").nullish(),
  "properties": LoadBalancerBackendAddressProperties.describe(
    "backend address properties",
  ).nullish(),
});

const BackendAddressPoolProperties = z.looseObject({
  "loadBalancerBackendAddresses": z.array(LoadBalancerBackendAddress).describe(
    "List of backend addresses for the backend pool",
  ).nullish(),
  "virtualNetwork": VirtualNetworkArmReference.describe(
    "Reference to the virtual network for this backend pool. Mutually exclusive with logicalNetwork",
  ).nullish(),
  "logicalNetwork": LogicalNetworkArmReference.describe(
    "Reference to the logical network for this backend pool. Mutually exclusive with virtualNetwork",
  ).nullish(),
});

const BackendAddressPool = z.looseObject({
  "name": z.string().describe("name of the backend pool.").nullish(),
  "properties": BackendAddressPoolProperties.describe(
    "properties for the backend pool",
  ).nullish(),
});

const LoadBalancerFrontendIPConfigurationReference = z.looseObject({
  "name": z.string().describe("name of the frontnedIPConfiguration").nullish(),
});

const LoadBalancerBackendAddressPoolReference = z.looseObject({
  "name": z.string().describe("name of the backend address pool").nullish(),
});

const LoadBalancerProbeReference = z.looseObject({
  "name": z.string().describe("name of the health probe").nullish(),
});

const LoadBalancerRuleProperties = z.looseObject({
  "frontendIPConfiguration": LoadBalancerFrontendIPConfigurationReference
    .describe("arm reference to frontend IP being used by this LB").nullish(),
  "backendAddressPool": LoadBalancerBackendAddressPoolReference.describe(
    "arm reference to backend pool being used by ths pool",
  ).nullish(),
  "frontendPort": z.number().int().describe(
    "Frontend port to accept connections",
  ).nullish(),
  "backendPort": z.number().int().describe("backendPort to forward connections")
    .nullish(),
  "protocol": z.string().describe("IP Protocol that the rule must load-balance")
    .nullish(),
  "probe": LoadBalancerProbeReference.describe(
    "Reference for the health probe for this connection",
  ).nullish(),
  "loadDistribution": z.string().describe(
    "SessionPersistence: Default (5-tuple), SourceIP(2-tuple), sourceIPProtocol(3-tuple)",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "Time for which connections are preserved before being torn down.",
  ).nullish(),
});

const LoadBalancerRule = z.looseObject({
  "name": z.string().describe("name of the load balancer rule").nullish(),
  "properties": LoadBalancerRuleProperties.describe(
    "load balancer rule properties",
  ).nullish(),
});

const ProbeProperties = z.looseObject({
  "protocol": z.string().describe(
    "Protocol for this probe: Can be Tcp or Http - Diverges from Azure where Https is also an option",
  ).nullish(),
  "port": z.number().int().describe("Port on the backend address to probe")
    .nullish(),
  "requestPath": z.string().describe(
    "For http probes, specify the request path e.g. /health",
  ).nullish(),
  "intervalInSeconds": z.number().int().describe(
    "Probe interval in seconds (5-300) default 15",
  ).nullish(),
  "numberOfProbes": z.number().int().describe(
    "number of consecutive probe failures before marking unhealthy (1-20) default 2",
  ).nullish(),
});

const Probe = z.looseObject({
  "name": z.string().describe("name of the load balancer health probe")
    .nullish(),
  "properties": ProbeProperties.describe("load balancer rule properties")
    .nullish(),
});

const LoadBalancerStatusProvisioningStatus = z.looseObject({
  "operationId": z.string().describe(
    "The ID of the operation performed on the load balancer",
  ).nullish(),
  "status": z.string().describe(
    "The status of the operation performed on the loadbalancer [Succeeded, Failed, InProgress]",
  ).nullish(),
});

const LoadBalancerStatus = z.looseObject({
  "errorCode": z.string().describe("LoadBalancer provisioning error code")
    .nullish(),
  "errorMessage": z.string().describe("Descriptive error message").nullish(),
  "provisioningStatus": LoadBalancerStatusProvisioningStatus.describe(
    "virtual network provisioning status",
  ).nullish(),
});

const LoadBalancerProperties = z.looseObject({
  "frontendIPConfigurations": z.array(FrontendIPConfiguration).describe(
    "Frontend IPs for the loadbalancer.",
  ).nullish(),
  "backendAddressPools": z.array(BackendAddressPool).describe(
    "backendAddressPools for the loadbalancer",
  ).nullish(),
  "loadBalancingRules": z.array(LoadBalancerRule).describe(
    "load balancer rules",
  ).nullish(),
  "probes": z.array(Probe).describe("load balancer health probes").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the Load Balancer",
  ).nullish(),
  "status": LoadBalancerStatus.describe("observed state of the load balancer")
    .nullish(),
});

const ExtendedLocation = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("The type of the extended location.").nullish(),
});

const LoadBalancer = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the load balancer").nullish(),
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
  "properties": LoadBalancerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocation.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": LoadBalancerPropertiesCreate.nullish(),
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
    "Name of the load-balancer (path parameter loadBalancerName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": LoadBalancerPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationInput.describe(
    "The extendedLocation of the resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AzureStackHCI/loadBalancers. Registered at `@swamp/azure/azurestackhci/load-balancer`. */
export const model = {
  type: "@swamp/azure/azurestackhci/load-balancer",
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
        "Microsoft.AzureStackHCI/loadBalancers as last read from Azure",
      schema: LoadBalancer,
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
      description: "A load-balancer found by list, named from its ARM ID",
      schema: LoadBalancer,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the load-balancer, or converge it to the definition (PUT is idempotent).",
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
      description: "The operation to get a loadBalancer.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the load-balancer is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a loadBalancer tags.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "The operation to delete a loadBalancer.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List load-balancer resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listAll.",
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
