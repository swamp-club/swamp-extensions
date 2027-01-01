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

// Auto-generated extension model for @swamp/azure/awsconnector/redshift-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/redshiftClusters.
 *
 * Get a RedshiftCluster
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/redshiftClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/redshiftClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/redshiftClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/redshiftClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/redshiftClusters",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/redshiftClusters",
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
    "resourceType": "redshiftClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/redshiftClusters/{name}",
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

const EndpointInput = z.object({
  "address": z.string().describe("Property address").nullish(),
  "port": z.string().describe("Property port").nullish(),
});

const LoggingPropertiesInput = z.object({
  "bucketName": z.string().describe("Property bucketName").nullish(),
  "s3KeyPrefix": z.string().describe("Property s3KeyPrefix").nullish(),
});

const TagInput = z.object({
  "key": z.string().describe(
    "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
  "value": z.string().describe(
    "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
});

const AwsRedshiftClusterPropertiesInput = z.object({
  "allowVersionUpgrade": z.boolean().describe(
    "Major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster. Default value is True",
  ).nullish(),
  "aquaConfigurationStatus": z.string().describe(
    "The value represents how the cluster is configured to use AQUA (Advanced Query Accelerator) after the cluster is restored. Possible values include the following.enabled - Use AQUA if it is available for the current Region and Amazon Redshift node type.disabled - Don't use AQUA.auto - Amazon Redshift determines whether to use AQUA.",
  ).nullish(),
  "automatedSnapshotRetentionPeriod": z.number().int().describe(
    "The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Default value is 1",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "The EC2 Availability Zone (AZ) in which you want Amazon Redshift to provision the cluster. Default: A random, system-chosen Availability Zone in the region that is specified by the endpoint",
  ).nullish(),
  "availabilityZoneRelocation": z.boolean().describe(
    "The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster modification is complete.",
  ).nullish(),
  "availabilityZoneRelocationStatus": z.string().describe(
    "The availability zone relocation status of the cluster",
  ).nullish(),
  "classic": z.boolean().describe(
    "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to false , the resize type is elastic.",
  ).nullish(),
  "clusterIdentifier": z.string().describe(
    "A unique identifier for the cluster. You use this identifier to refer to the cluster for any subsequent cluster operations such as deleting or modifying. All alphabetical characters must be lower case, no hypens at the end, no two consecutive hyphens. Cluster name should be unique for all clusters within an AWS account",
  ).nullish(),
  "clusterNamespaceArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the cluster namespace.",
  ).nullish(),
  "clusterParameterGroupName": z.string().describe(
    "The name of the parameter group to be associated with this cluster.",
  ).nullish(),
  "clusterSecurityGroups": z.array(z.string()).describe(
    "A list of security groups to be associated with this cluster.",
  ).nullish(),
  "clusterSubnetGroupName": z.string().describe(
    "The name of a cluster subnet group to be associated with this cluster.",
  ).nullish(),
  "clusterType": z.string().describe(
    "The type of the cluster. When cluster type is specified as single-node, the NumberOfNodes parameter is not required and if multi-node, the NumberOfNodes parameter is required",
  ).nullish(),
  "clusterVersion": z.string().describe(
    "The version of the Amazon Redshift engine software that you want to deploy on the cluster.The version selected runs on all the nodes in the cluster.",
  ).nullish(),
  "dbName": z.string().describe(
    "The name of the first database to be created when the cluster is created. To create additional databases after the cluster is created, connect to the cluster with a SQL client and use SQL commands to create a database.",
  ).nullish(),
  "deferMaintenance": z.boolean().describe(
    "A boolean indicating whether to enable the deferred maintenance window.",
  ).nullish(),
  "deferMaintenanceDuration": z.number().int().describe(
    "An integer indicating the duration of the maintenance window in days. If you specify a duration, you can't specify an end time. The duration must be 45 days or less.",
  ).nullish(),
  "deferMaintenanceEndTime": z.string().describe(
    "A timestamp indicating end time for the deferred maintenance window. If you specify an end time, you can't specify a duration.",
  ).nullish(),
  "deferMaintenanceIdentifier": z.string().describe(
    "A unique identifier for the deferred maintenance window.",
  ).nullish(),
  "deferMaintenanceStartTime": z.string().describe(
    "A timestamp indicating the start time for the deferred maintenance window.",
  ).nullish(),
  "destinationRegion": z.string().describe(
    "The destination AWS Region that you want to copy snapshots to. Constraints: Must be the name of a valid AWS Region. For more information, see Regions and Endpoints in the Amazon Web Services [https://docs.aws.amazon.com/general/latest/gr/rande.html#redshift_region] General Reference",
  ).nullish(),
  "elasticIp": z.string().describe(
    "The Elastic IP (EIP) address for the cluster.",
  ).nullish(),
  "encrypted": z.boolean().describe(
    "If true, the data in the cluster is encrypted at rest.",
  ).nullish(),
  "endpoint": EndpointInput.describe("Property endpoint").nullish(),
  "enhancedVpcRouting": z.boolean().describe(
    "An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see Enhanced VPC Routing in the Amazon Redshift Cluster Management Guide.If this option is true , enhanced VPC routing is enabled.Default: false",
  ).nullish(),
  "hsmClientCertificateIdentifier": z.string().describe(
    "Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM",
  ).nullish(),
  "hsmConfigurationIdentifier": z.string().describe(
    "Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.",
  ).nullish(),
  "iamRoles": z.array(z.string()).describe(
    "A list of AWS Identity and Access Management (IAM) roles that can be used by the cluster to access other AWS services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. You can supply up to 50 IAM roles in a single request",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "The AWS Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.",
  ).nullish(),
  "loggingProperties": LoggingPropertiesInput.describe(
    "Property loggingProperties",
  ).nullish(),
  "maintenanceTrackName": z.string().describe(
    "The name for the maintenance track that you want to assign for the cluster. This name change is asynchronous. The new track name stays in the PendingModifiedValues for the cluster until the next maintenance window. When the maintenance track changes, the cluster is switched to the latest cluster release available for the maintenance track. At this point, the maintenance track name is applied.",
  ).nullish(),
  "manageMasterPassword": z.boolean().describe(
    "A boolean indicating if the redshift cluster's admin user credentials is managed by Redshift or not. You can't use MasterUserPassword if ManageMasterPassword is true. If ManageMasterPassword is false or not set, Amazon Redshift uses MasterUserPassword for the admin user account's password.",
  ).nullish(),
  "manualSnapshotRetentionPeriod": z.number().int().describe(
    "The number of days to retain newly copied snapshots in the destination AWS Region after they are copied from the source AWS Region. If the value is -1, the manual snapshot is retained indefinitely.The value must be either -1 or an integer between 1 and 3,653.",
  ).nullish(),
  "masterPasswordSecretArn": z.string().describe(
    "The Amazon Resource Name (ARN) for the cluster's admin user credentials secret.",
  ).nullish(),
  "masterPasswordSecretKmsKeyId": z.string().describe(
    "The ID of the Key Management Service (KMS) key used to encrypt and store the cluster's admin user credentials secret.",
  ).nullish(),
  "masterUserPassword": z.string().meta({ sensitive: true }).describe(
    "The password associated with the master user account for the cluster that is being created. You can't use MasterUserPassword if ManageMasterPassword is true. Password must be between 8 and 64 characters in length, should have at least one uppercase letter.Must contain at least one lowercase letter.Must contain one number.Can be any printable ASCII character.",
  ).nullish(),
  "masterUsername": z.string().describe(
    "The user name associated with the master user account for the cluster that is being created. The user name can't be PUBLIC and first character must be a letter.",
  ).nullish(),
  "multiAZ": z.boolean().describe(
    "A boolean indicating if the redshift cluster is multi-az or not. If you don't provide this parameter or set the value to false, the redshift cluster will be single-az.",
  ).nullish(),
  "namespaceResourcePolicy": z.unknown().describe(
    "The namespace resource policy document that will be attached to a Redshift cluster.",
  ).nullish(),
  "nodeType": z.string().describe(
    "The node type to be provisioned for the cluster.Valid Values: ds2.xlarge | ds2.8xlarge | dc1.large | dc1.8xlarge | dc2.large | dc2.8xlarge | ra3.4xlarge | ra3.16xlarge",
  ).nullish(),
  "numberOfNodes": z.number().int().describe(
    "The number of compute nodes in the cluster. This parameter is required when the ClusterType parameter is specified as multi-node.",
  ).nullish(),
  "ownerAccount": z.string().describe("Property ownerAccount").nullish(),
  "port": z.number().int().describe(
    "The port number on which the cluster accepts incoming connections. The cluster is accessible only via the JDBC and ODBC connection strings",
  ).nullish(),
  "preferredMaintenanceWindow": z.string().describe(
    "The weekly time range (in UTC) during which automated cluster maintenance can occur.",
  ).nullish(),
  "publiclyAccessible": z.boolean().describe(
    "If true, the cluster can be accessed from a public network.",
  ).nullish(),
  "resourceAction": z.string().describe(
    "The Redshift operation to be performed. Resource Action supports pause-cluster, resume-cluster, failover-primary-compute APIs",
  ).nullish(),
  "revisionTarget": z.string().describe(
    "The identifier of the database revision. You can retrieve this value from the response to the DescribeClusterDbRevisions request.",
  ).nullish(),
  "rotateEncryptionKey": z.boolean().describe(
    "A boolean indicating if we want to rotate Encryption Keys.",
  ).nullish(),
  "snapshotClusterIdentifier": z.string().describe(
    "The name of the cluster the source snapshot was created from. This parameter is required if your IAM user has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.",
  ).nullish(),
  "snapshotCopyGrantName": z.string().describe(
    "The name of the snapshot copy grant to use when snapshots of an AWS KMS-encrypted cluster are copied to the destination region.",
  ).nullish(),
  "snapshotCopyManual": z.boolean().describe(
    "Indicates whether to apply the snapshot retention period to newly copied manual snapshots instead of automated snapshots.",
  ).nullish(),
  "snapshotCopyRetentionPeriod": z.number().int().describe(
    "The number of days to retain automated snapshots in the destination region after they are copied from the source region.  Default is 7.  Constraints: Must be at least 1 and no more than 35.",
  ).nullish(),
  "snapshotIdentifier": z.string().describe(
    "The name of the snapshot from which to create the new cluster. This parameter isn't case sensitive.",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "The list of tags for the cluster parameter group.",
  ).nullish(),
  "vpcSecurityGroupIds": z.array(z.string()).describe(
    "A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.",
  ).nullish(),
});

const RedshiftClusterPropertiesInput = z.object({
  "awsProperties": AwsRedshiftClusterPropertiesInput.describe("AWS Properties")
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

const EndpointCreate: z.ZodType = z.object({
  "address": z.string().nullish(),
  "port": z.string().nullish(),
});

const LoggingPropertiesCreate: z.ZodType = z.object({
  "bucketName": z.string().nullish(),
  "s3KeyPrefix": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsRedshiftClusterPropertiesCreate: z.ZodType = z.object({
  "allowVersionUpgrade": z.boolean().nullish(),
  "aquaConfigurationStatus": z.string().nullish(),
  "automatedSnapshotRetentionPeriod": z.number().int().nullish(),
  "availabilityZone": z.string().nullish(),
  "availabilityZoneRelocation": z.boolean().nullish(),
  "availabilityZoneRelocationStatus": z.string().nullish(),
  "classic": z.boolean().nullish(),
  "clusterIdentifier": z.string().nullish(),
  "clusterNamespaceArn": z.string().nullish(),
  "clusterParameterGroupName": z.string().nullish(),
  "clusterSecurityGroups": z.array(z.string()).nullish(),
  "clusterSubnetGroupName": z.string().nullish(),
  "clusterType": z.string().nullish(),
  "clusterVersion": z.string().nullish(),
  "dbName": z.string().nullish(),
  "deferMaintenance": z.boolean().nullish(),
  "deferMaintenanceDuration": z.number().int().nullish(),
  "deferMaintenanceEndTime": z.string().nullish(),
  "deferMaintenanceIdentifier": z.string().nullish(),
  "deferMaintenanceStartTime": z.string().nullish(),
  "destinationRegion": z.string().nullish(),
  "elasticIp": z.string().nullish(),
  "encrypted": z.boolean().nullish(),
  "endpoint": EndpointCreate.nullish(),
  "enhancedVpcRouting": z.boolean().nullish(),
  "hsmClientCertificateIdentifier": z.string().nullish(),
  "hsmConfigurationIdentifier": z.string().nullish(),
  "iamRoles": z.array(z.string()).nullish(),
  "kmsKeyId": z.string().nullish(),
  "loggingProperties": LoggingPropertiesCreate.nullish(),
  "maintenanceTrackName": z.string().nullish(),
  "manageMasterPassword": z.boolean().nullish(),
  "manualSnapshotRetentionPeriod": z.number().int().nullish(),
  "masterPasswordSecretArn": z.string().nullish(),
  "masterPasswordSecretKmsKeyId": z.string().nullish(),
  "masterUserPassword": z.string().nullish(),
  "masterUsername": z.string().nullish(),
  "multiAZ": z.boolean().nullish(),
  "namespaceResourcePolicy": z.unknown().nullish(),
  "nodeType": z.string().nullish(),
  "numberOfNodes": z.number().int().nullish(),
  "ownerAccount": z.string().nullish(),
  "port": z.number().int().nullish(),
  "preferredMaintenanceWindow": z.string().nullish(),
  "publiclyAccessible": z.boolean().nullish(),
  "resourceAction": z.string().nullish(),
  "revisionTarget": z.string().nullish(),
  "rotateEncryptionKey": z.boolean().nullish(),
  "snapshotClusterIdentifier": z.string().nullish(),
  "snapshotCopyGrantName": z.string().nullish(),
  "snapshotCopyManual": z.boolean().nullish(),
  "snapshotCopyRetentionPeriod": z.number().int().nullish(),
  "snapshotIdentifier": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "vpcSecurityGroupIds": z.array(z.string()).nullish(),
});

const RedshiftClusterPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsRedshiftClusterPropertiesCreate.nullish(),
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

const Endpoint = z.looseObject({
  "address": z.string().describe("Property address").nullish(),
  "port": z.string().describe("Property port").nullish(),
});

const LoggingProperties = z.looseObject({
  "bucketName": z.string().describe("Property bucketName").nullish(),
  "s3KeyPrefix": z.string().describe("Property s3KeyPrefix").nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe(
    "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
  "value": z.string().describe(
    "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
});

const AwsRedshiftClusterProperties = z.looseObject({
  "allowVersionUpgrade": z.boolean().describe(
    "Major version upgrades can be applied during the maintenance window to the Amazon Redshift engine that is running on the cluster. Default value is True",
  ).nullish(),
  "aquaConfigurationStatus": z.string().describe(
    "The value represents how the cluster is configured to use AQUA (Advanced Query Accelerator) after the cluster is restored. Possible values include the following.enabled - Use AQUA if it is available for the current Region and Amazon Redshift node type.disabled - Don't use AQUA.auto - Amazon Redshift determines whether to use AQUA.",
  ).nullish(),
  "automatedSnapshotRetentionPeriod": z.number().int().describe(
    "The number of days that automated snapshots are retained. If the value is 0, automated snapshots are disabled. Default value is 1",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "The EC2 Availability Zone (AZ) in which you want Amazon Redshift to provision the cluster. Default: A random, system-chosen Availability Zone in the region that is specified by the endpoint",
  ).nullish(),
  "availabilityZoneRelocation": z.boolean().describe(
    "The option to enable relocation for an Amazon Redshift cluster between Availability Zones after the cluster modification is complete.",
  ).nullish(),
  "availabilityZoneRelocationStatus": z.string().describe(
    "The availability zone relocation status of the cluster",
  ).nullish(),
  "classic": z.boolean().describe(
    "A boolean value indicating whether the resize operation is using the classic resize process. If you don't provide this parameter or set the value to false , the resize type is elastic.",
  ).nullish(),
  "clusterIdentifier": z.string().describe(
    "A unique identifier for the cluster. You use this identifier to refer to the cluster for any subsequent cluster operations such as deleting or modifying. All alphabetical characters must be lower case, no hypens at the end, no two consecutive hyphens. Cluster name should be unique for all clusters within an AWS account",
  ).nullish(),
  "clusterNamespaceArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the cluster namespace.",
  ).nullish(),
  "clusterParameterGroupName": z.string().describe(
    "The name of the parameter group to be associated with this cluster.",
  ).nullish(),
  "clusterSecurityGroups": z.array(z.string()).describe(
    "A list of security groups to be associated with this cluster.",
  ).nullish(),
  "clusterSubnetGroupName": z.string().describe(
    "The name of a cluster subnet group to be associated with this cluster.",
  ).nullish(),
  "clusterType": z.string().describe(
    "The type of the cluster. When cluster type is specified as single-node, the NumberOfNodes parameter is not required and if multi-node, the NumberOfNodes parameter is required",
  ).nullish(),
  "clusterVersion": z.string().describe(
    "The version of the Amazon Redshift engine software that you want to deploy on the cluster.The version selected runs on all the nodes in the cluster.",
  ).nullish(),
  "dbName": z.string().describe(
    "The name of the first database to be created when the cluster is created. To create additional databases after the cluster is created, connect to the cluster with a SQL client and use SQL commands to create a database.",
  ).nullish(),
  "deferMaintenance": z.boolean().describe(
    "A boolean indicating whether to enable the deferred maintenance window.",
  ).nullish(),
  "deferMaintenanceDuration": z.number().int().describe(
    "An integer indicating the duration of the maintenance window in days. If you specify a duration, you can't specify an end time. The duration must be 45 days or less.",
  ).nullish(),
  "deferMaintenanceEndTime": z.string().describe(
    "A timestamp indicating end time for the deferred maintenance window. If you specify an end time, you can't specify a duration.",
  ).nullish(),
  "deferMaintenanceIdentifier": z.string().describe(
    "A unique identifier for the deferred maintenance window.",
  ).nullish(),
  "deferMaintenanceStartTime": z.string().describe(
    "A timestamp indicating the start time for the deferred maintenance window.",
  ).nullish(),
  "destinationRegion": z.string().describe(
    "The destination AWS Region that you want to copy snapshots to. Constraints: Must be the name of a valid AWS Region. For more information, see Regions and Endpoints in the Amazon Web Services [https://docs.aws.amazon.com/general/latest/gr/rande.html#redshift_region] General Reference",
  ).nullish(),
  "elasticIp": z.string().describe(
    "The Elastic IP (EIP) address for the cluster.",
  ).nullish(),
  "encrypted": z.boolean().describe(
    "If true, the data in the cluster is encrypted at rest.",
  ).nullish(),
  "endpoint": Endpoint.describe("Property endpoint").nullish(),
  "enhancedVpcRouting": z.boolean().describe(
    "An option that specifies whether to create the cluster with enhanced VPC routing enabled. To create a cluster that uses enhanced VPC routing, the cluster must be in a VPC. For more information, see Enhanced VPC Routing in the Amazon Redshift Cluster Management Guide.If this option is true , enhanced VPC routing is enabled.Default: false",
  ).nullish(),
  "hsmClientCertificateIdentifier": z.string().describe(
    "Specifies the name of the HSM client certificate the Amazon Redshift cluster uses to retrieve the data encryption keys stored in an HSM",
  ).nullish(),
  "hsmConfigurationIdentifier": z.string().describe(
    "Specifies the name of the HSM configuration that contains the information the Amazon Redshift cluster can use to retrieve and store keys in an HSM.",
  ).nullish(),
  "iamRoles": z.array(z.string()).describe(
    "A list of AWS Identity and Access Management (IAM) roles that can be used by the cluster to access other AWS services. You must supply the IAM roles in their Amazon Resource Name (ARN) format. You can supply up to 50 IAM roles in a single request",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "The AWS Key Management Service (KMS) key ID of the encryption key that you want to use to encrypt data in the cluster.",
  ).nullish(),
  "loggingProperties": LoggingProperties.describe("Property loggingProperties")
    .nullish(),
  "maintenanceTrackName": z.string().describe(
    "The name for the maintenance track that you want to assign for the cluster. This name change is asynchronous. The new track name stays in the PendingModifiedValues for the cluster until the next maintenance window. When the maintenance track changes, the cluster is switched to the latest cluster release available for the maintenance track. At this point, the maintenance track name is applied.",
  ).nullish(),
  "manageMasterPassword": z.boolean().describe(
    "A boolean indicating if the redshift cluster's admin user credentials is managed by Redshift or not. You can't use MasterUserPassword if ManageMasterPassword is true. If ManageMasterPassword is false or not set, Amazon Redshift uses MasterUserPassword for the admin user account's password.",
  ).nullish(),
  "manualSnapshotRetentionPeriod": z.number().int().describe(
    "The number of days to retain newly copied snapshots in the destination AWS Region after they are copied from the source AWS Region. If the value is -1, the manual snapshot is retained indefinitely.The value must be either -1 or an integer between 1 and 3,653.",
  ).nullish(),
  "masterPasswordSecretArn": z.string().describe(
    "The Amazon Resource Name (ARN) for the cluster's admin user credentials secret.",
  ).nullish(),
  "masterPasswordSecretKmsKeyId": z.string().describe(
    "The ID of the Key Management Service (KMS) key used to encrypt and store the cluster's admin user credentials secret.",
  ).nullish(),
  "masterUserPassword": z.string().meta({ sensitive: true }).describe(
    "The password associated with the master user account for the cluster that is being created. You can't use MasterUserPassword if ManageMasterPassword is true. Password must be between 8 and 64 characters in length, should have at least one uppercase letter.Must contain at least one lowercase letter.Must contain one number.Can be any printable ASCII character.",
  ).nullish(),
  "masterUsername": z.string().describe(
    "The user name associated with the master user account for the cluster that is being created. The user name can't be PUBLIC and first character must be a letter.",
  ).nullish(),
  "multiAZ": z.boolean().describe(
    "A boolean indicating if the redshift cluster is multi-az or not. If you don't provide this parameter or set the value to false, the redshift cluster will be single-az.",
  ).nullish(),
  "namespaceResourcePolicy": z.unknown().describe(
    "The namespace resource policy document that will be attached to a Redshift cluster.",
  ).nullish(),
  "nodeType": z.string().describe(
    "The node type to be provisioned for the cluster.Valid Values: ds2.xlarge | ds2.8xlarge | dc1.large | dc1.8xlarge | dc2.large | dc2.8xlarge | ra3.4xlarge | ra3.16xlarge",
  ).nullish(),
  "numberOfNodes": z.number().int().describe(
    "The number of compute nodes in the cluster. This parameter is required when the ClusterType parameter is specified as multi-node.",
  ).nullish(),
  "ownerAccount": z.string().describe("Property ownerAccount").nullish(),
  "port": z.number().int().describe(
    "The port number on which the cluster accepts incoming connections. The cluster is accessible only via the JDBC and ODBC connection strings",
  ).nullish(),
  "preferredMaintenanceWindow": z.string().describe(
    "The weekly time range (in UTC) during which automated cluster maintenance can occur.",
  ).nullish(),
  "publiclyAccessible": z.boolean().describe(
    "If true, the cluster can be accessed from a public network.",
  ).nullish(),
  "resourceAction": z.string().describe(
    "The Redshift operation to be performed. Resource Action supports pause-cluster, resume-cluster, failover-primary-compute APIs",
  ).nullish(),
  "revisionTarget": z.string().describe(
    "The identifier of the database revision. You can retrieve this value from the response to the DescribeClusterDbRevisions request.",
  ).nullish(),
  "rotateEncryptionKey": z.boolean().describe(
    "A boolean indicating if we want to rotate Encryption Keys.",
  ).nullish(),
  "snapshotClusterIdentifier": z.string().describe(
    "The name of the cluster the source snapshot was created from. This parameter is required if your IAM user has a policy containing a snapshot resource element that specifies anything other than * for the cluster name.",
  ).nullish(),
  "snapshotCopyGrantName": z.string().describe(
    "The name of the snapshot copy grant to use when snapshots of an AWS KMS-encrypted cluster are copied to the destination region.",
  ).nullish(),
  "snapshotCopyManual": z.boolean().describe(
    "Indicates whether to apply the snapshot retention period to newly copied manual snapshots instead of automated snapshots.",
  ).nullish(),
  "snapshotCopyRetentionPeriod": z.number().int().describe(
    "The number of days to retain automated snapshots in the destination region after they are copied from the source region.  Default is 7.  Constraints: Must be at least 1 and no more than 35.",
  ).nullish(),
  "snapshotIdentifier": z.string().describe(
    "The name of the snapshot from which to create the new cluster. This parameter isn't case sensitive.",
  ).nullish(),
  "tags": z.array(Tag).describe(
    "The list of tags for the cluster parameter group.",
  ).nullish(),
  "vpcSecurityGroupIds": z.array(z.string()).describe(
    "A list of Virtual Private Cloud (VPC) security groups to be associated with the cluster.",
  ).nullish(),
});

const RedshiftClusterProperties = z.looseObject({
  "awsProperties": AwsRedshiftClusterProperties.describe("AWS Properties")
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

const RedshiftCluster = z.looseObject({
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
  "properties": RedshiftClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": RedshiftClusterPropertiesCreate.nullish(),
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
    "Name of the redshift-cluster (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": RedshiftClusterPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/redshiftClusters. Registered at `@swamp/azure/awsconnector/redshift-cluster`. */
export const model = {
  type: "@swamp/azure/awsconnector/redshift-cluster",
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
        "Microsoft.AwsConnector/redshiftClusters as last read from Azure",
      schema: RedshiftCluster,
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
      description: "A redshift-cluster found by list, named from its ARM ID",
      schema: RedshiftCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the redshift-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a RedshiftCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the redshift-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a RedshiftCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a RedshiftCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List redshift-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
