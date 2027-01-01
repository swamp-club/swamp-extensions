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

// Auto-generated extension model for @swamp/azure/awsconnector/rds-db-snapshot
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/rdsDBSnapshots.
 *
 * Get a RdsDBSnapshot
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBSnapshots/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBSnapshots/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBSnapshots/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBSnapshots/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBSnapshots",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/rdsDBSnapshots",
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
    "resourceType": "rdsDBSnapshots",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/rdsDBSnapshots/{name}",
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

const ProcessorFeatureInput = z.object({
  "name": z.string().describe(
    "<p>The name of the processor feature. Valid names are <code>coreCount</code> and <code>threadsPerCore</code>.</p>",
  ).nullish(),
  "value": z.string().describe("<p>The value of a processor feature name.</p>")
    .nullish(),
});

const TagInput = z.object({
  "key": z.string().describe(
    "<p>A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$').</p>",
  ).nullish(),
  "value": z.string().describe(
    "<p>A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$').</p>",
  ).nullish(),
});

const AwsRdsDBSnapshotPropertiesInput = z.object({
  "allocatedStorage": z.number().int().describe(
    "<p>Specifies the allocated storage size in gibibytes (GiB).</p>",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "<p>Specifies the name of the Availability Zone the DB instance was located in at the time of the DB snapshot.</p>",
  ).nullish(),
  "dbInstanceIdentifier": z.string().describe(
    "<p>Specifies the DB instance identifier of the DB instance this DB snapshot was created from.</p>",
  ).nullish(),
  "dbSnapshotArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) for the DB snapshot.</p>",
  ).nullish(),
  "dbSnapshotIdentifier": z.string().describe(
    "<p>Specifies the identifier for the DB snapshot.</p>",
  ).nullish(),
  "dbSystemId": z.string().describe(
    "<p>The Oracle system identifier (SID), which is the name of the Oracle database instance that manages your database files. The Oracle SID is also the name of your CDB.</p>",
  ).nullish(),
  "dbiResourceId": z.string().describe(
    "<p>The identifier for the source DB instance, which can't be changed and which is unique to an Amazon Web Services Region.</p>",
  ).nullish(),
  "dedicatedLogVolume": z.boolean().describe(
    "<p>Indicates whether the DB instance has a dedicated log volume (DLV) enabled.</p>",
  ).nullish(),
  "encrypted": z.boolean().describe(
    "<p>Indicates whether the DB snapshot is encrypted.</p>",
  ).nullish(),
  "engine": z.string().describe(
    "<p>Specifies the name of the database engine.</p>",
  ).nullish(),
  "engineVersion": z.string().describe(
    "<p>Specifies the version of the database engine.</p>",
  ).nullish(),
  "iamDatabaseAuthenticationEnabled": z.boolean().describe(
    "<p>Indicates whether mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled.</p>",
  ).nullish(),
  "instanceCreateTime": z.string().describe(
    "<p>Specifies the time in Coordinated Universal Time (UTC) when the DB instance, from which the snapshot was taken, was created.</p>",
  ).nullish(),
  "iops": z.number().int().describe(
    "<p>Specifies the Provisioned IOPS (I/O operations per second) value of the DB instance at the time of the snapshot.</p>",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "<p>If <code>Encrypted</code> is true, the Amazon Web Services KMS key identifier for the encrypted DB snapshot.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>",
  ).nullish(),
  "licenseModel": z.string().describe(
    "<p>License model information for the restored DB instance.</p>",
  ).nullish(),
  "masterUsername": z.string().describe(
    "<p>Provides the master username for the DB snapshot.</p>",
  ).nullish(),
  "multiTenant": z.boolean().describe(
    "<p>Indicates whether the snapshot is of a DB instance using the multi-tenant configuration (TRUE) or the single-tenant configuration (FALSE).</p>",
  ).nullish(),
  "optionGroupName": z.string().describe(
    "<p>Provides the option group name for the DB snapshot.</p>",
  ).nullish(),
  "originalSnapshotCreateTime": z.string().describe(
    "<p>Specifies the time of the CreateDBSnapshot operation in Coordinated Universal Time (UTC). Doesn't change when the snapshot is copied.</p>",
  ).nullish(),
  "percentProgress": z.number().int().describe(
    "<p>The percentage of the estimated data that has been transferred.</p>",
  ).nullish(),
  "port": z.number().int().describe(
    "<p>Specifies the port that the database engine was listening on at the time of the snapshot.</p>",
  ).nullish(),
  "processorFeatures": z.array(ProcessorFeatureInput).describe(
    "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance when the DB snapshot was created.</p>",
  ).nullish(),
  "snapshotCreateTime": z.string().describe(
    "<p>Specifies when the snapshot was taken in Coordinated Universal Time (UTC). Changes for the copy when the snapshot is copied.</p>",
  ).nullish(),
  "snapshotDatabaseTime": z.string().describe(
    "<p>The timestamp of the most recent transaction applied to the database that you're backing up. Thus, if you restore a snapshot, SnapshotDatabaseTime is the most recent transaction in the restored DB instance. In contrast, originalSnapshotCreateTime specifies the system time that the snapshot completed.</p> <p>If you back up a read replica, you can determine the replica lag by comparing SnapshotDatabaseTime with originalSnapshotCreateTime. For example, if originalSnapshotCreateTime is two hours later than SnapshotDatabaseTime, then the replica lag is two hours.</p>",
  ).nullish(),
  "snapshotTarget": z.string().describe(
    "<p>Specifies where manual snapshots are stored: Amazon Web Services Outposts or the Amazon Web Services Region.</p>",
  ).nullish(),
  "snapshotType": z.string().describe(
    "<p>Provides the type of the DB snapshot.</p>",
  ).nullish(),
  "sourceDBSnapshotIdentifier": z.string().describe(
    "<p>The DB snapshot Amazon Resource Name (ARN) that the DB snapshot was copied from. It only has a value in the case of a cross-account or cross-Region copy.</p>",
  ).nullish(),
  "sourceRegion": z.string().describe(
    "<p>The Amazon Web Services Region that the DB snapshot was created in or copied from.</p>",
  ).nullish(),
  "status": z.string().describe(
    "<p>Specifies the status of this DB snapshot.</p>",
  ).nullish(),
  "storageThroughput": z.number().int().describe(
    "<p>Specifies the storage throughput for the DB snapshot.</p>",
  ).nullish(),
  "storageType": z.string().describe(
    "<p>Specifies the storage type associated with DB snapshot.</p>",
  ).nullish(),
  "tagList": z.array(TagInput).describe("Property tagList").nullish(),
  "tdeCredentialArn": z.string().describe(
    "<p>The ARN from the key store with which to associate the instance for TDE encryption.</p>",
  ).nullish(),
  "timezone": z.string().describe(
    "<p>The time zone of the DB snapshot. In most cases, the <code>Timezone</code> element is empty. <code>Timezone</code> content appears only for snapshots taken from Microsoft SQL Server DB instances that were created with a time zone specified.</p>",
  ).nullish(),
  "vpcId": z.string().describe(
    "<p>Provides the VPC ID associated with the DB snapshot.</p>",
  ).nullish(),
});

const RdsDBSnapshotPropertiesInput = z.object({
  "awsProperties": AwsRdsDBSnapshotPropertiesInput.describe("AWS Properties")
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

const ProcessorFeatureCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsRdsDBSnapshotPropertiesCreate: z.ZodType = z.object({
  "allocatedStorage": z.number().int().nullish(),
  "availabilityZone": z.string().nullish(),
  "dbInstanceIdentifier": z.string().nullish(),
  "dbSnapshotArn": z.string().nullish(),
  "dbSnapshotIdentifier": z.string().nullish(),
  "dbSystemId": z.string().nullish(),
  "dbiResourceId": z.string().nullish(),
  "dedicatedLogVolume": z.boolean().nullish(),
  "encrypted": z.boolean().nullish(),
  "engine": z.string().nullish(),
  "engineVersion": z.string().nullish(),
  "iamDatabaseAuthenticationEnabled": z.boolean().nullish(),
  "instanceCreateTime": z.string().nullish(),
  "iops": z.number().int().nullish(),
  "kmsKeyId": z.string().nullish(),
  "licenseModel": z.string().nullish(),
  "masterUsername": z.string().nullish(),
  "multiTenant": z.boolean().nullish(),
  "optionGroupName": z.string().nullish(),
  "originalSnapshotCreateTime": z.string().nullish(),
  "percentProgress": z.number().int().nullish(),
  "port": z.number().int().nullish(),
  "processorFeatures": z.array(ProcessorFeatureCreate).nullish(),
  "snapshotCreateTime": z.string().nullish(),
  "snapshotDatabaseTime": z.string().nullish(),
  "snapshotTarget": z.string().nullish(),
  "snapshotType": z.string().nullish(),
  "sourceDBSnapshotIdentifier": z.string().nullish(),
  "sourceRegion": z.string().nullish(),
  "status": z.string().nullish(),
  "storageThroughput": z.number().int().nullish(),
  "storageType": z.string().nullish(),
  "tagList": z.array(TagCreate).nullish(),
  "tdeCredentialArn": z.string().nullish(),
  "timezone": z.string().nullish(),
  "vpcId": z.string().nullish(),
});

const RdsDBSnapshotPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsRdsDBSnapshotPropertiesCreate.nullish(),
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

const ProcessorFeature = z.looseObject({
  "name": z.string().describe(
    "<p>The name of the processor feature. Valid names are <code>coreCount</code> and <code>threadsPerCore</code>.</p>",
  ).nullish(),
  "value": z.string().describe("<p>The value of a processor feature name.</p>")
    .nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe(
    "<p>A key is the required name of the tag. The string value can be from 1 to 128 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$').</p>",
  ).nullish(),
  "value": z.string().describe(
    "<p>A value is the optional value of the tag. The string value can be from 1 to 256 Unicode characters in length and can't be prefixed with <code>aws:</code> or <code>rds:</code>. The string can only contain only the set of Unicode letters, digits, white-space, '_', '.', ':', '/', '=', '+', '-', '@' (Java regex: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$').</p>",
  ).nullish(),
});

const AwsRdsDBSnapshotProperties = z.looseObject({
  "allocatedStorage": z.number().int().describe(
    "<p>Specifies the allocated storage size in gibibytes (GiB).</p>",
  ).nullish(),
  "availabilityZone": z.string().describe(
    "<p>Specifies the name of the Availability Zone the DB instance was located in at the time of the DB snapshot.</p>",
  ).nullish(),
  "dbInstanceIdentifier": z.string().describe(
    "<p>Specifies the DB instance identifier of the DB instance this DB snapshot was created from.</p>",
  ).nullish(),
  "dbSnapshotArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) for the DB snapshot.</p>",
  ).nullish(),
  "dbSnapshotIdentifier": z.string().describe(
    "<p>Specifies the identifier for the DB snapshot.</p>",
  ).nullish(),
  "dbSystemId": z.string().describe(
    "<p>The Oracle system identifier (SID), which is the name of the Oracle database instance that manages your database files. The Oracle SID is also the name of your CDB.</p>",
  ).nullish(),
  "dbiResourceId": z.string().describe(
    "<p>The identifier for the source DB instance, which can't be changed and which is unique to an Amazon Web Services Region.</p>",
  ).nullish(),
  "dedicatedLogVolume": z.boolean().describe(
    "<p>Indicates whether the DB instance has a dedicated log volume (DLV) enabled.</p>",
  ).nullish(),
  "encrypted": z.boolean().describe(
    "<p>Indicates whether the DB snapshot is encrypted.</p>",
  ).nullish(),
  "engine": z.string().describe(
    "<p>Specifies the name of the database engine.</p>",
  ).nullish(),
  "engineVersion": z.string().describe(
    "<p>Specifies the version of the database engine.</p>",
  ).nullish(),
  "iamDatabaseAuthenticationEnabled": z.boolean().describe(
    "<p>Indicates whether mapping of Amazon Web Services Identity and Access Management (IAM) accounts to database accounts is enabled.</p>",
  ).nullish(),
  "instanceCreateTime": z.string().describe(
    "<p>Specifies the time in Coordinated Universal Time (UTC) when the DB instance, from which the snapshot was taken, was created.</p>",
  ).nullish(),
  "iops": z.number().int().describe(
    "<p>Specifies the Provisioned IOPS (I/O operations per second) value of the DB instance at the time of the snapshot.</p>",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "<p>If <code>Encrypted</code> is true, the Amazon Web Services KMS key identifier for the encrypted DB snapshot.</p> <p>The Amazon Web Services KMS key identifier is the key ARN, key ID, alias ARN, or alias name for the KMS key.</p>",
  ).nullish(),
  "licenseModel": z.string().describe(
    "<p>License model information for the restored DB instance.</p>",
  ).nullish(),
  "masterUsername": z.string().describe(
    "<p>Provides the master username for the DB snapshot.</p>",
  ).nullish(),
  "multiTenant": z.boolean().describe(
    "<p>Indicates whether the snapshot is of a DB instance using the multi-tenant configuration (TRUE) or the single-tenant configuration (FALSE).</p>",
  ).nullish(),
  "optionGroupName": z.string().describe(
    "<p>Provides the option group name for the DB snapshot.</p>",
  ).nullish(),
  "originalSnapshotCreateTime": z.string().describe(
    "<p>Specifies the time of the CreateDBSnapshot operation in Coordinated Universal Time (UTC). Doesn't change when the snapshot is copied.</p>",
  ).nullish(),
  "percentProgress": z.number().int().describe(
    "<p>The percentage of the estimated data that has been transferred.</p>",
  ).nullish(),
  "port": z.number().int().describe(
    "<p>Specifies the port that the database engine was listening on at the time of the snapshot.</p>",
  ).nullish(),
  "processorFeatures": z.array(ProcessorFeature).describe(
    "<p>The number of CPU cores and the number of threads per core for the DB instance class of the DB instance when the DB snapshot was created.</p>",
  ).nullish(),
  "snapshotCreateTime": z.string().describe(
    "<p>Specifies when the snapshot was taken in Coordinated Universal Time (UTC). Changes for the copy when the snapshot is copied.</p>",
  ).nullish(),
  "snapshotDatabaseTime": z.string().describe(
    "<p>The timestamp of the most recent transaction applied to the database that you're backing up. Thus, if you restore a snapshot, SnapshotDatabaseTime is the most recent transaction in the restored DB instance. In contrast, originalSnapshotCreateTime specifies the system time that the snapshot completed.</p> <p>If you back up a read replica, you can determine the replica lag by comparing SnapshotDatabaseTime with originalSnapshotCreateTime. For example, if originalSnapshotCreateTime is two hours later than SnapshotDatabaseTime, then the replica lag is two hours.</p>",
  ).nullish(),
  "snapshotTarget": z.string().describe(
    "<p>Specifies where manual snapshots are stored: Amazon Web Services Outposts or the Amazon Web Services Region.</p>",
  ).nullish(),
  "snapshotType": z.string().describe(
    "<p>Provides the type of the DB snapshot.</p>",
  ).nullish(),
  "sourceDBSnapshotIdentifier": z.string().describe(
    "<p>The DB snapshot Amazon Resource Name (ARN) that the DB snapshot was copied from. It only has a value in the case of a cross-account or cross-Region copy.</p>",
  ).nullish(),
  "sourceRegion": z.string().describe(
    "<p>The Amazon Web Services Region that the DB snapshot was created in or copied from.</p>",
  ).nullish(),
  "status": z.string().describe(
    "<p>Specifies the status of this DB snapshot.</p>",
  ).nullish(),
  "storageThroughput": z.number().int().describe(
    "<p>Specifies the storage throughput for the DB snapshot.</p>",
  ).nullish(),
  "storageType": z.string().describe(
    "<p>Specifies the storage type associated with DB snapshot.</p>",
  ).nullish(),
  "tagList": z.array(Tag).describe("Property tagList").nullish(),
  "tdeCredentialArn": z.string().describe(
    "<p>The ARN from the key store with which to associate the instance for TDE encryption.</p>",
  ).nullish(),
  "timezone": z.string().describe(
    "<p>The time zone of the DB snapshot. In most cases, the <code>Timezone</code> element is empty. <code>Timezone</code> content appears only for snapshots taken from Microsoft SQL Server DB instances that were created with a time zone specified.</p>",
  ).nullish(),
  "vpcId": z.string().describe(
    "<p>Provides the VPC ID associated with the DB snapshot.</p>",
  ).nullish(),
});

const RdsDBSnapshotProperties = z.looseObject({
  "awsProperties": AwsRdsDBSnapshotProperties.describe("AWS Properties")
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

const RdsDBSnapshot = z.looseObject({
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
  "properties": RdsDBSnapshotProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": RdsDBSnapshotPropertiesCreate.nullish(),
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
    "Name of the rds-db-snapshot (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": RdsDBSnapshotPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/rdsDBSnapshots. Registered at `@swamp/azure/awsconnector/rds-db-snapshot`. */
export const model = {
  type: "@swamp/azure/awsconnector/rds-db-snapshot",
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
        "Microsoft.AwsConnector/rdsDBSnapshots as last read from Azure",
      schema: RdsDBSnapshot,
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
      description: "A rds-db-snapshot found by list, named from its ARM ID",
      schema: RdsDBSnapshot,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the rds-db-snapshot, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a RdsDBSnapshot",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the rds-db-snapshot is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a RdsDBSnapshot",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a RdsDBSnapshot",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List rds-db-snapshot resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
