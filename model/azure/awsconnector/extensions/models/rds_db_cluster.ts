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

// Auto-generated extension model for @swamp/azure/awsconnector/rds-db-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/rdsDBClusters.
 *
 * Get a RdsDBCluster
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBClusters",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/rdsDBClusters",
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
    "resourceType": "rdsDBClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBClusters/{name}",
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

const DBClusterRoleInput = z.object({
  "featureName": z.string().describe(
    "The name of the feature associated with the AWS Identity and Access Management (IAM) role. For the list of supported feature names, see DBEngineVersion in the Amazon RDS API Reference.",
  ).nullish(),
  "roleArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the IAM role that is associated with the DB cluster.",
  ).nullish(),
});

const EndpointInput = z.object({
  "address": z.string().describe("The connection endpoint for the DB cluster.")
    .nullish(),
  "port": z.string().describe(
    "The port number that will accept connections on this DB cluster.",
  ).nullish(),
});

const MasterUserSecretInput = z.object({
  "kmsKeyId": z.string().describe(
    "The AWS KMS key identifier that is used to encrypt the secret.",
  ).nullish(),
  "secretArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the secret.",
  ).nullish(),
});

const ReadEndpointInput = z.object({
  "address": z.string().describe("The reader endpoint for the DB cluster.")
    .nullish(),
});

const ScalingConfigurationInput = z.object({
  "autoPause": z.boolean().describe(
    "A value that indicates whether to allow or disallow automatic pause for an Aurora DB cluster in serverless DB engine mode. A DB cluster can be paused only when it's idle (it has no connections).",
  ).nullish(),
  "maxCapacity": z.number().int().describe(
    "The maximum capacity for an Aurora DB cluster in serverless DB engine mode.For Aurora MySQL, valid capacity values are 1, 2, 4, 8, 16, 32, 64, 128, and 256.For Aurora PostgreSQL, valid capacity values are 2, 4, 8, 16, 32, 64, 192, and 384.The maximum capacity must be greater than or equal to the minimum capacity.",
  ).nullish(),
  "minCapacity": z.number().int().describe(
    "The minimum capacity for an Aurora DB cluster in serverless DB engine mode.For Aurora MySQL, valid capacity values are 1, 2, 4, 8, 16, 32, 64, 128, and 256.For Aurora PostgreSQL, valid capacity values are 2, 4, 8, 16, 32, 64, 192, and 384.The minimum capacity must be less than or equal to the maximum capacity.",
  ).nullish(),
  "secondsBeforeTimeout": z.number().int().describe(
    "The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action.The default is 300.",
  ).nullish(),
  "secondsUntilAutoPause": z.number().int().describe(
    "The time, in seconds, before an Aurora DB cluster in serverless mode is paused.",
  ).nullish(),
  "timeoutAction": z.string().describe(
    "The action to take when the timeout is reached, either ForceApplyCapacityChange or RollbackCapacityChange.ForceApplyCapacityChange sets the capacity to the specified value as soon as possible.RollbackCapacityChange, the default, ignores the capacity change if a scaling point isn't found in the timeout period.For more information, see Autoscaling for Aurora Serverless v1 in the Amazon Aurora User Guide.",
  ).nullish(),
});

const ServerlessV2ScalingConfigurationInput = z.object({
  "maxCapacity": z.number().describe(
    "The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.",
  ).nullish(),
  "minCapacity": z.number().describe(
    "The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe(
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
  "value": z.string().describe(
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
});

const AwsRdsDBClusterPropertiesInput = z.object({
  "allocatedStorage": z.number().int().describe(
    "The amount of storage in gibibytes (GiB) to allocate to each DB instance in the Multi-AZ DB cluster.",
  ).nullish(),
  "associatedRoles": z.array(DBClusterRoleInput).describe(
    "Provides a list of the AWS Identity and Access Management (IAM) roles that are associated with the DB cluster. IAM roles that are associated with a DB cluster grant permission for the DB cluster to access other AWS services on your behalf.",
  ).nullish(),
  "autoMinorVersionUpgrade": z.boolean().describe(
    "A value that indicates whether minor engine upgrades are applied automatically to the DB cluster during the maintenance window. By default, minor engine upgrades are applied automatically.",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "A list of Availability Zones (AZs) where instances in the DB cluster can be created. For information on AWS Regions and Availability Zones, see Choosing the Regions and Availability Zones in the Amazon Aurora User Guide.",
  ).nullish(),
  "backtrackWindow": z.number().int().describe(
    "The target backtrack window, in seconds. To disable backtracking, set this value to 0.",
  ).nullish(),
  "backupRetentionPeriod": z.number().int().describe(
    "The number of days for which automated backups are retained.",
  ).nullish(),
  "copyTagsToSnapshot": z.boolean().describe(
    "A value that indicates whether to copy all tags from the DB cluster to snapshots of the DB cluster. The default is not to copy them.",
  ).nullish(),
  "dbClusterArn": z.string().describe(
    "The Amazon Resource Name (ARN) for the DB cluster.",
  ).nullish(),
  "dbClusterIdentifier": z.string().describe(
    "The DB cluster identifier. This parameter is stored as a lowercase string.",
  ).nullish(),
  "dbClusterInstanceClass": z.string().describe(
    "The compute and memory capacity of each DB instance in the Multi-AZ DB cluster, for example db.m6g.xlarge.",
  ).nullish(),
  "dbClusterParameterGroupName": z.string().describe(
    "The name of the DB cluster parameter group to associate with this DB cluster.",
  ).nullish(),
  "dbClusterResourceId": z.string().describe(
    "The AWS Region-unique, immutable identifier for the DB cluster.",
  ).nullish(),
  "dbInstanceParameterGroupName": z.string().describe(
    "The name of the DB parameter group to apply to all instances of the DB cluster.",
  ).nullish(),
  "dbSubnetGroupName": z.string().describe(
    "A DB subnet group that you want to associate with this DB cluster.",
  ).nullish(),
  "dbSystemId": z.string().describe("Reserved for future use.").nullish(),
  "databaseName": z.string().describe(
    "The name of your database. If you don't provide a name, then Amazon RDS won't create a database in this DB cluster. For naming constraints, see Naming Constraints in the Amazon RDS User Guide.",
  ).nullish(),
  "deletionProtection": z.boolean().describe(
    "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled.",
  ).nullish(),
  "domain": z.string().describe(
    "The Active Directory directory ID to create the DB cluster in.",
  ).nullish(),
  "domainIAMRoleName": z.string().describe(
    "Specify the name of the IAM role to be used when making API calls to the Directory Service.",
  ).nullish(),
  "enableCloudwatchLogsExports": z.array(z.string()).describe(
    "The list of log types that need to be enabled for exporting to CloudWatch Logs. The values in the list depend on the DB engine being used. For more information, see Publishing Database Logs to Amazon CloudWatch Logs in the Amazon Aurora User Guide.",
  ).nullish(),
  "enableGlobalWriteForwarding": z.boolean().describe(
    "Specifies whether to enable this DB cluster to forward write operations to the primary cluster of a global cluster (Aurora global database). By default, write operations are not allowed on Aurora DB clusters that are secondary clusters in an Aurora global database.",
  ).nullish(),
  "enableHttpEndpoint": z.boolean().describe(
    "A value that indicates whether to enable the HTTP endpoint for DB cluster. By default, the HTTP endpoint is disabled.",
  ).nullish(),
  "enableIAMDatabaseAuthentication": z.boolean().describe(
    "A value that indicates whether to enable mapping of AWS Identity and Access Management (IAM) accounts to database accounts. By default, mapping is disabled.",
  ).nullish(),
  "endpoint": EndpointInput.describe("Property endpoint").nullish(),
  "engine": z.string().describe(
    "The name of the database engine to be used for this DB cluster. Valid Values: aurora (for MySQL 5.6-compatible Aurora), aurora-mysql (for MySQL 5.7-compatible Aurora), and aurora-postgresql",
  ).nullish(),
  "engineMode": z.string().describe(
    "The DB engine mode of the DB cluster, either provisioned, serverless, parallelquery, global, or multimaster.",
  ).nullish(),
  "engineVersion": z.string().describe(
    "The version number of the database engine to use.",
  ).nullish(),
  "globalClusterIdentifier": z.string().describe(
    "If you are configuring an Aurora global database cluster and want your Aurora DB cluster to be a secondary member in the global database cluster, specify the global cluster ID of the global database cluster. To define the primary database cluster of the global cluster, use the AWS::RDS::GlobalCluster resource.If you aren't configuring a global database cluster, don't specify this property.",
  ).nullish(),
  "iops": z.number().int().describe(
    "The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for each DB instance in the Multi-AZ DB cluster.",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "The Amazon Resource Name (ARN) of the AWS Key Management Service master key that is used to encrypt the database instances in the DB cluster, such as arn:aws:kms:us-east-1:012345678910:key/abcd1234-a123-456a-a12b-a123b4cd56ef. If you enable the StorageEncrypted property but don't specify this property, the default master key is used. If you specify this property, you must set the StorageEncrypted property to true.",
  ).nullish(),
  "manageMasterUserPassword": z.boolean().describe(
    "A value that indicates whether to manage the master user password with AWS Secrets Manager.",
  ).nullish(),
  "masterUserPassword": z.string().meta({ sensitive: true }).describe(
    "The master password for the DB instance.",
  ).nullish(),
  "masterUserSecret": MasterUserSecretInput.describe(
    "Contains the secret managed by RDS in AWS Secrets Manager for the master user password.",
  ).nullish(),
  "masterUsername": z.string().describe(
    "The name of the master user for the DB cluster. You must specify MasterUsername, unless you specify SnapshotIdentifier. In that case, don't specify MasterUsername.",
  ).nullish(),
  "monitoringInterval": z.number().int().describe(
    "The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB cluster. To turn off collecting Enhanced Monitoring metrics, specify 0. The default is 0.",
  ).nullish(),
  "monitoringRoleArn": z.string().describe(
    "The Amazon Resource Name (ARN) for the IAM role that permits RDS to send Enhanced Monitoring metrics to Amazon CloudWatch Logs.",
  ).nullish(),
  "networkType": z.string().describe("The network type of the DB cluster.")
    .nullish(),
  "performanceInsightsEnabled": z.boolean().describe(
    "A value that indicates whether to turn on Performance Insights for the DB cluster.",
  ).nullish(),
  "performanceInsightsKmsKeyId": z.string().describe(
    "The Amazon Web Services KMS key identifier for encryption of Performance Insights data.",
  ).nullish(),
  "performanceInsightsRetentionPeriod": z.number().int().describe(
    "The amount of time, in days, to retain Performance Insights data.",
  ).nullish(),
  "port": z.number().int().describe(
    "The port number on which the instances in the DB cluster accept connections. Default: 3306 if engine is set as aurora or 5432 if set to aurora-postgresql.",
  ).nullish(),
  "preferredBackupWindow": z.string().describe(
    "The daily time range during which automated backups are created if automated backups are enabled using the BackupRetentionPeriod parameter. The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region. To see the time blocks available, see Adjusting the Preferred DB Cluster Maintenance Window in the Amazon Aurora User Guide.",
  ).nullish(),
  "preferredMaintenanceWindow": z.string().describe(
    "The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC). The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region, occurring on a random day of the week. To see the time blocks available, see Adjusting the Preferred DB Cluster Maintenance Window in the Amazon Aurora User Guide.",
  ).nullish(),
  "publiclyAccessible": z.boolean().describe(
    "A value that indicates whether the DB cluster is publicly accessible.",
  ).nullish(),
  "readEndpoint": ReadEndpointInput.describe("Property readEndpoint").nullish(),
  "replicationSourceIdentifier": z.string().describe(
    "The Amazon Resource Name (ARN) of the source DB instance or DB cluster if this DB cluster is created as a Read Replica.",
  ).nullish(),
  "restoreToTime": z.string().describe(
    "The date and time to restore the DB cluster to. Value must be a time in Universal Coordinated Time (UTC) format. An example: 2015-03-07T23:45:00Z",
  ).nullish(),
  "restoreType": z.string().describe(
    "The type of restore to be performed. You can specify one of the following values:full-copy - The new DB cluster is restored as a full copy of the source DB cluster.copy-on-write - The new DB cluster is restored as a clone of the source DB cluster.",
  ).nullish(),
  "scalingConfiguration": ScalingConfigurationInput.describe(
    "The ScalingConfiguration property type specifies the scaling configuration of an Aurora Serverless DB cluster. The ScalingConfiguration property type specifies the scaling configuration of an Aurora Serverless DB cluster.",
  ).nullish(),
  "serverlessV2ScalingConfiguration": ServerlessV2ScalingConfigurationInput
    .describe(
      "Contains the scaling configuration of an Aurora Serverless v2 DB cluster. Contains the scaling configuration of an Aurora Serverless v2 DB cluster.",
    ).nullish(),
  "snapshotIdentifier": z.string().describe(
    "The identifier for the DB snapshot or DB cluster snapshot to restore from.You can use either the name or the Amazon Resource Name (ARN) to specify a DB cluster snapshot. However, you can use only the ARN to specify a DB snapshot.After you restore a DB cluster with a SnapshotIdentifier property, you must specify the same SnapshotIdentifier property for any future updates to the DB cluster. When you specify this property for an update, the DB cluster is not restored from the snapshot again, and the data in the database is not changed. However, if you don't specify the SnapshotIdentifier property, an empty DB cluster is created, and the original DB cluster is deleted. If you specify a property that is different from the previous snapshot restore property, the DB cluster is restored from the specified SnapshotIdentifier property, and the original DB cluster is deleted.",
  ).nullish(),
  "sourceDBClusterIdentifier": z.string().describe(
    "The identifier of the source DB cluster from which to restore.",
  ).nullish(),
  "sourceRegion": z.string().describe(
    "The AWS Region which contains the source DB cluster when replicating a DB cluster. For example, us-east-1.",
  ).nullish(),
  "storageEncrypted": z.boolean().describe(
    "Indicates whether the DB instance is encrypted.If you specify the DBClusterIdentifier, SnapshotIdentifier, or SourceDBInstanceIdentifier property, don't specify this property. The value is inherited from the cluster, snapshot, or source DB instance.",
  ).nullish(),
  "storageThroughput": z.number().int().describe(
    "Specifies the storage throughput value for the DB cluster. This setting applies only to the gp3 storage type.",
  ).nullish(),
  "storageType": z.string().describe(
    "Specifies the storage type to be associated with the DB cluster.",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "An array of key-value pairs to apply to this resource.",
  ).nullish(),
  "useLatestRestorableTime": z.boolean().describe(
    "A value that indicates whether to restore the DB cluster to the latest restorable backup time. By default, the DB cluster is not restored to the latest restorable backup time.",
  ).nullish(),
  "vpcSecurityGroupIds": z.array(z.string()).describe(
    "A list of EC2 VPC security groups to associate with this DB cluster.",
  ).nullish(),
});

const RdsDBClusterPropertiesInput = z.object({
  "awsProperties": AwsRdsDBClusterPropertiesInput.describe("AWS Properties")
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

const DBClusterRoleCreate: z.ZodType = z.object({
  "featureName": z.string().nullish(),
  "roleArn": z.string().nullish(),
});

const EndpointCreate: z.ZodType = z.object({
  "address": z.string().nullish(),
  "port": z.string().nullish(),
});

const MasterUserSecretCreate: z.ZodType = z.object({
  "kmsKeyId": z.string().nullish(),
  "secretArn": z.string().nullish(),
});

const ReadEndpointCreate: z.ZodType = z.object({
  "address": z.string().nullish(),
});

const ScalingConfigurationCreate: z.ZodType = z.object({
  "autoPause": z.boolean().nullish(),
  "maxCapacity": z.number().int().nullish(),
  "minCapacity": z.number().int().nullish(),
  "secondsBeforeTimeout": z.number().int().nullish(),
  "secondsUntilAutoPause": z.number().int().nullish(),
  "timeoutAction": z.string().nullish(),
});

const ServerlessV2ScalingConfigurationCreate: z.ZodType = z.object({
  "maxCapacity": z.number().nullish(),
  "minCapacity": z.number().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsRdsDBClusterPropertiesCreate: z.ZodType = z.object({
  "allocatedStorage": z.number().int().nullish(),
  "associatedRoles": z.array(DBClusterRoleCreate).nullish(),
  "autoMinorVersionUpgrade": z.boolean().nullish(),
  "availabilityZones": z.array(z.string()).nullish(),
  "backtrackWindow": z.number().int().nullish(),
  "backupRetentionPeriod": z.number().int().nullish(),
  "copyTagsToSnapshot": z.boolean().nullish(),
  "dbClusterArn": z.string().nullish(),
  "dbClusterIdentifier": z.string().nullish(),
  "dbClusterInstanceClass": z.string().nullish(),
  "dbClusterParameterGroupName": z.string().nullish(),
  "dbClusterResourceId": z.string().nullish(),
  "dbInstanceParameterGroupName": z.string().nullish(),
  "dbSubnetGroupName": z.string().nullish(),
  "dbSystemId": z.string().nullish(),
  "databaseName": z.string().nullish(),
  "deletionProtection": z.boolean().nullish(),
  "domain": z.string().nullish(),
  "domainIAMRoleName": z.string().nullish(),
  "enableCloudwatchLogsExports": z.array(z.string()).nullish(),
  "enableGlobalWriteForwarding": z.boolean().nullish(),
  "enableHttpEndpoint": z.boolean().nullish(),
  "enableIAMDatabaseAuthentication": z.boolean().nullish(),
  "endpoint": EndpointCreate.nullish(),
  "engine": z.string().nullish(),
  "engineMode": z.string().nullish(),
  "engineVersion": z.string().nullish(),
  "globalClusterIdentifier": z.string().nullish(),
  "iops": z.number().int().nullish(),
  "kmsKeyId": z.string().nullish(),
  "manageMasterUserPassword": z.boolean().nullish(),
  "masterUserPassword": z.string().nullish(),
  "masterUserSecret": MasterUserSecretCreate.nullish(),
  "masterUsername": z.string().nullish(),
  "monitoringInterval": z.number().int().nullish(),
  "monitoringRoleArn": z.string().nullish(),
  "networkType": z.string().nullish(),
  "performanceInsightsEnabled": z.boolean().nullish(),
  "performanceInsightsKmsKeyId": z.string().nullish(),
  "performanceInsightsRetentionPeriod": z.number().int().nullish(),
  "port": z.number().int().nullish(),
  "preferredBackupWindow": z.string().nullish(),
  "preferredMaintenanceWindow": z.string().nullish(),
  "publiclyAccessible": z.boolean().nullish(),
  "readEndpoint": ReadEndpointCreate.nullish(),
  "replicationSourceIdentifier": z.string().nullish(),
  "restoreToTime": z.string().nullish(),
  "restoreType": z.string().nullish(),
  "scalingConfiguration": ScalingConfigurationCreate.nullish(),
  "serverlessV2ScalingConfiguration": ServerlessV2ScalingConfigurationCreate
    .nullish(),
  "snapshotIdentifier": z.string().nullish(),
  "sourceDBClusterIdentifier": z.string().nullish(),
  "sourceRegion": z.string().nullish(),
  "storageEncrypted": z.boolean().nullish(),
  "storageThroughput": z.number().int().nullish(),
  "storageType": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "useLatestRestorableTime": z.boolean().nullish(),
  "vpcSecurityGroupIds": z.array(z.string()).nullish(),
});

const RdsDBClusterPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsRdsDBClusterPropertiesCreate.nullish(),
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

const DBClusterRole = z.looseObject({
  "featureName": z.string().describe(
    "The name of the feature associated with the AWS Identity and Access Management (IAM) role. For the list of supported feature names, see DBEngineVersion in the Amazon RDS API Reference.",
  ).nullish(),
  "roleArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the IAM role that is associated with the DB cluster.",
  ).nullish(),
});

const Endpoint = z.looseObject({
  "address": z.string().describe("The connection endpoint for the DB cluster.")
    .nullish(),
  "port": z.string().describe(
    "The port number that will accept connections on this DB cluster.",
  ).nullish(),
});

const MasterUserSecret = z.looseObject({
  "kmsKeyId": z.string().describe(
    "The AWS KMS key identifier that is used to encrypt the secret.",
  ).nullish(),
  "secretArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the secret.",
  ).nullish(),
});

const ReadEndpoint = z.looseObject({
  "address": z.string().describe("The reader endpoint for the DB cluster.")
    .nullish(),
});

const ScalingConfiguration = z.looseObject({
  "autoPause": z.boolean().describe(
    "A value that indicates whether to allow or disallow automatic pause for an Aurora DB cluster in serverless DB engine mode. A DB cluster can be paused only when it's idle (it has no connections).",
  ).nullish(),
  "maxCapacity": z.number().int().describe(
    "The maximum capacity for an Aurora DB cluster in serverless DB engine mode.For Aurora MySQL, valid capacity values are 1, 2, 4, 8, 16, 32, 64, 128, and 256.For Aurora PostgreSQL, valid capacity values are 2, 4, 8, 16, 32, 64, 192, and 384.The maximum capacity must be greater than or equal to the minimum capacity.",
  ).nullish(),
  "minCapacity": z.number().int().describe(
    "The minimum capacity for an Aurora DB cluster in serverless DB engine mode.For Aurora MySQL, valid capacity values are 1, 2, 4, 8, 16, 32, 64, 128, and 256.For Aurora PostgreSQL, valid capacity values are 2, 4, 8, 16, 32, 64, 192, and 384.The minimum capacity must be less than or equal to the maximum capacity.",
  ).nullish(),
  "secondsBeforeTimeout": z.number().int().describe(
    "The amount of time, in seconds, that Aurora Serverless v1 tries to find a scaling point to perform seamless scaling before enforcing the timeout action.The default is 300.",
  ).nullish(),
  "secondsUntilAutoPause": z.number().int().describe(
    "The time, in seconds, before an Aurora DB cluster in serverless mode is paused.",
  ).nullish(),
  "timeoutAction": z.string().describe(
    "The action to take when the timeout is reached, either ForceApplyCapacityChange or RollbackCapacityChange.ForceApplyCapacityChange sets the capacity to the specified value as soon as possible.RollbackCapacityChange, the default, ignores the capacity change if a scaling point isn't found in the timeout period.For more information, see Autoscaling for Aurora Serverless v1 in the Amazon Aurora User Guide.",
  ).nullish(),
});

const ServerlessV2ScalingConfiguration = z.looseObject({
  "maxCapacity": z.number().describe(
    "The maximum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 40, 40.5, 41, and so on. The largest value that you can use is 128.",
  ).nullish(),
  "minCapacity": z.number().describe(
    "The minimum number of Aurora capacity units (ACUs) for a DB instance in an Aurora Serverless v2 cluster. You can specify ACU values in half-step increments, such as 8, 8.5, 9, and so on. The smallest value that you can use is 0.5.",
  ).nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe(
    "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
  "value": z.string().describe(
    "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
});

const AwsRdsDBClusterProperties = z.looseObject({
  "allocatedStorage": z.number().int().describe(
    "The amount of storage in gibibytes (GiB) to allocate to each DB instance in the Multi-AZ DB cluster.",
  ).nullish(),
  "associatedRoles": z.array(DBClusterRole).describe(
    "Provides a list of the AWS Identity and Access Management (IAM) roles that are associated with the DB cluster. IAM roles that are associated with a DB cluster grant permission for the DB cluster to access other AWS services on your behalf.",
  ).nullish(),
  "autoMinorVersionUpgrade": z.boolean().describe(
    "A value that indicates whether minor engine upgrades are applied automatically to the DB cluster during the maintenance window. By default, minor engine upgrades are applied automatically.",
  ).nullish(),
  "availabilityZones": z.array(z.string()).describe(
    "A list of Availability Zones (AZs) where instances in the DB cluster can be created. For information on AWS Regions and Availability Zones, see Choosing the Regions and Availability Zones in the Amazon Aurora User Guide.",
  ).nullish(),
  "backtrackWindow": z.number().int().describe(
    "The target backtrack window, in seconds. To disable backtracking, set this value to 0.",
  ).nullish(),
  "backupRetentionPeriod": z.number().int().describe(
    "The number of days for which automated backups are retained.",
  ).nullish(),
  "copyTagsToSnapshot": z.boolean().describe(
    "A value that indicates whether to copy all tags from the DB cluster to snapshots of the DB cluster. The default is not to copy them.",
  ).nullish(),
  "dbClusterArn": z.string().describe(
    "The Amazon Resource Name (ARN) for the DB cluster.",
  ).nullish(),
  "dbClusterIdentifier": z.string().describe(
    "The DB cluster identifier. This parameter is stored as a lowercase string.",
  ).nullish(),
  "dbClusterInstanceClass": z.string().describe(
    "The compute and memory capacity of each DB instance in the Multi-AZ DB cluster, for example db.m6g.xlarge.",
  ).nullish(),
  "dbClusterParameterGroupName": z.string().describe(
    "The name of the DB cluster parameter group to associate with this DB cluster.",
  ).nullish(),
  "dbClusterResourceId": z.string().describe(
    "The AWS Region-unique, immutable identifier for the DB cluster.",
  ).nullish(),
  "dbInstanceParameterGroupName": z.string().describe(
    "The name of the DB parameter group to apply to all instances of the DB cluster.",
  ).nullish(),
  "dbSubnetGroupName": z.string().describe(
    "A DB subnet group that you want to associate with this DB cluster.",
  ).nullish(),
  "dbSystemId": z.string().describe("Reserved for future use.").nullish(),
  "databaseName": z.string().describe(
    "The name of your database. If you don't provide a name, then Amazon RDS won't create a database in this DB cluster. For naming constraints, see Naming Constraints in the Amazon RDS User Guide.",
  ).nullish(),
  "deletionProtection": z.boolean().describe(
    "A value that indicates whether the DB cluster has deletion protection enabled. The database can't be deleted when deletion protection is enabled. By default, deletion protection is disabled.",
  ).nullish(),
  "domain": z.string().describe(
    "The Active Directory directory ID to create the DB cluster in.",
  ).nullish(),
  "domainIAMRoleName": z.string().describe(
    "Specify the name of the IAM role to be used when making API calls to the Directory Service.",
  ).nullish(),
  "enableCloudwatchLogsExports": z.array(z.string()).describe(
    "The list of log types that need to be enabled for exporting to CloudWatch Logs. The values in the list depend on the DB engine being used. For more information, see Publishing Database Logs to Amazon CloudWatch Logs in the Amazon Aurora User Guide.",
  ).nullish(),
  "enableGlobalWriteForwarding": z.boolean().describe(
    "Specifies whether to enable this DB cluster to forward write operations to the primary cluster of a global cluster (Aurora global database). By default, write operations are not allowed on Aurora DB clusters that are secondary clusters in an Aurora global database.",
  ).nullish(),
  "enableHttpEndpoint": z.boolean().describe(
    "A value that indicates whether to enable the HTTP endpoint for DB cluster. By default, the HTTP endpoint is disabled.",
  ).nullish(),
  "enableIAMDatabaseAuthentication": z.boolean().describe(
    "A value that indicates whether to enable mapping of AWS Identity and Access Management (IAM) accounts to database accounts. By default, mapping is disabled.",
  ).nullish(),
  "endpoint": Endpoint.describe("Property endpoint").nullish(),
  "engine": z.string().describe(
    "The name of the database engine to be used for this DB cluster. Valid Values: aurora (for MySQL 5.6-compatible Aurora), aurora-mysql (for MySQL 5.7-compatible Aurora), and aurora-postgresql",
  ).nullish(),
  "engineMode": z.string().describe(
    "The DB engine mode of the DB cluster, either provisioned, serverless, parallelquery, global, or multimaster.",
  ).nullish(),
  "engineVersion": z.string().describe(
    "The version number of the database engine to use.",
  ).nullish(),
  "globalClusterIdentifier": z.string().describe(
    "If you are configuring an Aurora global database cluster and want your Aurora DB cluster to be a secondary member in the global database cluster, specify the global cluster ID of the global database cluster. To define the primary database cluster of the global cluster, use the AWS::RDS::GlobalCluster resource.If you aren't configuring a global database cluster, don't specify this property.",
  ).nullish(),
  "iops": z.number().int().describe(
    "The amount of Provisioned IOPS (input/output operations per second) to be initially allocated for each DB instance in the Multi-AZ DB cluster.",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "The Amazon Resource Name (ARN) of the AWS Key Management Service master key that is used to encrypt the database instances in the DB cluster, such as arn:aws:kms:us-east-1:012345678910:key/abcd1234-a123-456a-a12b-a123b4cd56ef. If you enable the StorageEncrypted property but don't specify this property, the default master key is used. If you specify this property, you must set the StorageEncrypted property to true.",
  ).nullish(),
  "manageMasterUserPassword": z.boolean().describe(
    "A value that indicates whether to manage the master user password with AWS Secrets Manager.",
  ).nullish(),
  "masterUserPassword": z.string().meta({ sensitive: true }).describe(
    "The master password for the DB instance.",
  ).nullish(),
  "masterUserSecret": MasterUserSecret.describe(
    "Contains the secret managed by RDS in AWS Secrets Manager for the master user password.",
  ).nullish(),
  "masterUsername": z.string().describe(
    "The name of the master user for the DB cluster. You must specify MasterUsername, unless you specify SnapshotIdentifier. In that case, don't specify MasterUsername.",
  ).nullish(),
  "monitoringInterval": z.number().int().describe(
    "The interval, in seconds, between points when Enhanced Monitoring metrics are collected for the DB cluster. To turn off collecting Enhanced Monitoring metrics, specify 0. The default is 0.",
  ).nullish(),
  "monitoringRoleArn": z.string().describe(
    "The Amazon Resource Name (ARN) for the IAM role that permits RDS to send Enhanced Monitoring metrics to Amazon CloudWatch Logs.",
  ).nullish(),
  "networkType": z.string().describe("The network type of the DB cluster.")
    .nullish(),
  "performanceInsightsEnabled": z.boolean().describe(
    "A value that indicates whether to turn on Performance Insights for the DB cluster.",
  ).nullish(),
  "performanceInsightsKmsKeyId": z.string().describe(
    "The Amazon Web Services KMS key identifier for encryption of Performance Insights data.",
  ).nullish(),
  "performanceInsightsRetentionPeriod": z.number().int().describe(
    "The amount of time, in days, to retain Performance Insights data.",
  ).nullish(),
  "port": z.number().int().describe(
    "The port number on which the instances in the DB cluster accept connections. Default: 3306 if engine is set as aurora or 5432 if set to aurora-postgresql.",
  ).nullish(),
  "preferredBackupWindow": z.string().describe(
    "The daily time range during which automated backups are created if automated backups are enabled using the BackupRetentionPeriod parameter. The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region. To see the time blocks available, see Adjusting the Preferred DB Cluster Maintenance Window in the Amazon Aurora User Guide.",
  ).nullish(),
  "preferredMaintenanceWindow": z.string().describe(
    "The weekly time range during which system maintenance can occur, in Universal Coordinated Time (UTC). The default is a 30-minute window selected at random from an 8-hour block of time for each AWS Region, occurring on a random day of the week. To see the time blocks available, see Adjusting the Preferred DB Cluster Maintenance Window in the Amazon Aurora User Guide.",
  ).nullish(),
  "publiclyAccessible": z.boolean().describe(
    "A value that indicates whether the DB cluster is publicly accessible.",
  ).nullish(),
  "readEndpoint": ReadEndpoint.describe("Property readEndpoint").nullish(),
  "replicationSourceIdentifier": z.string().describe(
    "The Amazon Resource Name (ARN) of the source DB instance or DB cluster if this DB cluster is created as a Read Replica.",
  ).nullish(),
  "restoreToTime": z.string().describe(
    "The date and time to restore the DB cluster to. Value must be a time in Universal Coordinated Time (UTC) format. An example: 2015-03-07T23:45:00Z",
  ).nullish(),
  "restoreType": z.string().describe(
    "The type of restore to be performed. You can specify one of the following values:full-copy - The new DB cluster is restored as a full copy of the source DB cluster.copy-on-write - The new DB cluster is restored as a clone of the source DB cluster.",
  ).nullish(),
  "scalingConfiguration": ScalingConfiguration.describe(
    "The ScalingConfiguration property type specifies the scaling configuration of an Aurora Serverless DB cluster. The ScalingConfiguration property type specifies the scaling configuration of an Aurora Serverless DB cluster.",
  ).nullish(),
  "serverlessV2ScalingConfiguration": ServerlessV2ScalingConfiguration.describe(
    "Contains the scaling configuration of an Aurora Serverless v2 DB cluster. Contains the scaling configuration of an Aurora Serverless v2 DB cluster.",
  ).nullish(),
  "snapshotIdentifier": z.string().describe(
    "The identifier for the DB snapshot or DB cluster snapshot to restore from.You can use either the name or the Amazon Resource Name (ARN) to specify a DB cluster snapshot. However, you can use only the ARN to specify a DB snapshot.After you restore a DB cluster with a SnapshotIdentifier property, you must specify the same SnapshotIdentifier property for any future updates to the DB cluster. When you specify this property for an update, the DB cluster is not restored from the snapshot again, and the data in the database is not changed. However, if you don't specify the SnapshotIdentifier property, an empty DB cluster is created, and the original DB cluster is deleted. If you specify a property that is different from the previous snapshot restore property, the DB cluster is restored from the specified SnapshotIdentifier property, and the original DB cluster is deleted.",
  ).nullish(),
  "sourceDBClusterIdentifier": z.string().describe(
    "The identifier of the source DB cluster from which to restore.",
  ).nullish(),
  "sourceRegion": z.string().describe(
    "The AWS Region which contains the source DB cluster when replicating a DB cluster. For example, us-east-1.",
  ).nullish(),
  "storageEncrypted": z.boolean().describe(
    "Indicates whether the DB instance is encrypted.If you specify the DBClusterIdentifier, SnapshotIdentifier, or SourceDBInstanceIdentifier property, don't specify this property. The value is inherited from the cluster, snapshot, or source DB instance.",
  ).nullish(),
  "storageThroughput": z.number().int().describe(
    "Specifies the storage throughput value for the DB cluster. This setting applies only to the gp3 storage type.",
  ).nullish(),
  "storageType": z.string().describe(
    "Specifies the storage type to be associated with the DB cluster.",
  ).nullish(),
  "tags": z.array(Tag).describe(
    "An array of key-value pairs to apply to this resource.",
  ).nullish(),
  "useLatestRestorableTime": z.boolean().describe(
    "A value that indicates whether to restore the DB cluster to the latest restorable backup time. By default, the DB cluster is not restored to the latest restorable backup time.",
  ).nullish(),
  "vpcSecurityGroupIds": z.array(z.string()).describe(
    "A list of EC2 VPC security groups to associate with this DB cluster.",
  ).nullish(),
});

const RdsDBClusterProperties = z.looseObject({
  "awsProperties": AwsRdsDBClusterProperties.describe("AWS Properties")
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

const RdsDBCluster = z.looseObject({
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
  "properties": RdsDBClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": RdsDBClusterPropertiesCreate.nullish(),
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
    "Name of the rds-db-cluster (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": RdsDBClusterPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/rdsDBClusters. Registered at `@swamp/azure/awsconnector/rds-db-cluster`. */
export const model = {
  type: "@swamp/azure/awsconnector/rds-db-cluster",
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
        "Microsoft.AwsConnector/rdsDBClusters as last read from Azure",
      schema: RdsDBCluster,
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
      description: "A rds-db-cluster found by list, named from its ARM ID",
      schema: RdsDBCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the rds-db-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a RdsDBCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the rds-db-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a RdsDBCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a RdsDBCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List rds-db-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
