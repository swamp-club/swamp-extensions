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

// Auto-generated extension model for @swamp/azure/network/interface-endpoint
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Network/interfaceEndpoints.
 *
 * Gets the specified interface endpoint by resource group.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/interfaceEndpoints/{interfaceEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/interfaceEndpoints/{interfaceEndpointName}",
    "lro": false,
    "query": [
      {
        "arg": "$expand",
        "wire": "$expand",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/interfaceEndpoints/{interfaceEndpointName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/interfaceEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Network/interfaceEndpoints",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Network",
    "resourceType": "interfaceEndpoints",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Network/interfaceEndpoints/{interfaceEndpointName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "interfaceEndpointName": "name",
    },
    "knownApiVersions": [
      "2019-02-01",
      "2018-12-01",
      "2018-11-01",
      "2018-10-01",
      "2018-08-01",
    ],
    "fieldVersions": [
      [
        "properties.subnet.properties.natGateway",
        "2019-02-01",
        null,
      ],
      [
        "properties.subnet.properties.natGateway.id",
        "2019-02-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const EndpointServiceInput: z.ZodType = z.object({
  "id": z.string().describe(
    "A unique identifier of the service being referenced by the interface endpoint.",
  ).nullish(),
});

const ApplicationSecurityGroupPropertiesFormatInput: z.ZodType = z.object({});

const ApplicationSecurityGroupInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ApplicationSecurityGroupPropertiesFormatInput.describe(
    "Properties of the application security group.",
  ).nullish(),
});

const SecurityRulePropertiesFormatInput: z.ZodType = z.object({
  "description": z.string().describe(
    "A description for this rule. Restricted to 140 chars.",
  ).nullish(),
  "protocol": z.string().describe(
    "Network protocol this rule applies to. Possible values are 'Tcp', 'Udp', 'Icmp', 'Esp', and '*'. Known values: Tcp, Udp, Icmp, Esp, *.",
  ),
  "sourcePortRange": z.string().describe(
    "The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "destinationPortRange": z.string().describe(
    "The destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "sourceAddressPrefix": z.string().describe(
    "The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from. ",
  ).nullish(),
  "sourceAddressPrefixes": z.array(z.string()).describe(
    "The CIDR or source IP ranges.",
  ).nullish(),
  "sourceApplicationSecurityGroups": z.array(ApplicationSecurityGroupInput)
    .describe("The application security group specified as source.").nullish(),
  "destinationAddressPrefix": z.string().describe(
    "The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used.",
  ).nullish(),
  "destinationAddressPrefixes": z.array(z.string()).describe(
    "The destination address prefixes. CIDR or destination IP ranges.",
  ).nullish(),
  "destinationApplicationSecurityGroups": z.array(ApplicationSecurityGroupInput)
    .describe("The application security group specified as destination.")
    .nullish(),
  "sourcePortRanges": z.array(z.string()).describe("The source port ranges.")
    .nullish(),
  "destinationPortRanges": z.array(z.string()).describe(
    "The destination port ranges.",
  ).nullish(),
  "access": z.string().describe(
    "The network traffic is allowed or denied. Known values: Allow, Deny.",
  ),
  "priority": z.number().int().describe(
    "The priority of the rule. The value can be between 100 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.",
  ).nullish(),
  "direction": z.string().describe(
    "The direction of the rule. The direction specifies if rule will be evaluated on incoming or outgoing traffic. Known values: Inbound, Outbound.",
  ),
  "provisioningState": z.string().describe(
    "The provisioning state of the public IP resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const SecurityRuleInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": SecurityRulePropertiesFormatInput.describe(
    "Properties of the security rule",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const NetworkSecurityGroupPropertiesFormatInput: z.ZodType = z.object({
  "securityRules": z.array(SecurityRuleInput).describe(
    "A collection of security rules of the network security group.",
  ).nullish(),
  "defaultSecurityRules": z.array(SecurityRuleInput).describe(
    "The default security rules of network security group.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the network security group resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the public IP resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const NetworkSecurityGroupInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkSecurityGroupPropertiesFormatInput.describe(
    "Properties of the network security group",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const RoutePropertiesFormatInput: z.ZodType = z.object({
  "addressPrefix": z.string().describe(
    "The destination CIDR to which the route applies.",
  ).nullish(),
  "nextHopType": z.string().describe(
    "The type of Azure hop the packet should be sent to. Known values: VirtualNetworkGateway, VnetLocal, Internet, VirtualAppliance, None.",
  ),
  "nextHopIpAddress": z.string().describe(
    "The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const RouteInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": RoutePropertiesFormatInput.describe("Properties of the route.")
    .nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const RouteTablePropertiesFormatInput: z.ZodType = z.object({
  "routes": z.array(RouteInput).describe(
    "Collection of routes contained within a route table.",
  ).nullish(),
  "disableBgpRoutePropagation": z.boolean().describe(
    "Gets or sets whether to disable the routes learned by BGP on that route table. True means disable.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const RouteTableInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": RouteTablePropertiesFormatInput.describe(
    "Properties of the route table.",
  ).nullish(),
  "etag": z.string().describe(
    "Gets a unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const SubResourceInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
});

const ServiceEndpointPropertiesFormatInput: z.ZodType = z.object({
  "service": z.string().describe("The type of the endpoint service.").nullish(),
  "locations": z.array(z.string()).describe("A list of locations.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const ServiceEndpointPolicyDefinitionPropertiesFormatInput: z.ZodType = z
  .object({
    "description": z.string().describe(
      "A description for this rule. Restricted to 140 chars.",
    ).nullish(),
    "service": z.string().describe("Service endpoint name.").nullish(),
    "serviceResources": z.array(z.string()).describe(
      "A list of service resources.",
    ).nullish(),
  });

const ServiceEndpointPolicyDefinitionInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ServiceEndpointPolicyDefinitionPropertiesFormatInput.describe(
    "Properties of the service endpoint policy definition",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ServiceEndpointPolicyPropertiesFormatInput: z.ZodType = z.object({
  "serviceEndpointPolicyDefinitions": z.array(
    ServiceEndpointPolicyDefinitionInput,
  ).describe(
    "A collection of service endpoint policy definitions of the service endpoint policy.",
  ).nullish(),
});

const ServiceEndpointPolicyInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ServiceEndpointPolicyPropertiesFormatInput.describe(
    "Properties of the service end point policy",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ResourceNavigationLinkFormatInput: z.ZodType = z.object({
  "linkedResourceType": z.string().describe(
    "Resource type of the linked resource.",
  ).nullish(),
  "link": z.string().describe("Link to the external resource").nullish(),
});

const ResourceNavigationLinkInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ResourceNavigationLinkFormatInput.describe(
    "Resource navigation link properties format.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const ServiceAssociationLinkPropertiesFormatInput: z.ZodType = z.object({
  "linkedResourceType": z.string().describe(
    "Resource type of the linked resource.",
  ).nullish(),
  "link": z.string().describe("Link to the external resource.").nullish(),
});

const ServiceAssociationLinkInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ServiceAssociationLinkPropertiesFormatInput.describe(
    "Resource navigation link properties format.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
});

const ServiceDelegationPropertiesFormatInput: z.ZodType = z.object({
  "serviceName": z.string().describe(
    "The name of the service to whom the subnet should be delegated (e.g. Microsoft.Sql/servers)",
  ).nullish(),
  "actions": z.array(z.string()).describe(
    "Describes the actions permitted to the service upon delegation",
  ).nullish(),
});

const DelegationInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ServiceDelegationPropertiesFormatInput.describe(
    "Properties of the subnet.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a subnet. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const SubnetPropertiesFormatInput: z.ZodType = z.object({
  "addressPrefix": z.string().describe("The address prefix for the subnet.")
    .nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of  address prefixes for the subnet.",
  ).nullish(),
  "networkSecurityGroup": NetworkSecurityGroupInput.describe(
    "The reference of the NetworkSecurityGroup resource.",
  ).nullish(),
  "routeTable": RouteTableInput.describe(
    "The reference of the RouteTable resource.",
  ).nullish(),
  "natGateway": SubResourceInput.describe(
    "Nat gateway associated with this subnet.",
  ).nullish(),
  "serviceEndpoints": z.array(ServiceEndpointPropertiesFormatInput).describe(
    "An array of service endpoints.",
  ).nullish(),
  "serviceEndpointPolicies": z.array(ServiceEndpointPolicyInput).describe(
    "An array of service endpoint policies.",
  ).nullish(),
  "resourceNavigationLinks": z.array(ResourceNavigationLinkInput).describe(
    "Gets an array of references to the external resources using subnet.",
  ).nullish(),
  "serviceAssociationLinks": z.array(ServiceAssociationLinkInput).describe(
    "Gets an array of references to services injecting into this subnet.",
  ).nullish(),
  "delegations": z.array(DelegationInput).describe(
    "Gets an array of references to the delegations on the subnet.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const SubnetInput: z.ZodType = z.object({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": SubnetPropertiesFormatInput.describe(
    "Properties of the subnet.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const InterfaceEndpointPropertiesInput: z.ZodType = z.object({
  "fqdn": z.string().describe(
    "A first-party service's FQDN that is mapped to the private IP allocated via this interface endpoint.",
  ).nullish(),
  "endpointService": EndpointServiceInput.describe(
    "A reference to the service being brought into the virtual network.",
  ).nullish(),
  "subnet": SubnetInput.describe(
    "The ID of the subnet from which the private IP will be allocated.",
  ).nullish(),
});

const EndpointServiceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ApplicationSecurityGroupPropertiesFormatCreate: z.ZodType = z.object({});

const ApplicationSecurityGroupCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ApplicationSecurityGroupPropertiesFormatCreate.nullish(),
});

const SecurityRulePropertiesFormatCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "protocol": z.string().nullish(),
  "sourcePortRange": z.string().nullish(),
  "destinationPortRange": z.string().nullish(),
  "sourceAddressPrefix": z.string().nullish(),
  "sourceAddressPrefixes": z.array(z.string()).nullish(),
  "sourceApplicationSecurityGroups": z.array(ApplicationSecurityGroupCreate)
    .nullish(),
  "destinationAddressPrefix": z.string().nullish(),
  "destinationAddressPrefixes": z.array(z.string()).nullish(),
  "destinationApplicationSecurityGroups": z.array(
    ApplicationSecurityGroupCreate,
  ).nullish(),
  "sourcePortRanges": z.array(z.string()).nullish(),
  "destinationPortRanges": z.array(z.string()).nullish(),
  "access": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "direction": z.string().nullish(),
  "provisioningState": z.string().nullish(),
});

const SecurityRuleCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": SecurityRulePropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
  "etag": z.string().nullish(),
});

const NetworkSecurityGroupPropertiesFormatCreate: z.ZodType = z.object({
  "securityRules": z.array(SecurityRuleCreate).nullish(),
  "defaultSecurityRules": z.array(SecurityRuleCreate).nullish(),
  "resourceGuid": z.string().nullish(),
  "provisioningState": z.string().nullish(),
});

const NetworkSecurityGroupCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": NetworkSecurityGroupPropertiesFormatCreate.nullish(),
  "etag": z.string().nullish(),
});

const RoutePropertiesFormatCreate: z.ZodType = z.object({
  "addressPrefix": z.string().nullish(),
  "nextHopType": z.string().nullish(),
  "nextHopIpAddress": z.string().nullish(),
  "provisioningState": z.string().nullish(),
});

const RouteCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": RoutePropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
  "etag": z.string().nullish(),
});

const RouteTablePropertiesFormatCreate: z.ZodType = z.object({
  "routes": z.array(RouteCreate).nullish(),
  "disableBgpRoutePropagation": z.boolean().nullish(),
  "provisioningState": z.string().nullish(),
});

const RouteTableCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": RouteTablePropertiesFormatCreate.nullish(),
  "etag": z.string().nullish(),
});

const SubResourceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const ServiceEndpointPropertiesFormatCreate: z.ZodType = z.object({
  "service": z.string().nullish(),
  "locations": z.array(z.string()).nullish(),
  "provisioningState": z.string().nullish(),
});

const ServiceEndpointPolicyDefinitionPropertiesFormatCreate: z.ZodType = z
  .object({
    "description": z.string().nullish(),
    "service": z.string().nullish(),
    "serviceResources": z.array(z.string()).nullish(),
  });

const ServiceEndpointPolicyDefinitionCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": ServiceEndpointPolicyDefinitionPropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
  "etag": z.string().nullish(),
});

const ServiceEndpointPolicyPropertiesFormatCreate: z.ZodType = z.object({
  "serviceEndpointPolicyDefinitions": z.array(
    ServiceEndpointPolicyDefinitionCreate,
  ).nullish(),
});

const ServiceEndpointPolicyCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ServiceEndpointPolicyPropertiesFormatCreate.nullish(),
  "etag": z.string().nullish(),
});

const ResourceNavigationLinkFormatCreate: z.ZodType = z.object({
  "linkedResourceType": z.string().nullish(),
  "link": z.string().nullish(),
});

const ResourceNavigationLinkCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": ResourceNavigationLinkFormatCreate.nullish(),
  "name": z.string().nullish(),
});

const ServiceAssociationLinkPropertiesFormatCreate: z.ZodType = z.object({
  "linkedResourceType": z.string().nullish(),
  "link": z.string().nullish(),
});

const ServiceAssociationLinkCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": ServiceAssociationLinkPropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
});

const ServiceDelegationPropertiesFormatCreate: z.ZodType = z.object({
  "serviceName": z.string().nullish(),
  "actions": z.array(z.string()).nullish(),
});

const DelegationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": ServiceDelegationPropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
  "etag": z.string().nullish(),
});

const SubnetPropertiesFormatCreate: z.ZodType = z.object({
  "addressPrefix": z.string().nullish(),
  "addressPrefixes": z.array(z.string()).nullish(),
  "networkSecurityGroup": NetworkSecurityGroupCreate.nullish(),
  "routeTable": RouteTableCreate.nullish(),
  "natGateway": SubResourceCreate.nullish(),
  "serviceEndpoints": z.array(ServiceEndpointPropertiesFormatCreate).nullish(),
  "serviceEndpointPolicies": z.array(ServiceEndpointPolicyCreate).nullish(),
  "resourceNavigationLinks": z.array(ResourceNavigationLinkCreate).nullish(),
  "serviceAssociationLinks": z.array(ServiceAssociationLinkCreate).nullish(),
  "delegations": z.array(DelegationCreate).nullish(),
  "provisioningState": z.string().nullish(),
});

const SubnetCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "properties": SubnetPropertiesFormatCreate.nullish(),
  "name": z.string().nullish(),
  "etag": z.string().nullish(),
});

const InterfaceEndpointPropertiesCreate: z.ZodType = z.object({
  "fqdn": z.string().nullish(),
  "endpointService": EndpointServiceCreate.nullish(),
  "subnet": SubnetCreate.nullish(),
});

const EndpointService: z.ZodType = z.looseObject({
  "id": z.string().describe(
    "A unique identifier of the service being referenced by the interface endpoint.",
  ).nullish(),
});

const ApplicationSecurityGroupPropertiesFormat: z.ZodType = z.looseObject({
  "resourceGuid": z.string().describe(
    "The resource GUID property of the application security group resource. It uniquely identifies a resource, even if the user changes its name or migrate the resource across subscriptions or resource groups.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the application security group resource. Possible values are: 'Succeeded', 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const ApplicationSecurityGroup: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ApplicationSecurityGroupPropertiesFormat.describe(
    "Properties of the application security group.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const SecurityRulePropertiesFormat: z.ZodType = z.looseObject({
  "description": z.string().describe(
    "A description for this rule. Restricted to 140 chars.",
  ).nullish(),
  "protocol": z.string().describe(
    "Network protocol this rule applies to. Possible values are 'Tcp', 'Udp', 'Icmp', 'Esp', and '*'.",
  ).nullish(),
  "sourcePortRange": z.string().describe(
    "The source port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "destinationPortRange": z.string().describe(
    "The destination port or range. Integer or range between 0 and 65535. Asterisk '*' can also be used to match all ports.",
  ).nullish(),
  "sourceAddressPrefix": z.string().describe(
    "The CIDR or source IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used. If this is an ingress rule, specifies where network traffic originates from. ",
  ).nullish(),
  "sourceAddressPrefixes": z.array(z.string()).describe(
    "The CIDR or source IP ranges.",
  ).nullish(),
  "sourceApplicationSecurityGroups": z.array(ApplicationSecurityGroup).describe(
    "The application security group specified as source.",
  ).nullish(),
  "destinationAddressPrefix": z.string().describe(
    "The destination address prefix. CIDR or destination IP range. Asterisk '*' can also be used to match all source IPs. Default tags such as 'VirtualNetwork', 'AzureLoadBalancer' and 'Internet' can also be used.",
  ).nullish(),
  "destinationAddressPrefixes": z.array(z.string()).describe(
    "The destination address prefixes. CIDR or destination IP ranges.",
  ).nullish(),
  "destinationApplicationSecurityGroups": z.array(ApplicationSecurityGroup)
    .describe("The application security group specified as destination.")
    .nullish(),
  "sourcePortRanges": z.array(z.string()).describe("The source port ranges.")
    .nullish(),
  "destinationPortRanges": z.array(z.string()).describe(
    "The destination port ranges.",
  ).nullish(),
  "access": z.string().describe("The network traffic is allowed or denied.")
    .nullish(),
  "priority": z.number().int().describe(
    "The priority of the rule. The value can be between 100 and 4096. The priority number must be unique for each rule in the collection. The lower the priority number, the higher the priority of the rule.",
  ).nullish(),
  "direction": z.string().describe(
    "The direction of the rule. The direction specifies if rule will be evaluated on incoming or outgoing traffic.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the public IP resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const SecurityRule: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": SecurityRulePropertiesFormat.describe(
    "Properties of the security rule",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const SubResource: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
});

const NetworkInterfaceTapConfigurationPropertiesFormat: z.ZodType = z
  .looseObject({
    "virtualNetworkTap": z.lazy(() => VirtualNetworkTap).describe(
      "The reference of the Virtual Network Tap resource.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the network interface tap configuration. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
    ).nullish(),
  });

const NetworkInterfaceTapConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": NetworkInterfaceTapConfigurationPropertiesFormat.describe(
    "Properties of the Virtual Network Tap configuration",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Sub Resource type.").nullish(),
});

const PublicIPAddressSku: z.ZodType = z.looseObject({
  "name": z.string().describe("Name of a public IP address SKU.").nullish(),
});

const IPConfigurationPropertiesFormat: z.ZodType = z.looseObject({
  "privateIPAddress": z.string().describe(
    "The private IP address of the IP configuration.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The private IP address allocation method.",
  ).nullish(),
  "subnet": z.lazy(() => Subnet).describe(
    "The reference of the subnet resource.",
  ).nullish(),
  "publicIPAddress": z.lazy(() => PublicIPAddress).describe(
    "The reference of the public IP resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets the provisioning state of the public IP resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const IPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": IPConfigurationPropertiesFormat.describe(
    "Properties of the IP configuration",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const PublicIPAddressDnsSettings: z.ZodType = z.looseObject({
  "domainNameLabel": z.string().describe(
    "Gets or sets the Domain name label.The concatenation of the domain name label and the regionalized DNS zone make up the fully qualified domain name associated with the public IP address. If a domain name label is specified, an A DNS record is created for the public IP in the Microsoft Azure DNS system.",
  ).nullish(),
  "fqdn": z.string().describe(
    "Gets the FQDN, Fully qualified domain name of the A DNS record associated with the public IP. This is the concatenation of the domainNameLabel and the regionalized DNS zone.",
  ).nullish(),
  "reverseFqdn": z.string().describe(
    "Gets or Sets the Reverse FQDN. A user-visible, fully qualified domain name that resolves to this public IP address. If the reverseFqdn is specified, then a PTR DNS record is created pointing from the IP address in the in-addr.arpa domain to the reverse FQDN. ",
  ).nullish(),
});

const DdosSettings: z.ZodType = z.looseObject({
  "ddosCustomPolicy": SubResource.describe(
    "The DDoS custom policy associated with the public IP.",
  ).nullish(),
  "protectionCoverage": z.string().describe(
    "The DDoS protection policy customizability of the public IP. Only standard coverage will have the ability to be customized.",
  ).nullish(),
});

const IpTag: z.ZodType = z.looseObject({
  "ipTagType": z.string().describe(
    "Gets or sets the ipTag type: Example FirstPartyUsage.",
  ).nullish(),
  "tag": z.string().describe(
    "Gets or sets value of the IpTag associated with the public IP. Example SQL, Storage etc",
  ).nullish(),
});

const PublicIPAddressPropertiesFormat: z.ZodType = z.looseObject({
  "publicIPAllocationMethod": z.string().describe(
    "The public IP address allocation method.",
  ).nullish(),
  "publicIPAddressVersion": z.string().describe(
    "The public IP address version.",
  ).nullish(),
  "ipConfiguration": IPConfiguration.describe(
    "The IP configuration associated with the public IP address.",
  ).nullish(),
  "dnsSettings": PublicIPAddressDnsSettings.describe(
    "The FQDN of the DNS record associated with the public IP address.",
  ).nullish(),
  "ddosSettings": DdosSettings.describe(
    "The DDoS protection custom policy associated with the public IP address.",
  ).nullish(),
  "ipTags": z.array(IpTag).describe(
    "The list of tags associated with the public IP address.",
  ).nullish(),
  "ipAddress": z.string().describe(
    "The IP address associated with the public IP address resource.",
  ).nullish(),
  "publicIPPrefix": SubResource.describe(
    "The Public IP Prefix this Public IP Address should be allocated from.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The idle timeout of the public IP address.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the public IP resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the PublicIP resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const PublicIPAddress: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "sku": PublicIPAddressSku.describe("The public IP address SKU.").nullish(),
  "properties": PublicIPAddressPropertiesFormat.describe(
    "Public IP address properties.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the IP allocated for the resource needs to come from.",
  ).nullish(),
});

const FrontendIPConfigurationPropertiesFormat: z.ZodType = z.looseObject({
  "inboundNatRules": z.array(SubResource).describe(
    "Read only. Inbound rules URIs that use this frontend IP.",
  ).nullish(),
  "inboundNatPools": z.array(SubResource).describe(
    "Read only. Inbound pools URIs that use this frontend IP.",
  ).nullish(),
  "outboundRules": z.array(SubResource).describe(
    "Read only. Outbound rules URIs that use this frontend IP.",
  ).nullish(),
  "loadBalancingRules": z.array(SubResource).describe(
    "Gets load balancing rules URIs that use this frontend IP.",
  ).nullish(),
  "privateIPAddress": z.string().describe(
    "The private IP address of the IP configuration.",
  ).nullish(),
  "privateIPAllocationMethod": z.string().describe(
    "The Private IP allocation method.",
  ).nullish(),
  "subnet": z.lazy(() => Subnet).describe(
    "The reference of the subnet resource.",
  ).nullish(),
  "publicIPAddress": PublicIPAddress.describe(
    "The reference of the Public IP resource.",
  ).nullish(),
  "publicIPPrefix": SubResource.describe(
    "The reference of the Public IP Prefix resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets the provisioning state of the public IP resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const FrontendIPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": FrontendIPConfigurationPropertiesFormat.describe(
    "Properties of the load balancer probe.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "zones": z.array(z.string()).describe(
    "A list of availability zones denoting the IP allocated for the resource needs to come from.",
  ).nullish(),
});

const VirtualNetworkTapPropertiesFormat: z.ZodType = z.looseObject({
  "networkInterfaceTapConfigurations": z.array(NetworkInterfaceTapConfiguration)
    .describe(
      "Specifies the list of resource IDs for the network interface IP configuration that needs to be tapped.",
    ).nullish(),
  "resourceGuid": z.string().describe(
    "The resourceGuid property of the virtual network tap.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the virtual network tap. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
  "destinationNetworkInterfaceIPConfiguration": z.lazy(() =>
    NetworkInterfaceIPConfiguration
  ).describe(
    "The reference to the private IP Address of the collector nic that will receive the tap",
  ).nullish(),
  "destinationLoadBalancerFrontEndIPConfiguration": FrontendIPConfiguration
    .describe(
      "The reference to the private IP address on the internal Load Balancer that will receive the tap",
    ).nullish(),
  "destinationPort": z.number().int().describe(
    "The VXLAN destination port that will receive the tapped traffic.",
  ).nullish(),
});

const VirtualNetworkTap: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": VirtualNetworkTapPropertiesFormat.describe(
    "Virtual Network Tap Properties.",
  ).nullish(),
  "etag": z.string().describe(
    "Gets a unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ApplicationGatewayBackendAddress: z.ZodType = z.looseObject({
  "fqdn": z.string().describe("Fully qualified domain name (FQDN).").nullish(),
  "ipAddress": z.string().describe("IP address").nullish(),
});

const ApplicationGatewayBackendAddressPoolPropertiesFormat: z.ZodType = z
  .looseObject({
    "backendIPConfigurations": z.array(
      z.lazy(() => NetworkInterfaceIPConfiguration),
    ).describe("Collection of references to IPs defined in network interfaces.")
      .nullish(),
    "backendAddresses": z.array(ApplicationGatewayBackendAddress).describe(
      "Backend addresses",
    ).nullish(),
    "provisioningState": z.string().describe(
      "Provisioning state of the backend address pool resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
    ).nullish(),
  });

const ApplicationGatewayBackendAddressPool: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ApplicationGatewayBackendAddressPoolPropertiesFormat.describe(
    "Properties of the application gateway backend address pool.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the backend address pool that is unique within an Application Gateway.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
  "type": z.string().describe("Type of the resource.").nullish(),
});

const BackendAddressPoolPropertiesFormat: z.ZodType = z.looseObject({
  "backendIPConfigurations": z.array(
    z.lazy(() => NetworkInterfaceIPConfiguration),
  ).describe(
    "Gets collection of references to IP addresses defined in network interfaces.",
  ).nullish(),
  "loadBalancingRules": z.array(SubResource).describe(
    "Gets load balancing rules that use this backend address pool.",
  ).nullish(),
  "outboundRule": SubResource.describe(
    "Gets outbound rules that use this backend address pool.",
  ).nullish(),
  "outboundRules": z.array(SubResource).describe(
    "Gets outbound rules that use this backend address pool.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Get provisioning state of the public IP resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const BackendAddressPool: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": BackendAddressPoolPropertiesFormat.describe(
    "Properties of load balancer backend address pool.",
  ).nullish(),
  "name": z.string().describe(
    "Gets name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const InboundNatRulePropertiesFormat: z.ZodType = z.looseObject({
  "frontendIPConfiguration": SubResource.describe(
    "A reference to frontend IP addresses.",
  ).nullish(),
  "backendIPConfiguration": z.lazy(() => NetworkInterfaceIPConfiguration)
    .describe(
      "A reference to a private IP address defined on a network interface of a VM. Traffic sent to the frontend port of each of the frontend IP configurations is forwarded to the backend IP.",
    ).nullish(),
  "protocol": z.string().describe(
    "The reference to the transport protocol used by the load balancing rule.",
  ).nullish(),
  "frontendPort": z.number().int().describe(
    "The port for the external endpoint. Port numbers for each rule must be unique within the Load Balancer. Acceptable values range from 1 to 65534.",
  ).nullish(),
  "backendPort": z.number().int().describe(
    "The port used for the internal endpoint. Acceptable values range from 1 to 65535.",
  ).nullish(),
  "idleTimeoutInMinutes": z.number().int().describe(
    "The timeout for the TCP idle connection. The value can be set between 4 and 30 minutes. The default value is 4 minutes. This element is only used when the protocol is set to TCP.",
  ).nullish(),
  "enableFloatingIP": z.boolean().describe(
    "Configures a virtual machine's endpoint for the floating IP capability required to configure a SQL AlwaysOn Availability Group. This setting is required when using the SQL AlwaysOn Availability Groups in SQL server. This setting can't be changed after you create the endpoint.",
  ).nullish(),
  "enableTcpReset": z.boolean().describe(
    "Receive bidirectional TCP Reset on TCP flow idle timeout or unexpected connection termination. This element is only used when the protocol is set to TCP.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "Gets the provisioning state of the public IP resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const InboundNatRule: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": InboundNatRulePropertiesFormat.describe(
    "Properties of load balancer inbound nat rule.",
  ).nullish(),
  "name": z.string().describe(
    "Gets name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const NetworkInterfaceIPConfigurationPropertiesFormat: z.ZodType = z
  .looseObject({
    "virtualNetworkTaps": z.array(VirtualNetworkTap).describe(
      "The reference to Virtual Network Taps.",
    ).nullish(),
    "applicationGatewayBackendAddressPools": z.array(
      ApplicationGatewayBackendAddressPool,
    ).describe(
      "The reference of ApplicationGatewayBackendAddressPool resource.",
    ).nullish(),
    "loadBalancerBackendAddressPools": z.array(BackendAddressPool).describe(
      "The reference of LoadBalancerBackendAddressPool resource.",
    ).nullish(),
    "loadBalancerInboundNatRules": z.array(InboundNatRule).describe(
      "A list of references of LoadBalancerInboundNatRules.",
    ).nullish(),
    "privateIPAddress": z.string().describe(
      "Private IP address of the IP configuration.",
    ).nullish(),
    "privateIPAllocationMethod": z.string().describe(
      "The private IP address allocation method.",
    ).nullish(),
    "privateIPAddressVersion": z.string().describe(
      "Available from Api-Version 2016-03-30 onwards, it represents whether the specific ipconfiguration is IPv4 or IPv6. Default is taken as IPv4.",
    ).nullish(),
    "subnet": z.lazy(() => Subnet).describe(
      "Subnet bound to the IP configuration.",
    ).nullish(),
    "primary": z.boolean().describe(
      "Gets whether this is a primary customer address on the network interface.",
    ).nullish(),
    "publicIPAddress": PublicIPAddress.describe(
      "Public IP address bound to the IP configuration.",
    ).nullish(),
    "applicationSecurityGroups": z.array(ApplicationSecurityGroup).describe(
      "Application security groups in which the IP configuration is included.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the network interface IP configuration. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
    ).nullish(),
  });

const NetworkInterfaceIPConfiguration: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": NetworkInterfaceIPConfigurationPropertiesFormat.describe(
    "Network interface IP configuration properties.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const NetworkInterfaceDnsSettings: z.ZodType = z.looseObject({
  "dnsServers": z.array(z.string()).describe(
    "List of DNS servers IP addresses. Use 'AzureProvidedDNS' to switch to azure provided DNS resolution. 'AzureProvidedDNS' value cannot be combined with other IPs, it must be the only value in dnsServers collection.",
  ).nullish(),
  "appliedDnsServers": z.array(z.string()).describe(
    "If the VM that uses this NIC is part of an Availability Set, then this list will have the union of all DNS servers from all NICs that are part of the Availability Set. This property is what is configured on each of those VMs.",
  ).nullish(),
  "internalDnsNameLabel": z.string().describe(
    "Relative DNS name for this NIC used for internal communications between VMs in the same virtual network.",
  ).nullish(),
  "internalFqdn": z.string().describe(
    "Fully qualified DNS name supporting internal communications between VMs in the same virtual network.",
  ).nullish(),
  "internalDomainNameSuffix": z.string().describe(
    "Even if internalDnsNameLabel is not specified, a DNS entry is created for the primary NIC of the VM. This DNS name can be constructed by concatenating the VM name with the value of internalDomainNameSuffix.",
  ).nullish(),
});

const NetworkInterfacePropertiesFormat: z.ZodType = z.looseObject({
  "virtualMachine": SubResource.describe("The reference of a virtual machine.")
    .nullish(),
  "networkSecurityGroup": z.lazy(() => NetworkSecurityGroup).describe(
    "The reference of the NetworkSecurityGroup resource.",
  ).nullish(),
  "interfaceEndpoint": z.lazy(() => InterfaceEndpoint).describe(
    "A reference to the interface endpoint to which the network interface is linked.",
  ).nullish(),
  "ipConfigurations": z.array(NetworkInterfaceIPConfiguration).describe(
    "A list of IPConfigurations of the network interface.",
  ).nullish(),
  "tapConfigurations": z.array(NetworkInterfaceTapConfiguration).describe(
    "A list of TapConfigurations of the network interface.",
  ).nullish(),
  "dnsSettings": NetworkInterfaceDnsSettings.describe(
    "The DNS settings in network interface.",
  ).nullish(),
  "macAddress": z.string().describe("The MAC address of the network interface.")
    .nullish(),
  "primary": z.boolean().describe(
    "Gets whether this is a primary network interface on a virtual machine.",
  ).nullish(),
  "enableAcceleratedNetworking": z.boolean().describe(
    "If the network interface is accelerated networking enabled.",
  ).nullish(),
  "enableIPForwarding": z.boolean().describe(
    "Indicates whether IP forwarding is enabled on this network interface.",
  ).nullish(),
  "hostedWorkloads": z.array(z.string()).describe(
    "A list of references to linked BareMetal resources",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the network interface resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the public IP resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const NetworkInterface: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkInterfacePropertiesFormat.describe(
    "Properties of the network interface.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const NetworkSecurityGroupPropertiesFormat: z.ZodType = z.looseObject({
  "securityRules": z.array(SecurityRule).describe(
    "A collection of security rules of the network security group.",
  ).nullish(),
  "defaultSecurityRules": z.array(SecurityRule).describe(
    "The default security rules of network security group.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterface).describe(
    "A collection of references to network interfaces.",
  ).nullish(),
  "subnets": z.array(z.lazy(() => Subnet)).describe(
    "A collection of references to subnets.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the network security group resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the public IP resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const NetworkSecurityGroup: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": NetworkSecurityGroupPropertiesFormat.describe(
    "Properties of the network security group",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const RoutePropertiesFormat: z.ZodType = z.looseObject({
  "addressPrefix": z.string().describe(
    "The destination CIDR to which the route applies.",
  ).nullish(),
  "nextHopType": z.string().describe(
    "The type of Azure hop the packet should be sent to.",
  ).nullish(),
  "nextHopIpAddress": z.string().describe(
    "The IP address packets should be forwarded to. Next hop values are only allowed in routes where the next hop type is VirtualAppliance.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const Route: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": RoutePropertiesFormat.describe("Properties of the route.")
    .nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const RouteTablePropertiesFormat: z.ZodType = z.looseObject({
  "routes": z.array(Route).describe(
    "Collection of routes contained within a route table.",
  ).nullish(),
  "subnets": z.array(z.lazy(() => Subnet)).describe(
    "A collection of references to subnets.",
  ).nullish(),
  "disableBgpRoutePropagation": z.boolean().describe(
    "Gets or sets whether to disable the routes learned by BGP on that route table. True means disable.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const RouteTable: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": RouteTablePropertiesFormat.describe(
    "Properties of the route table.",
  ).nullish(),
  "etag": z.string().describe(
    "Gets a unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ServiceEndpointPropertiesFormat: z.ZodType = z.looseObject({
  "service": z.string().describe("The type of the endpoint service.").nullish(),
  "locations": z.array(z.string()).describe("A list of locations.").nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const ServiceEndpointPolicyDefinitionPropertiesFormat: z.ZodType = z
  .looseObject({
    "description": z.string().describe(
      "A description for this rule. Restricted to 140 chars.",
    ).nullish(),
    "service": z.string().describe("Service endpoint name.").nullish(),
    "serviceResources": z.array(z.string()).describe(
      "A list of service resources.",
    ).nullish(),
    "provisioningState": z.string().describe(
      "The provisioning state of the service end point policy definition. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
    ).nullish(),
  });

const ServiceEndpointPolicyDefinition: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ServiceEndpointPolicyDefinitionPropertiesFormat.describe(
    "Properties of the service endpoint policy definition",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ServiceEndpointPolicyPropertiesFormat: z.ZodType = z.looseObject({
  "serviceEndpointPolicyDefinitions": z.array(ServiceEndpointPolicyDefinition)
    .describe(
      "A collection of service endpoint policy definitions of the service endpoint policy.",
    ).nullish(),
  "subnets": z.array(z.lazy(() => Subnet)).describe(
    "A collection of references to subnets.",
  ).nullish(),
  "resourceGuid": z.string().describe(
    "The resource GUID property of the service endpoint policy resource.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the service endpoint policy. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const ServiceEndpointPolicy: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": ServiceEndpointPolicyPropertiesFormat.describe(
    "Properties of the service end point policy",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const IPConfigurationProfilePropertiesFormat: z.ZodType = z.looseObject({
  "subnet": z.lazy(() => Subnet).describe(
    "The reference of the subnet resource to create a container network interface ip configuration.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const IPConfigurationProfile: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": IPConfigurationProfilePropertiesFormat.describe(
    "Properties of the IP configuration profile.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource. This name can be used to access the resource.",
  ).nullish(),
  "type": z.string().describe("Sub Resource type.").nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ResourceNavigationLinkFormat: z.ZodType = z.looseObject({
  "linkedResourceType": z.string().describe(
    "Resource type of the linked resource.",
  ).nullish(),
  "link": z.string().describe("Link to the external resource").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the ResourceNavigationLink resource.",
  ).nullish(),
});

const ResourceNavigationLink: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ResourceNavigationLinkFormat.describe(
    "Resource navigation link properties format.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ServiceAssociationLinkPropertiesFormat: z.ZodType = z.looseObject({
  "linkedResourceType": z.string().describe(
    "Resource type of the linked resource.",
  ).nullish(),
  "link": z.string().describe("Link to the external resource.").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the ServiceAssociationLink resource.",
  ).nullish(),
});

const ServiceAssociationLink: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ServiceAssociationLinkPropertiesFormat.describe(
    "Resource navigation link properties format.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const ServiceDelegationPropertiesFormat: z.ZodType = z.looseObject({
  "serviceName": z.string().describe(
    "The name of the service to whom the subnet should be delegated (e.g. Microsoft.Sql/servers)",
  ).nullish(),
  "actions": z.array(z.string()).describe(
    "Describes the actions permitted to the service upon delegation",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const Delegation: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": ServiceDelegationPropertiesFormat.describe(
    "Properties of the subnet.",
  ).nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a subnet. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const SubnetPropertiesFormat: z.ZodType = z.looseObject({
  "addressPrefix": z.string().describe("The address prefix for the subnet.")
    .nullish(),
  "addressPrefixes": z.array(z.string()).describe(
    "List of  address prefixes for the subnet.",
  ).nullish(),
  "networkSecurityGroup": NetworkSecurityGroup.describe(
    "The reference of the NetworkSecurityGroup resource.",
  ).nullish(),
  "routeTable": RouteTable.describe("The reference of the RouteTable resource.")
    .nullish(),
  "natGateway": SubResource.describe("Nat gateway associated with this subnet.")
    .nullish(),
  "serviceEndpoints": z.array(ServiceEndpointPropertiesFormat).describe(
    "An array of service endpoints.",
  ).nullish(),
  "serviceEndpointPolicies": z.array(ServiceEndpointPolicy).describe(
    "An array of service endpoint policies.",
  ).nullish(),
  "interfaceEndpoints": z.array(z.lazy(() => InterfaceEndpoint)).describe(
    "An array of references to interface endpoints ",
  ).nullish(),
  "ipConfigurations": z.array(IPConfiguration).describe(
    "Gets an array of references to the network interface IP configurations using subnet.",
  ).nullish(),
  "ipConfigurationProfiles": z.array(IPConfigurationProfile).describe(
    "Array of IP configuration profiles which reference this subnet.",
  ).nullish(),
  "resourceNavigationLinks": z.array(ResourceNavigationLink).describe(
    "Gets an array of references to the external resources using subnet.",
  ).nullish(),
  "serviceAssociationLinks": z.array(ServiceAssociationLink).describe(
    "Gets an array of references to services injecting into this subnet.",
  ).nullish(),
  "delegations": z.array(Delegation).describe(
    "Gets an array of references to the delegations on the subnet.",
  ).nullish(),
  "purpose": z.string().describe(
    "A read-only string identifying the intention of use for this subnet based on delegations and other user-defined properties.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the resource.",
  ).nullish(),
});

const Subnet: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "properties": SubnetPropertiesFormat.describe("Properties of the subnet.")
    .nullish(),
  "name": z.string().describe(
    "The name of the resource that is unique within a resource group. This name can be used to access the resource.",
  ).nullish(),
  "etag": z.string().describe(
    "A unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const InterfaceEndpointProperties: z.ZodType = z.looseObject({
  "fqdn": z.string().describe(
    "A first-party service's FQDN that is mapped to the private IP allocated via this interface endpoint.",
  ).nullish(),
  "endpointService": EndpointService.describe(
    "A reference to the service being brought into the virtual network.",
  ).nullish(),
  "subnet": Subnet.describe(
    "The ID of the subnet from which the private IP will be allocated.",
  ).nullish(),
  "networkInterfaces": z.array(NetworkInterface).describe(
    "Gets an array of references to the network interfaces created for this interface endpoint.",
  ).nullish(),
  "owner": z.string().describe(
    "A read-only property that identifies who created this interface endpoint.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the interface endpoint. Possible values are: 'Updating', 'Deleting', and 'Failed'.",
  ).nullish(),
});

const InterfaceEndpoint: z.ZodType = z.looseObject({
  "id": z.string().describe("Resource ID.").nullish(),
  "name": z.string().describe("Resource name.").nullish(),
  "type": z.string().describe("Resource type.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": InterfaceEndpointProperties.describe(
    "Properties of the interface endpoint.",
  ).nullish(),
  "etag": z.string().describe(
    "Gets a unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "id": z.string().nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": InterfaceEndpointPropertiesCreate.nullish(),
  "etag": z.string().nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
    "Name of the interface-endpoint (path parameter interfaceEndpointName).",
  ).optional(),
  "id": z.string().describe("Resource ID.").nullish(),
  "location": z.string().describe("Resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "properties": InterfaceEndpointPropertiesInput.describe(
    "Properties of the interface endpoint.",
  ).nullish(),
  "etag": z.string().describe(
    "Gets a unique read-only string that changes whenever the resource is updated.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Network/interfaceEndpoints. Registered at `@swamp/azure/network/interface-endpoint`. */
export const model = {
  type: "@swamp/azure/network/interface-endpoint",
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
        "Microsoft.Network/interfaceEndpoints as last read from Azure",
      schema: InterfaceEndpoint,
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
      description: "A interface-endpoint found by list, named from its ARM ID",
      schema: InterfaceEndpoint,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the interface-endpoint, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the specified interface endpoint by resource group.",
      arguments: z.object({
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the interface-endpoint is gone.",
      arguments: z.object({
        "$expand": z.string().describe("Expands referenced resources.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes the specified interface endpoint.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List interface-endpoint resources; each is stored as an item named from its ARM ID. Operations: list, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["list", "listBySubscription"]).default("list")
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
