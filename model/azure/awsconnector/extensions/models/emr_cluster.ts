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

// Auto-generated extension model for @swamp/azure/awsconnector/emr-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/emrClusters.
 *
 * Get a EmrCluster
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/emrClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/emrClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/emrClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/emrClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/emrClusters",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/emrClusters",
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
    "resourceType": "emrClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/emrClusters/{name}",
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

const ApplicationInput: z.ZodType = z.object({
  "additionalInfo": z.record(z.string(), z.string().nullable()).describe(
    "<p>This option is for advanced users only. This is meta information about third-party applications that third-party vendors use for testing purposes.</p>",
  ).nullish(),
  "args": z.array(z.string()).describe(
    "<p>Arguments for Amazon EMR to pass to the application.</p>",
  ).nullish(),
  "name": z.string().describe("<p>The name of the application.</p>").nullish(),
  "version": z.string().describe("<p>The version of the application.</p>")
    .nullish(),
});

const ConfigurationInput: z.ZodType = z.object({
  "classification": z.string().describe(
    "<p>The classification within a configuration.</p>",
  ).nullish(),
  "configurations": z.array(z.lazy(() => ConfigurationInput)).describe(
    "<p>A list of additional configurations to apply within a configuration object.</p>",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "<p>A set of properties specified within a configuration classification.</p>",
  ).nullish(),
});

const Ec2InstanceAttributesInput: z.ZodType = z.object({
  "additionalMasterSecurityGroups": z.array(z.string()).describe(
    "<p>A list of additional Amazon EC2 security group IDs for the master node.</p>",
  ).nullish(),
  "additionalSlaveSecurityGroups": z.array(z.string()).describe(
    "<p>A list of additional Amazon EC2 security group IDs for the core and task nodes.</p>",
  ).nullish(),
  "ec2AvailabilityZone": z.string().describe(
    "<p>The Availability Zone in which the cluster will run. </p>",
  ).nullish(),
  "ec2KeyName": z.string().describe(
    "<p>The name of the Amazon EC2 key pair to use when connecting with SSH into the master node as a user named 'hadoop'.</p>",
  ).nullish(),
  "ec2SubnetId": z.string().describe(
    "<p>Set this parameter to the identifier of the Amazon VPC subnet where you want the cluster to launch. If you do not specify this value, and your account supports EC2-Classic, the cluster launches in EC2-Classic.</p>",
  ).nullish(),
  "emrManagedMasterSecurityGroup": z.string().describe(
    "<p>The identifier of the Amazon EC2 security group for the master node.</p>",
  ).nullish(),
  "emrManagedSlaveSecurityGroup": z.string().describe(
    "<p>The identifier of the Amazon EC2 security group for the core and task nodes.</p>",
  ).nullish(),
  "iamInstanceProfile": z.string().describe(
    "<p>The IAM role that was specified when the cluster was launched. The Amazon EC2 instances of the cluster assume this role.</p>",
  ).nullish(),
  "requestedEc2AvailabilityZones": z.array(z.string()).describe(
    "<p>Applies to clusters configured with the instance fleets option. Specifies one or more Availability Zones in which to launch Amazon EC2 cluster instances when the EC2-Classic network configuration is supported. Amazon EMR chooses the Availability Zone with the best fit from among the list of <code>RequestedEc2AvailabilityZones</code>, and then launches all cluster instances within that Availability Zone. If you do not specify this value, Amazon EMR chooses the Availability Zone for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.</p>",
  ).nullish(),
  "requestedEc2SubnetIds": z.array(z.string()).describe(
    "<p>Applies to clusters configured with the instance fleets option. Specifies the unique identifier of one or more Amazon EC2 subnets in which to launch Amazon EC2 cluster instances. Subnets must exist within the same VPC. Amazon EMR chooses the Amazon EC2 subnet with the best fit from among the list of <code>RequestedEc2SubnetIds</code>, and then launches all cluster instances within that Subnet. If this value is not specified, and the account and Region support EC2-Classic networks, the cluster launches instances in the EC2-Classic network and uses <code>RequestedEc2AvailabilityZones</code> instead of this setting. If EC2-Classic is not supported, and no Subnet is specified, Amazon EMR chooses the subnet for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.</p>",
  ).nullish(),
  "serviceAccessSecurityGroup": z.string().describe(
    "<p>The identifier of the Amazon EC2 security group for the Amazon EMR service to access clusters in VPC private subnets.</p>",
  ).nullish(),
});

const InstanceCollectionTypeEnumValueInput: z.ZodType = z.object({
  "value": z.string().describe(
    "Property value Known values: INSTANCE_FLEET, INSTANCE_GROUP.",
  ).nullish(),
});

const KerberosAttributesInput: z.ZodType = z.object({
  "adDomainJoinPassword": z.string().meta({ sensitive: true }).describe(
    "<p>The Active Directory password for <code>ADDomainJoinUser</code>.</p>",
  ).nullish(),
  "adDomainJoinUser": z.string().describe(
    "<p>Required only when establishing a cross-realm trust with an Active Directory domain. A user with sufficient privileges to join resources to the domain.</p>",
  ).nullish(),
  "crossRealmTrustPrincipalPassword": z.string().meta({ sensitive: true })
    .describe(
      "<p>Required only when establishing a cross-realm trust with a KDC in a different realm. The cross-realm principal password, which must be identical across realms.</p>",
    ).nullish(),
  "kdcAdminPassword": z.string().meta({ sensitive: true }).describe(
    "<p>The password used within the cluster for the kadmin service on the cluster-dedicated KDC, which maintains Kerberos principals, password policies, and keytabs for the cluster.</p>",
  ).nullish(),
  "realm": z.string().describe(
    "<p>The name of the Kerberos realm to which all nodes in a cluster belong. For example, <code>EC2.INTERNAL</code>. </p>",
  ).nullish(),
});

const InstanceRoleTypeEnumValueInput: z.ZodType = z.object({
  "value": z.string().describe(
    "Property value Known values: CORE, MASTER, TASK.",
  ).nullish(),
});

const PlacementGroupStrategyEnumValueInput: z.ZodType = z.object({
  "value": z.string().describe(
    "Property value Known values: CLUSTER, NONE, PARTITION, SPREAD.",
  ).nullish(),
});

const PlacementGroupConfigInput: z.ZodType = z.object({
  "instanceRole": InstanceRoleTypeEnumValueInput.describe(
    "<p>Role of the instance in the cluster.</p> <p>Starting with Amazon EMR release 5.23.0, the only supported instance role is <code>MASTER</code>.</p>",
  ).nullish(),
  "placementStrategy": PlacementGroupStrategyEnumValueInput.describe(
    "<p>Amazon EC2 Placement Group strategy associated with instance role.</p> <p>Starting with Amazon EMR release 5.23.0, the only supported placement strategy is <code>SPREAD</code> for the <code>MASTER</code> instance role.</p>",
  ).nullish(),
});

const RepoUpgradeOnBootEnumValueInput: z.ZodType = z.object({
  "value": z.string().describe("Property value Known values: NONE, SECURITY.")
    .nullish(),
});

const ScaleDownBehaviorEnumValueInput: z.ZodType = z.object({
  "value": z.string().describe(
    "Property value Known values: TERMINATE_AT_INSTANCE_HOUR, TERMINATE_AT_TASK_COMPLETION.",
  ).nullish(),
});

const ErrorDetailInput: z.ZodType = z.object({
  "errorCode": z.string().describe(
    "<p>The name or code associated with the error.</p>",
  ).nullish(),
  "errorData": z.array(z.unknown()).describe(
    "<p>A list of key value pairs that provides contextual information about why an error occured.</p>",
  ).nullish(),
  "errorMessage": z.string().describe(
    "<p>A message that describes the error.</p>",
  ).nullish(),
});

const ClusterStateEnumValueInput: z.ZodType = z.object({
  "value": z.string().describe(
    "Property value Known values: BOOTSTRAPPING, RUNNING, STARTING, TERMINATED, TERMINATED_WITH_ERRORS, TERMINATING, WAITING.",
  ).nullish(),
});

const ClusterStateChangeReasonCodeEnumValueInput: z.ZodType = z.object({
  "value": z.string().describe(
    "Property value Known values: ALL_STEPS_COMPLETED, BOOTSTRAP_FAILURE, INSTANCE_FAILURE, INSTANCE_FLEET_TIMEOUT, INTERNAL_ERROR, STEP_FAILURE, USER_REQUEST, VALIDATION_ERROR.",
  ).nullish(),
});

const ClusterStateChangeReasonInput: z.ZodType = z.object({
  "code": ClusterStateChangeReasonCodeEnumValueInput.describe(
    "<p>The programmatic code for the state change reason.</p>",
  ).nullish(),
  "message": z.string().describe(
    "<p>The descriptive message for the state change reason.</p>",
  ).nullish(),
});

const ClusterTimelineInput: z.ZodType = z.object({
  "creationDateTime": z.string().describe(
    "<p>The creation date and time of the cluster.</p>",
  ).nullish(),
  "endDateTime": z.string().describe(
    "<p>The date and time when the cluster was terminated.</p>",
  ).nullish(),
  "readyDateTime": z.string().describe(
    "<p>The date and time when the cluster was ready to run steps.</p>",
  ).nullish(),
});

const ClusterStatusInput: z.ZodType = z.object({
  "errorDetails": z.array(ErrorDetailInput).describe(
    "<p>A list of tuples that provides information about the errors that caused a cluster to terminate. This structure can contain up to 10 different <code>ErrorDetail</code> tuples.</p>",
  ).nullish(),
  "state": ClusterStateEnumValueInput.describe(
    "<p>The current state of the cluster.</p>",
  ).nullish(),
  "stateChangeReason": ClusterStateChangeReasonInput.describe(
    "<p>The reason for the cluster status change.</p>",
  ).nullish(),
  "timeline": ClusterTimelineInput.describe(
    "<p>A timeline that represents the status of a cluster over the lifetime of the cluster.</p>",
  ).nullish(),
});

const TagInput: z.ZodType = z.object({
  "key": z.string().describe(
    "<p>A user-defined key, which is the minimum required information for a valid tag. For more information, see <a href='https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html'>Tag</a>. </p>",
  ).nullish(),
  "value": z.string().describe(
    "<p>A user-defined value, which is optional in a tag. For more information, see <a href='https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html'>Tag Clusters</a>. </p>",
  ).nullish(),
});

const AwsEmrClusterPropertiesInput: z.ZodType = z.object({
  "applications": z.array(ApplicationInput).describe(
    "<p>The applications installed on this cluster.</p>",
  ).nullish(),
  "autoScalingRole": z.string().describe(
    "<p>An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides permissions that the automatic scaling feature requires to launch and terminate Amazon EC2 instances in an instance group.</p>",
  ).nullish(),
  "autoTerminate": z.boolean().describe(
    "<p>Specifies whether the cluster should terminate after completing all steps.</p>",
  ).nullish(),
  "clusterArn": z.string().describe(
    "<p>The Amazon Resource Name of the cluster.</p>",
  ).nullish(),
  "configurations": z.array(ConfigurationInput).describe(
    "<p>Applies only to Amazon EMR releases 4.x and later. The list of configurations that are supplied to the Amazon EMR cluster.</p>",
  ).nullish(),
  "customAmiId": z.string().describe(
    "<p>Available only in Amazon EMR releases 5.7.0 and later. The ID of a custom Amazon EBS-backed Linux AMI if the cluster uses a custom AMI.</p>",
  ).nullish(),
  "ebsRootVolumeIops": z.number().int().describe(
    "<p>The IOPS, of the Amazon EBS root device volume of the Linux AMI that is used for each Amazon EC2 instance. Available in Amazon EMR releases 6.15.0 and later.</p>",
  ).nullish(),
  "ebsRootVolumeSize": z.number().int().describe(
    "<p>The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each Amazon EC2 instance. Available in Amazon EMR releases 4.x and later.</p>",
  ).nullish(),
  "ebsRootVolumeThroughput": z.number().int().describe(
    "<p>The throughput, in MiB/s, of the Amazon EBS root device volume of the Linux AMI that is used for each Amazon EC2 instance. Available in Amazon EMR releases 6.15.0 and later.</p>",
  ).nullish(),
  "ec2InstanceAttributes": Ec2InstanceAttributesInput.describe(
    "<p>Provides information about the Amazon EC2 instances in a cluster grouped by category. For example, key name, subnet ID, IAM instance profile, and so on.</p>",
  ).nullish(),
  "id": z.string().describe("<p>The unique identifier for the cluster.</p>")
    .nullish(),
  "instanceCollectionType": InstanceCollectionTypeEnumValueInput.describe(
    "<note> <p>The instance fleet configuration is available only in Amazon EMR releases 4.8.0 and later, excluding 5.0.x versions.</p> </note> <p>The instance group configuration of the cluster. A value of <code>INSTANCE_GROUP</code> indicates a uniform instance group configuration. A value of <code>INSTANCE_FLEET</code> indicates an instance fleets configuration.</p>",
  ).nullish(),
  "kerberosAttributes": KerberosAttributesInput.describe(
    "<p>Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href='https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html'>Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.</p>",
  ).nullish(),
  "logEncryptionKmsKeyId": z.string().describe(
    "<p> The KMS key used for encrypting log files. This attribute is only available with Amazon EMR 5.30.0 and later, excluding Amazon EMR 6.0.0. </p>",
  ).nullish(),
  "logUri": z.string().describe(
    "<p>The path to the Amazon S3 location where logs for this cluster are stored.</p>",
  ).nullish(),
  "masterPublicDnsName": z.string().describe(
    "<p>The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS name. On a public subnet, this is the public DNS name.</p>",
  ).nullish(),
  "name": z.string().describe(
    "<p>The name of the cluster. This parameter can't contain the characters &lt;, &gt;, $, |, or ` (backtick).</p>",
  ).nullish(),
  "normalizedInstanceHours": z.number().int().describe(
    "<p>An approximation of the cost of the cluster, represented in m1.small/hours. This value is incremented one time for every hour an m1.small instance runs. Larger instances are weighted more, so an Amazon EC2 instance that is roughly four times more expensive would result in the normalized instance hours being incremented by four. This result is only an approximation and does not reflect the actual billing rate.</p>",
  ).nullish(),
  "osReleaseLabel": z.string().describe(
    "<p>The Amazon Linux release specified in a cluster launch RunJobFlow request. If no Amazon Linux release was specified, the default Amazon Linux release is shown in the response.</p>",
  ).nullish(),
  "outpostArn": z.string().describe(
    "<p> The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. </p>",
  ).nullish(),
  "placementGroups": z.array(PlacementGroupConfigInput).describe(
    "<p>Placement group configured for an Amazon EMR cluster.</p>",
  ).nullish(),
  "releaseLabel": z.string().describe(
    "<p>The Amazon EMR release label, which determines the version of open-source application packages installed on the cluster. Release labels are in the form <code>emr-x.x.x</code>, where x.x.x is an Amazon EMR release version such as <code>emr-5.14.0</code>. For more information about Amazon EMR release versions and included application versions and features, see <a href='https://docs.aws.amazon.com/emr/latest/ReleaseGuide/'>https://docs.aws.amazon.com/emr/latest/ReleaseGuide/</a>. The release label applies only to Amazon EMR releases version 4.0 and later. Earlier versions use <code>AmiVersion</code>.</p>",
  ).nullish(),
  "repoUpgradeOnBoot": RepoUpgradeOnBootEnumValueInput.describe(
    "<p>Applies only when <code>CustomAmiID</code> is used. Specifies the type of updates that the Amazon Linux AMI package repositories apply when an instance boots using the AMI.</p>",
  ).nullish(),
  "requestedAmiVersion": z.string().describe(
    "<p>The AMI version requested for this cluster.</p>",
  ).nullish(),
  "runningAmiVersion": z.string().describe(
    "<p>The AMI version running on this cluster.</p>",
  ).nullish(),
  "scaleDownBehavior": ScaleDownBehaviorEnumValueInput.describe(
    "<p>The way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> is available only in Amazon EMR releases 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.</p>",
  ).nullish(),
  "securityConfiguration": z.string().describe(
    "<p>The name of the security configuration applied to the cluster.</p>",
  ).nullish(),
  "serviceRole": z.string().describe(
    "<p>The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your behalf.</p>",
  ).nullish(),
  "status": ClusterStatusInput.describe(
    "<p>The current status details about the cluster.</p>",
  ).nullish(),
  "stepConcurrencyLevel": z.number().int().describe(
    "<p>Specifies the number of steps that can be executed concurrently.</p>",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "<p>A list of tags associated with a cluster.</p>",
  ).nullish(),
  "terminationProtected": z.boolean().describe(
    "<p>Indicates whether Amazon EMR will lock the cluster to prevent the Amazon EC2 instances from being terminated by an API call or user intervention, or in the event of a cluster error.</p>",
  ).nullish(),
  "unhealthyNodeReplacement": z.boolean().describe(
    "<p>Indicates whether Amazon EMR should gracefully replace Amazon EC2 core instances that have degraded within the cluster.</p>",
  ).nullish(),
  "visibleToAllUsers": z.boolean().describe(
    "<p>Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account associated with the cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform Amazon EMR cluster actions on the cluster that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform Amazon EMR actions, regardless of IAM permissions policies attached to other IAM principals.</p> <p>The default value is <code>true</code> if a value is not provided when creating a cluster using the Amazon EMR API <a>RunJobFlow</a> command, the CLI <a href='https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html'>create-cluster</a> command, or the Amazon Web Services Management Console.</p>",
  ).nullish(),
});

const EmrClusterPropertiesInput: z.ZodType = z.object({
  "awsProperties": AwsEmrClusterPropertiesInput.describe("AWS Properties")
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

const ApplicationCreate: z.ZodType = z.object({
  "additionalInfo": z.record(z.string(), z.string().nullable()).nullish(),
  "args": z.array(z.string()).nullish(),
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const ConfigurationCreate: z.ZodType = z.object({
  "classification": z.string().nullish(),
  "configurations": z.array(z.lazy(() => ConfigurationCreate)).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).nullish(),
});

const Ec2InstanceAttributesCreate: z.ZodType = z.object({
  "additionalMasterSecurityGroups": z.array(z.string()).nullish(),
  "additionalSlaveSecurityGroups": z.array(z.string()).nullish(),
  "ec2AvailabilityZone": z.string().nullish(),
  "ec2KeyName": z.string().nullish(),
  "ec2SubnetId": z.string().nullish(),
  "emrManagedMasterSecurityGroup": z.string().nullish(),
  "emrManagedSlaveSecurityGroup": z.string().nullish(),
  "iamInstanceProfile": z.string().nullish(),
  "requestedEc2AvailabilityZones": z.array(z.string()).nullish(),
  "requestedEc2SubnetIds": z.array(z.string()).nullish(),
  "serviceAccessSecurityGroup": z.string().nullish(),
});

const InstanceCollectionTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const KerberosAttributesCreate: z.ZodType = z.object({
  "adDomainJoinPassword": z.string().nullish(),
  "adDomainJoinUser": z.string().nullish(),
  "crossRealmTrustPrincipalPassword": z.string().nullish(),
  "kdcAdminPassword": z.string().nullish(),
  "realm": z.string().nullish(),
});

const InstanceRoleTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const PlacementGroupStrategyEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const PlacementGroupConfigCreate: z.ZodType = z.object({
  "instanceRole": InstanceRoleTypeEnumValueCreate.nullish(),
  "placementStrategy": PlacementGroupStrategyEnumValueCreate.nullish(),
});

const RepoUpgradeOnBootEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ScaleDownBehaviorEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ErrorDetailCreate: z.ZodType = z.object({
  "errorCode": z.string().nullish(),
  "errorData": z.array(z.unknown()).nullish(),
  "errorMessage": z.string().nullish(),
});

const ClusterStateEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ClusterStateChangeReasonCodeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ClusterStateChangeReasonCreate: z.ZodType = z.object({
  "code": ClusterStateChangeReasonCodeEnumValueCreate.nullish(),
  "message": z.string().nullish(),
});

const ClusterTimelineCreate: z.ZodType = z.object({
  "creationDateTime": z.string().nullish(),
  "endDateTime": z.string().nullish(),
  "readyDateTime": z.string().nullish(),
});

const ClusterStatusCreate: z.ZodType = z.object({
  "errorDetails": z.array(ErrorDetailCreate).nullish(),
  "state": ClusterStateEnumValueCreate.nullish(),
  "stateChangeReason": ClusterStateChangeReasonCreate.nullish(),
  "timeline": ClusterTimelineCreate.nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsEmrClusterPropertiesCreate: z.ZodType = z.object({
  "applications": z.array(ApplicationCreate).nullish(),
  "autoScalingRole": z.string().nullish(),
  "autoTerminate": z.boolean().nullish(),
  "clusterArn": z.string().nullish(),
  "configurations": z.array(ConfigurationCreate).nullish(),
  "customAmiId": z.string().nullish(),
  "ebsRootVolumeIops": z.number().int().nullish(),
  "ebsRootVolumeSize": z.number().int().nullish(),
  "ebsRootVolumeThroughput": z.number().int().nullish(),
  "ec2InstanceAttributes": Ec2InstanceAttributesCreate.nullish(),
  "id": z.string().nullish(),
  "instanceCollectionType": InstanceCollectionTypeEnumValueCreate.nullish(),
  "kerberosAttributes": KerberosAttributesCreate.nullish(),
  "logEncryptionKmsKeyId": z.string().nullish(),
  "logUri": z.string().nullish(),
  "masterPublicDnsName": z.string().nullish(),
  "name": z.string().nullish(),
  "normalizedInstanceHours": z.number().int().nullish(),
  "osReleaseLabel": z.string().nullish(),
  "outpostArn": z.string().nullish(),
  "placementGroups": z.array(PlacementGroupConfigCreate).nullish(),
  "releaseLabel": z.string().nullish(),
  "repoUpgradeOnBoot": RepoUpgradeOnBootEnumValueCreate.nullish(),
  "requestedAmiVersion": z.string().nullish(),
  "runningAmiVersion": z.string().nullish(),
  "scaleDownBehavior": ScaleDownBehaviorEnumValueCreate.nullish(),
  "securityConfiguration": z.string().nullish(),
  "serviceRole": z.string().nullish(),
  "status": ClusterStatusCreate.nullish(),
  "stepConcurrencyLevel": z.number().int().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "terminationProtected": z.boolean().nullish(),
  "unhealthyNodeReplacement": z.boolean().nullish(),
  "visibleToAllUsers": z.boolean().nullish(),
});

const EmrClusterPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsEmrClusterPropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "awsAccountId": z.string().nullish(),
  "arn": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "awsSourceSchema": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).nullish(),
});

const SystemData: z.ZodType = z.looseObject({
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

const Application: z.ZodType = z.looseObject({
  "additionalInfo": z.record(z.string(), z.string().nullable()).describe(
    "<p>This option is for advanced users only. This is meta information about third-party applications that third-party vendors use for testing purposes.</p>",
  ).nullish(),
  "args": z.array(z.string()).describe(
    "<p>Arguments for Amazon EMR to pass to the application.</p>",
  ).nullish(),
  "name": z.string().describe("<p>The name of the application.</p>").nullish(),
  "version": z.string().describe("<p>The version of the application.</p>")
    .nullish(),
});

const Configuration: z.ZodType = z.looseObject({
  "classification": z.string().describe(
    "<p>The classification within a configuration.</p>",
  ).nullish(),
  "configurations": z.array(z.lazy(() => Configuration)).describe(
    "<p>A list of additional configurations to apply within a configuration object.</p>",
  ).nullish(),
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "<p>A set of properties specified within a configuration classification.</p>",
  ).nullish(),
});

const Ec2InstanceAttributes: z.ZodType = z.looseObject({
  "additionalMasterSecurityGroups": z.array(z.string()).describe(
    "<p>A list of additional Amazon EC2 security group IDs for the master node.</p>",
  ).nullish(),
  "additionalSlaveSecurityGroups": z.array(z.string()).describe(
    "<p>A list of additional Amazon EC2 security group IDs for the core and task nodes.</p>",
  ).nullish(),
  "ec2AvailabilityZone": z.string().describe(
    "<p>The Availability Zone in which the cluster will run. </p>",
  ).nullish(),
  "ec2KeyName": z.string().describe(
    "<p>The name of the Amazon EC2 key pair to use when connecting with SSH into the master node as a user named 'hadoop'.</p>",
  ).nullish(),
  "ec2SubnetId": z.string().describe(
    "<p>Set this parameter to the identifier of the Amazon VPC subnet where you want the cluster to launch. If you do not specify this value, and your account supports EC2-Classic, the cluster launches in EC2-Classic.</p>",
  ).nullish(),
  "emrManagedMasterSecurityGroup": z.string().describe(
    "<p>The identifier of the Amazon EC2 security group for the master node.</p>",
  ).nullish(),
  "emrManagedSlaveSecurityGroup": z.string().describe(
    "<p>The identifier of the Amazon EC2 security group for the core and task nodes.</p>",
  ).nullish(),
  "iamInstanceProfile": z.string().describe(
    "<p>The IAM role that was specified when the cluster was launched. The Amazon EC2 instances of the cluster assume this role.</p>",
  ).nullish(),
  "requestedEc2AvailabilityZones": z.array(z.string()).describe(
    "<p>Applies to clusters configured with the instance fleets option. Specifies one or more Availability Zones in which to launch Amazon EC2 cluster instances when the EC2-Classic network configuration is supported. Amazon EMR chooses the Availability Zone with the best fit from among the list of <code>RequestedEc2AvailabilityZones</code>, and then launches all cluster instances within that Availability Zone. If you do not specify this value, Amazon EMR chooses the Availability Zone for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.</p>",
  ).nullish(),
  "requestedEc2SubnetIds": z.array(z.string()).describe(
    "<p>Applies to clusters configured with the instance fleets option. Specifies the unique identifier of one or more Amazon EC2 subnets in which to launch Amazon EC2 cluster instances. Subnets must exist within the same VPC. Amazon EMR chooses the Amazon EC2 subnet with the best fit from among the list of <code>RequestedEc2SubnetIds</code>, and then launches all cluster instances within that Subnet. If this value is not specified, and the account and Region support EC2-Classic networks, the cluster launches instances in the EC2-Classic network and uses <code>RequestedEc2AvailabilityZones</code> instead of this setting. If EC2-Classic is not supported, and no Subnet is specified, Amazon EMR chooses the subnet for you. <code>RequestedEc2SubnetIDs</code> and <code>RequestedEc2AvailabilityZones</code> cannot be specified together.</p>",
  ).nullish(),
  "serviceAccessSecurityGroup": z.string().describe(
    "<p>The identifier of the Amazon EC2 security group for the Amazon EMR service to access clusters in VPC private subnets.</p>",
  ).nullish(),
});

const InstanceCollectionTypeEnumValue: z.ZodType = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const KerberosAttributes: z.ZodType = z.looseObject({
  "adDomainJoinPassword": z.string().meta({ sensitive: true }).describe(
    "<p>The Active Directory password for <code>ADDomainJoinUser</code>.</p>",
  ).nullish(),
  "adDomainJoinUser": z.string().describe(
    "<p>Required only when establishing a cross-realm trust with an Active Directory domain. A user with sufficient privileges to join resources to the domain.</p>",
  ).nullish(),
  "crossRealmTrustPrincipalPassword": z.string().meta({ sensitive: true })
    .describe(
      "<p>Required only when establishing a cross-realm trust with a KDC in a different realm. The cross-realm principal password, which must be identical across realms.</p>",
    ).nullish(),
  "kdcAdminPassword": z.string().meta({ sensitive: true }).describe(
    "<p>The password used within the cluster for the kadmin service on the cluster-dedicated KDC, which maintains Kerberos principals, password policies, and keytabs for the cluster.</p>",
  ).nullish(),
  "realm": z.string().describe(
    "<p>The name of the Kerberos realm to which all nodes in a cluster belong. For example, <code>EC2.INTERNAL</code>. </p>",
  ).nullish(),
});

const InstanceRoleTypeEnumValue: z.ZodType = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const PlacementGroupStrategyEnumValue: z.ZodType = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const PlacementGroupConfig: z.ZodType = z.looseObject({
  "instanceRole": InstanceRoleTypeEnumValue.describe(
    "<p>Role of the instance in the cluster.</p> <p>Starting with Amazon EMR release 5.23.0, the only supported instance role is <code>MASTER</code>.</p>",
  ).nullish(),
  "placementStrategy": PlacementGroupStrategyEnumValue.describe(
    "<p>Amazon EC2 Placement Group strategy associated with instance role.</p> <p>Starting with Amazon EMR release 5.23.0, the only supported placement strategy is <code>SPREAD</code> for the <code>MASTER</code> instance role.</p>",
  ).nullish(),
});

const RepoUpgradeOnBootEnumValue: z.ZodType = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ScaleDownBehaviorEnumValue: z.ZodType = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ErrorDetail: z.ZodType = z.looseObject({
  "errorCode": z.string().describe(
    "<p>The name or code associated with the error.</p>",
  ).nullish(),
  "errorData": z.array(z.unknown()).describe(
    "<p>A list of key value pairs that provides contextual information about why an error occured.</p>",
  ).nullish(),
  "errorMessage": z.string().describe(
    "<p>A message that describes the error.</p>",
  ).nullish(),
});

const ClusterStateEnumValue: z.ZodType = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ClusterStateChangeReasonCodeEnumValue: z.ZodType = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ClusterStateChangeReason: z.ZodType = z.looseObject({
  "code": ClusterStateChangeReasonCodeEnumValue.describe(
    "<p>The programmatic code for the state change reason.</p>",
  ).nullish(),
  "message": z.string().describe(
    "<p>The descriptive message for the state change reason.</p>",
  ).nullish(),
});

const ClusterTimeline: z.ZodType = z.looseObject({
  "creationDateTime": z.string().describe(
    "<p>The creation date and time of the cluster.</p>",
  ).nullish(),
  "endDateTime": z.string().describe(
    "<p>The date and time when the cluster was terminated.</p>",
  ).nullish(),
  "readyDateTime": z.string().describe(
    "<p>The date and time when the cluster was ready to run steps.</p>",
  ).nullish(),
});

const ClusterStatus: z.ZodType = z.looseObject({
  "errorDetails": z.array(ErrorDetail).describe(
    "<p>A list of tuples that provides information about the errors that caused a cluster to terminate. This structure can contain up to 10 different <code>ErrorDetail</code> tuples.</p>",
  ).nullish(),
  "state": ClusterStateEnumValue.describe(
    "<p>The current state of the cluster.</p>",
  ).nullish(),
  "stateChangeReason": ClusterStateChangeReason.describe(
    "<p>The reason for the cluster status change.</p>",
  ).nullish(),
  "timeline": ClusterTimeline.describe(
    "<p>A timeline that represents the status of a cluster over the lifetime of the cluster.</p>",
  ).nullish(),
});

const Tag: z.ZodType = z.looseObject({
  "key": z.string().describe(
    "<p>A user-defined key, which is the minimum required information for a valid tag. For more information, see <a href='https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html'>Tag</a>. </p>",
  ).nullish(),
  "value": z.string().describe(
    "<p>A user-defined value, which is optional in a tag. For more information, see <a href='https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html'>Tag Clusters</a>. </p>",
  ).nullish(),
});

const AwsEmrClusterProperties: z.ZodType = z.looseObject({
  "applications": z.array(Application).describe(
    "<p>The applications installed on this cluster.</p>",
  ).nullish(),
  "autoScalingRole": z.string().describe(
    "<p>An IAM role for automatic scaling policies. The default role is <code>EMR_AutoScaling_DefaultRole</code>. The IAM role provides permissions that the automatic scaling feature requires to launch and terminate Amazon EC2 instances in an instance group.</p>",
  ).nullish(),
  "autoTerminate": z.boolean().describe(
    "<p>Specifies whether the cluster should terminate after completing all steps.</p>",
  ).nullish(),
  "clusterArn": z.string().describe(
    "<p>The Amazon Resource Name of the cluster.</p>",
  ).nullish(),
  "configurations": z.array(Configuration).describe(
    "<p>Applies only to Amazon EMR releases 4.x and later. The list of configurations that are supplied to the Amazon EMR cluster.</p>",
  ).nullish(),
  "customAmiId": z.string().describe(
    "<p>Available only in Amazon EMR releases 5.7.0 and later. The ID of a custom Amazon EBS-backed Linux AMI if the cluster uses a custom AMI.</p>",
  ).nullish(),
  "ebsRootVolumeIops": z.number().int().describe(
    "<p>The IOPS, of the Amazon EBS root device volume of the Linux AMI that is used for each Amazon EC2 instance. Available in Amazon EMR releases 6.15.0 and later.</p>",
  ).nullish(),
  "ebsRootVolumeSize": z.number().int().describe(
    "<p>The size, in GiB, of the Amazon EBS root device volume of the Linux AMI that is used for each Amazon EC2 instance. Available in Amazon EMR releases 4.x and later.</p>",
  ).nullish(),
  "ebsRootVolumeThroughput": z.number().int().describe(
    "<p>The throughput, in MiB/s, of the Amazon EBS root device volume of the Linux AMI that is used for each Amazon EC2 instance. Available in Amazon EMR releases 6.15.0 and later.</p>",
  ).nullish(),
  "ec2InstanceAttributes": Ec2InstanceAttributes.describe(
    "<p>Provides information about the Amazon EC2 instances in a cluster grouped by category. For example, key name, subnet ID, IAM instance profile, and so on.</p>",
  ).nullish(),
  "id": z.string().describe("<p>The unique identifier for the cluster.</p>")
    .nullish(),
  "instanceCollectionType": InstanceCollectionTypeEnumValue.describe(
    "<note> <p>The instance fleet configuration is available only in Amazon EMR releases 4.8.0 and later, excluding 5.0.x versions.</p> </note> <p>The instance group configuration of the cluster. A value of <code>INSTANCE_GROUP</code> indicates a uniform instance group configuration. A value of <code>INSTANCE_FLEET</code> indicates an instance fleets configuration.</p>",
  ).nullish(),
  "kerberosAttributes": KerberosAttributes.describe(
    "<p>Attributes for Kerberos configuration when Kerberos authentication is enabled using a security configuration. For more information see <a href='https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-kerberos.html'>Use Kerberos Authentication</a> in the <i>Amazon EMR Management Guide</i>.</p>",
  ).nullish(),
  "logEncryptionKmsKeyId": z.string().describe(
    "<p> The KMS key used for encrypting log files. This attribute is only available with Amazon EMR 5.30.0 and later, excluding Amazon EMR 6.0.0. </p>",
  ).nullish(),
  "logUri": z.string().describe(
    "<p>The path to the Amazon S3 location where logs for this cluster are stored.</p>",
  ).nullish(),
  "masterPublicDnsName": z.string().describe(
    "<p>The DNS name of the master node. If the cluster is on a private subnet, this is the private DNS name. On a public subnet, this is the public DNS name.</p>",
  ).nullish(),
  "name": z.string().describe(
    "<p>The name of the cluster. This parameter can't contain the characters &lt;, &gt;, $, |, or ` (backtick).</p>",
  ).nullish(),
  "normalizedInstanceHours": z.number().int().describe(
    "<p>An approximation of the cost of the cluster, represented in m1.small/hours. This value is incremented one time for every hour an m1.small instance runs. Larger instances are weighted more, so an Amazon EC2 instance that is roughly four times more expensive would result in the normalized instance hours being incremented by four. This result is only an approximation and does not reflect the actual billing rate.</p>",
  ).nullish(),
  "osReleaseLabel": z.string().describe(
    "<p>The Amazon Linux release specified in a cluster launch RunJobFlow request. If no Amazon Linux release was specified, the default Amazon Linux release is shown in the response.</p>",
  ).nullish(),
  "outpostArn": z.string().describe(
    "<p> The Amazon Resource Name (ARN) of the Outpost where the cluster is launched. </p>",
  ).nullish(),
  "placementGroups": z.array(PlacementGroupConfig).describe(
    "<p>Placement group configured for an Amazon EMR cluster.</p>",
  ).nullish(),
  "releaseLabel": z.string().describe(
    "<p>The Amazon EMR release label, which determines the version of open-source application packages installed on the cluster. Release labels are in the form <code>emr-x.x.x</code>, where x.x.x is an Amazon EMR release version such as <code>emr-5.14.0</code>. For more information about Amazon EMR release versions and included application versions and features, see <a href='https://docs.aws.amazon.com/emr/latest/ReleaseGuide/'>https://docs.aws.amazon.com/emr/latest/ReleaseGuide/</a>. The release label applies only to Amazon EMR releases version 4.0 and later. Earlier versions use <code>AmiVersion</code>.</p>",
  ).nullish(),
  "repoUpgradeOnBoot": RepoUpgradeOnBootEnumValue.describe(
    "<p>Applies only when <code>CustomAmiID</code> is used. Specifies the type of updates that the Amazon Linux AMI package repositories apply when an instance boots using the AMI.</p>",
  ).nullish(),
  "requestedAmiVersion": z.string().describe(
    "<p>The AMI version requested for this cluster.</p>",
  ).nullish(),
  "runningAmiVersion": z.string().describe(
    "<p>The AMI version running on this cluster.</p>",
  ).nullish(),
  "scaleDownBehavior": ScaleDownBehaviorEnumValue.describe(
    "<p>The way that individual Amazon EC2 instances terminate when an automatic scale-in activity occurs or an instance group is resized. <code>TERMINATE_AT_INSTANCE_HOUR</code> indicates that Amazon EMR terminates nodes at the instance-hour boundary, regardless of when the request to terminate the instance was submitted. This option is only available with Amazon EMR 5.1.0 and later and is the default for clusters created using that version. <code>TERMINATE_AT_TASK_COMPLETION</code> indicates that Amazon EMR adds nodes to a deny list and drains tasks from nodes before terminating the Amazon EC2 instances, regardless of the instance-hour boundary. With either behavior, Amazon EMR removes the least active nodes first and blocks instance termination if it could lead to HDFS corruption. <code>TERMINATE_AT_TASK_COMPLETION</code> is available only in Amazon EMR releases 4.1.0 and later, and is the default for versions of Amazon EMR earlier than 5.1.0.</p>",
  ).nullish(),
  "securityConfiguration": z.string().describe(
    "<p>The name of the security configuration applied to the cluster.</p>",
  ).nullish(),
  "serviceRole": z.string().describe(
    "<p>The IAM role that Amazon EMR assumes in order to access Amazon Web Services resources on your behalf.</p>",
  ).nullish(),
  "status": ClusterStatus.describe(
    "<p>The current status details about the cluster.</p>",
  ).nullish(),
  "stepConcurrencyLevel": z.number().int().describe(
    "<p>Specifies the number of steps that can be executed concurrently.</p>",
  ).nullish(),
  "tags": z.array(Tag).describe(
    "<p>A list of tags associated with a cluster.</p>",
  ).nullish(),
  "terminationProtected": z.boolean().describe(
    "<p>Indicates whether Amazon EMR will lock the cluster to prevent the Amazon EC2 instances from being terminated by an API call or user intervention, or in the event of a cluster error.</p>",
  ).nullish(),
  "unhealthyNodeReplacement": z.boolean().describe(
    "<p>Indicates whether Amazon EMR should gracefully replace Amazon EC2 core instances that have degraded within the cluster.</p>",
  ).nullish(),
  "visibleToAllUsers": z.boolean().describe(
    "<p>Indicates whether the cluster is visible to IAM principals in the Amazon Web Services account associated with the cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform Amazon EMR cluster actions on the cluster that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform Amazon EMR actions, regardless of IAM permissions policies attached to other IAM principals.</p> <p>The default value is <code>true</code> if a value is not provided when creating a cluster using the Amazon EMR API <a>RunJobFlow</a> command, the CLI <a href='https://docs.aws.amazon.com/cli/latest/reference/emr/create-cluster.html'>create-cluster</a> command, or the Amazon Web Services Management Console.</p>",
  ).nullish(),
});

const EmrClusterProperties: z.ZodType = z.looseObject({
  "awsProperties": AwsEmrClusterProperties.describe("AWS Properties").nullish(),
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

const EmrCluster: z.ZodType = z.looseObject({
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
  "properties": EmrClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": EmrClusterPropertiesCreate.nullish(),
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
  "name": z.string().describe("Name of the emr-cluster (path parameter name).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": EmrClusterPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/emrClusters. Registered at `@swamp/azure/awsconnector/emr-cluster`. */
export const model = {
  type: "@swamp/azure/awsconnector/emr-cluster",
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
      description: "Microsoft.AwsConnector/emrClusters as last read from Azure",
      schema: EmrCluster,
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
      description: "A emr-cluster found by list, named from its ARM ID",
      schema: EmrCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the emr-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a EmrCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the emr-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a EmrCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a EmrCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List emr-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
