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

// Auto-generated extension model for @swamp/azure/awsconnector/ec2-security-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/ec2SecurityGroups.
 *
 * Get a Ec2SecurityGroup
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2SecurityGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2SecurityGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2SecurityGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2SecurityGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2SecurityGroups",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/ec2SecurityGroups",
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
    "resourceType": "ec2SecurityGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ec2SecurityGroups/{name}",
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

const IpRangeInput = z.object({
  "cidrIp": z.string().describe(
    "<p>The IPv4 address range. You can either specify a CIDR block or a source security group, not both. To specify a single IPv4 address, use the /32 prefix length.</p>",
  ).nullish(),
  "description": z.string().describe(
    "<p>A description for the security group rule that references this IPv4 address range.</p> <p>Constraints: Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=&amp;;{}!$*</p>",
  ).nullish(),
});

const Ipv6RangeInput = z.object({
  "cidrIpv6": z.string().describe(
    "<p>The IPv6 address range. You can either specify a CIDR block or a source security group, not both. To specify a single IPv6 address, use the /128 prefix length.</p>",
  ).nullish(),
  "description": z.string().describe(
    "<p>A description for the security group rule that references this IPv6 address range.</p> <p>Constraints: Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=&amp;;{}!$*</p>",
  ).nullish(),
});

const PrefixListIdInput = z.object({
  "description": z.string().describe(
    "<p>A description for the security group rule that references this prefix list ID.</p> <p>Constraints: Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=;{}!$*</p>",
  ).nullish(),
  "prefixListId": z.string().describe("<p>The ID of the prefix.</p>").nullish(),
});

const UserIdGroupPairInput = z.object({
  "description": z.string().describe(
    "<p>A description for the security group rule that references this user ID group pair.</p> <p>Constraints: Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=;{}!$*</p>",
  ).nullish(),
  "groupId": z.string().describe("<p>The ID of the security group.</p>")
    .nullish(),
  "groupName": z.string().describe(
    "<p>[Default VPC] The name of the security group. For a security group in a nondefault VPC, use the security group ID. </p> <p>For a referenced security group in another VPC, this value is not returned if the referenced security group is deleted.</p>",
  ).nullish(),
  "peeringStatus": z.string().describe(
    "<p>The status of a VPC peering connection, if applicable.</p>",
  ).nullish(),
  "userId": z.string().describe(
    "<p>The ID of an Amazon Web Services account.</p> <p>For a referenced security group in another VPC, the account ID of the referenced security group is returned in the response. If the referenced security group is deleted, this value is not returned.</p>",
  ).nullish(),
  "vpcId": z.string().describe(
    "<p>The ID of the VPC for the referenced security group, if applicable.</p>",
  ).nullish(),
  "vpcPeeringConnectionId": z.string().describe(
    "<p>The ID of the VPC peering connection, if applicable.</p>",
  ).nullish(),
});

const IpPermissionInput = z.object({
  "fromPort": z.number().int().describe(
    "<p>If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP type or -1 (all ICMP types).</p>",
  ).nullish(),
  "ipProtocol": z.string().describe(
    "<p>The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number (see <a href='http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml'>Protocol Numbers</a>).</p> <p>Use <code>-1</code> to specify all protocols. When authorizing security group rules, specifying <code>-1</code> or a protocol number other than <code>tcp</code>, <code>udp</code>, <code>icmp</code>, or <code>icmpv6</code> allows traffic on all ports, regardless of any port range you specify. For <code>tcp</code>, <code>udp</code>, and <code>icmp</code>, you must specify a port range. For <code>icmpv6</code>, the port range is optional; if you omit the port range, traffic for all types and codes is allowed.</p>",
  ).nullish(),
  "ipRanges": z.array(IpRangeInput).describe("<p>The IPv4 address ranges.</p>")
    .nullish(),
  "ipv6Ranges": z.array(Ipv6RangeInput).describe(
    "<p>The IPv6 address ranges.</p>",
  ).nullish(),
  "prefixListIds": z.array(PrefixListIdInput).describe(
    "<p>The prefix list IDs.</p>",
  ).nullish(),
  "toPort": z.number().int().describe(
    "<p>If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP code or -1 (all ICMP codes). If the start port is -1 (all ICMP types), then the end port must be -1 (all ICMP codes).</p>",
  ).nullish(),
  "userIdGroupPairs": z.array(UserIdGroupPairInput).describe(
    "<p>The security group and Amazon Web Services account ID pairs.</p>",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe(
    "<p>The key of the tag.</p> <p>Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with <code>aws:</code>.</p>",
  ).nullish(),
  "value": z.string().describe(
    "<p>The value of the tag.</p> <p>Constraints: Tag values are case-sensitive and accept a maximum of 256 Unicode characters.</p>",
  ).nullish(),
});

const AwsEc2SecurityGroupPropertiesInput = z.object({
  "description": z.string().describe(
    "<p>A description of the security group.</p>",
  ).nullish(),
  "groupId": z.string().describe("<p>The ID of the security group.</p>")
    .nullish(),
  "groupName": z.string().describe("<p>The name of the security group.</p>")
    .nullish(),
  "ipPermissions": z.array(IpPermissionInput).describe(
    "<p>The inbound rules associated with the security group.</p>",
  ).nullish(),
  "ipPermissionsEgress": z.array(IpPermissionInput).describe(
    "<p>The outbound rules associated with the security group.</p>",
  ).nullish(),
  "ownerId": z.string().describe(
    "<p>The Amazon Web Services account ID of the owner of the security group.</p>",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "<p>Any tags assigned to the security group.</p>",
  ).nullish(),
  "vpcId": z.string().describe(
    "<p>The ID of the VPC for the security group.</p>",
  ).nullish(),
});

const Ec2SecurityGroupPropertiesInput = z.object({
  "awsProperties": AwsEc2SecurityGroupPropertiesInput.describe("AWS Properties")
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

const IpRangeCreate: z.ZodType = z.object({
  "cidrIp": z.string().nullish(),
  "description": z.string().nullish(),
});

const Ipv6RangeCreate: z.ZodType = z.object({
  "cidrIpv6": z.string().nullish(),
  "description": z.string().nullish(),
});

const PrefixListIdCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "prefixListId": z.string().nullish(),
});

const UserIdGroupPairCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "groupId": z.string().nullish(),
  "groupName": z.string().nullish(),
  "peeringStatus": z.string().nullish(),
  "userId": z.string().nullish(),
  "vpcId": z.string().nullish(),
  "vpcPeeringConnectionId": z.string().nullish(),
});

const IpPermissionCreate: z.ZodType = z.object({
  "fromPort": z.number().int().nullish(),
  "ipProtocol": z.string().nullish(),
  "ipRanges": z.array(IpRangeCreate).nullish(),
  "ipv6Ranges": z.array(Ipv6RangeCreate).nullish(),
  "prefixListIds": z.array(PrefixListIdCreate).nullish(),
  "toPort": z.number().int().nullish(),
  "userIdGroupPairs": z.array(UserIdGroupPairCreate).nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsEc2SecurityGroupPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "groupId": z.string().nullish(),
  "groupName": z.string().nullish(),
  "ipPermissions": z.array(IpPermissionCreate).nullish(),
  "ipPermissionsEgress": z.array(IpPermissionCreate).nullish(),
  "ownerId": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "vpcId": z.string().nullish(),
});

const Ec2SecurityGroupPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsEc2SecurityGroupPropertiesCreate.nullish(),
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

const IpRange = z.looseObject({
  "cidrIp": z.string().describe(
    "<p>The IPv4 address range. You can either specify a CIDR block or a source security group, not both. To specify a single IPv4 address, use the /32 prefix length.</p>",
  ).nullish(),
  "description": z.string().describe(
    "<p>A description for the security group rule that references this IPv4 address range.</p> <p>Constraints: Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=&amp;;{}!$*</p>",
  ).nullish(),
});

const Ipv6Range = z.looseObject({
  "cidrIpv6": z.string().describe(
    "<p>The IPv6 address range. You can either specify a CIDR block or a source security group, not both. To specify a single IPv6 address, use the /128 prefix length.</p>",
  ).nullish(),
  "description": z.string().describe(
    "<p>A description for the security group rule that references this IPv6 address range.</p> <p>Constraints: Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=&amp;;{}!$*</p>",
  ).nullish(),
});

const PrefixListId = z.looseObject({
  "description": z.string().describe(
    "<p>A description for the security group rule that references this prefix list ID.</p> <p>Constraints: Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=;{}!$*</p>",
  ).nullish(),
  "prefixListId": z.string().describe("<p>The ID of the prefix.</p>").nullish(),
});

const UserIdGroupPair = z.looseObject({
  "description": z.string().describe(
    "<p>A description for the security group rule that references this user ID group pair.</p> <p>Constraints: Up to 255 characters in length. Allowed characters are a-z, A-Z, 0-9, spaces, and ._-:/()#,@[]+=;{}!$*</p>",
  ).nullish(),
  "groupId": z.string().describe("<p>The ID of the security group.</p>")
    .nullish(),
  "groupName": z.string().describe(
    "<p>[Default VPC] The name of the security group. For a security group in a nondefault VPC, use the security group ID. </p> <p>For a referenced security group in another VPC, this value is not returned if the referenced security group is deleted.</p>",
  ).nullish(),
  "peeringStatus": z.string().describe(
    "<p>The status of a VPC peering connection, if applicable.</p>",
  ).nullish(),
  "userId": z.string().describe(
    "<p>The ID of an Amazon Web Services account.</p> <p>For a referenced security group in another VPC, the account ID of the referenced security group is returned in the response. If the referenced security group is deleted, this value is not returned.</p>",
  ).nullish(),
  "vpcId": z.string().describe(
    "<p>The ID of the VPC for the referenced security group, if applicable.</p>",
  ).nullish(),
  "vpcPeeringConnectionId": z.string().describe(
    "<p>The ID of the VPC peering connection, if applicable.</p>",
  ).nullish(),
});

const IpPermission = z.looseObject({
  "fromPort": z.number().int().describe(
    "<p>If the protocol is TCP or UDP, this is the start of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP type or -1 (all ICMP types).</p>",
  ).nullish(),
  "ipProtocol": z.string().describe(
    "<p>The IP protocol name (<code>tcp</code>, <code>udp</code>, <code>icmp</code>, <code>icmpv6</code>) or number (see <a href='http://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml'>Protocol Numbers</a>).</p> <p>Use <code>-1</code> to specify all protocols. When authorizing security group rules, specifying <code>-1</code> or a protocol number other than <code>tcp</code>, <code>udp</code>, <code>icmp</code>, or <code>icmpv6</code> allows traffic on all ports, regardless of any port range you specify. For <code>tcp</code>, <code>udp</code>, and <code>icmp</code>, you must specify a port range. For <code>icmpv6</code>, the port range is optional; if you omit the port range, traffic for all types and codes is allowed.</p>",
  ).nullish(),
  "ipRanges": z.array(IpRange).describe("<p>The IPv4 address ranges.</p>")
    .nullish(),
  "ipv6Ranges": z.array(Ipv6Range).describe("<p>The IPv6 address ranges.</p>")
    .nullish(),
  "prefixListIds": z.array(PrefixListId).describe("<p>The prefix list IDs.</p>")
    .nullish(),
  "toPort": z.number().int().describe(
    "<p>If the protocol is TCP or UDP, this is the end of the port range. If the protocol is ICMP or ICMPv6, this is the ICMP code or -1 (all ICMP codes). If the start port is -1 (all ICMP types), then the end port must be -1 (all ICMP codes).</p>",
  ).nullish(),
  "userIdGroupPairs": z.array(UserIdGroupPair).describe(
    "<p>The security group and Amazon Web Services account ID pairs.</p>",
  ).nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe(
    "<p>The key of the tag.</p> <p>Constraints: Tag keys are case-sensitive and accept a maximum of 127 Unicode characters. May not begin with <code>aws:</code>.</p>",
  ).nullish(),
  "value": z.string().describe(
    "<p>The value of the tag.</p> <p>Constraints: Tag values are case-sensitive and accept a maximum of 256 Unicode characters.</p>",
  ).nullish(),
});

const AwsEc2SecurityGroupProperties = z.looseObject({
  "description": z.string().describe(
    "<p>A description of the security group.</p>",
  ).nullish(),
  "groupId": z.string().describe("<p>The ID of the security group.</p>")
    .nullish(),
  "groupName": z.string().describe("<p>The name of the security group.</p>")
    .nullish(),
  "ipPermissions": z.array(IpPermission).describe(
    "<p>The inbound rules associated with the security group.</p>",
  ).nullish(),
  "ipPermissionsEgress": z.array(IpPermission).describe(
    "<p>The outbound rules associated with the security group.</p>",
  ).nullish(),
  "ownerId": z.string().describe(
    "<p>The Amazon Web Services account ID of the owner of the security group.</p>",
  ).nullish(),
  "tags": z.array(Tag).describe(
    "<p>Any tags assigned to the security group.</p>",
  ).nullish(),
  "vpcId": z.string().describe(
    "<p>The ID of the VPC for the security group.</p>",
  ).nullish(),
});

const Ec2SecurityGroupProperties = z.looseObject({
  "awsProperties": AwsEc2SecurityGroupProperties.describe("AWS Properties")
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

const Ec2SecurityGroup = z.looseObject({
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
  "properties": Ec2SecurityGroupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": Ec2SecurityGroupPropertiesCreate.nullish(),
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
    "Name of the ec2-security-group (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": Ec2SecurityGroupPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/ec2SecurityGroups. Registered at `@swamp/azure/awsconnector/ec2-security-group`. */
export const model = {
  type: "@swamp/azure/awsconnector/ec2-security-group",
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
        "Microsoft.AwsConnector/ec2SecurityGroups as last read from Azure",
      schema: Ec2SecurityGroup,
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
      description: "A ec2-security-group found by list, named from its ARM ID",
      schema: Ec2SecurityGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ec2-security-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Ec2SecurityGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ec2-security-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Ec2SecurityGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Ec2SecurityGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ec2-security-group resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
