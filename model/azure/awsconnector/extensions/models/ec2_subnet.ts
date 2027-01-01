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

// Auto-generated extension model for @swamp/azure/awsconnector/ec2-subnet
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/ec2Subnets.
 *
 * Get a Ec2Subnet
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Subnets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Subnets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Subnets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Subnets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Subnets",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/ec2Subnets",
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
    "resourceType": "ec2Subnets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2Subnets/{name}",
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

const PrivateDnsNameOptionsOnLaunchModelPropertiesInput = z.object({
  "enableResourceNameDnsAAAARecord": z.boolean().describe(
    "Property enableResourceNameDnsAAAARecord",
  ).nullish(),
  "enableResourceNameDnsARecord": z.boolean().describe(
    "Property enableResourceNameDnsARecord",
  ).nullish(),
  "hostnameType": z.string().describe("Property hostnameType").nullish(),
});

const TagInput = z.object({
  "key": z.string().describe("The tag key.").nullish(),
  "value": z.string().describe("The tag value.").nullish(),
});

const AwsEc2SubnetPropertiesInput = z.object({
  "assignIpv6AddressOnCreation": z.boolean().describe(
    "Indicates whether a network interface created in this subnet receives an IPv6 address. The default value is ``false``. If you specify ``AssignIpv6AddressOnCreation``, you must also specify an IPv6 CIDR block.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "The Availability Zone of the subnet. If you update this property, you must also update the ``CidrBlock`` property.",
  ).nullish(),
  "availabilityZoneId": z.string().describe("The AZ ID of the subnet.")
    .nullish(),
  "cidrBlock": z.string().describe(
    "The IPv4 CIDR block assigned to the subnet. If you update this property, we create a new subnet, and then delete the existing one.",
  ).nullish(),
  "enableDns64": z.boolean().describe(
    "Indicates whether DNS queries made to the Amazon-provided DNS Resolver in this subnet should return synthetic IPv6 addresses for IPv4-only destinations. For more information, see [DNS64 and NAT64](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-nat64-dns64) in the *User Guide*.",
  ).nullish(),
  "enableLniAtDeviceIndex": z.number().int().describe(
    "Indicates the device position for local network interfaces in this subnet. For example, ``1`` indicates local network interfaces in this subnet are the secondary network interface (eth1).",
  ).nullish(),
  "ipv4IpamPoolId": z.string().describe("An IPv4 IPAM pool ID for the subnet.")
    .nullish(),
  "ipv4NetmaskLength": z.number().int().describe(
    "An IPv4 netmask length for the subnet.",
  ).nullish(),
  "ipv6CidrBlock": z.string().describe(
    "The IPv6 CIDR block. If you specify ``AssignIpv6AddressOnCreation``, you must also specify an IPv6 CIDR block.",
  ).nullish(),
  "ipv6CidrBlocks": z.array(z.string()).describe(
    "The IPv6 network ranges for the subnet, in CIDR notation.",
  ).nullish(),
  "ipv6IpamPoolId": z.string().describe("An IPv6 IPAM pool ID for the subnet.")
    .nullish(),
  "ipv6Native": z.boolean().describe(
    "Indicates whether this is an IPv6 only subnet. For more information, see [Subnet basics](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html#subnet-basics) in the *User Guide*.",
  ).nullish(),
  "ipv6NetmaskLength": z.number().int().describe(
    "An IPv6 netmask length for the subnet.",
  ).nullish(),
  "mapPublicIpOnLaunch": z.boolean().describe(
    "Indicates whether instances launched in this subnet receive a public IPv4 address. The default value is ``false``.  AWS charges for all public IPv4 addresses, including public IPv4 addresses associated with running instances and Elastic IP addresses. For more information, see the *Public IPv4 Address* tab on the [VPC pricing page](https://aws.amazon.com/vpc/pricing/).",
  ).nullish(),
  "networkAclAssociationId": z.string().describe(
    "Property networkAclAssociationId",
  ).nullish(),
  "outpostArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the Outpost.",
  ).nullish(),
  "privateDnsNameOptionsOnLaunch":
    PrivateDnsNameOptionsOnLaunchModelPropertiesInput.describe(
      "The hostname type for EC2 instances launched into this subnet and how DNS A and AAAA record queries to the instances should be handled. For more information, see [Amazon EC2 instance hostname types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html) in the *User Guide*. Available options:  +  EnableResourceNameDnsAAAARecord (true | false)  +  EnableResourceNameDnsARecord (true | false)  +  HostnameType (ip-name | resource-name)",
    ).nullish(),
  "subnetId": z.string().describe("Property subnetId").nullish(),
  "tags": z.array(TagInput).describe("Any tags assigned to the subnet.")
    .nullish(),
  "vpcId": z.string().describe(
    "The ID of the VPC the subnet is in. If you update this property, you must also update the ``CidrBlock`` property.",
  ).nullish(),
});

const Ec2SubnetPropertiesInput = z.object({
  "awsProperties": AwsEc2SubnetPropertiesInput.describe("AWS Properties")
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
});

const PrivateDnsNameOptionsOnLaunchModelPropertiesCreate: z.ZodType = z.object({
  "enableResourceNameDnsAAAARecord": z.boolean().nullish(),
  "enableResourceNameDnsARecord": z.boolean().nullish(),
  "hostnameType": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsEc2SubnetPropertiesCreate: z.ZodType = z.object({
  "assignIpv6AddressOnCreation": z.boolean().nullish(),
  "availabilityZone": z.string().nullish(),
  "availabilityZoneId": z.string().nullish(),
  "cidrBlock": z.string().nullish(),
  "enableDns64": z.boolean().nullish(),
  "enableLniAtDeviceIndex": z.number().int().nullish(),
  "ipv4IpamPoolId": z.string().nullish(),
  "ipv4NetmaskLength": z.number().int().nullish(),
  "ipv6CidrBlock": z.string().nullish(),
  "ipv6CidrBlocks": z.array(z.string()).nullish(),
  "ipv6IpamPoolId": z.string().nullish(),
  "ipv6Native": z.boolean().nullish(),
  "ipv6NetmaskLength": z.number().int().nullish(),
  "mapPublicIpOnLaunch": z.boolean().nullish(),
  "networkAclAssociationId": z.string().nullish(),
  "outpostArn": z.string().nullish(),
  "privateDnsNameOptionsOnLaunch":
    PrivateDnsNameOptionsOnLaunchModelPropertiesCreate.nullish(),
  "subnetId": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "vpcId": z.string().nullish(),
});

const Ec2SubnetPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsEc2SubnetPropertiesCreate.nullish(),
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

const PrivateDnsNameOptionsOnLaunchModelProperties = z.looseObject({
  "enableResourceNameDnsAAAARecord": z.boolean().describe(
    "Property enableResourceNameDnsAAAARecord",
  ).nullish(),
  "enableResourceNameDnsARecord": z.boolean().describe(
    "Property enableResourceNameDnsARecord",
  ).nullish(),
  "hostnameType": z.string().describe("Property hostnameType").nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe("The tag key.").nullish(),
  "value": z.string().describe("The tag value.").nullish(),
});

const AwsEc2SubnetProperties = z.looseObject({
  "assignIpv6AddressOnCreation": z.boolean().describe(
    "Indicates whether a network interface created in this subnet receives an IPv6 address. The default value is ``false``. If you specify ``AssignIpv6AddressOnCreation``, you must also specify an IPv6 CIDR block.",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "The Availability Zone of the subnet. If you update this property, you must also update the ``CidrBlock`` property.",
  ).nullish(),
  "availabilityZoneId": z.string().describe("The AZ ID of the subnet.")
    .nullish(),
  "cidrBlock": z.string().describe(
    "The IPv4 CIDR block assigned to the subnet. If you update this property, we create a new subnet, and then delete the existing one.",
  ).nullish(),
  "enableDns64": z.boolean().describe(
    "Indicates whether DNS queries made to the Amazon-provided DNS Resolver in this subnet should return synthetic IPv6 addresses for IPv4-only destinations. For more information, see [DNS64 and NAT64](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html#nat-gateway-nat64-dns64) in the *User Guide*.",
  ).nullish(),
  "enableLniAtDeviceIndex": z.number().int().describe(
    "Indicates the device position for local network interfaces in this subnet. For example, ``1`` indicates local network interfaces in this subnet are the secondary network interface (eth1).",
  ).nullish(),
  "ipv4IpamPoolId": z.string().describe("An IPv4 IPAM pool ID for the subnet.")
    .nullish(),
  "ipv4NetmaskLength": z.number().int().describe(
    "An IPv4 netmask length for the subnet.",
  ).nullish(),
  "ipv6CidrBlock": z.string().describe(
    "The IPv6 CIDR block. If you specify ``AssignIpv6AddressOnCreation``, you must also specify an IPv6 CIDR block.",
  ).nullish(),
  "ipv6CidrBlocks": z.array(z.string()).describe(
    "The IPv6 network ranges for the subnet, in CIDR notation.",
  ).nullish(),
  "ipv6IpamPoolId": z.string().describe("An IPv6 IPAM pool ID for the subnet.")
    .nullish(),
  "ipv6Native": z.boolean().describe(
    "Indicates whether this is an IPv6 only subnet. For more information, see [Subnet basics](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html#subnet-basics) in the *User Guide*.",
  ).nullish(),
  "ipv6NetmaskLength": z.number().int().describe(
    "An IPv6 netmask length for the subnet.",
  ).nullish(),
  "mapPublicIpOnLaunch": z.boolean().describe(
    "Indicates whether instances launched in this subnet receive a public IPv4 address. The default value is ``false``.  AWS charges for all public IPv4 addresses, including public IPv4 addresses associated with running instances and Elastic IP addresses. For more information, see the *Public IPv4 Address* tab on the [VPC pricing page](https://aws.amazon.com/vpc/pricing/).",
  ).nullish(),
  "networkAclAssociationId": z.string().describe(
    "Property networkAclAssociationId",
  ).nullish(),
  "outpostArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the Outpost.",
  ).nullish(),
  "privateDnsNameOptionsOnLaunch": PrivateDnsNameOptionsOnLaunchModelProperties
    .describe(
      "The hostname type for EC2 instances launched into this subnet and how DNS A and AAAA record queries to the instances should be handled. For more information, see [Amazon EC2 instance hostname types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-naming.html) in the *User Guide*. Available options:  +  EnableResourceNameDnsAAAARecord (true | false)  +  EnableResourceNameDnsARecord (true | false)  +  HostnameType (ip-name | resource-name)",
    ).nullish(),
  "subnetId": z.string().describe("Property subnetId").nullish(),
  "tags": z.array(Tag).describe("Any tags assigned to the subnet.").nullish(),
  "vpcId": z.string().describe(
    "The ID of the VPC the subnet is in. If you update this property, you must also update the ``CidrBlock`` property.",
  ).nullish(),
});

const Ec2SubnetProperties = z.looseObject({
  "awsProperties": AwsEc2SubnetProperties.describe("AWS Properties").nullish(),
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

const Ec2Subnet = z.looseObject({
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
  "properties": Ec2SubnetProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": Ec2SubnetPropertiesCreate.nullish(),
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
  "name": z.string().describe("Name of the ec2-subnet (path parameter name).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": Ec2SubnetPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/ec2Subnets. Registered at `@swamp/azure/awsconnector/ec2-subnet`. */
export const model = {
  type: "@swamp/azure/awsconnector/ec2-subnet",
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
      description: "Microsoft.AwsConnector/ec2Subnets as last read from Azure",
      schema: Ec2Subnet,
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
      description: "A ec2-subnet found by list, named from its ARM ID",
      schema: Ec2Subnet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ec2-subnet, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Ec2Subnet",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ec2-subnet is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Ec2Subnet",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Ec2Subnet",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ec2-subnet resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
