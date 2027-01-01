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

// Auto-generated extension model for @swamp/azure/awsconnector/database-migration-service-replication-instance
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/databaseMigrationServiceReplicationInstances.
 *
 * Get a DatabaseMigrationServiceReplicationInstance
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/databaseMigrationServiceReplicationInstances/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/databaseMigrationServiceReplicationInstances/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/databaseMigrationServiceReplicationInstances/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/databaseMigrationServiceReplicationInstances/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/databaseMigrationServiceReplicationInstances",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/databaseMigrationServiceReplicationInstances",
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
    "resourceType": "databaseMigrationServiceReplicationInstances",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/databaseMigrationServiceReplicationInstances/{name}",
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

const ReplicationPendingModifiedValuesInput = z.object({
  "allocatedStorage": z.number().int().describe(
    "<p>The amount of storage (in gigabytes) that is allocated for the replication instance.</p>",
  ).nullish(),
  "engineVersion": z.string().describe(
    "<p>The engine version number of the replication instance.</p>",
  ).nullish(),
  "multiAZ": z.boolean().describe(
    "<p> Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. </p>",
  ).nullish(),
  "networkType": z.string().describe(
    "<p>The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.</p>",
  ).nullish(),
  "replicationInstanceClass": z.string().describe(
    "<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href='https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth'> Selecting the right DMS replication instance for your migration</a>. </p>",
  ).nullish(),
});

const AvailabilityZoneInput = z.object({
  "name": z.string().describe("<p>The name of the Availability Zone.</p>")
    .nullish(),
});

const SubnetInput = z.object({
  "subnetAvailabilityZone": AvailabilityZoneInput.describe(
    "<p>The Availability Zone of the subnet.</p>",
  ).nullish(),
  "subnetIdentifier": z.string().describe("<p>The subnet identifier.</p>")
    .nullish(),
  "subnetStatus": z.string().describe("<p>The status of the subnet.</p>")
    .nullish(),
});

const ReplicationSubnetGroupInput = z.object({
  "replicationSubnetGroupDescription": z.string().describe(
    "<p>A description for the replication subnet group.</p>",
  ).nullish(),
  "replicationSubnetGroupIdentifier": z.string().describe(
    "<p>The identifier of the replication instance subnet group.</p>",
  ).nullish(),
  "subnetGroupStatus": z.string().describe(
    "<p>The status of the subnet group.</p>",
  ).nullish(),
  "subnets": z.array(SubnetInput).describe(
    "<p>The subnets that are in the subnet group.</p>",
  ).nullish(),
  "supportedNetworkTypes": z.array(z.string()).describe(
    "<p>The IP addressing protocol supported by the subnet group. This is used by a replication instance with values such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.</p>",
  ).nullish(),
  "vpcId": z.string().describe("<p>The ID of the VPC.</p>").nullish(),
});

const VpcSecurityGroupMembershipInput = z.object({
  "status": z.string().describe("<p>The status of the VPC security group.</p>")
    .nullish(),
  "vpcSecurityGroupId": z.string().describe("<p>The VPC security group ID.</p>")
    .nullish(),
});

const AwsDatabaseMigrationServiceReplicationInstancePropertiesInput = z.object({
  "allocatedStorage": z.number().int().describe(
    "<p>The amount of storage (in gigabytes) that is allocated for the replication instance.</p>",
  ).nullish(),
  "autoMinorVersionUpgrade": z.boolean().describe(
    "<p>Boolean value indicating if minor version upgrades will be automatically applied to the instance.</p>",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "<p>The Availability Zone for the instance.</p>",
  ).nullish(),
  "dnsNameServers": z.string().describe(
    "<p>The DNS name servers supported for the replication instance to access your on-premise source or target database.</p>",
  ).nullish(),
  "engineVersion": z.string().describe(
    "<p>The engine version number of the replication instance.</p> <p>If an engine version number is not specified when a replication instance is created, the default is the latest engine version available.</p> <p>When modifying a major engine version of an instance, also set <code>AllowMajorVersionUpgrade</code> to <code>true</code>.</p>",
  ).nullish(),
  "freeUntil": z.string().describe(
    "<p> The expiration date of the free replication instance that is part of the Free DMS program. </p>",
  ).nullish(),
  "instanceCreateTime": z.string().describe(
    "<p>The time the replication instance was created.</p>",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "<p>An KMS key identifier that is used to encrypt the data on the replication instance.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
  ).nullish(),
  "multiAZ": z.boolean().describe(
    "<p> Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. </p>",
  ).nullish(),
  "networkType": z.string().describe(
    "<p>The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.</p>",
  ).nullish(),
  "pendingModifiedValues": ReplicationPendingModifiedValuesInput.describe(
    "<p>The pending modification values.</p>",
  ).nullish(),
  "preferredMaintenanceWindow": z.string().describe(
    "<p>The maintenance window times for the replication instance. Any pending upgrades to the replication instance are performed during this time.</p>",
  ).nullish(),
  "publiclyAccessible": z.boolean().describe(
    "<p> Specifies the accessibility options for the replication instance. A value of <code>true</code> represents an instance with a public IP address. A value of <code>false</code> represents an instance with a private IP address. The default value is <code>true</code>. </p>",
  ).nullish(),
  "replicationInstanceArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the replication instance.</p>",
  ).nullish(),
  "replicationInstanceClass": z.string().describe(
    "<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. It is a required parameter, although a default value is pre-selected in the DMS console.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href='https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth'> Selecting the right DMS replication instance for your migration</a>. </p>",
  ).nullish(),
  "replicationInstanceIdentifier": z.string().describe(
    "<p>The replication instance identifier is a required parameter. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>myrepinstance</code> </p>",
  ).nullish(),
  "replicationInstanceIpv6Addresses": z.array(z.string()).describe(
    "<p>One or more IPv6 addresses for the replication instance.</p>",
  ).nullish(),
  "replicationInstancePrivateIpAddress": z.string().describe(
    "<p>The private IP address of the replication instance.</p>",
  ).nullish(),
  "replicationInstancePrivateIpAddresses": z.array(z.string()).describe(
    "<p>One or more private IP addresses for the replication instance.</p>",
  ).nullish(),
  "replicationInstancePublicIpAddress": z.string().describe(
    "<p>The public IP address of the replication instance.</p>",
  ).nullish(),
  "replicationInstancePublicIpAddresses": z.array(z.string()).describe(
    "<p>One or more public IP addresses for the replication instance.</p>",
  ).nullish(),
  "replicationInstanceStatus": z.string().describe(
    "<p>The status of the replication instance. The possible return values include:</p> <ul> <li> <p> <code>'available'</code> </p> </li> <li> <p> <code>'creating'</code> </p> </li> <li> <p> <code>'deleted'</code> </p> </li> <li> <p> <code>'deleting'</code> </p> </li> <li> <p> <code>'failed'</code> </p> </li> <li> <p> <code>'modifying'</code> </p> </li> <li> <p> <code>'upgrading'</code> </p> </li> <li> <p> <code>'rebooting'</code> </p> </li> <li> <p> <code>'resetting-master-credentials'</code> </p> </li> <li> <p> <code>'storage-full'</code> </p> </li> <li> <p> <code>'incompatible-credentials'</code> </p> </li> <li> <p> <code>'incompatible-network'</code> </p> </li> <li> <p> <code>'maintenance'</code> </p> </li> </ul>",
  ).nullish(),
  "replicationSubnetGroup": ReplicationSubnetGroupInput.describe(
    "<p>The subnet group for the replication instance.</p>",
  ).nullish(),
  "secondaryAvailabilityZone": z.string().describe(
    "<p>The Availability Zone of the standby replication instance in a Multi-AZ deployment.</p>",
  ).nullish(),
  "vpcSecurityGroups": z.array(VpcSecurityGroupMembershipInput).describe(
    "<p>The VPC security group for the instance.</p>",
  ).nullish(),
});

const DatabaseMigrationServiceReplicationInstancePropertiesInput = z.object({
  "awsProperties": AwsDatabaseMigrationServiceReplicationInstancePropertiesInput
    .describe("AWS Properties").nullish(),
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

const ReplicationPendingModifiedValuesCreate: z.ZodType = z.object({
  "allocatedStorage": z.number().int().nullish(),
  "engineVersion": z.string().nullish(),
  "multiAZ": z.boolean().nullish(),
  "networkType": z.string().nullish(),
  "replicationInstanceClass": z.string().nullish(),
});

const AvailabilityZoneCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const SubnetCreate: z.ZodType = z.object({
  "subnetAvailabilityZone": AvailabilityZoneCreate.nullish(),
  "subnetIdentifier": z.string().nullish(),
  "subnetStatus": z.string().nullish(),
});

const ReplicationSubnetGroupCreate: z.ZodType = z.object({
  "replicationSubnetGroupDescription": z.string().nullish(),
  "replicationSubnetGroupIdentifier": z.string().nullish(),
  "subnetGroupStatus": z.string().nullish(),
  "subnets": z.array(SubnetCreate).nullish(),
  "supportedNetworkTypes": z.array(z.string()).nullish(),
  "vpcId": z.string().nullish(),
});

const VpcSecurityGroupMembershipCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "vpcSecurityGroupId": z.string().nullish(),
});

const AwsDatabaseMigrationServiceReplicationInstancePropertiesCreate:
  z.ZodType = z.object({
    "allocatedStorage": z.number().int().nullish(),
    "autoMinorVersionUpgrade": z.boolean().nullish(),
    "availabilityZone": z.string().nullish(),
    "dnsNameServers": z.string().nullish(),
    "engineVersion": z.string().nullish(),
    "freeUntil": z.string().nullish(),
    "instanceCreateTime": z.string().nullish(),
    "kmsKeyId": z.string().nullish(),
    "multiAZ": z.boolean().nullish(),
    "networkType": z.string().nullish(),
    "pendingModifiedValues": ReplicationPendingModifiedValuesCreate.nullish(),
    "preferredMaintenanceWindow": z.string().nullish(),
    "publiclyAccessible": z.boolean().nullish(),
    "replicationInstanceArn": z.string().nullish(),
    "replicationInstanceClass": z.string().nullish(),
    "replicationInstanceIdentifier": z.string().nullish(),
    "replicationInstanceIpv6Addresses": z.array(z.string()).nullish(),
    "replicationInstancePrivateIpAddress": z.string().nullish(),
    "replicationInstancePrivateIpAddresses": z.array(z.string()).nullish(),
    "replicationInstancePublicIpAddress": z.string().nullish(),
    "replicationInstancePublicIpAddresses": z.array(z.string()).nullish(),
    "replicationInstanceStatus": z.string().nullish(),
    "replicationSubnetGroup": ReplicationSubnetGroupCreate.nullish(),
    "secondaryAvailabilityZone": z.string().nullish(),
    "vpcSecurityGroups": z.array(VpcSecurityGroupMembershipCreate).nullish(),
  });

const DatabaseMigrationServiceReplicationInstancePropertiesCreate: z.ZodType = z
  .object({
    "awsProperties":
      AwsDatabaseMigrationServiceReplicationInstancePropertiesCreate.nullish(),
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

const ReplicationPendingModifiedValues = z.looseObject({
  "allocatedStorage": z.number().int().describe(
    "<p>The amount of storage (in gigabytes) that is allocated for the replication instance.</p>",
  ).nullish(),
  "engineVersion": z.string().describe(
    "<p>The engine version number of the replication instance.</p>",
  ).nullish(),
  "multiAZ": z.boolean().describe(
    "<p> Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. </p>",
  ).nullish(),
  "networkType": z.string().describe(
    "<p>The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.</p>",
  ).nullish(),
  "replicationInstanceClass": z.string().describe(
    "<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href='https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth'> Selecting the right DMS replication instance for your migration</a>. </p>",
  ).nullish(),
});

const AvailabilityZone = z.looseObject({
  "name": z.string().describe("<p>The name of the Availability Zone.</p>")
    .nullish(),
});

const Subnet = z.looseObject({
  "subnetAvailabilityZone": AvailabilityZone.describe(
    "<p>The Availability Zone of the subnet.</p>",
  ).nullish(),
  "subnetIdentifier": z.string().describe("<p>The subnet identifier.</p>")
    .nullish(),
  "subnetStatus": z.string().describe("<p>The status of the subnet.</p>")
    .nullish(),
});

const ReplicationSubnetGroup = z.looseObject({
  "replicationSubnetGroupDescription": z.string().describe(
    "<p>A description for the replication subnet group.</p>",
  ).nullish(),
  "replicationSubnetGroupIdentifier": z.string().describe(
    "<p>The identifier of the replication instance subnet group.</p>",
  ).nullish(),
  "subnetGroupStatus": z.string().describe(
    "<p>The status of the subnet group.</p>",
  ).nullish(),
  "subnets": z.array(Subnet).describe(
    "<p>The subnets that are in the subnet group.</p>",
  ).nullish(),
  "supportedNetworkTypes": z.array(z.string()).describe(
    "<p>The IP addressing protocol supported by the subnet group. This is used by a replication instance with values such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.</p>",
  ).nullish(),
  "vpcId": z.string().describe("<p>The ID of the VPC.</p>").nullish(),
});

const VpcSecurityGroupMembership = z.looseObject({
  "status": z.string().describe("<p>The status of the VPC security group.</p>")
    .nullish(),
  "vpcSecurityGroupId": z.string().describe("<p>The VPC security group ID.</p>")
    .nullish(),
});

const AwsDatabaseMigrationServiceReplicationInstanceProperties = z.looseObject({
  "allocatedStorage": z.number().int().describe(
    "<p>The amount of storage (in gigabytes) that is allocated for the replication instance.</p>",
  ).nullish(),
  "autoMinorVersionUpgrade": z.boolean().describe(
    "<p>Boolean value indicating if minor version upgrades will be automatically applied to the instance.</p>",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "<p>The Availability Zone for the instance.</p>",
  ).nullish(),
  "dnsNameServers": z.string().describe(
    "<p>The DNS name servers supported for the replication instance to access your on-premise source or target database.</p>",
  ).nullish(),
  "engineVersion": z.string().describe(
    "<p>The engine version number of the replication instance.</p> <p>If an engine version number is not specified when a replication instance is created, the default is the latest engine version available.</p> <p>When modifying a major engine version of an instance, also set <code>AllowMajorVersionUpgrade</code> to <code>true</code>.</p>",
  ).nullish(),
  "freeUntil": z.string().describe(
    "<p> The expiration date of the free replication instance that is part of the Free DMS program. </p>",
  ).nullish(),
  "instanceCreateTime": z.string().describe(
    "<p>The time the replication instance was created.</p>",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "<p>An KMS key identifier that is used to encrypt the data on the replication instance.</p> <p>If you don't specify a value for the <code>KmsKeyId</code> parameter, then DMS uses your default encryption key.</p> <p>KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web Services account has a different default encryption key for each Amazon Web Services Region.</p>",
  ).nullish(),
  "multiAZ": z.boolean().describe(
    "<p> Specifies whether the replication instance is a Multi-AZ deployment. You can't set the <code>AvailabilityZone</code> parameter if the Multi-AZ parameter is set to <code>true</code>. </p>",
  ).nullish(),
  "networkType": z.string().describe(
    "<p>The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.</p>",
  ).nullish(),
  "pendingModifiedValues": ReplicationPendingModifiedValues.describe(
    "<p>The pending modification values.</p>",
  ).nullish(),
  "preferredMaintenanceWindow": z.string().describe(
    "<p>The maintenance window times for the replication instance. Any pending upgrades to the replication instance are performed during this time.</p>",
  ).nullish(),
  "publiclyAccessible": z.boolean().describe(
    "<p> Specifies the accessibility options for the replication instance. A value of <code>true</code> represents an instance with a public IP address. A value of <code>false</code> represents an instance with a private IP address. The default value is <code>true</code>. </p>",
  ).nullish(),
  "replicationInstanceArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the replication instance.</p>",
  ).nullish(),
  "replicationInstanceClass": z.string().describe(
    "<p>The compute and memory capacity of the replication instance as defined for the specified replication instance class. It is a required parameter, although a default value is pre-selected in the DMS console.</p> <p>For more information on the settings and capacities for the available replication instance classes, see <a href='https://docs.aws.amazon.com/dms/latest/userguide/CHAP_ReplicationInstance.html#CHAP_ReplicationInstance.InDepth'> Selecting the right DMS replication instance for your migration</a>. </p>",
  ).nullish(),
  "replicationInstanceIdentifier": z.string().describe(
    "<p>The replication instance identifier is a required parameter. This parameter is stored as a lowercase string.</p> <p>Constraints:</p> <ul> <li> <p>Must contain 1-63 alphanumeric characters or hyphens.</p> </li> <li> <p>First character must be a letter.</p> </li> <li> <p>Cannot end with a hyphen or contain two consecutive hyphens.</p> </li> </ul> <p>Example: <code>myrepinstance</code> </p>",
  ).nullish(),
  "replicationInstanceIpv6Addresses": z.array(z.string()).describe(
    "<p>One or more IPv6 addresses for the replication instance.</p>",
  ).nullish(),
  "replicationInstancePrivateIpAddress": z.string().describe(
    "<p>The private IP address of the replication instance.</p>",
  ).nullish(),
  "replicationInstancePrivateIpAddresses": z.array(z.string()).describe(
    "<p>One or more private IP addresses for the replication instance.</p>",
  ).nullish(),
  "replicationInstancePublicIpAddress": z.string().describe(
    "<p>The public IP address of the replication instance.</p>",
  ).nullish(),
  "replicationInstancePublicIpAddresses": z.array(z.string()).describe(
    "<p>One or more public IP addresses for the replication instance.</p>",
  ).nullish(),
  "replicationInstanceStatus": z.string().describe(
    "<p>The status of the replication instance. The possible return values include:</p> <ul> <li> <p> <code>'available'</code> </p> </li> <li> <p> <code>'creating'</code> </p> </li> <li> <p> <code>'deleted'</code> </p> </li> <li> <p> <code>'deleting'</code> </p> </li> <li> <p> <code>'failed'</code> </p> </li> <li> <p> <code>'modifying'</code> </p> </li> <li> <p> <code>'upgrading'</code> </p> </li> <li> <p> <code>'rebooting'</code> </p> </li> <li> <p> <code>'resetting-master-credentials'</code> </p> </li> <li> <p> <code>'storage-full'</code> </p> </li> <li> <p> <code>'incompatible-credentials'</code> </p> </li> <li> <p> <code>'incompatible-network'</code> </p> </li> <li> <p> <code>'maintenance'</code> </p> </li> </ul>",
  ).nullish(),
  "replicationSubnetGroup": ReplicationSubnetGroup.describe(
    "<p>The subnet group for the replication instance.</p>",
  ).nullish(),
  "secondaryAvailabilityZone": z.string().describe(
    "<p>The Availability Zone of the standby replication instance in a Multi-AZ deployment.</p>",
  ).nullish(),
  "vpcSecurityGroups": z.array(VpcSecurityGroupMembership).describe(
    "<p>The VPC security group for the instance.</p>",
  ).nullish(),
});

const DatabaseMigrationServiceReplicationInstanceProperties = z.looseObject({
  "awsProperties": AwsDatabaseMigrationServiceReplicationInstanceProperties
    .describe("AWS Properties").nullish(),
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

const DatabaseMigrationServiceReplicationInstance = z.looseObject({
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
  "properties": DatabaseMigrationServiceReplicationInstanceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DatabaseMigrationServiceReplicationInstancePropertiesCreate
    .nullish(),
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
    "Name of the database-migration-service-replication-instance (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": DatabaseMigrationServiceReplicationInstancePropertiesInput
    .describe("The resource-specific properties for this resource.").nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/databaseMigrationServiceReplicationInstances. Registered at `@swamp/azure/awsconnector/database-migration-service-replication-instance`. */
export const model = {
  type:
    "@swamp/azure/awsconnector/database-migration-service-replication-instance",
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
        "Microsoft.AwsConnector/databaseMigrationServiceReplicationInstances as last read from Azure",
      schema: DatabaseMigrationServiceReplicationInstance,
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
        "A database-migration-service-replication-instance found by list, named from its ARM ID",
      schema: DatabaseMigrationServiceReplicationInstance,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the database-migration-service-replication-instance, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DatabaseMigrationServiceReplicationInstance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the database-migration-service-replication-instance is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a DatabaseMigrationServiceReplicationInstance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a DatabaseMigrationServiceReplicationInstance",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List database-migration-service-replication-instance resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
