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

// Auto-generated extension model for @swamp/azure/awsconnector/ec2-network-interface
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/ec2NetworkInterfaces.
 *
 * Get a Ec2NetworkInterface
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2NetworkInterfaces/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2NetworkInterfaces/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2NetworkInterfaces/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2NetworkInterfaces/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2NetworkInterfaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/ec2NetworkInterfaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AwsConnector",
    "resourceType": "ec2NetworkInterfaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2NetworkInterfaces/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ConnectionTrackingSpecificationInput = z.object({
  "tcpEstablishedTimeout": z.number().int().describe(
    "Property tcpEstablishedTimeout",
  ).nullish(),
  "udpStreamTimeout": z.number().int().describe("Property udpStreamTimeout")
    .nullish(),
  "udpTimeout": z.number().int().describe("Property udpTimeout").nullish(),
});

const Ipv4PrefixSpecificationInput = z.object({
  "ipv4Prefix": z.string().describe("Property ipv4Prefix").nullish(),
});

const InstanceIpv6AddressInput = z.object({
  "ipv6Address": z.string().describe("Property ipv6Address").nullish(),
});

const Ipv6PrefixSpecificationInput = z.object({
  "ipv6Prefix": z.string().describe("Property ipv6Prefix").nullish(),
});

const PrivateIpAddressSpecificationInput = z.object({
  "primary": z.boolean().describe("Property primary").nullish(),
  "privateIpAddress": z.string().describe("Property privateIpAddress")
    .nullish(),
});

const TagInput = z.object({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const AwsEc2NetworkInterfacePropertiesInput = z.object({
  "connectionTrackingSpecification": ConnectionTrackingSpecificationInput
    .describe("Property connectionTrackingSpecification").nullish(),
  "description": z.string().describe("A description for the network interface.")
    .nullish(),
  "enablePrimaryIpv6": z.boolean().describe(
    "If you have instances or ENIs that rely on the IPv6 address not changing, to avoid disrupting traffic to instances or ENIs, you can enable a primary IPv6 address. Enable this option to automatically assign an IPv6 associated with the ENI attached to your instance to be the primary IPv6 address. When you enable an IPv6 address to be a primary IPv6, you cannot disable it. Traffic will be routed to the primary IPv6 address until the instance is terminated or the ENI is detached. If you have multiple IPv6 addresses associated with an ENI and you enable a primary IPv6 address, the first IPv6 address associated with the ENI becomes the primary IPv6 address.",
  ).nullish(),
  "groupSet": z.array(z.string()).describe(
    "A list of security group IDs associated with this network interface.",
  ).nullish(),
  "id": z.string().describe("Network interface id.").nullish(),
  "interfaceType": z.string().describe(
    "Indicates the type of network interface.",
  ).nullish(),
  "ipv4PrefixCount": z.number().int().describe(
    "The number of IPv4 prefixes to assign to a network interface. When you specify a number of IPv4 prefixes, Amazon EC2 selects these prefixes from your existing subnet CIDR reservations, if available, or from free spaces in the subnet. By default, these will be /28 prefixes. You can't specify a count of IPv4 prefixes if you've specified one of the following: specific IPv4 prefixes, specific private IPv4 addresses, or a count of private IPv4 addresses.",
  ).nullish(),
  "ipv4Prefixes": z.array(Ipv4PrefixSpecificationInput).describe(
    "Assigns a list of IPv4 prefixes to the network interface. If you want EC2 to automatically assign IPv4 prefixes, use the Ipv4PrefixCount property and do not specify this property. Presently, only /28 prefixes are supported. You can't specify IPv4 prefixes if you've specified one of the following: a count of IPv4 prefixes, specific private IPv4 addresses, or a count of private IPv4 addresses.",
  ).nullish(),
  "ipv6AddressCount": z.number().int().describe(
    "The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects the IPv6 addresses from the subnet range. To specify specific IPv6 addresses, use the Ipv6Addresses property and don't specify this property.",
  ).nullish(),
  "ipv6Addresses": z.array(InstanceIpv6AddressInput).describe(
    "One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet to associate with the network interface. If you're specifying a number of IPv6 addresses, use the Ipv6AddressCount property and don't specify this property.",
  ).nullish(),
  "ipv6PrefixCount": z.number().int().describe(
    "The number of IPv6 prefixes to assign to a network interface. When you specify a number of IPv6 prefixes, Amazon EC2 selects these prefixes from your existing subnet CIDR reservations, if available, or from free spaces in the subnet. By default, these will be /80 prefixes. You can't specify a count of IPv6 prefixes if you've specified one of the following: specific IPv6 prefixes, specific IPv6 addresses, or a count of IPv6 addresses.",
  ).nullish(),
  "ipv6Prefixes": z.array(Ipv6PrefixSpecificationInput).describe(
    "Assigns a list of IPv6 prefixes to the network interface. If you want EC2 to automatically assign IPv6 prefixes, use the Ipv6PrefixCount property and do not specify this property. Presently, only /80 prefixes are supported. You can't specify IPv6 prefixes if you've specified one of the following: a count of IPv6 prefixes, specific IPv6 addresses, or a count of IPv6 addresses.",
  ).nullish(),
  "primaryIpv6Address": z.string().describe("The primary IPv6 address")
    .nullish(),
  "primaryPrivateIpAddress": z.string().describe(
    "Returns the primary private IP address of the network interface.",
  ).nullish(),
  "privateIpAddress": z.string().describe(
    "Assigns a single private IP address to the network interface, which is used as the primary private IP address. If you want to specify multiple private IP address, use the PrivateIpAddresses property.",
  ).nullish(),
  "privateIpAddresses": z.array(PrivateIpAddressSpecificationInput).describe(
    "Assigns a list of private IP addresses to the network interface. You can specify a primary private IP address by setting the value of the Primary property to true in the PrivateIpAddressSpecification property. If you want EC2 to automatically assign private IP addresses, use the SecondaryPrivateIpAddressCount property and do not specify this property.",
  ).nullish(),
  "secondaryPrivateIpAddressCount": z.number().int().describe(
    "The number of secondary private IPv4 addresses to assign to a network interface. When you specify a number of secondary IPv4 addresses, Amazon EC2 selects these IP addresses within the subnet's IPv4 CIDR range. You can't specify this option and specify more than one private IP address using privateIpAddresses",
  ).nullish(),
  "secondaryPrivateIpAddresses": z.array(z.string()).describe(
    "Returns the secondary private IP addresses of the network interface.",
  ).nullish(),
  "sourceDestCheck": z.boolean().describe(
    "Indicates whether traffic to or from the instance is validated.",
  ).nullish(),
  "subnetId": z.string().describe(
    "The ID of the subnet to associate with the network interface.",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "An arbitrary set of tags (key-value pairs) for this network interface.",
  ).nullish(),
  "vpcId": z.string().describe("The ID of the VPC").nullish(),
});

const Ec2NetworkInterfacePropertiesInput = z.object({
  "awsProperties": AwsEc2NetworkInterfacePropertiesInput.describe(
    "AWS Properties",
  ).nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
});

const ConnectionTrackingSpecificationCreate: z.ZodType = z.object({
  "tcpEstablishedTimeout": z.number().int().nullish(),
  "udpStreamTimeout": z.number().int().nullish(),
  "udpTimeout": z.number().int().nullish(),
});

const Ipv4PrefixSpecificationCreate: z.ZodType = z.object({
  "ipv4Prefix": z.string().nullish(),
});

const InstanceIpv6AddressCreate: z.ZodType = z.object({
  "ipv6Address": z.string().nullish(),
});

const Ipv6PrefixSpecificationCreate: z.ZodType = z.object({
  "ipv6Prefix": z.string().nullish(),
});

const PrivateIpAddressSpecificationCreate: z.ZodType = z.object({
  "primary": z.boolean().nullish(),
  "privateIpAddress": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsEc2NetworkInterfacePropertiesCreate: z.ZodType = z.object({
  "connectionTrackingSpecification": ConnectionTrackingSpecificationCreate
    .nullish(),
  "description": z.string().nullish(),
  "enablePrimaryIpv6": z.boolean().nullish(),
  "groupSet": z.array(z.string()).nullish(),
  "id": z.string().nullish(),
  "interfaceType": z.string().nullish(),
  "ipv4PrefixCount": z.number().int().nullish(),
  "ipv4Prefixes": z.array(Ipv4PrefixSpecificationCreate).nullish(),
  "ipv6AddressCount": z.number().int().nullish(),
  "ipv6Addresses": z.array(InstanceIpv6AddressCreate).nullish(),
  "ipv6PrefixCount": z.number().int().nullish(),
  "ipv6Prefixes": z.array(Ipv6PrefixSpecificationCreate).nullish(),
  "primaryIpv6Address": z.string().nullish(),
  "primaryPrivateIpAddress": z.string().nullish(),
  "privateIpAddress": z.string().nullish(),
  "privateIpAddresses": z.array(PrivateIpAddressSpecificationCreate).nullish(),
  "secondaryPrivateIpAddressCount": z.number().int().nullish(),
  "secondaryPrivateIpAddresses": z.array(z.string()).nullish(),
  "sourceDestCheck": z.boolean().nullish(),
  "subnetId": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "vpcId": z.string().nullish(),
});

const Ec2NetworkInterfacePropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsEc2NetworkInterfacePropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "awsAccountId": z.string().nullish(),
  "arn": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "awsSourceSchema": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const ConnectionTrackingSpecification = z.looseObject({
  "tcpEstablishedTimeout": z.number().int().describe(
    "Property tcpEstablishedTimeout",
  ).nullish(),
  "udpStreamTimeout": z.number().int().describe("Property udpStreamTimeout")
    .nullish(),
  "udpTimeout": z.number().int().describe("Property udpTimeout").nullish(),
});

const Ipv4PrefixSpecification = z.looseObject({
  "ipv4Prefix": z.string().describe("Property ipv4Prefix").nullish(),
});

const InstanceIpv6Address = z.looseObject({
  "ipv6Address": z.string().describe("Property ipv6Address").nullish(),
});

const Ipv6PrefixSpecification = z.looseObject({
  "ipv6Prefix": z.string().describe("Property ipv6Prefix").nullish(),
});

const PrivateIpAddressSpecification = z.looseObject({
  "primary": z.boolean().describe("Property primary").nullish(),
  "privateIpAddress": z.string().describe("Property privateIpAddress")
    .nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const AwsEc2NetworkInterfaceProperties = z.looseObject({
  "connectionTrackingSpecification": ConnectionTrackingSpecification.describe(
    "Property connectionTrackingSpecification",
  ).nullish(),
  "description": z.string().describe("A description for the network interface.")
    .nullish(),
  "enablePrimaryIpv6": z.boolean().describe(
    "If you have instances or ENIs that rely on the IPv6 address not changing, to avoid disrupting traffic to instances or ENIs, you can enable a primary IPv6 address. Enable this option to automatically assign an IPv6 associated with the ENI attached to your instance to be the primary IPv6 address. When you enable an IPv6 address to be a primary IPv6, you cannot disable it. Traffic will be routed to the primary IPv6 address until the instance is terminated or the ENI is detached. If you have multiple IPv6 addresses associated with an ENI and you enable a primary IPv6 address, the first IPv6 address associated with the ENI becomes the primary IPv6 address.",
  ).nullish(),
  "groupSet": z.array(z.string()).describe(
    "A list of security group IDs associated with this network interface.",
  ).nullish(),
  "id": z.string().describe("Network interface id.").nullish(),
  "interfaceType": z.string().describe(
    "Indicates the type of network interface.",
  ).nullish(),
  "ipv4PrefixCount": z.number().int().describe(
    "The number of IPv4 prefixes to assign to a network interface. When you specify a number of IPv4 prefixes, Amazon EC2 selects these prefixes from your existing subnet CIDR reservations, if available, or from free spaces in the subnet. By default, these will be /28 prefixes. You can't specify a count of IPv4 prefixes if you've specified one of the following: specific IPv4 prefixes, specific private IPv4 addresses, or a count of private IPv4 addresses.",
  ).nullish(),
  "ipv4Prefixes": z.array(Ipv4PrefixSpecification).describe(
    "Assigns a list of IPv4 prefixes to the network interface. If you want EC2 to automatically assign IPv4 prefixes, use the Ipv4PrefixCount property and do not specify this property. Presently, only /28 prefixes are supported. You can't specify IPv4 prefixes if you've specified one of the following: a count of IPv4 prefixes, specific private IPv4 addresses, or a count of private IPv4 addresses.",
  ).nullish(),
  "ipv6AddressCount": z.number().int().describe(
    "The number of IPv6 addresses to assign to a network interface. Amazon EC2 automatically selects the IPv6 addresses from the subnet range. To specify specific IPv6 addresses, use the Ipv6Addresses property and don't specify this property.",
  ).nullish(),
  "ipv6Addresses": z.array(InstanceIpv6Address).describe(
    "One or more specific IPv6 addresses from the IPv6 CIDR block range of your subnet to associate with the network interface. If you're specifying a number of IPv6 addresses, use the Ipv6AddressCount property and don't specify this property.",
  ).nullish(),
  "ipv6PrefixCount": z.number().int().describe(
    "The number of IPv6 prefixes to assign to a network interface. When you specify a number of IPv6 prefixes, Amazon EC2 selects these prefixes from your existing subnet CIDR reservations, if available, or from free spaces in the subnet. By default, these will be /80 prefixes. You can't specify a count of IPv6 prefixes if you've specified one of the following: specific IPv6 prefixes, specific IPv6 addresses, or a count of IPv6 addresses.",
  ).nullish(),
  "ipv6Prefixes": z.array(Ipv6PrefixSpecification).describe(
    "Assigns a list of IPv6 prefixes to the network interface. If you want EC2 to automatically assign IPv6 prefixes, use the Ipv6PrefixCount property and do not specify this property. Presently, only /80 prefixes are supported. You can't specify IPv6 prefixes if you've specified one of the following: a count of IPv6 prefixes, specific IPv6 addresses, or a count of IPv6 addresses.",
  ).nullish(),
  "primaryIpv6Address": z.string().describe("The primary IPv6 address")
    .nullish(),
  "primaryPrivateIpAddress": z.string().describe(
    "Returns the primary private IP address of the network interface.",
  ).nullish(),
  "privateIpAddress": z.string().describe(
    "Assigns a single private IP address to the network interface, which is used as the primary private IP address. If you want to specify multiple private IP address, use the PrivateIpAddresses property.",
  ).nullish(),
  "privateIpAddresses": z.array(PrivateIpAddressSpecification).describe(
    "Assigns a list of private IP addresses to the network interface. You can specify a primary private IP address by setting the value of the Primary property to true in the PrivateIpAddressSpecification property. If you want EC2 to automatically assign private IP addresses, use the SecondaryPrivateIpAddressCount property and do not specify this property.",
  ).nullish(),
  "secondaryPrivateIpAddressCount": z.number().int().describe(
    "The number of secondary private IPv4 addresses to assign to a network interface. When you specify a number of secondary IPv4 addresses, Amazon EC2 selects these IP addresses within the subnet's IPv4 CIDR range. You can't specify this option and specify more than one private IP address using privateIpAddresses",
  ).nullish(),
  "secondaryPrivateIpAddresses": z.array(z.string()).describe(
    "Returns the secondary private IP addresses of the network interface.",
  ).nullish(),
  "sourceDestCheck": z.boolean().describe(
    "Indicates whether traffic to or from the instance is validated.",
  ).nullish(),
  "subnetId": z.string().describe(
    "The ID of the subnet to associate with the network interface.",
  ).nullish(),
  "tags": z.array(Tag).describe(
    "An arbitrary set of tags (key-value pairs) for this network interface.",
  ).nullish(),
  "vpcId": z.string().describe("The ID of the VPC").nullish(),
});

const Ec2NetworkInterfaceProperties = z.looseObject({
  "awsProperties": AwsEc2NetworkInterfaceProperties.describe("AWS Properties")
    .nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const Ec2NetworkInterface = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": Ec2NetworkInterfaceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": Ec2NetworkInterfacePropertiesCreate.nullish(),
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
    "Name of the ec2-network-interface (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": Ec2NetworkInterfacePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/ec2NetworkInterfaces. Registered at `@swamp/azure/awsconnector/ec2-network-interface`. */
export const model = {
  type: "@swamp/azure/awsconnector/ec2-network-interface",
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
        "Microsoft.AwsConnector/ec2NetworkInterfaces as last read from Azure",
      schema: Ec2NetworkInterface,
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
        "A ec2-network-interface found by list, named from its ARM ID",
      schema: Ec2NetworkInterface,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ec2-network-interface, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Ec2NetworkInterface",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ec2-network-interface is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Ec2NetworkInterface",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Ec2NetworkInterface",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ec2-network-interface resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
  },
};
