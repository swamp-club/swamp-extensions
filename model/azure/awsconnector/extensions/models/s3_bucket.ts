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

// Auto-generated extension model for @swamp/azure/awsconnector/s3-bucket
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/s3Buckets.
 *
 * Get a S3Bucket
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3Buckets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3Buckets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3Buckets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3Buckets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3Buckets",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/s3Buckets",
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
    "resourceType": "s3Buckets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/s3Buckets/{name}",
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

const AccelerateConfigurationInput = z.object({
  "accelerationStatus": z.string().describe(
    "Specifies the transfer acceleration status of the bucket. Known values: Enabled, Suspended.",
  ).nullish(),
});

const DestinationInput = z.object({
  "bucketAccountId": z.string().describe(
    "The account ID that owns the destination S3 bucket. If no account ID is provided, the owner is not validated before exporting data.   Although this value is optional, we strongly recommend that you set it to help prevent problems if the destination bucket ownership changes.",
  ).nullish(),
  "bucketArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the bucket to which data is exported.",
  ).nullish(),
  "format": z.string().describe(
    "Specifies the file format used when exporting data to Amazon S3.  *Allowed values*: ``CSV`` | ``ORC`` | ``Parquet`` Known values: CSV, ORC, Parquet.",
  ).nullish(),
  "prefix": z.string().describe(
    "The prefix to use when exporting data. The prefix is prepended to all results.",
  ).nullish(),
});

const DataExportInput = z.object({
  "destination": DestinationInput.describe(
    "The place to store the data for an analysis. Specifies information about where to publish analysis or configuration results for an Amazon S3 bucket.",
  ).nullish(),
  "outputSchemaVersion": z.string().describe(
    "The version of the output schema to use when exporting data. Must be ``V_1``.",
  ).nullish(),
});

const StorageClassAnalysisInput = z.object({
  "dataExport": DataExportInput.describe(
    "Specifies how data related to the storage class analysis for an Amazon S3 bucket should be exported. Specifies how data related to the storage class analysis for an Amazon S3 bucket should be exported.",
  ).nullish(),
});

const TagFilterInput = z.object({
  "key": z.string().describe("The tag key.").nullish(),
  "value": z.string().describe("The tag value.").nullish(),
});

const AnalyticsConfigurationInput = z.object({
  "id": z.string().describe(
    "The ID that identifies the analytics configuration.",
  ).nullish(),
  "prefix": z.string().describe(
    "The prefix that an object must have to be included in the analytics results.",
  ).nullish(),
  "storageClassAnalysis": StorageClassAnalysisInput.describe(
    "Contains data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes. Specifies data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes for an Amazon S3 bucket.",
  ).nullish(),
  "tagFilters": z.array(TagFilterInput).describe(
    "The tags to use when evaluating an analytics filter. The analytics only includes objects that meet the filter's criteria. If no filter is specified, all of the contents of the bucket are included in the analysis.",
  ).nullish(),
});

const ServerSideEncryptionByDefaultInput = z.object({
  "kmsMasterKeyID": z.string().describe(
    "AWS Key Management Service (KMS) customer AWS KMS key ID to use for the default encryption. This parameter is allowed if and only if ``SSEAlgorithm`` is set to ``aws:kms`` or ``aws:kms:dsse``. You can specify the key ID, key alias, or the Amazon Resource Name (ARN) of the KMS key.  +  Key ID: ``1234abcd-12ab-34cd-56ef-1234567890ab``   +  Key ARN: ``arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab``   +  Key Alias: ``alias/alias-name``    If you use a key ID, you can run into a LogDestination undeliverable error when creating a VPC flow log.  If you are using encryption with cross-account or AWS service operations you must use a fully qualified KMS key ARN. For more information, see [Using encryption for cross-account operations](https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-encryption.html#bucket-encryption-update-bucket-policy).  Amazon S3 only supports symmetric encryption KMS keys. For more information, see [Asymmetric keys in KMS](https://docs.aws.amazon.com//kms/latest/developerguide/symmetric-asymmetric.html) in the *Key Management Service Developer Guide*.",
  ).nullish(),
  "sseAlgorithm": z.string().describe(
    "Server-side encryption algorithm to use for the default encryption. Known values: AES256, aws:kms, aws:kms:dsse.",
  ).nullish(),
});

const ServerSideEncryptionRuleInput = z.object({
  "bucketKeyEnabled": z.boolean().describe(
    "Specifies whether Amazon S3 should use an S3 Bucket Key with server-side encryption using KMS (SSE-KMS) for new objects in the bucket. Existing objects are not affected. Setting the ``BucketKeyEnabled`` element to ``true`` causes Amazon S3 to use an S3 Bucket Key. By default, S3 Bucket Key is not enabled. For more information, see [Amazon S3 Bucket Keys](https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-key.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "serverSideEncryptionByDefault": ServerSideEncryptionByDefaultInput.describe(
    "Specifies the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn't specify any server-side encryption, this default encryption will be applied. Describes the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn't specify any server-side encryption, this default encryption will be applied. If you don't specify a customer managed key at configuration, Amazon S3 automatically creates an AWS KMS key in your AWS account the first time that you add an object encrypted with SSE-KMS to a bucket. By default, Amazon S3 uses this KMS key for SSE-KMS. For more information, see [PUT Bucket encryption](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTencryption.html) in the *Amazon S3 API Reference*.",
  ).nullish(),
});

const BucketEncryptionInput = z.object({
  "serverSideEncryptionConfiguration": z.array(ServerSideEncryptionRuleInput)
    .describe("Specifies the default server-side-encryption configuration.")
    .nullish(),
});

const CorsRuleInput = z.object({
  "allowedHeaders": z.array(z.string()).describe(
    "Headers that are specified in the ``Access-Control-Request-Headers`` header. These headers are allowed in a preflight OPTIONS request. In response to any preflight OPTIONS request, Amazon S3 returns any requested headers that are allowed.",
  ).nullish(),
  "allowedMethods": z.array(z.string()).describe(
    "An HTTP method that you allow the origin to run.  *Allowed values*: ``GET`` | ``PUT`` | ``HEAD`` | ``POST`` | ``DELETE``",
  ).nullish(),
  "allowedOrigins": z.array(z.string()).describe(
    "One or more origins you want customers to be able to access the bucket from.",
  ).nullish(),
  "exposedHeaders": z.array(z.string()).describe(
    "One or more headers in the response that you want customers to be able to access from their applications (for example, from a JavaScript ``XMLHttpRequest`` object).",
  ).nullish(),
  "id": z.string().describe(
    "A unique identifier for this rule. The value must be no more than 255 characters.",
  ).nullish(),
  "maxAge": z.number().int().describe(
    "The time in seconds that your browser is to cache the preflight response for the specified resource.",
  ).nullish(),
});

const CorsConfigurationInput = z.object({
  "corsRules": z.array(CorsRuleInput).describe(
    "A set of origins and methods (cross-origin access that you want to allow). You can add up to 100 rules to the configuration.",
  ).nullish(),
});

const TieringInput = z.object({
  "accessTier": z.string().describe(
    "S3 Intelligent-Tiering access tier. See [Storage class for automatically optimizing frequently and infrequently accessed objects](https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html#sc-dynamic-data-access) for a list of access tiers in the S3 Intelligent-Tiering storage class. Known values: ARCHIVE_ACCESS, DEEP_ARCHIVE_ACCESS.",
  ).nullish(),
  "days": z.number().int().describe(
    "The number of consecutive days of no access after which an object will be eligible to be transitioned to the corresponding tier. The minimum number of days specified for Archive Access tier must be at least 90 days and Deep Archive Access tier must be at least 180 days. The maximum can be up to 2 years (730 days).",
  ).nullish(),
});

const IntelligentTieringConfigurationInput = z.object({
  "id": z.string().describe(
    "The ID used to identify the S3 Intelligent-Tiering configuration.",
  ).nullish(),
  "prefix": z.string().describe(
    "An object key name prefix that identifies the subset of objects to which the rule applies.",
  ).nullish(),
  "status": z.string().describe(
    "Specifies the status of the configuration. Known values: Disabled, Enabled.",
  ).nullish(),
  "tagFilters": z.array(TagFilterInput).describe(
    "A container for a key-value pair.",
  ).nullish(),
  "tierings": z.array(TieringInput).describe(
    "Specifies a list of S3 Intelligent-Tiering storage class tiers in the configuration. At least one tier must be defined in the list. At most, you can specify two tiers in the list, one for each available AccessTier: ``ARCHIVE_ACCESS`` and ``DEEP_ARCHIVE_ACCESS``.  You only need Intelligent Tiering Configuration enabled on a bucket if you want to automatically move objects stored in the Intelligent-Tiering storage class to Archive Access or Deep Archive Access tiers.",
  ).nullish(),
});

const InventoryConfigurationInput = z.object({
  "destination": DestinationInput.describe(
    "Contains information about where to publish the inventory results. Specifies information about where to publish analysis or configuration results for an Amazon S3 bucket.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specifies whether the inventory is enabled or disabled. If set to ``True``, an inventory list is generated. If set to ``False``, no inventory list is generated.",
  ).nullish(),
  "id": z.string().describe(
    "The ID used to identify the inventory configuration.",
  ).nullish(),
  "includedObjectVersions": z.string().describe(
    "Object versions to include in the inventory list. If set to ``All``, the list includes all the object versions, which adds the version-related fields ``VersionId``, ``IsLatest``, and ``DeleteMarker`` to the list. If set to ``Current``, the list does not contain these version-related fields. Known values: All, Current.",
  ).nullish(),
  "optionalFields": z.array(z.string()).describe(
    "Contains the optional fields that are included in the inventory results.",
  ).nullish(),
  "prefix": z.string().describe("Specifies the inventory filter prefix.")
    .nullish(),
  "scheduleFrequency": z.string().describe(
    "Specifies the schedule for generating inventory results. Known values: Daily, Weekly.",
  ).nullish(),
});

const AbortIncompleteMultipartUploadInput = z.object({
  "daysAfterInitiation": z.number().int().describe(
    "Specifies the number of days after which Amazon S3 stops an incomplete multipart upload.",
  ).nullish(),
});

const NoncurrentVersionExpirationInput = z.object({
  "newerNoncurrentVersions": z.number().int().describe(
    "Specifies how many noncurrent versions S3 will retain. If there are this many more recent noncurrent versions, S3 will take the associated action. For more information about noncurrent versions, see [Lifecycle configuration elements](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "noncurrentDays": z.number().int().describe(
    "Specifies the number of days an object is noncurrent before S3 can perform the associated action. For information about the noncurrent days calculations, see [How Amazon S3 Calculates When an Object Became Noncurrent](https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations) in the *Amazon S3 User Guide*.",
  ).nullish(),
});

const NoncurrentVersionTransitionInput = z.object({
  "newerNoncurrentVersions": z.number().int().describe(
    "Specifies how many noncurrent versions S3 will retain. If there are this many more recent noncurrent versions, S3 will take the associated action. For more information about noncurrent versions, see [Lifecycle configuration elements](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "storageClass": z.string().describe(
    "The class of storage used to store the object. Known values: DEEP_ARCHIVE, GLACIER, GLACIER_IR, INTELLIGENT_TIERING, ONEZONE_IA, STANDARD_IA.",
  ).nullish(),
  "transitionInDays": z.number().int().describe(
    "Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see [How Amazon S3 Calculates How Long an Object Has Been Noncurrent](https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations) in the *Amazon S3 User Guide*.",
  ).nullish(),
});

const TransitionInput = z.object({
  "storageClass": z.string().describe(
    "The storage class to which you want the object to transition. Known values: DEEP_ARCHIVE, GLACIER, GLACIER_IR, INTELLIGENT_TIERING, ONEZONE_IA, STANDARD_IA.",
  ).nullish(),
  "transitionDate": z.string().describe(
    "Indicates when objects are transitioned to the specified storage class. The date value must be in ISO 8601 format. The time is always midnight UTC. The date value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ssZ)",
  ).nullish(),
  "transitionInDays": z.number().int().describe(
    "Indicates the number of days after creation when objects are transitioned to the specified storage class. The value must be a positive integer.",
  ).nullish(),
});

const RuleInput = z.object({
  "abortIncompleteMultipartUpload": AbortIncompleteMultipartUploadInput
    .describe(
      "Specifies a lifecycle rule that stops incomplete multipart uploads to an Amazon S3 bucket. Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 will wait before permanently removing all parts of the upload. For more information, see [Stopping Incomplete Multipart Uploads Using a Bucket Lifecycle Policy](https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html#mpu-abort-incomplete-mpu-lifecycle-config) in the *Amazon S3 User Guide*.",
    ).nullish(),
  "expirationDate": z.string().describe(
    "Indicates when objects are deleted from Amazon S3 and Amazon S3 Glacier. The date value must be in ISO 8601 format. The time is always midnight UTC. If you specify an expiration and transition time, you must use the same time unit for both properties (either in days or by date). The expiration time must also be later than the transition time. The date value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ssZ)",
  ).nullish(),
  "expirationInDays": z.number().int().describe(
    "Indicates the number of days after creation when objects are deleted from Amazon S3 and Amazon S3 Glacier. If you specify an expiration and transition time, you must use the same time unit for both properties (either in days or by date). The expiration time must also be later than the transition time.",
  ).nullish(),
  "expiredObjectDeleteMarker": z.boolean().describe(
    "Indicates whether Amazon S3 will remove a delete marker without any noncurrent versions. If set to true, the delete marker will be removed if there are no noncurrent versions. This cannot be specified with ``ExpirationInDays``, ``ExpirationDate``, or ``TagFilters``.",
  ).nullish(),
  "id": z.string().describe(
    "Unique identifier for the rule. The value can't be longer than 255 characters.",
  ).nullish(),
  "noncurrentVersionExpiration": NoncurrentVersionExpirationInput.describe(
    "Specifies when noncurrent object versions expire. Upon expiration, S3 permanently deletes the noncurrent object versions. You set this lifecycle configuration action on a bucket that has versioning enabled (or suspended) to request that S3 delete noncurrent object versions at a specific period in the object's lifetime. Specifies when noncurrent object versions expire. Upon expiration, S3 permanently deletes the noncurrent object versions. You set this lifecycle configuration action on a bucket that has versioning enabled (or suspended) to request that S3 delete noncurrent object versions at a specific period in the object's lifetime. For more information about setting a lifecycle rule configuration, see [AWS::S3::Bucket Rule](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-lifecycleconfig-rule.html).",
  ).nullish(),
  "noncurrentVersionExpirationInDays": z.number().int().describe(
    "(Deprecated.) For buckets with versioning enabled (or suspended), specifies the time, in days, between when a new version of the object is uploaded to the bucket and when old versions of the object expire. When object versions expire, Amazon S3 permanently deletes them. If you specify a transition and expiration time, the expiration time must be later than the transition time.",
  ).nullish(),
  "noncurrentVersionTransition": NoncurrentVersionTransitionInput.describe(
    "(Deprecated.) For buckets with versioning enabled (or suspended), specifies when non-current objects transition to a specified storage class. If you specify a transition and expiration time, the expiration time must be later than the transition time. If you specify this property, don't specify the ``NoncurrentVersionTransitions`` property. Container for the transition rule that describes when noncurrent objects transition to the ``STANDARD_IA``, ``ONEZONE_IA``, ``INTELLIGENT_TIERING``, ``GLACIER_IR``, ``GLACIER``, or ``DEEP_ARCHIVE`` storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to the ``STANDARD_IA``, ``ONEZONE_IA``, ``INTELLIGENT_TIERING``, ``GLACIER_IR``, ``GLACIER``, or ``DEEP_ARCHIVE`` storage class at a specific period in the object's lifetime. If you specify this property, don't specify the ``NoncurrentVersionTransitions`` property.",
  ).nullish(),
  "noncurrentVersionTransitions": z.array(NoncurrentVersionTransitionInput)
    .describe(
      "For buckets with versioning enabled (or suspended), one or more transition rules that specify when non-current objects transition to a specified storage class. If you specify a transition and expiration time, the expiration time must be later than the transition time. If you specify this property, don't specify the ``NoncurrentVersionTransition`` property.",
    ).nullish(),
  "objectSizeGreaterThan": z.string().describe(
    "Specifies the minimum object size in bytes for this rule to apply to. Objects must be larger than this value in bytes. For more information about size based rules, see [Lifecycle configuration using size-based rules](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html#lc-size-rules) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "objectSizeLessThan": z.string().describe(
    "Specifies the maximum object size in bytes for this rule to apply to. Objects must be smaller than this value in bytes. For more information about sized based rules, see [Lifecycle configuration using size-based rules](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html#lc-size-rules) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "prefix": z.string().describe(
    "Object key prefix that identifies one or more objects to which this rule applies.  Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see [XML related object key constraints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints).",
  ).nullish(),
  "status": z.string().describe(
    "If ``Enabled``, the rule is currently being applied. If ``Disabled``, the rule is not currently being applied. Known values: Disabled, Enabled.",
  ).nullish(),
  "tagFilters": z.array(TagFilterInput).describe(
    "Tags to use to identify a subset of objects to which the lifecycle rule applies.",
  ).nullish(),
  "transition": TransitionInput.describe(
    "(Deprecated.) Specifies when an object transitions to a specified storage class. If you specify an expiration and transition time, you must use the same time unit for both properties (either in days or by date). The expiration time must also be later than the transition time. If you specify this property, don't specify the ``Transitions`` property. Specifies when an object transitions to a specified storage class. For more information about Amazon S3 lifecycle configuration rules, see [Transitioning Objects Using Amazon S3 Lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "transitions": z.array(TransitionInput).describe(
    "One or more transition rules that specify when an object transitions to a specified storage class. If you specify an expiration and transition time, you must use the same time unit for both properties (either in days or by date). The expiration time must also be later than the transition time. If you specify this property, don't specify the ``Transition`` property.",
  ).nullish(),
});

const LifecycleConfigurationInput = z.object({
  "rules": z.array(RuleInput).describe(
    "A lifecycle rule for individual objects in an Amazon S3 bucket.",
  ).nullish(),
});

const PartitionedPrefixInput = z.object({
  "partitionDateSource": z.string().describe(
    "Specifies the partition date source for the partitioned prefix. PartitionDateSource can be EventTime or DeliveryTime. Known values: DeliveryTime, EventTime.",
  ).nullish(),
});

const TargetObjectKeyFormatInput = z.object({
  "simplePrefix": z.unknown().describe(
    "This format defaults the prefix to the given log file prefix for delivering server access log file.",
  ).nullish(),
  "partitionedPrefix": PartitionedPrefixInput.describe(
    "Amazon S3 keys for log objects are partitioned in the following format:  ``[DestinationPrefix][SourceAccountId]/[SourceRegion]/[SourceBucket]/[YYYY]/[MM]/[DD]/[YYYY]-[MM]-[DD]-[hh]-[mm]-[ss]-[UniqueString]``  PartitionedPrefix defaults to EventTime delivery when server access logs are delivered.",
  ).nullish(),
});

const LoggingConfigurationInput = z.object({
  "destinationBucketName": z.string().describe(
    "The name of the bucket where Amazon S3 should store server access log files. You can store log files in any bucket that you own. By default, logs are stored in the bucket where the ``LoggingConfiguration`` property is defined.",
  ).nullish(),
  "logFilePrefix": z.string().describe(
    "A prefix for all log object keys. If you store log files from multiple Amazon S3 buckets in a single bucket, you can use a prefix to distinguish which log files came from which bucket.",
  ).nullish(),
  "targetObjectKeyFormat": TargetObjectKeyFormatInput.describe(
    "Amazon S3 key format for log objects. Only one format, either PartitionedPrefix or SimplePrefix, is allowed. Describes the key format for server access log file in the target bucket. You can choose between SimplePrefix and PartitionedPrefix.",
  ).nullish(),
});

const MetricsConfigurationInput = z.object({
  "accessPointArn": z.string().describe(
    "The access point that was used while performing operations on the object. The metrics configuration only includes objects that meet the filter's criteria.",
  ).nullish(),
  "id": z.string().describe(
    "The ID used to identify the metrics configuration. This can be any value you choose that helps you identify your metrics configuration.",
  ).nullish(),
  "prefix": z.string().describe(
    "The prefix that an object must have to be included in the metrics results.",
  ).nullish(),
  "tagFilters": z.array(TagFilterInput).describe(
    "Specifies a list of tag filters to use as a metrics configuration filter. The metrics configuration includes only objects that meet the filter's criteria.",
  ).nullish(),
});

const EventBridgeConfigurationInput = z.object({
  "eventBridgeEnabled": z.boolean().describe(
    "Enables delivery of events to Amazon EventBridge.",
  ).nullish(),
});

const FilterRuleInput = z.object({
  "name": z.string().describe(
    "The object key name prefix or suffix identifying one or more objects to which the filtering rule applies. The maximum length is 1,024 characters. Overlapping prefixes and suffixes are not supported. For more information, see [Configuring Event Notifications](https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "value": z.string().describe(
    "The value that the filter searches for in object key names.",
  ).nullish(),
});

const S3KeyFilterInput = z.object({
  "rules": z.array(FilterRuleInput).describe(
    "A list of containers for the key-value pair that defines the criteria for the filter rule.",
  ).nullish(),
});

const NotificationFilterInput = z.object({
  "s3Key": S3KeyFilterInput.describe(
    "A container for object key name prefix and suffix filtering rules. A container for object key name prefix and suffix filtering rules. For more information about object key name filtering, see [Configuring event notifications using object key name filtering](https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html) in the *Amazon S3 User Guide*.  The same type of filter rule cannot be used more than once. For example, you cannot specify two prefix rules.",
  ).nullish(),
});

const LambdaConfigurationInput = z.object({
  "event": z.string().describe(
    "The Amazon S3 bucket event for which to invoke the LAMlong function. For more information, see [Supported Event Types](https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "filter": NotificationFilterInput.describe(
    "The filtering rules that determine which objects invoke the AWS Lambda function. For example, you can create a filter so that only image files with a ``.jpg`` extension invoke the function when they are added to the Amazon S3 bucket. Specifies object key name filtering rules. For information about key name filtering, see [Configuring event notifications using object key name filtering](https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "function": z.string().describe(
    "The Amazon Resource Name (ARN) of the LAMlong function that Amazon S3 invokes when the specified event type occurs.",
  ).nullish(),
});

const QueueConfigurationInput = z.object({
  "event": z.string().describe(
    "The Amazon S3 bucket event about which you want to publish messages to Amazon SQS. For more information, see [Supported Event Types](https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "filter": NotificationFilterInput.describe(
    "The filtering rules that determine which objects trigger notifications. For example, you can create a filter so that Amazon S3 sends notifications only when image files with a ``.jpg`` extension are added to the bucket. For more information, see [Configuring event notifications using object key name filtering](https://docs.aws.amazon.com/AmazonS3/latest/user-guide/notification-how-to-filtering.html) in the *Amazon S3 User Guide*. Specifies object key name filtering rules. For information about key name filtering, see [Configuring event notifications using object key name filtering](https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "queue": z.string().describe(
    "The Amazon Resource Name (ARN) of the Amazon SQS queue to which Amazon S3 publishes a message when it detects events of the specified type. FIFO queues are not allowed when enabling an SQS queue as the event notification destination.",
  ).nullish(),
});

const TopicConfigurationInput = z.object({
  "event": z.string().describe(
    "The Amazon S3 bucket event about which to send notifications. For more information, see [Supported Event Types](https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "filter": NotificationFilterInput.describe(
    "The filtering rules that determine for which objects to send notifications. For example, you can create a filter so that Amazon S3 sends notifications only when image files with a ``.jpg`` extension are added to the bucket. Specifies object key name filtering rules. For information about key name filtering, see [Configuring event notifications using object key name filtering](https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "topic": z.string().describe(
    "The Amazon Resource Name (ARN) of the Amazon SNS topic to which Amazon S3 publishes a message when it detects events of the specified type.",
  ).nullish(),
});

const NotificationConfigurationInput = z.object({
  "eventBridgeConfiguration": EventBridgeConfigurationInput.describe(
    "Enables delivery of events to Amazon EventBridge. Amazon S3 can send events to Amazon EventBridge whenever certain events happen in your bucket, see [Using EventBridge](https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html) in the *Amazon S3 User Guide*. Unlike other destinations, delivery of events to EventBridge can be either enabled or disabled for a bucket. If enabled, all events will be sent to EventBridge and you can use EventBridge rules to route events to additional targets. For more information, see [What Is Amazon EventBridge](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html) in the *Amazon EventBridge User Guide*",
  ).nullish(),
  "lambdaConfigurations": z.array(LambdaConfigurationInput).describe(
    "Describes the LAMlong functions to invoke and the events for which to invoke them.",
  ).nullish(),
  "queueConfigurations": z.array(QueueConfigurationInput).describe(
    "The Amazon Simple Queue Service queues to publish messages to and the events for which to publish messages.",
  ).nullish(),
  "topicConfigurations": z.array(TopicConfigurationInput).describe(
    "The topic to which notifications are sent and the events for which notifications are generated.",
  ).nullish(),
});

const DefaultRetentionInput = z.object({
  "days": z.number().int().describe(
    "The number of days that you want to specify for the default retention period. If Object Lock is turned on, you must specify ``Mode`` and specify either ``Days`` or ``Years``.",
  ).nullish(),
  "mode": z.string().describe(
    "The default Object Lock retention mode you want to apply to new objects placed in the specified bucket. If Object Lock is turned on, you must specify ``Mode`` and specify either ``Days`` or ``Years``. Known values: COMPLIANCE, GOVERNANCE.",
  ).nullish(),
  "years": z.number().int().describe(
    "The number of years that you want to specify for the default retention period. If Object Lock is turned on, you must specify ``Mode`` and specify either ``Days`` or ``Years``.",
  ).nullish(),
});

const ObjectLockRuleInput = z.object({
  "defaultRetention": DefaultRetentionInput.describe(
    "The default Object Lock retention mode and period that you want to apply to new objects placed in the specified bucket. If Object Lock is turned on, bucket settings require both ``Mode`` and a period of either ``Days`` or ``Years``. You cannot specify ``Days`` and ``Years`` at the same time. For more information about allowable values for mode and period, see [DefaultRetention](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-defaultretention.html). The container element for specifying the default Object Lock retention settings for new objects placed in the specified bucket.   +  The ``DefaultRetention`` settings require both a mode and a period.  +  The ``DefaultRetention`` period can be either ``Days`` or ``Years`` but you must select one. You cannot specify ``Days`` and ``Years`` at the same time.",
  ).nullish(),
});

const ObjectLockConfigurationInput = z.object({
  "objectLockEnabled": z.string().describe(
    "Indicates whether this bucket has an Object Lock configuration enabled. Enable ``ObjectLockEnabled`` when you apply ``ObjectLockConfiguration`` to a bucket.",
  ).nullish(),
  "rule": ObjectLockRuleInput.describe(
    "Specifies the Object Lock rule for the specified object. Enable this rule when you apply ``ObjectLockConfiguration`` to a bucket. If Object Lock is turned on, bucket settings require both ``Mode`` and a period of either ``Days`` or ``Years``. You cannot specify ``Days`` and ``Years`` at the same time. For more information, see [ObjectLockRule](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-objectlockrule.html) and [DefaultRetention](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-defaultretention.html). Specifies the Object Lock rule for the specified object. Enable the this rule when you apply ``ObjectLockConfiguration`` to a bucket.",
  ).nullish(),
});

const OwnershipControlsRuleInput = z.object({
  "objectOwnership": z.string().describe(
    "Specifies an object ownership rule. Known values: BucketOwnerEnforced, BucketOwnerPreferred, ObjectWriter.",
  ).nullish(),
});

const OwnershipControlsInput = z.object({
  "rules": z.array(OwnershipControlsRuleInput).describe(
    "Specifies the container element for Object Ownership rules.",
  ).nullish(),
});

const PublicAccessBlockConfigurationInput = z.object({
  "blockPublicAcls": z.boolean().describe(
    "Specifies whether Amazon S3 should block public access control lists (ACLs) for this bucket and objects in this bucket. Setting this element to ``TRUE`` causes the following behavior:  +  PUT Bucket ACL and PUT Object ACL calls fail if the specified ACL is public.  +  PUT Object calls fail if the request includes a public ACL.  +  PUT Bucket calls fail if the request includes a public ACL.   Enabling this setting doesn't affect existing policies or ACLs.",
  ).nullish(),
  "blockPublicPolicy": z.boolean().describe(
    "Specifies whether Amazon S3 should block public bucket policies for this bucket. Setting this element to ``TRUE`` causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access.  Enabling this setting doesn't affect existing bucket policies.",
  ).nullish(),
  "ignorePublicAcls": z.boolean().describe(
    "Specifies whether Amazon S3 should ignore public ACLs for this bucket and objects in this bucket. Setting this element to ``TRUE`` causes Amazon S3 to ignore all public ACLs on this bucket and objects in this bucket. Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.",
  ).nullish(),
  "restrictPublicBuckets": z.boolean().describe(
    "Specifies whether Amazon S3 should restrict public bucket policies for this bucket. Setting this element to ``TRUE`` restricts access to this bucket to only AWS-service principals and authorized users within this account if the bucket has a public policy. Enabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.",
  ).nullish(),
});

const DeleteMarkerReplicationInput = z.object({
  "status": z.string().describe(
    "Indicates whether to replicate delete markers. Disabled by default. Known values: Disabled, Enabled.",
  ).nullish(),
});

const AccessControlTranslationInput = z.object({
  "owner": z.string().describe(
    "Specifies the replica ownership. For default and valid values, see [PUT bucket replication](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html) in the *Amazon S3 API Reference*.",
  ).nullish(),
});

const EncryptionConfigurationInput = z.object({
  "replicaKmsKeyID": z.string().describe(
    "Specifies the ID (Key ARN or Alias ARN) of the customer managed AWS KMS key stored in AWS Key Management Service (KMS) for the destination bucket. Amazon S3 uses this key to encrypt replica objects. Amazon S3 only supports symmetric encryption KMS keys. For more information, see [Asymmetric keys in KMS](https://docs.aws.amazon.com//kms/latest/developerguide/symmetric-asymmetric.html) in the *Key Management Service Developer Guide*.",
  ).nullish(),
});

const ReplicationTimeValueInput = z.object({
  "minutes": z.number().int().describe(
    "Contains an integer specifying time in minutes.   Valid value: 15",
  ).nullish(),
});

const MetricsInput = z.object({
  "eventThreshold": ReplicationTimeValueInput.describe(
    "A container specifying the time threshold for emitting the ``s3:Replication:OperationMissedThreshold`` event. A container specifying the time value for S3 Replication Time Control (S3 RTC) and replication metrics ``EventThreshold``.",
  ).nullish(),
  "status": z.string().describe(
    "Specifies whether the replication metrics are enabled. Known values: Disabled, Enabled.",
  ).nullish(),
});

const ReplicationTimeInput = z.object({
  "status": z.string().describe(
    "Specifies whether the replication time is enabled. Known values: Disabled, Enabled.",
  ).nullish(),
  "time": ReplicationTimeValueInput.describe(
    "A container specifying the time by which replication should be complete for all objects and operations on objects. A container specifying the time value for S3 Replication Time Control (S3 RTC) and replication metrics ``EventThreshold``.",
  ).nullish(),
});

const ReplicationDestinationInput = z.object({
  "accessControlTranslation": AccessControlTranslationInput.describe(
    "Specify this only in a cross-account scenario (where source and destination bucket owners are not the same), and you want to change replica ownership to the AWS-account that owns the destination bucket. If this is not specified in the replication configuration, the replicas are owned by same AWS-account that owns the source object. Specify this only in a cross-account scenario (where source and destination bucket owners are not the same), and you want to change replica ownership to the AWS-account that owns the destination bucket. If this is not specified in the replication configuration, the replicas are owned by same AWS-account that owns the source object.",
  ).nullish(),
  "account": z.string().describe(
    "Destination bucket owner account ID. In a cross-account scenario, if you direct Amazon S3 to change replica ownership to the AWS-account that owns the destination bucket by specifying the ``AccessControlTranslation`` property, this is the account ID of the destination bucket owner. For more information, see [Cross-Region Replication Additional Configuration: Change Replica Owner](https://docs.aws.amazon.com/AmazonS3/latest/dev/crr-change-owner.html) in the *Amazon S3 User Guide*. If you specify the ``AccessControlTranslation`` property, the ``Account`` property is required.",
  ).nullish(),
  "bucket": z.string().describe(
    "The Amazon Resource Name (ARN) of the bucket where you want Amazon S3 to store the results.",
  ).nullish(),
  "encryptionConfiguration": EncryptionConfigurationInput.describe(
    "Specifies encryption-related information. Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.",
  ).nullish(),
  "metrics": MetricsInput.describe(
    "A container specifying replication metrics-related settings enabling replication metrics and events. A container specifying replication metrics-related settings enabling replication metrics and events.",
  ).nullish(),
  "replicationTime": ReplicationTimeInput.describe(
    "A container specifying S3 Replication Time Control (S3 RTC), including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a ``Metrics`` block. A container specifying S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a ``Metrics`` block.",
  ).nullish(),
  "storageClass": z.string().describe(
    "The storage class to use when replicating objects, such as S3 Standard or reduced redundancy. By default, Amazon S3 uses the storage class of the source object to create the object replica.  For valid values, see the ``StorageClass`` element of the [PUT Bucket replication](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html) action in the *Amazon S3 API Reference*. Known values: DEEP_ARCHIVE, GLACIER, GLACIER_IR, INTELLIGENT_TIERING, ONEZONE_IA, REDUCED_REDUNDANCY, STANDARD, STANDARD_IA.",
  ).nullish(),
});

const ReplicationRuleAndOperatorInput = z.object({
  "prefix": z.string().describe(
    "An object key name prefix that identifies the subset of objects to which the rule applies.",
  ).nullish(),
  "tagFilters": z.array(TagFilterInput).describe(
    "An array of tags containing key and value pairs.",
  ).nullish(),
});

const ReplicationRuleFilterInput = z.object({
  "and": ReplicationRuleAndOperatorInput.describe(
    "A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. For example:   +  If you specify both a ``Prefix`` and a ``TagFilter``, wrap these filters in an ``And`` tag.  +  If you specify a filter based on multiple tags, wrap the ``TagFilter`` elements in an ``And`` tag. A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter.  For example:  +  If you specify both a ``Prefix`` and a ``TagFilter``, wrap these filters in an ``And`` tag.   +  If you specify a filter based on multiple tags, wrap the ``TagFilter`` elements in an ``And`` tag",
  ).nullish(),
  "prefix": z.string().describe(
    "An object key name prefix that identifies the subset of objects to which the rule applies.  Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see [XML related object key constraints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints).",
  ).nullish(),
  "tagFilter": TagFilterInput.describe(
    "A container for specifying a tag key and value.  The rule applies only to objects that have the tag in their tag set. Specifies tags to use to identify a subset of objects for an Amazon S3 bucket.",
  ).nullish(),
});

const ReplicaModificationsInput = z.object({
  "status": z.string().describe(
    "Specifies whether Amazon S3 replicates modifications on replicas.  *Allowed values*: ``Enabled`` | ``Disabled`` Known values: Disabled, Enabled.",
  ).nullish(),
});

const SseKmsEncryptedObjectsInput = z.object({
  "status": z.string().describe(
    "Specifies whether Amazon S3 replicates objects created with server-side encryption using an AWS KMS key stored in AWS Key Management Service. Known values: Disabled, Enabled.",
  ).nullish(),
});

const SourceSelectionCriteriaInput = z.object({
  "replicaModifications": ReplicaModificationsInput.describe(
    "A filter that you can specify for selection for modifications on replicas. A filter that you can specify for selection for modifications on replicas.",
  ).nullish(),
  "sseKmsEncryptedObjects": SseKmsEncryptedObjectsInput.describe(
    "A container for filter information for the selection of Amazon S3 objects encrypted with AWS KMS. A container for filter information for the selection of S3 objects encrypted with AWS KMS.",
  ).nullish(),
});

const ReplicationRuleInput = z.object({
  "deleteMarkerReplication": DeleteMarkerReplicationInput.describe(
    "Specifies whether Amazon S3 replicates delete markers. If you specify a ``Filter`` in your replication configuration, you must also include a ``DeleteMarkerReplication`` element. If your ``Filter`` includes a ``Tag`` element, the ``DeleteMarkerReplication`` ``Status`` must be set to Disabled, because Amazon S3 does not support replicating delete markers for tag-based rules. For an example configuration, see [Basic Rule Configuration](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-config-min-rule-config).  For more information about delete marker replication, see [Basic Rule Configuration](https://docs.aws.amazon.com/AmazonS3/latest/dev/delete-marker-replication.html).   If you are using an earlier version of the replication configuration, Amazon S3 handles replication of delete markers differently. For more information, see [Backward Compatibility](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-backward-compat-considerations). Specifies whether Amazon S3 replicates delete markers. If you specify a ``Filter`` in your replication configuration, you must also include a ``DeleteMarkerReplication`` element. If your ``Filter`` includes a ``Tag`` element, the ``DeleteMarkerReplication`` ``Status`` must be set to Disabled, because Amazon S3 does not support replicating delete markers for tag-based rules. For an example configuration, see [Basic Rule Configuration](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-config-min-rule-config).  For more information about delete marker replication, see [Basic Rule Configuration](https://docs.aws.amazon.com/AmazonS3/latest/dev/delete-marker-replication.html).   If you are using an earlier version of the replication configuration, Amazon S3 handles replication of delete markers differently. For more information, see [Backward Compatibility](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-backward-compat-considerations).",
  ).nullish(),
  "destination": ReplicationDestinationInput.describe(
    "A container for information about the replication destination and its configurations including enabling the S3 Replication Time Control (S3 RTC). A container for information about the replication destination and its configurations including enabling the S3 Replication Time Control (S3 RTC).",
  ).nullish(),
  "filter": ReplicationRuleFilterInput.describe(
    "A filter that identifies the subset of objects to which the replication rule applies. A ``Filter`` must specify exactly one ``Prefix``, ``TagFilter``, or an ``And`` child element. The use of the filter field indicates that this is a V2 replication configuration. This field isn't supported in a V1 replication configuration.  V1 replication configuration only supports filtering by key prefix. To filter using a V1 replication configuration, add the ``Prefix`` directly as a child element of the ``Rule`` element. A filter that identifies the subset of objects to which the replication rule applies. A ``Filter`` must specify exactly one ``Prefix``, ``TagFilter``, or an ``And`` child element.",
  ).nullish(),
  "id": z.string().describe(
    "A unique identifier for the rule. The maximum value is 255 characters. If you don't specify a value, AWS CloudFormation generates a random ID. When using a V2 replication configuration this property is capitalized as 'ID'.",
  ).nullish(),
  "prefix": z.string().describe(
    "An object key name prefix that identifies the object or objects to which the rule applies. The maximum prefix length is 1,024 characters. To include all objects in a bucket, specify an empty string. To filter using a V1 replication configuration, add the ``Prefix`` directly as a child element of the ``Rule`` element.  Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see [XML related object key constraints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints).",
  ).nullish(),
  "priority": z.number().int().describe(
    "The priority indicates which rule has precedence whenever two or more replication rules conflict. Amazon S3 will attempt to replicate objects according to all replication rules. However, if there are two or more rules with the same destination bucket, then objects will be replicated according to the rule with the highest priority. The higher the number, the higher the priority.  For more information, see [Replication](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "sourceSelectionCriteria": SourceSelectionCriteriaInput.describe(
    "A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects. A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects.",
  ).nullish(),
  "status": z.string().describe(
    "Specifies whether the rule is enabled. Known values: Disabled, Enabled.",
  ).nullish(),
});

const ReplicationConfigurationInput = z.object({
  "role": z.string().describe(
    "The Amazon Resource Name (ARN) of the IAMlong (IAM) role that Amazon S3 assumes when replicating objects. For more information, see [How to Set Up Replication](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-how-setup.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "rules": z.array(ReplicationRuleInput).describe(
    "A container for one or more replication rules. A replication configuration must have at least one rule and can contain a maximum of 1,000 rules.",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe("Name of the object key.").nullish(),
  "value": z.string().describe("Value of the tag.").nullish(),
});

const VersioningConfigurationInput = z.object({
  "status": z.string().describe(
    "The versioning state of the bucket. Known values: Enabled, Suspended.",
  ).nullish(),
});

const RedirectAllRequestsToInput = z.object({
  "hostName": z.string().describe(
    "Name of the host where requests are redirected.",
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol to use when redirecting requests. The default is the protocol that is used in the original request. Known values: http, https.",
  ).nullish(),
});

const RedirectRuleInput = z.object({
  "hostName": z.string().describe(
    "The host name to use in the redirect request.",
  ).nullish(),
  "httpRedirectCode": z.string().describe(
    "The HTTP redirect code to use on the response. Not required if one of the siblings is present.",
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol to use when redirecting requests. The default is the protocol that is used in the original request. Known values: http, https.",
  ).nullish(),
  "replaceKeyPrefixWith": z.string().describe(
    "The object key prefix to use in the redirect request. For example, to redirect requests for all pages with prefix ``docs/`` (objects in the ``docs/`` folder) to ``documents/``, you can set a condition block with ``KeyPrefixEquals`` set to ``docs/`` and in the Redirect set ``ReplaceKeyPrefixWith`` to ``/documents``. Not required if one of the siblings is present. Can be present only if ``ReplaceKeyWith`` is not provided.  Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see [XML related object key constraints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints).",
  ).nullish(),
  "replaceKeyWith": z.string().describe(
    "The specific object key to use in the redirect request. For example, redirect request to ``error.html``. Not required if one of the siblings is present. Can be present only if ``ReplaceKeyPrefixWith`` is not provided.  Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see [XML related object key constraints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints).",
  ).nullish(),
});

const RoutingRuleConditionInput = z.object({
  "httpErrorCodeReturnedEquals": z.string().describe(
    "The HTTP error code when the redirect is applied. In the event of an error, if the error code equals this value, then the specified redirect is applied. Required when parent element ``Condition`` is specified and sibling ``KeyPrefixEquals`` is not specified. If both are specified, then both must be true for the redirect to be applied.",
  ).nullish(),
  "keyPrefixEquals": z.string().describe(
    "The object key name prefix when the redirect is applied. For example, to redirect requests for ``ExamplePage.html``, the key prefix will be ``ExamplePage.html``. To redirect request for all pages with the prefix ``docs/``, the key prefix will be ``/docs``, which identifies all objects in the docs/ folder. Required when the parent element ``Condition`` is specified and sibling ``HttpErrorCodeReturnedEquals`` is not specified. If both conditions are specified, both must be true for the redirect to be applied.",
  ).nullish(),
});

const RoutingRuleInput = z.object({
  "redirectRule": RedirectRuleInput.describe(
    "Container for redirect information. You can redirect requests to another host, to another page, or with another protocol. In the event of an error, you can specify a different error code to return. Specifies how requests are redirected. In the event of an error, you can specify a different error code to return.",
  ).nullish(),
  "routingRuleCondition": RoutingRuleConditionInput.describe(
    "A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the ``/docs`` folder, redirect to the ``/documents`` folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error. A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the ``/docs`` folder, redirect to the ``/documents`` folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error.",
  ).nullish(),
});

const WebsiteConfigurationInput = z.object({
  "errorDocument": z.string().describe(
    "The name of the error document for the website.",
  ).nullish(),
  "indexDocument": z.string().describe(
    "The name of the index document for the website.",
  ).nullish(),
  "redirectAllRequestsTo": RedirectAllRequestsToInput.describe(
    "The redirect behavior for every request to this bucket's website endpoint.  If you specify this property, you can't specify any other property. Specifies the redirect behavior of all requests to a website endpoint of an Amazon S3 bucket.",
  ).nullish(),
  "routingRules": z.array(RoutingRuleInput).describe(
    "Rules that define when a redirect is applied and the redirect behavior.",
  ).nullish(),
});

const AwsS3BucketPropertiesInput = z.object({
  "accelerateConfiguration": AccelerateConfigurationInput.describe(
    "Configures the transfer acceleration state for an Amazon S3 bucket. For more information, see [Amazon S3 Transfer Acceleration](https://docs.aws.amazon.com/AmazonS3/latest/dev/transfer-acceleration.html) in the *Amazon S3 User Guide*. Configures the transfer acceleration state for an Amazon S3 bucket. For more information, see [Amazon S3 Transfer Acceleration](https://docs.aws.amazon.com/AmazonS3/latest/dev/transfer-acceleration.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "accessControl": z.string().describe(
    "This is a legacy property, and it is not recommended for most use cases. A majority of modern use cases in Amazon S3 no longer require the use of ACLs, and we recommend that you keep ACLs disabled. For more information, see [Controlling object ownership](https://docs.aws.amazon.com//AmazonS3/latest/userguide/about-object-ownership.html) in the *Amazon S3 User Guide*.  A canned access control list (ACL) that grants predefined permissions to the bucket. For more information about canned ACLs, see [Canned ACL](https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl) in the *Amazon S3 User Guide*.  S3 buckets are created with ACLs disabled by default. Therefore, unless you explicitly set the [AWS::S3::OwnershipControls](https://docs.aws.amazon.com//AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-ownershipcontrols.html) property to enable ACLs, your resource will fail to deploy with any value other than Private. Use cases requiring ACLs are uncommon.  The majority of access control configurations can be successfully and more easily achieved with bucket policies. For more information, see [AWS::S3::BucketPolicy](https://docs.aws.amazon.com//AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html). For examples of common policy configurations, including S3 Server Access Logs buckets and more, see [Bucket policy examples](https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html) in the *Amazon S3 User Guide*. Known values: AuthenticatedRead, AwsExecRead, BucketOwnerFullControl, BucketOwnerRead, LogDeliveryWrite, Private, PublicRead, PublicReadWrite.",
  ).nullish(),
  "analyticsConfigurations": z.array(AnalyticsConfigurationInput).describe(
    "Specifies the configuration and any analyses for the analytics filter of an Amazon S3 bucket.",
  ).nullish(),
  "arn": z.string().describe(
    "the Amazon Resource Name (ARN) of the specified bucket.",
  ).nullish(),
  "bucketEncryption": BucketEncryptionInput.describe(
    "Specifies default encryption for a bucket using server-side encryption with Amazon S3-managed keys (SSE-S3), AWS KMS-managed keys (SSE-KMS), or dual-layer server-side encryption with KMS-managed keys (DSSE-KMS). For information about the Amazon S3 default encryption feature, see [Amazon S3 Default Encryption for S3 Buckets](https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-encryption.html) in the *Amazon S3 User Guide*. Specifies default encryption for a bucket using server-side encryption with Amazon S3-managed keys (SSE-S3), AWS KMS-managed keys (SSE-KMS), or dual-layer server-side encryption with KMS-managed keys (DSSE-KMS). For information about the Amazon S3 default encryption feature, see [Amazon S3 Default Encryption for S3 Buckets](https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-encryption.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "bucketName": z.string().describe(
    "A name for the bucket. If you don't specify a name, AWS CloudFormation generates a unique ID and uses that ID for the bucket name. The bucket name must contain only lowercase letters, numbers, periods (.), and dashes (-) and must follow [Amazon S3 bucket restrictions and limitations](https://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html). For more information, see [Rules for naming Amazon S3 buckets](https://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html#bucketnamingrules) in the *Amazon S3 User Guide*.   If you specify a name, you can't perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you need to replace the resource, specify a new name.",
  ).nullish(),
  "corsConfiguration": CorsConfigurationInput.describe(
    "Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see [Enabling Cross-Origin Resource Sharing](https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html) in the *Amazon S3 User Guide*. Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see [Enabling Cross-Origin Resource Sharing](https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "domainName": z.string().describe("Property domainName").nullish(),
  "dualStackDomainName": z.string().describe("Property dualStackDomainName")
    .nullish(),
  "intelligentTieringConfigurations": z.array(
    IntelligentTieringConfigurationInput,
  ).describe("Defines how Amazon S3 handles Intelligent-Tiering storage.")
    .nullish(),
  "inventoryConfigurations": z.array(InventoryConfigurationInput).describe(
    "Specifies the inventory configuration for an Amazon S3 bucket. For more information, see [GET Bucket inventory](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketGETInventoryConfig.html) in the *Amazon S3 API Reference*.",
  ).nullish(),
  "lifecycleConfiguration": LifecycleConfigurationInput.describe(
    "Specifies the lifecycle configuration for objects in an Amazon S3 bucket. For more information, see [Object Lifecycle Management](https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lifecycle-mgmt.html) in the *Amazon S3 User Guide*. Specifies the lifecycle configuration for objects in an Amazon S3 bucket. For more information, see [Object Lifecycle Management](https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lifecycle-mgmt.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "loggingConfiguration": LoggingConfigurationInput.describe(
    "Settings that define where logs are stored. Describes where logs are stored and the prefix that Amazon S3 assigns to all log object keys for a bucket. For examples and more information, see [PUT Bucket logging](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlogging.html) in the *Amazon S3 API Reference*.  To successfully complete the ``AWS::S3::Bucket LoggingConfiguration`` request, you must have ``s3:PutObject`` and ``s3:PutObjectAcl`` in your IAM permissions.",
  ).nullish(),
  "metricsConfigurations": z.array(MetricsConfigurationInput).describe(
    "Specifies a metrics configuration for the CloudWatch request metrics (specified by the metrics configuration ID) from an Amazon S3 bucket. If you're updating an existing metrics configuration, note that this is a full replacement of the existing metrics configuration. If you don't include the elements you want to keep, they are erased. For more information, see [PutBucketMetricsConfiguration](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTMetricConfiguration.html).",
  ).nullish(),
  "notificationConfiguration": NotificationConfigurationInput.describe(
    "Configuration that defines how Amazon S3 handles bucket notifications. Describes the notification configuration for an Amazon S3 bucket.  If you create the target resource and related permissions in the same template, you might have a circular dependency. For example, you might use the ``AWS::Lambda::Permission`` resource to grant the bucket permission to invoke an AWS Lambda function. However, AWS CloudFormation can't create the bucket until the bucket has permission to invoke the function (AWS CloudFormation checks whether the bucket can invoke the function). If you're using Refs to pass the bucket name, this leads to a circular dependency. To avoid this dependency, you can create all resources without specifying the notification configuration. Then, update the stack with a notification configuration. For more information on permissions, see [AWS::Lambda::Permission](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html) and [Granting Permissions to Publish Event Notification Messages to a Destination](https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html#grant-destinations-permissions-to-s3).",
  ).nullish(),
  "objectLockConfiguration": ObjectLockConfigurationInput.describe(
    "This operation is not supported by directory buckets.  Places an Object Lock configuration on the specified bucket. The rule specified in the Object Lock configuration will be applied by default to every new object placed in the specified bucket. For more information, see [Locking Objects](https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lock.html).    +  The ``DefaultRetention`` settings require both a mode and a period.  +  The ``DefaultRetention`` period can be either ``Days`` or ``Years`` but you must select one. You cannot specify ``Days`` and ``Years`` at the same time.  +  You can enable Object Lock for new or existing buckets. For more information, see [Configuring Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock-configure.html). Places an Object Lock configuration on the specified bucket. The rule specified in the Object Lock configuration will be applied by default to every new object placed in the specified bucket. For more information, see [Locking Objects](https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lock.html).",
  ).nullish(),
  "objectLockEnabled": z.boolean().describe(
    "Indicates whether this bucket has an Object Lock configuration enabled. Enable ``ObjectLockEnabled`` when you apply ``ObjectLockConfiguration`` to a bucket.",
  ).nullish(),
  "ownershipControls": OwnershipControlsInput.describe(
    "Configuration that defines how Amazon S3 handles Object Ownership rules. Specifies the container element for Object Ownership rules. S3 Object Ownership is an Amazon S3 bucket-level setting that you can use to disable access control lists (ACLs) and take ownership of every object in your bucket, simplifying access management for data stored in Amazon S3. For more information, see [Controlling ownership of objects and disabling ACLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "publicAccessBlockConfiguration": PublicAccessBlockConfigurationInput
    .describe(
      "Configuration that defines how Amazon S3 handles public access. The PublicAccessBlock configuration that you want to apply to this Amazon S3 bucket. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see [The Meaning of 'Public'](https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status) in the *Amazon S3 User Guide*.",
    ).nullish(),
  "regionalDomainName": z.string().describe("Property regionalDomainName")
    .nullish(),
  "replicationConfiguration": ReplicationConfigurationInput.describe(
    "Configuration for replicating objects in an S3 bucket. To enable replication, you must also enable versioning by using the ``VersioningConfiguration`` property. Amazon S3 can store replicated objects in a single destination bucket or multiple destination buckets. The destination bucket or buckets must already exist. A container for replication rules. You can add up to 1,000 rules. The maximum size of a replication configuration is 2 MB. The latest version of the replication configuration XML is V2. For more information about XML V2 replication configurations, see [Replication configuration](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-add-config.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "An arbitrary set of tags (key-value pairs) for this S3 bucket.",
  ).nullish(),
  "versioningConfiguration": VersioningConfigurationInput.describe(
    "Enables multiple versions of all objects in this bucket. You might enable versioning to prevent objects from being deleted or overwritten by mistake or to archive objects so that you can retrieve previous versions of them. Describes the versioning state of an Amazon S3 bucket. For more information, see [PUT Bucket versioning](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTVersioningStatus.html) in the *Amazon S3 API Reference*.",
  ).nullish(),
  "websiteConfiguration": WebsiteConfigurationInput.describe(
    "Information used to configure the bucket as a static website. For more information, see [Hosting Websites on Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/dev/WebsiteHosting.html). Specifies website configuration parameters for an Amazon S3 bucket.",
  ).nullish(),
  "websiteURL": z.string().describe("Property websiteURL").nullish(),
});

const S3BucketPropertiesInput = z.object({
  "awsProperties": AwsS3BucketPropertiesInput.describe("AWS Properties")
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

const AccelerateConfigurationCreate: z.ZodType = z.object({
  "accelerationStatus": z.string().nullish(),
});

const DestinationCreate: z.ZodType = z.object({
  "bucketAccountId": z.string().nullish(),
  "bucketArn": z.string().nullish(),
  "format": z.string().nullish(),
  "prefix": z.string().nullish(),
});

const DataExportCreate: z.ZodType = z.object({
  "destination": DestinationCreate.nullish(),
  "outputSchemaVersion": z.string().nullish(),
});

const StorageClassAnalysisCreate: z.ZodType = z.object({
  "dataExport": DataExportCreate.nullish(),
});

const TagFilterCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AnalyticsConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "prefix": z.string().nullish(),
  "storageClassAnalysis": StorageClassAnalysisCreate.nullish(),
  "tagFilters": z.array(TagFilterCreate).nullish(),
});

const ServerSideEncryptionByDefaultCreate: z.ZodType = z.object({
  "kmsMasterKeyID": z.string().nullish(),
  "sseAlgorithm": z.string().nullish(),
});

const ServerSideEncryptionRuleCreate: z.ZodType = z.object({
  "bucketKeyEnabled": z.boolean().nullish(),
  "serverSideEncryptionByDefault": ServerSideEncryptionByDefaultCreate
    .nullish(),
});

const BucketEncryptionCreate: z.ZodType = z.object({
  "serverSideEncryptionConfiguration": z.array(ServerSideEncryptionRuleCreate)
    .nullish(),
});

const CorsRuleCreate: z.ZodType = z.object({
  "allowedHeaders": z.array(z.string()).nullish(),
  "allowedMethods": z.array(z.string()).nullish(),
  "allowedOrigins": z.array(z.string()).nullish(),
  "exposedHeaders": z.array(z.string()).nullish(),
  "id": z.string().nullish(),
  "maxAge": z.number().int().nullish(),
});

const CorsConfigurationCreate: z.ZodType = z.object({
  "corsRules": z.array(CorsRuleCreate).nullish(),
});

const TieringCreate: z.ZodType = z.object({
  "accessTier": z.string().nullish(),
  "days": z.number().int().nullish(),
});

const IntelligentTieringConfigurationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "prefix": z.string().nullish(),
  "status": z.string().nullish(),
  "tagFilters": z.array(TagFilterCreate).nullish(),
  "tierings": z.array(TieringCreate).nullish(),
});

const InventoryConfigurationCreate: z.ZodType = z.object({
  "destination": DestinationCreate.nullish(),
  "enabled": z.boolean().nullish(),
  "id": z.string().nullish(),
  "includedObjectVersions": z.string().nullish(),
  "optionalFields": z.array(z.string()).nullish(),
  "prefix": z.string().nullish(),
  "scheduleFrequency": z.string().nullish(),
});

const AbortIncompleteMultipartUploadCreate: z.ZodType = z.object({
  "daysAfterInitiation": z.number().int().nullish(),
});

const NoncurrentVersionExpirationCreate: z.ZodType = z.object({
  "newerNoncurrentVersions": z.number().int().nullish(),
  "noncurrentDays": z.number().int().nullish(),
});

const NoncurrentVersionTransitionCreate: z.ZodType = z.object({
  "newerNoncurrentVersions": z.number().int().nullish(),
  "storageClass": z.string().nullish(),
  "transitionInDays": z.number().int().nullish(),
});

const TransitionCreate: z.ZodType = z.object({
  "storageClass": z.string().nullish(),
  "transitionDate": z.string().nullish(),
  "transitionInDays": z.number().int().nullish(),
});

const RuleCreate: z.ZodType = z.object({
  "abortIncompleteMultipartUpload": AbortIncompleteMultipartUploadCreate
    .nullish(),
  "expirationDate": z.string().nullish(),
  "expirationInDays": z.number().int().nullish(),
  "expiredObjectDeleteMarker": z.boolean().nullish(),
  "id": z.string().nullish(),
  "noncurrentVersionExpiration": NoncurrentVersionExpirationCreate.nullish(),
  "noncurrentVersionExpirationInDays": z.number().int().nullish(),
  "noncurrentVersionTransition": NoncurrentVersionTransitionCreate.nullish(),
  "noncurrentVersionTransitions": z.array(NoncurrentVersionTransitionCreate)
    .nullish(),
  "objectSizeGreaterThan": z.string().nullish(),
  "objectSizeLessThan": z.string().nullish(),
  "prefix": z.string().nullish(),
  "status": z.string().nullish(),
  "tagFilters": z.array(TagFilterCreate).nullish(),
  "transition": TransitionCreate.nullish(),
  "transitions": z.array(TransitionCreate).nullish(),
});

const LifecycleConfigurationCreate: z.ZodType = z.object({
  "rules": z.array(RuleCreate).nullish(),
});

const PartitionedPrefixCreate: z.ZodType = z.object({
  "partitionDateSource": z.string().nullish(),
});

const TargetObjectKeyFormatCreate: z.ZodType = z.object({
  "simplePrefix": z.unknown().nullish(),
  "partitionedPrefix": PartitionedPrefixCreate.nullish(),
});

const LoggingConfigurationCreate: z.ZodType = z.object({
  "destinationBucketName": z.string().nullish(),
  "logFilePrefix": z.string().nullish(),
  "targetObjectKeyFormat": TargetObjectKeyFormatCreate.nullish(),
});

const MetricsConfigurationCreate: z.ZodType = z.object({
  "accessPointArn": z.string().nullish(),
  "id": z.string().nullish(),
  "prefix": z.string().nullish(),
  "tagFilters": z.array(TagFilterCreate).nullish(),
});

const EventBridgeConfigurationCreate: z.ZodType = z.object({
  "eventBridgeEnabled": z.boolean().nullish(),
});

const FilterRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const S3KeyFilterCreate: z.ZodType = z.object({
  "rules": z.array(FilterRuleCreate).nullish(),
});

const NotificationFilterCreate: z.ZodType = z.object({
  "s3Key": S3KeyFilterCreate.nullish(),
});

const LambdaConfigurationCreate: z.ZodType = z.object({
  "event": z.string().nullish(),
  "filter": NotificationFilterCreate.nullish(),
  "function": z.string().nullish(),
});

const QueueConfigurationCreate: z.ZodType = z.object({
  "event": z.string().nullish(),
  "filter": NotificationFilterCreate.nullish(),
  "queue": z.string().nullish(),
});

const TopicConfigurationCreate: z.ZodType = z.object({
  "event": z.string().nullish(),
  "filter": NotificationFilterCreate.nullish(),
  "topic": z.string().nullish(),
});

const NotificationConfigurationCreate: z.ZodType = z.object({
  "eventBridgeConfiguration": EventBridgeConfigurationCreate.nullish(),
  "lambdaConfigurations": z.array(LambdaConfigurationCreate).nullish(),
  "queueConfigurations": z.array(QueueConfigurationCreate).nullish(),
  "topicConfigurations": z.array(TopicConfigurationCreate).nullish(),
});

const DefaultRetentionCreate: z.ZodType = z.object({
  "days": z.number().int().nullish(),
  "mode": z.string().nullish(),
  "years": z.number().int().nullish(),
});

const ObjectLockRuleCreate: z.ZodType = z.object({
  "defaultRetention": DefaultRetentionCreate.nullish(),
});

const ObjectLockConfigurationCreate: z.ZodType = z.object({
  "objectLockEnabled": z.string().nullish(),
  "rule": ObjectLockRuleCreate.nullish(),
});

const OwnershipControlsRuleCreate: z.ZodType = z.object({
  "objectOwnership": z.string().nullish(),
});

const OwnershipControlsCreate: z.ZodType = z.object({
  "rules": z.array(OwnershipControlsRuleCreate).nullish(),
});

const PublicAccessBlockConfigurationCreate: z.ZodType = z.object({
  "blockPublicAcls": z.boolean().nullish(),
  "blockPublicPolicy": z.boolean().nullish(),
  "ignorePublicAcls": z.boolean().nullish(),
  "restrictPublicBuckets": z.boolean().nullish(),
});

const DeleteMarkerReplicationCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const AccessControlTranslationCreate: z.ZodType = z.object({
  "owner": z.string().nullish(),
});

const EncryptionConfigurationCreate: z.ZodType = z.object({
  "replicaKmsKeyID": z.string().nullish(),
});

const ReplicationTimeValueCreate: z.ZodType = z.object({
  "minutes": z.number().int().nullish(),
});

const MetricsCreate: z.ZodType = z.object({
  "eventThreshold": ReplicationTimeValueCreate.nullish(),
  "status": z.string().nullish(),
});

const ReplicationTimeCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "time": ReplicationTimeValueCreate.nullish(),
});

const ReplicationDestinationCreate: z.ZodType = z.object({
  "accessControlTranslation": AccessControlTranslationCreate.nullish(),
  "account": z.string().nullish(),
  "bucket": z.string().nullish(),
  "encryptionConfiguration": EncryptionConfigurationCreate.nullish(),
  "metrics": MetricsCreate.nullish(),
  "replicationTime": ReplicationTimeCreate.nullish(),
  "storageClass": z.string().nullish(),
});

const ReplicationRuleAndOperatorCreate: z.ZodType = z.object({
  "prefix": z.string().nullish(),
  "tagFilters": z.array(TagFilterCreate).nullish(),
});

const ReplicationRuleFilterCreate: z.ZodType = z.object({
  "and": ReplicationRuleAndOperatorCreate.nullish(),
  "prefix": z.string().nullish(),
  "tagFilter": TagFilterCreate.nullish(),
});

const ReplicaModificationsCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const SseKmsEncryptedObjectsCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const SourceSelectionCriteriaCreate: z.ZodType = z.object({
  "replicaModifications": ReplicaModificationsCreate.nullish(),
  "sseKmsEncryptedObjects": SseKmsEncryptedObjectsCreate.nullish(),
});

const ReplicationRuleCreate: z.ZodType = z.object({
  "deleteMarkerReplication": DeleteMarkerReplicationCreate.nullish(),
  "destination": ReplicationDestinationCreate.nullish(),
  "filter": ReplicationRuleFilterCreate.nullish(),
  "id": z.string().nullish(),
  "prefix": z.string().nullish(),
  "priority": z.number().int().nullish(),
  "sourceSelectionCriteria": SourceSelectionCriteriaCreate.nullish(),
  "status": z.string().nullish(),
});

const ReplicationConfigurationCreate: z.ZodType = z.object({
  "role": z.string().nullish(),
  "rules": z.array(ReplicationRuleCreate).nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const VersioningConfigurationCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
});

const RedirectAllRequestsToCreate: z.ZodType = z.object({
  "hostName": z.string().nullish(),
  "protocol": z.string().nullish(),
});

const RedirectRuleCreate: z.ZodType = z.object({
  "hostName": z.string().nullish(),
  "httpRedirectCode": z.string().nullish(),
  "protocol": z.string().nullish(),
  "replaceKeyPrefixWith": z.string().nullish(),
  "replaceKeyWith": z.string().nullish(),
});

const RoutingRuleConditionCreate: z.ZodType = z.object({
  "httpErrorCodeReturnedEquals": z.string().nullish(),
  "keyPrefixEquals": z.string().nullish(),
});

const RoutingRuleCreate: z.ZodType = z.object({
  "redirectRule": RedirectRuleCreate.nullish(),
  "routingRuleCondition": RoutingRuleConditionCreate.nullish(),
});

const WebsiteConfigurationCreate: z.ZodType = z.object({
  "errorDocument": z.string().nullish(),
  "indexDocument": z.string().nullish(),
  "redirectAllRequestsTo": RedirectAllRequestsToCreate.nullish(),
  "routingRules": z.array(RoutingRuleCreate).nullish(),
});

const AwsS3BucketPropertiesCreate: z.ZodType = z.object({
  "accelerateConfiguration": AccelerateConfigurationCreate.nullish(),
  "accessControl": z.string().nullish(),
  "analyticsConfigurations": z.array(AnalyticsConfigurationCreate).nullish(),
  "arn": z.string().nullish(),
  "bucketEncryption": BucketEncryptionCreate.nullish(),
  "bucketName": z.string().nullish(),
  "corsConfiguration": CorsConfigurationCreate.nullish(),
  "domainName": z.string().nullish(),
  "dualStackDomainName": z.string().nullish(),
  "intelligentTieringConfigurations": z.array(
    IntelligentTieringConfigurationCreate,
  ).nullish(),
  "inventoryConfigurations": z.array(InventoryConfigurationCreate).nullish(),
  "lifecycleConfiguration": LifecycleConfigurationCreate.nullish(),
  "loggingConfiguration": LoggingConfigurationCreate.nullish(),
  "metricsConfigurations": z.array(MetricsConfigurationCreate).nullish(),
  "notificationConfiguration": NotificationConfigurationCreate.nullish(),
  "objectLockConfiguration": ObjectLockConfigurationCreate.nullish(),
  "objectLockEnabled": z.boolean().nullish(),
  "ownershipControls": OwnershipControlsCreate.nullish(),
  "publicAccessBlockConfiguration": PublicAccessBlockConfigurationCreate
    .nullish(),
  "regionalDomainName": z.string().nullish(),
  "replicationConfiguration": ReplicationConfigurationCreate.nullish(),
  "tags": z.array(TagCreate).nullish(),
  "versioningConfiguration": VersioningConfigurationCreate.nullish(),
  "websiteConfiguration": WebsiteConfigurationCreate.nullish(),
  "websiteURL": z.string().nullish(),
});

const S3BucketPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsS3BucketPropertiesCreate.nullish(),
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

const AccelerateConfiguration = z.looseObject({
  "accelerationStatus": z.string().describe(
    "Specifies the transfer acceleration status of the bucket.",
  ).nullish(),
});

const Destination = z.looseObject({
  "bucketAccountId": z.string().describe(
    "The account ID that owns the destination S3 bucket. If no account ID is provided, the owner is not validated before exporting data.   Although this value is optional, we strongly recommend that you set it to help prevent problems if the destination bucket ownership changes.",
  ).nullish(),
  "bucketArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the bucket to which data is exported.",
  ).nullish(),
  "format": z.string().describe(
    "Specifies the file format used when exporting data to Amazon S3.  *Allowed values*: ``CSV`` | ``ORC`` | ``Parquet``",
  ).nullish(),
  "prefix": z.string().describe(
    "The prefix to use when exporting data. The prefix is prepended to all results.",
  ).nullish(),
});

const DataExport = z.looseObject({
  "destination": Destination.describe(
    "The place to store the data for an analysis. Specifies information about where to publish analysis or configuration results for an Amazon S3 bucket.",
  ).nullish(),
  "outputSchemaVersion": z.string().describe(
    "The version of the output schema to use when exporting data. Must be ``V_1``.",
  ).nullish(),
});

const StorageClassAnalysis = z.looseObject({
  "dataExport": DataExport.describe(
    "Specifies how data related to the storage class analysis for an Amazon S3 bucket should be exported. Specifies how data related to the storage class analysis for an Amazon S3 bucket should be exported.",
  ).nullish(),
});

const TagFilter = z.looseObject({
  "key": z.string().describe("The tag key.").nullish(),
  "value": z.string().describe("The tag value.").nullish(),
});

const AnalyticsConfiguration = z.looseObject({
  "id": z.string().describe(
    "The ID that identifies the analytics configuration.",
  ).nullish(),
  "prefix": z.string().describe(
    "The prefix that an object must have to be included in the analytics results.",
  ).nullish(),
  "storageClassAnalysis": StorageClassAnalysis.describe(
    "Contains data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes. Specifies data related to access patterns to be collected and made available to analyze the tradeoffs between different storage classes for an Amazon S3 bucket.",
  ).nullish(),
  "tagFilters": z.array(TagFilter).describe(
    "The tags to use when evaluating an analytics filter. The analytics only includes objects that meet the filter's criteria. If no filter is specified, all of the contents of the bucket are included in the analysis.",
  ).nullish(),
});

const ServerSideEncryptionByDefault = z.looseObject({
  "kmsMasterKeyID": z.string().describe(
    "AWS Key Management Service (KMS) customer AWS KMS key ID to use for the default encryption. This parameter is allowed if and only if ``SSEAlgorithm`` is set to ``aws:kms`` or ``aws:kms:dsse``. You can specify the key ID, key alias, or the Amazon Resource Name (ARN) of the KMS key.  +  Key ID: ``1234abcd-12ab-34cd-56ef-1234567890ab``   +  Key ARN: ``arn:aws:kms:us-east-2:111122223333:key/1234abcd-12ab-34cd-56ef-1234567890ab``   +  Key Alias: ``alias/alias-name``    If you use a key ID, you can run into a LogDestination undeliverable error when creating a VPC flow log.  If you are using encryption with cross-account or AWS service operations you must use a fully qualified KMS key ARN. For more information, see [Using encryption for cross-account operations](https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-encryption.html#bucket-encryption-update-bucket-policy).  Amazon S3 only supports symmetric encryption KMS keys. For more information, see [Asymmetric keys in KMS](https://docs.aws.amazon.com//kms/latest/developerguide/symmetric-asymmetric.html) in the *Key Management Service Developer Guide*.",
  ).nullish(),
  "sseAlgorithm": z.string().describe(
    "Server-side encryption algorithm to use for the default encryption.",
  ).nullish(),
});

const ServerSideEncryptionRule = z.looseObject({
  "bucketKeyEnabled": z.boolean().describe(
    "Specifies whether Amazon S3 should use an S3 Bucket Key with server-side encryption using KMS (SSE-KMS) for new objects in the bucket. Existing objects are not affected. Setting the ``BucketKeyEnabled`` element to ``true`` causes Amazon S3 to use an S3 Bucket Key. By default, S3 Bucket Key is not enabled. For more information, see [Amazon S3 Bucket Keys](https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-key.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "serverSideEncryptionByDefault": ServerSideEncryptionByDefault.describe(
    "Specifies the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn't specify any server-side encryption, this default encryption will be applied. Describes the default server-side encryption to apply to new objects in the bucket. If a PUT Object request doesn't specify any server-side encryption, this default encryption will be applied. If you don't specify a customer managed key at configuration, Amazon S3 automatically creates an AWS KMS key in your AWS account the first time that you add an object encrypted with SSE-KMS to a bucket. By default, Amazon S3 uses this KMS key for SSE-KMS. For more information, see [PUT Bucket encryption](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTencryption.html) in the *Amazon S3 API Reference*.",
  ).nullish(),
});

const BucketEncryption = z.looseObject({
  "serverSideEncryptionConfiguration": z.array(ServerSideEncryptionRule)
    .describe("Specifies the default server-side-encryption configuration.")
    .nullish(),
});

const CorsRule = z.looseObject({
  "allowedHeaders": z.array(z.string()).describe(
    "Headers that are specified in the ``Access-Control-Request-Headers`` header. These headers are allowed in a preflight OPTIONS request. In response to any preflight OPTIONS request, Amazon S3 returns any requested headers that are allowed.",
  ).nullish(),
  "allowedMethods": z.array(z.string()).describe(
    "An HTTP method that you allow the origin to run.  *Allowed values*: ``GET`` | ``PUT`` | ``HEAD`` | ``POST`` | ``DELETE``",
  ).nullish(),
  "allowedOrigins": z.array(z.string()).describe(
    "One or more origins you want customers to be able to access the bucket from.",
  ).nullish(),
  "exposedHeaders": z.array(z.string()).describe(
    "One or more headers in the response that you want customers to be able to access from their applications (for example, from a JavaScript ``XMLHttpRequest`` object).",
  ).nullish(),
  "id": z.string().describe(
    "A unique identifier for this rule. The value must be no more than 255 characters.",
  ).nullish(),
  "maxAge": z.number().int().describe(
    "The time in seconds that your browser is to cache the preflight response for the specified resource.",
  ).nullish(),
});

const CorsConfiguration = z.looseObject({
  "corsRules": z.array(CorsRule).describe(
    "A set of origins and methods (cross-origin access that you want to allow). You can add up to 100 rules to the configuration.",
  ).nullish(),
});

const Tiering = z.looseObject({
  "accessTier": z.string().describe(
    "S3 Intelligent-Tiering access tier. See [Storage class for automatically optimizing frequently and infrequently accessed objects](https://docs.aws.amazon.com/AmazonS3/latest/dev/storage-class-intro.html#sc-dynamic-data-access) for a list of access tiers in the S3 Intelligent-Tiering storage class.",
  ).nullish(),
  "days": z.number().int().describe(
    "The number of consecutive days of no access after which an object will be eligible to be transitioned to the corresponding tier. The minimum number of days specified for Archive Access tier must be at least 90 days and Deep Archive Access tier must be at least 180 days. The maximum can be up to 2 years (730 days).",
  ).nullish(),
});

const IntelligentTieringConfiguration = z.looseObject({
  "id": z.string().describe(
    "The ID used to identify the S3 Intelligent-Tiering configuration.",
  ).nullish(),
  "prefix": z.string().describe(
    "An object key name prefix that identifies the subset of objects to which the rule applies.",
  ).nullish(),
  "status": z.string().describe("Specifies the status of the configuration.")
    .nullish(),
  "tagFilters": z.array(TagFilter).describe("A container for a key-value pair.")
    .nullish(),
  "tierings": z.array(Tiering).describe(
    "Specifies a list of S3 Intelligent-Tiering storage class tiers in the configuration. At least one tier must be defined in the list. At most, you can specify two tiers in the list, one for each available AccessTier: ``ARCHIVE_ACCESS`` and ``DEEP_ARCHIVE_ACCESS``.  You only need Intelligent Tiering Configuration enabled on a bucket if you want to automatically move objects stored in the Intelligent-Tiering storage class to Archive Access or Deep Archive Access tiers.",
  ).nullish(),
});

const InventoryConfiguration = z.looseObject({
  "destination": Destination.describe(
    "Contains information about where to publish the inventory results. Specifies information about where to publish analysis or configuration results for an Amazon S3 bucket.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specifies whether the inventory is enabled or disabled. If set to ``True``, an inventory list is generated. If set to ``False``, no inventory list is generated.",
  ).nullish(),
  "id": z.string().describe(
    "The ID used to identify the inventory configuration.",
  ).nullish(),
  "includedObjectVersions": z.string().describe(
    "Object versions to include in the inventory list. If set to ``All``, the list includes all the object versions, which adds the version-related fields ``VersionId``, ``IsLatest``, and ``DeleteMarker`` to the list. If set to ``Current``, the list does not contain these version-related fields.",
  ).nullish(),
  "optionalFields": z.array(z.string()).describe(
    "Contains the optional fields that are included in the inventory results.",
  ).nullish(),
  "prefix": z.string().describe("Specifies the inventory filter prefix.")
    .nullish(),
  "scheduleFrequency": z.string().describe(
    "Specifies the schedule for generating inventory results.",
  ).nullish(),
});

const AbortIncompleteMultipartUpload = z.looseObject({
  "daysAfterInitiation": z.number().int().describe(
    "Specifies the number of days after which Amazon S3 stops an incomplete multipart upload.",
  ).nullish(),
});

const NoncurrentVersionExpiration = z.looseObject({
  "newerNoncurrentVersions": z.number().int().describe(
    "Specifies how many noncurrent versions S3 will retain. If there are this many more recent noncurrent versions, S3 will take the associated action. For more information about noncurrent versions, see [Lifecycle configuration elements](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "noncurrentDays": z.number().int().describe(
    "Specifies the number of days an object is noncurrent before S3 can perform the associated action. For information about the noncurrent days calculations, see [How Amazon S3 Calculates When an Object Became Noncurrent](https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations) in the *Amazon S3 User Guide*.",
  ).nullish(),
});

const NoncurrentVersionTransition = z.looseObject({
  "newerNoncurrentVersions": z.number().int().describe(
    "Specifies how many noncurrent versions S3 will retain. If there are this many more recent noncurrent versions, S3 will take the associated action. For more information about noncurrent versions, see [Lifecycle configuration elements](https://docs.aws.amazon.com/AmazonS3/latest/userguide/intro-lifecycle-rules.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "storageClass": z.string().describe(
    "The class of storage used to store the object.",
  ).nullish(),
  "transitionInDays": z.number().int().describe(
    "Specifies the number of days an object is noncurrent before Amazon S3 can perform the associated action. For information about the noncurrent days calculations, see [How Amazon S3 Calculates How Long an Object Has Been Noncurrent](https://docs.aws.amazon.com/AmazonS3/latest/dev/intro-lifecycle-rules.html#non-current-days-calculations) in the *Amazon S3 User Guide*.",
  ).nullish(),
});

const Transition = z.looseObject({
  "storageClass": z.string().describe(
    "The storage class to which you want the object to transition.",
  ).nullish(),
  "transitionDate": z.string().describe(
    "Indicates when objects are transitioned to the specified storage class. The date value must be in ISO 8601 format. The time is always midnight UTC. The date value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ssZ)",
  ).nullish(),
  "transitionInDays": z.number().int().describe(
    "Indicates the number of days after creation when objects are transitioned to the specified storage class. The value must be a positive integer.",
  ).nullish(),
});

const Rule = z.looseObject({
  "abortIncompleteMultipartUpload": AbortIncompleteMultipartUpload.describe(
    "Specifies a lifecycle rule that stops incomplete multipart uploads to an Amazon S3 bucket. Specifies the days since the initiation of an incomplete multipart upload that Amazon S3 will wait before permanently removing all parts of the upload. For more information, see [Stopping Incomplete Multipart Uploads Using a Bucket Lifecycle Policy](https://docs.aws.amazon.com/AmazonS3/latest/dev/mpuoverview.html#mpu-abort-incomplete-mpu-lifecycle-config) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "expirationDate": z.string().describe(
    "Indicates when objects are deleted from Amazon S3 and Amazon S3 Glacier. The date value must be in ISO 8601 format. The time is always midnight UTC. If you specify an expiration and transition time, you must use the same time unit for both properties (either in days or by date). The expiration time must also be later than the transition time. The date value in ISO 8601 format. The timezone is always UTC. (YYYY-MM-DDThh:mm:ssZ)",
  ).nullish(),
  "expirationInDays": z.number().int().describe(
    "Indicates the number of days after creation when objects are deleted from Amazon S3 and Amazon S3 Glacier. If you specify an expiration and transition time, you must use the same time unit for both properties (either in days or by date). The expiration time must also be later than the transition time.",
  ).nullish(),
  "expiredObjectDeleteMarker": z.boolean().describe(
    "Indicates whether Amazon S3 will remove a delete marker without any noncurrent versions. If set to true, the delete marker will be removed if there are no noncurrent versions. This cannot be specified with ``ExpirationInDays``, ``ExpirationDate``, or ``TagFilters``.",
  ).nullish(),
  "id": z.string().describe(
    "Unique identifier for the rule. The value can't be longer than 255 characters.",
  ).nullish(),
  "noncurrentVersionExpiration": NoncurrentVersionExpiration.describe(
    "Specifies when noncurrent object versions expire. Upon expiration, S3 permanently deletes the noncurrent object versions. You set this lifecycle configuration action on a bucket that has versioning enabled (or suspended) to request that S3 delete noncurrent object versions at a specific period in the object's lifetime. Specifies when noncurrent object versions expire. Upon expiration, S3 permanently deletes the noncurrent object versions. You set this lifecycle configuration action on a bucket that has versioning enabled (or suspended) to request that S3 delete noncurrent object versions at a specific period in the object's lifetime. For more information about setting a lifecycle rule configuration, see [AWS::S3::Bucket Rule](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-lifecycleconfig-rule.html).",
  ).nullish(),
  "noncurrentVersionExpirationInDays": z.number().int().describe(
    "(Deprecated.) For buckets with versioning enabled (or suspended), specifies the time, in days, between when a new version of the object is uploaded to the bucket and when old versions of the object expire. When object versions expire, Amazon S3 permanently deletes them. If you specify a transition and expiration time, the expiration time must be later than the transition time.",
  ).nullish(),
  "noncurrentVersionTransition": NoncurrentVersionTransition.describe(
    "(Deprecated.) For buckets with versioning enabled (or suspended), specifies when non-current objects transition to a specified storage class. If you specify a transition and expiration time, the expiration time must be later than the transition time. If you specify this property, don't specify the ``NoncurrentVersionTransitions`` property. Container for the transition rule that describes when noncurrent objects transition to the ``STANDARD_IA``, ``ONEZONE_IA``, ``INTELLIGENT_TIERING``, ``GLACIER_IR``, ``GLACIER``, or ``DEEP_ARCHIVE`` storage class. If your bucket is versioning-enabled (or versioning is suspended), you can set this action to request that Amazon S3 transition noncurrent object versions to the ``STANDARD_IA``, ``ONEZONE_IA``, ``INTELLIGENT_TIERING``, ``GLACIER_IR``, ``GLACIER``, or ``DEEP_ARCHIVE`` storage class at a specific period in the object's lifetime. If you specify this property, don't specify the ``NoncurrentVersionTransitions`` property.",
  ).nullish(),
  "noncurrentVersionTransitions": z.array(NoncurrentVersionTransition).describe(
    "For buckets with versioning enabled (or suspended), one or more transition rules that specify when non-current objects transition to a specified storage class. If you specify a transition and expiration time, the expiration time must be later than the transition time. If you specify this property, don't specify the ``NoncurrentVersionTransition`` property.",
  ).nullish(),
  "objectSizeGreaterThan": z.string().describe(
    "Specifies the minimum object size in bytes for this rule to apply to. Objects must be larger than this value in bytes. For more information about size based rules, see [Lifecycle configuration using size-based rules](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html#lc-size-rules) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "objectSizeLessThan": z.string().describe(
    "Specifies the maximum object size in bytes for this rule to apply to. Objects must be smaller than this value in bytes. For more information about sized based rules, see [Lifecycle configuration using size-based rules](https://docs.aws.amazon.com/AmazonS3/latest/userguide/lifecycle-configuration-examples.html#lc-size-rules) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "prefix": z.string().describe(
    "Object key prefix that identifies one or more objects to which this rule applies.  Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see [XML related object key constraints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints).",
  ).nullish(),
  "status": z.string().describe(
    "If ``Enabled``, the rule is currently being applied. If ``Disabled``, the rule is not currently being applied.",
  ).nullish(),
  "tagFilters": z.array(TagFilter).describe(
    "Tags to use to identify a subset of objects to which the lifecycle rule applies.",
  ).nullish(),
  "transition": Transition.describe(
    "(Deprecated.) Specifies when an object transitions to a specified storage class. If you specify an expiration and transition time, you must use the same time unit for both properties (either in days or by date). The expiration time must also be later than the transition time. If you specify this property, don't specify the ``Transitions`` property. Specifies when an object transitions to a specified storage class. For more information about Amazon S3 lifecycle configuration rules, see [Transitioning Objects Using Amazon S3 Lifecycle](https://docs.aws.amazon.com/AmazonS3/latest/dev/lifecycle-transition-general-considerations.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "transitions": z.array(Transition).describe(
    "One or more transition rules that specify when an object transitions to a specified storage class. If you specify an expiration and transition time, you must use the same time unit for both properties (either in days or by date). The expiration time must also be later than the transition time. If you specify this property, don't specify the ``Transition`` property.",
  ).nullish(),
});

const LifecycleConfiguration = z.looseObject({
  "rules": z.array(Rule).describe(
    "A lifecycle rule for individual objects in an Amazon S3 bucket.",
  ).nullish(),
});

const PartitionedPrefix = z.looseObject({
  "partitionDateSource": z.string().describe(
    "Specifies the partition date source for the partitioned prefix. PartitionDateSource can be EventTime or DeliveryTime.",
  ).nullish(),
});

const TargetObjectKeyFormat = z.looseObject({
  "simplePrefix": z.unknown().describe(
    "This format defaults the prefix to the given log file prefix for delivering server access log file.",
  ).nullish(),
  "partitionedPrefix": PartitionedPrefix.describe(
    "Amazon S3 keys for log objects are partitioned in the following format:  ``[DestinationPrefix][SourceAccountId]/[SourceRegion]/[SourceBucket]/[YYYY]/[MM]/[DD]/[YYYY]-[MM]-[DD]-[hh]-[mm]-[ss]-[UniqueString]``  PartitionedPrefix defaults to EventTime delivery when server access logs are delivered.",
  ).nullish(),
});

const LoggingConfiguration = z.looseObject({
  "destinationBucketName": z.string().describe(
    "The name of the bucket where Amazon S3 should store server access log files. You can store log files in any bucket that you own. By default, logs are stored in the bucket where the ``LoggingConfiguration`` property is defined.",
  ).nullish(),
  "logFilePrefix": z.string().describe(
    "A prefix for all log object keys. If you store log files from multiple Amazon S3 buckets in a single bucket, you can use a prefix to distinguish which log files came from which bucket.",
  ).nullish(),
  "targetObjectKeyFormat": TargetObjectKeyFormat.describe(
    "Amazon S3 key format for log objects. Only one format, either PartitionedPrefix or SimplePrefix, is allowed. Describes the key format for server access log file in the target bucket. You can choose between SimplePrefix and PartitionedPrefix.",
  ).nullish(),
});

const MetricsConfiguration = z.looseObject({
  "accessPointArn": z.string().describe(
    "The access point that was used while performing operations on the object. The metrics configuration only includes objects that meet the filter's criteria.",
  ).nullish(),
  "id": z.string().describe(
    "The ID used to identify the metrics configuration. This can be any value you choose that helps you identify your metrics configuration.",
  ).nullish(),
  "prefix": z.string().describe(
    "The prefix that an object must have to be included in the metrics results.",
  ).nullish(),
  "tagFilters": z.array(TagFilter).describe(
    "Specifies a list of tag filters to use as a metrics configuration filter. The metrics configuration includes only objects that meet the filter's criteria.",
  ).nullish(),
});

const EventBridgeConfiguration = z.looseObject({
  "eventBridgeEnabled": z.boolean().describe(
    "Enables delivery of events to Amazon EventBridge.",
  ).nullish(),
});

const FilterRule = z.looseObject({
  "name": z.string().describe(
    "The object key name prefix or suffix identifying one or more objects to which the filtering rule applies. The maximum length is 1,024 characters. Overlapping prefixes and suffixes are not supported. For more information, see [Configuring Event Notifications](https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "value": z.string().describe(
    "The value that the filter searches for in object key names.",
  ).nullish(),
});

const S3KeyFilter = z.looseObject({
  "rules": z.array(FilterRule).describe(
    "A list of containers for the key-value pair that defines the criteria for the filter rule.",
  ).nullish(),
});

const NotificationFilter = z.looseObject({
  "s3Key": S3KeyFilter.describe(
    "A container for object key name prefix and suffix filtering rules. A container for object key name prefix and suffix filtering rules. For more information about object key name filtering, see [Configuring event notifications using object key name filtering](https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html) in the *Amazon S3 User Guide*.  The same type of filter rule cannot be used more than once. For example, you cannot specify two prefix rules.",
  ).nullish(),
});

const LambdaConfiguration = z.looseObject({
  "event": z.string().describe(
    "The Amazon S3 bucket event for which to invoke the LAMlong function. For more information, see [Supported Event Types](https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "filter": NotificationFilter.describe(
    "The filtering rules that determine which objects invoke the AWS Lambda function. For example, you can create a filter so that only image files with a ``.jpg`` extension invoke the function when they are added to the Amazon S3 bucket. Specifies object key name filtering rules. For information about key name filtering, see [Configuring event notifications using object key name filtering](https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "function": z.string().describe(
    "The Amazon Resource Name (ARN) of the LAMlong function that Amazon S3 invokes when the specified event type occurs.",
  ).nullish(),
});

const QueueConfiguration = z.looseObject({
  "event": z.string().describe(
    "The Amazon S3 bucket event about which you want to publish messages to Amazon SQS. For more information, see [Supported Event Types](https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "filter": NotificationFilter.describe(
    "The filtering rules that determine which objects trigger notifications. For example, you can create a filter so that Amazon S3 sends notifications only when image files with a ``.jpg`` extension are added to the bucket. For more information, see [Configuring event notifications using object key name filtering](https://docs.aws.amazon.com/AmazonS3/latest/user-guide/notification-how-to-filtering.html) in the *Amazon S3 User Guide*. Specifies object key name filtering rules. For information about key name filtering, see [Configuring event notifications using object key name filtering](https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "queue": z.string().describe(
    "The Amazon Resource Name (ARN) of the Amazon SQS queue to which Amazon S3 publishes a message when it detects events of the specified type. FIFO queues are not allowed when enabling an SQS queue as the event notification destination.",
  ).nullish(),
});

const TopicConfiguration = z.looseObject({
  "event": z.string().describe(
    "The Amazon S3 bucket event about which to send notifications. For more information, see [Supported Event Types](https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "filter": NotificationFilter.describe(
    "The filtering rules that determine for which objects to send notifications. For example, you can create a filter so that Amazon S3 sends notifications only when image files with a ``.jpg`` extension are added to the bucket. Specifies object key name filtering rules. For information about key name filtering, see [Configuring event notifications using object key name filtering](https://docs.aws.amazon.com/AmazonS3/latest/userguide/notification-how-to-filtering.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "topic": z.string().describe(
    "The Amazon Resource Name (ARN) of the Amazon SNS topic to which Amazon S3 publishes a message when it detects events of the specified type.",
  ).nullish(),
});

const NotificationConfiguration = z.looseObject({
  "eventBridgeConfiguration": EventBridgeConfiguration.describe(
    "Enables delivery of events to Amazon EventBridge. Amazon S3 can send events to Amazon EventBridge whenever certain events happen in your bucket, see [Using EventBridge](https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventBridge.html) in the *Amazon S3 User Guide*. Unlike other destinations, delivery of events to EventBridge can be either enabled or disabled for a bucket. If enabled, all events will be sent to EventBridge and you can use EventBridge rules to route events to additional targets. For more information, see [What Is Amazon EventBridge](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html) in the *Amazon EventBridge User Guide*",
  ).nullish(),
  "lambdaConfigurations": z.array(LambdaConfiguration).describe(
    "Describes the LAMlong functions to invoke and the events for which to invoke them.",
  ).nullish(),
  "queueConfigurations": z.array(QueueConfiguration).describe(
    "The Amazon Simple Queue Service queues to publish messages to and the events for which to publish messages.",
  ).nullish(),
  "topicConfigurations": z.array(TopicConfiguration).describe(
    "The topic to which notifications are sent and the events for which notifications are generated.",
  ).nullish(),
});

const DefaultRetention = z.looseObject({
  "days": z.number().int().describe(
    "The number of days that you want to specify for the default retention period. If Object Lock is turned on, you must specify ``Mode`` and specify either ``Days`` or ``Years``.",
  ).nullish(),
  "mode": z.string().describe(
    "The default Object Lock retention mode you want to apply to new objects placed in the specified bucket. If Object Lock is turned on, you must specify ``Mode`` and specify either ``Days`` or ``Years``.",
  ).nullish(),
  "years": z.number().int().describe(
    "The number of years that you want to specify for the default retention period. If Object Lock is turned on, you must specify ``Mode`` and specify either ``Days`` or ``Years``.",
  ).nullish(),
});

const ObjectLockRule = z.looseObject({
  "defaultRetention": DefaultRetention.describe(
    "The default Object Lock retention mode and period that you want to apply to new objects placed in the specified bucket. If Object Lock is turned on, bucket settings require both ``Mode`` and a period of either ``Days`` or ``Years``. You cannot specify ``Days`` and ``Years`` at the same time. For more information about allowable values for mode and period, see [DefaultRetention](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-defaultretention.html). The container element for specifying the default Object Lock retention settings for new objects placed in the specified bucket.   +  The ``DefaultRetention`` settings require both a mode and a period.  +  The ``DefaultRetention`` period can be either ``Days`` or ``Years`` but you must select one. You cannot specify ``Days`` and ``Years`` at the same time.",
  ).nullish(),
});

const ObjectLockConfiguration = z.looseObject({
  "objectLockEnabled": z.string().describe(
    "Indicates whether this bucket has an Object Lock configuration enabled. Enable ``ObjectLockEnabled`` when you apply ``ObjectLockConfiguration`` to a bucket.",
  ).nullish(),
  "rule": ObjectLockRule.describe(
    "Specifies the Object Lock rule for the specified object. Enable this rule when you apply ``ObjectLockConfiguration`` to a bucket. If Object Lock is turned on, bucket settings require both ``Mode`` and a period of either ``Days`` or ``Years``. You cannot specify ``Days`` and ``Years`` at the same time. For more information, see [ObjectLockRule](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-objectlockrule.html) and [DefaultRetention](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-defaultretention.html). Specifies the Object Lock rule for the specified object. Enable the this rule when you apply ``ObjectLockConfiguration`` to a bucket.",
  ).nullish(),
});

const OwnershipControlsRule = z.looseObject({
  "objectOwnership": z.string().describe("Specifies an object ownership rule.")
    .nullish(),
});

const OwnershipControls = z.looseObject({
  "rules": z.array(OwnershipControlsRule).describe(
    "Specifies the container element for Object Ownership rules.",
  ).nullish(),
});

const PublicAccessBlockConfiguration = z.looseObject({
  "blockPublicAcls": z.boolean().describe(
    "Specifies whether Amazon S3 should block public access control lists (ACLs) for this bucket and objects in this bucket. Setting this element to ``TRUE`` causes the following behavior:  +  PUT Bucket ACL and PUT Object ACL calls fail if the specified ACL is public.  +  PUT Object calls fail if the request includes a public ACL.  +  PUT Bucket calls fail if the request includes a public ACL.   Enabling this setting doesn't affect existing policies or ACLs.",
  ).nullish(),
  "blockPublicPolicy": z.boolean().describe(
    "Specifies whether Amazon S3 should block public bucket policies for this bucket. Setting this element to ``TRUE`` causes Amazon S3 to reject calls to PUT Bucket policy if the specified bucket policy allows public access.  Enabling this setting doesn't affect existing bucket policies.",
  ).nullish(),
  "ignorePublicAcls": z.boolean().describe(
    "Specifies whether Amazon S3 should ignore public ACLs for this bucket and objects in this bucket. Setting this element to ``TRUE`` causes Amazon S3 to ignore all public ACLs on this bucket and objects in this bucket. Enabling this setting doesn't affect the persistence of any existing ACLs and doesn't prevent new public ACLs from being set.",
  ).nullish(),
  "restrictPublicBuckets": z.boolean().describe(
    "Specifies whether Amazon S3 should restrict public bucket policies for this bucket. Setting this element to ``TRUE`` restricts access to this bucket to only AWS-service principals and authorized users within this account if the bucket has a public policy. Enabling this setting doesn't affect previously stored bucket policies, except that public and cross-account access within any public bucket policy, including non-public delegation to specific accounts, is blocked.",
  ).nullish(),
});

const DeleteMarkerReplication = z.looseObject({
  "status": z.string().describe(
    "Indicates whether to replicate delete markers. Disabled by default.",
  ).nullish(),
});

const AccessControlTranslation = z.looseObject({
  "owner": z.string().describe(
    "Specifies the replica ownership. For default and valid values, see [PUT bucket replication](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html) in the *Amazon S3 API Reference*.",
  ).nullish(),
});

const EncryptionConfiguration = z.looseObject({
  "replicaKmsKeyID": z.string().describe(
    "Specifies the ID (Key ARN or Alias ARN) of the customer managed AWS KMS key stored in AWS Key Management Service (KMS) for the destination bucket. Amazon S3 uses this key to encrypt replica objects. Amazon S3 only supports symmetric encryption KMS keys. For more information, see [Asymmetric keys in KMS](https://docs.aws.amazon.com//kms/latest/developerguide/symmetric-asymmetric.html) in the *Key Management Service Developer Guide*.",
  ).nullish(),
});

const ReplicationTimeValue = z.looseObject({
  "minutes": z.number().int().describe(
    "Contains an integer specifying time in minutes.   Valid value: 15",
  ).nullish(),
});

const Metrics = z.looseObject({
  "eventThreshold": ReplicationTimeValue.describe(
    "A container specifying the time threshold for emitting the ``s3:Replication:OperationMissedThreshold`` event. A container specifying the time value for S3 Replication Time Control (S3 RTC) and replication metrics ``EventThreshold``.",
  ).nullish(),
  "status": z.string().describe(
    "Specifies whether the replication metrics are enabled.",
  ).nullish(),
});

const ReplicationTime = z.looseObject({
  "status": z.string().describe(
    "Specifies whether the replication time is enabled.",
  ).nullish(),
  "time": ReplicationTimeValue.describe(
    "A container specifying the time by which replication should be complete for all objects and operations on objects. A container specifying the time value for S3 Replication Time Control (S3 RTC) and replication metrics ``EventThreshold``.",
  ).nullish(),
});

const ReplicationDestination = z.looseObject({
  "accessControlTranslation": AccessControlTranslation.describe(
    "Specify this only in a cross-account scenario (where source and destination bucket owners are not the same), and you want to change replica ownership to the AWS-account that owns the destination bucket. If this is not specified in the replication configuration, the replicas are owned by same AWS-account that owns the source object. Specify this only in a cross-account scenario (where source and destination bucket owners are not the same), and you want to change replica ownership to the AWS-account that owns the destination bucket. If this is not specified in the replication configuration, the replicas are owned by same AWS-account that owns the source object.",
  ).nullish(),
  "account": z.string().describe(
    "Destination bucket owner account ID. In a cross-account scenario, if you direct Amazon S3 to change replica ownership to the AWS-account that owns the destination bucket by specifying the ``AccessControlTranslation`` property, this is the account ID of the destination bucket owner. For more information, see [Cross-Region Replication Additional Configuration: Change Replica Owner](https://docs.aws.amazon.com/AmazonS3/latest/dev/crr-change-owner.html) in the *Amazon S3 User Guide*. If you specify the ``AccessControlTranslation`` property, the ``Account`` property is required.",
  ).nullish(),
  "bucket": z.string().describe(
    "The Amazon Resource Name (ARN) of the bucket where you want Amazon S3 to store the results.",
  ).nullish(),
  "encryptionConfiguration": EncryptionConfiguration.describe(
    "Specifies encryption-related information. Specifies encryption-related information for an Amazon S3 bucket that is a destination for replicated objects.",
  ).nullish(),
  "metrics": Metrics.describe(
    "A container specifying replication metrics-related settings enabling replication metrics and events. A container specifying replication metrics-related settings enabling replication metrics and events.",
  ).nullish(),
  "replicationTime": ReplicationTime.describe(
    "A container specifying S3 Replication Time Control (S3 RTC), including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a ``Metrics`` block. A container specifying S3 Replication Time Control (S3 RTC) related information, including whether S3 RTC is enabled and the time when all objects and operations on objects must be replicated. Must be specified together with a ``Metrics`` block.",
  ).nullish(),
  "storageClass": z.string().describe(
    "The storage class to use when replicating objects, such as S3 Standard or reduced redundancy. By default, Amazon S3 uses the storage class of the source object to create the object replica.  For valid values, see the ``StorageClass`` element of the [PUT Bucket replication](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTreplication.html) action in the *Amazon S3 API Reference*.",
  ).nullish(),
});

const ReplicationRuleAndOperator = z.looseObject({
  "prefix": z.string().describe(
    "An object key name prefix that identifies the subset of objects to which the rule applies.",
  ).nullish(),
  "tagFilters": z.array(TagFilter).describe(
    "An array of tags containing key and value pairs.",
  ).nullish(),
});

const ReplicationRuleFilter = z.looseObject({
  "and": ReplicationRuleAndOperator.describe(
    "A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter. For example:   +  If you specify both a ``Prefix`` and a ``TagFilter``, wrap these filters in an ``And`` tag.  +  If you specify a filter based on multiple tags, wrap the ``TagFilter`` elements in an ``And`` tag. A container for specifying rule filters. The filters determine the subset of objects to which the rule applies. This element is required only if you specify more than one filter.  For example:  +  If you specify both a ``Prefix`` and a ``TagFilter``, wrap these filters in an ``And`` tag.   +  If you specify a filter based on multiple tags, wrap the ``TagFilter`` elements in an ``And`` tag",
  ).nullish(),
  "prefix": z.string().describe(
    "An object key name prefix that identifies the subset of objects to which the rule applies.  Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see [XML related object key constraints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints).",
  ).nullish(),
  "tagFilter": TagFilter.describe(
    "A container for specifying a tag key and value.  The rule applies only to objects that have the tag in their tag set. Specifies tags to use to identify a subset of objects for an Amazon S3 bucket.",
  ).nullish(),
});

const ReplicaModifications = z.looseObject({
  "status": z.string().describe(
    "Specifies whether Amazon S3 replicates modifications on replicas.  *Allowed values*: ``Enabled`` | ``Disabled``",
  ).nullish(),
});

const SseKmsEncryptedObjects = z.looseObject({
  "status": z.string().describe(
    "Specifies whether Amazon S3 replicates objects created with server-side encryption using an AWS KMS key stored in AWS Key Management Service.",
  ).nullish(),
});

const SourceSelectionCriteria = z.looseObject({
  "replicaModifications": ReplicaModifications.describe(
    "A filter that you can specify for selection for modifications on replicas. A filter that you can specify for selection for modifications on replicas.",
  ).nullish(),
  "sseKmsEncryptedObjects": SseKmsEncryptedObjects.describe(
    "A container for filter information for the selection of Amazon S3 objects encrypted with AWS KMS. A container for filter information for the selection of S3 objects encrypted with AWS KMS.",
  ).nullish(),
});

const ReplicationRule = z.looseObject({
  "deleteMarkerReplication": DeleteMarkerReplication.describe(
    "Specifies whether Amazon S3 replicates delete markers. If you specify a ``Filter`` in your replication configuration, you must also include a ``DeleteMarkerReplication`` element. If your ``Filter`` includes a ``Tag`` element, the ``DeleteMarkerReplication`` ``Status`` must be set to Disabled, because Amazon S3 does not support replicating delete markers for tag-based rules. For an example configuration, see [Basic Rule Configuration](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-config-min-rule-config).  For more information about delete marker replication, see [Basic Rule Configuration](https://docs.aws.amazon.com/AmazonS3/latest/dev/delete-marker-replication.html).   If you are using an earlier version of the replication configuration, Amazon S3 handles replication of delete markers differently. For more information, see [Backward Compatibility](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-backward-compat-considerations). Specifies whether Amazon S3 replicates delete markers. If you specify a ``Filter`` in your replication configuration, you must also include a ``DeleteMarkerReplication`` element. If your ``Filter`` includes a ``Tag`` element, the ``DeleteMarkerReplication`` ``Status`` must be set to Disabled, because Amazon S3 does not support replicating delete markers for tag-based rules. For an example configuration, see [Basic Rule Configuration](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-config-min-rule-config).  For more information about delete marker replication, see [Basic Rule Configuration](https://docs.aws.amazon.com/AmazonS3/latest/dev/delete-marker-replication.html).   If you are using an earlier version of the replication configuration, Amazon S3 handles replication of delete markers differently. For more information, see [Backward Compatibility](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-add-config.html#replication-backward-compat-considerations).",
  ).nullish(),
  "destination": ReplicationDestination.describe(
    "A container for information about the replication destination and its configurations including enabling the S3 Replication Time Control (S3 RTC). A container for information about the replication destination and its configurations including enabling the S3 Replication Time Control (S3 RTC).",
  ).nullish(),
  "filter": ReplicationRuleFilter.describe(
    "A filter that identifies the subset of objects to which the replication rule applies. A ``Filter`` must specify exactly one ``Prefix``, ``TagFilter``, or an ``And`` child element. The use of the filter field indicates that this is a V2 replication configuration. This field isn't supported in a V1 replication configuration.  V1 replication configuration only supports filtering by key prefix. To filter using a V1 replication configuration, add the ``Prefix`` directly as a child element of the ``Rule`` element. A filter that identifies the subset of objects to which the replication rule applies. A ``Filter`` must specify exactly one ``Prefix``, ``TagFilter``, or an ``And`` child element.",
  ).nullish(),
  "id": z.string().describe(
    "A unique identifier for the rule. The maximum value is 255 characters. If you don't specify a value, AWS CloudFormation generates a random ID. When using a V2 replication configuration this property is capitalized as 'ID'.",
  ).nullish(),
  "prefix": z.string().describe(
    "An object key name prefix that identifies the object or objects to which the rule applies. The maximum prefix length is 1,024 characters. To include all objects in a bucket, specify an empty string. To filter using a V1 replication configuration, add the ``Prefix`` directly as a child element of the ``Rule`` element.  Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see [XML related object key constraints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints).",
  ).nullish(),
  "priority": z.number().int().describe(
    "The priority indicates which rule has precedence whenever two or more replication rules conflict. Amazon S3 will attempt to replicate objects according to all replication rules. However, if there are two or more rules with the same destination bucket, then objects will be replicated according to the rule with the highest priority. The higher the number, the higher the priority.  For more information, see [Replication](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "sourceSelectionCriteria": SourceSelectionCriteria.describe(
    "A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects. A container that describes additional filters for identifying the source objects that you want to replicate. You can choose to enable or disable the replication of these objects.",
  ).nullish(),
  "status": z.string().describe("Specifies whether the rule is enabled.")
    .nullish(),
});

const ReplicationConfiguration = z.looseObject({
  "role": z.string().describe(
    "The Amazon Resource Name (ARN) of the IAMlong (IAM) role that Amazon S3 assumes when replicating objects. For more information, see [How to Set Up Replication](https://docs.aws.amazon.com/AmazonS3/latest/dev/replication-how-setup.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "rules": z.array(ReplicationRule).describe(
    "A container for one or more replication rules. A replication configuration must have at least one rule and can contain a maximum of 1,000 rules.",
  ).nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe("Name of the object key.").nullish(),
  "value": z.string().describe("Value of the tag.").nullish(),
});

const VersioningConfiguration = z.looseObject({
  "status": z.string().describe("The versioning state of the bucket.")
    .nullish(),
});

const RedirectAllRequestsTo = z.looseObject({
  "hostName": z.string().describe(
    "Name of the host where requests are redirected.",
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol to use when redirecting requests. The default is the protocol that is used in the original request.",
  ).nullish(),
});

const RedirectRule = z.looseObject({
  "hostName": z.string().describe(
    "The host name to use in the redirect request.",
  ).nullish(),
  "httpRedirectCode": z.string().describe(
    "The HTTP redirect code to use on the response. Not required if one of the siblings is present.",
  ).nullish(),
  "protocol": z.string().describe(
    "Protocol to use when redirecting requests. The default is the protocol that is used in the original request.",
  ).nullish(),
  "replaceKeyPrefixWith": z.string().describe(
    "The object key prefix to use in the redirect request. For example, to redirect requests for all pages with prefix ``docs/`` (objects in the ``docs/`` folder) to ``documents/``, you can set a condition block with ``KeyPrefixEquals`` set to ``docs/`` and in the Redirect set ``ReplaceKeyPrefixWith`` to ``/documents``. Not required if one of the siblings is present. Can be present only if ``ReplaceKeyWith`` is not provided.  Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see [XML related object key constraints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints).",
  ).nullish(),
  "replaceKeyWith": z.string().describe(
    "The specific object key to use in the redirect request. For example, redirect request to ``error.html``. Not required if one of the siblings is present. Can be present only if ``ReplaceKeyPrefixWith`` is not provided.  Replacement must be made for object keys containing special characters (such as carriage returns) when using XML requests. For more information, see [XML related object key constraints](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-keys.html#object-key-xml-related-constraints).",
  ).nullish(),
});

const RoutingRuleCondition = z.looseObject({
  "httpErrorCodeReturnedEquals": z.string().describe(
    "The HTTP error code when the redirect is applied. In the event of an error, if the error code equals this value, then the specified redirect is applied. Required when parent element ``Condition`` is specified and sibling ``KeyPrefixEquals`` is not specified. If both are specified, then both must be true for the redirect to be applied.",
  ).nullish(),
  "keyPrefixEquals": z.string().describe(
    "The object key name prefix when the redirect is applied. For example, to redirect requests for ``ExamplePage.html``, the key prefix will be ``ExamplePage.html``. To redirect request for all pages with the prefix ``docs/``, the key prefix will be ``/docs``, which identifies all objects in the docs/ folder. Required when the parent element ``Condition`` is specified and sibling ``HttpErrorCodeReturnedEquals`` is not specified. If both conditions are specified, both must be true for the redirect to be applied.",
  ).nullish(),
});

const RoutingRule = z.looseObject({
  "redirectRule": RedirectRule.describe(
    "Container for redirect information. You can redirect requests to another host, to another page, or with another protocol. In the event of an error, you can specify a different error code to return. Specifies how requests are redirected. In the event of an error, you can specify a different error code to return.",
  ).nullish(),
  "routingRuleCondition": RoutingRuleCondition.describe(
    "A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the ``/docs`` folder, redirect to the ``/documents`` folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error. A container for describing a condition that must be met for the specified redirect to apply. For example, 1. If request is for pages in the ``/docs`` folder, redirect to the ``/documents`` folder. 2. If request results in HTTP error 4xx, redirect request to another host where you might process the error.",
  ).nullish(),
});

const WebsiteConfiguration = z.looseObject({
  "errorDocument": z.string().describe(
    "The name of the error document for the website.",
  ).nullish(),
  "indexDocument": z.string().describe(
    "The name of the index document for the website.",
  ).nullish(),
  "redirectAllRequestsTo": RedirectAllRequestsTo.describe(
    "The redirect behavior for every request to this bucket's website endpoint.  If you specify this property, you can't specify any other property. Specifies the redirect behavior of all requests to a website endpoint of an Amazon S3 bucket.",
  ).nullish(),
  "routingRules": z.array(RoutingRule).describe(
    "Rules that define when a redirect is applied and the redirect behavior.",
  ).nullish(),
});

const AwsS3BucketProperties = z.looseObject({
  "accelerateConfiguration": AccelerateConfiguration.describe(
    "Configures the transfer acceleration state for an Amazon S3 bucket. For more information, see [Amazon S3 Transfer Acceleration](https://docs.aws.amazon.com/AmazonS3/latest/dev/transfer-acceleration.html) in the *Amazon S3 User Guide*. Configures the transfer acceleration state for an Amazon S3 bucket. For more information, see [Amazon S3 Transfer Acceleration](https://docs.aws.amazon.com/AmazonS3/latest/dev/transfer-acceleration.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "accessControl": z.string().describe(
    "This is a legacy property, and it is not recommended for most use cases. A majority of modern use cases in Amazon S3 no longer require the use of ACLs, and we recommend that you keep ACLs disabled. For more information, see [Controlling object ownership](https://docs.aws.amazon.com//AmazonS3/latest/userguide/about-object-ownership.html) in the *Amazon S3 User Guide*.  A canned access control list (ACL) that grants predefined permissions to the bucket. For more information about canned ACLs, see [Canned ACL](https://docs.aws.amazon.com/AmazonS3/latest/dev/acl-overview.html#canned-acl) in the *Amazon S3 User Guide*.  S3 buckets are created with ACLs disabled by default. Therefore, unless you explicitly set the [AWS::S3::OwnershipControls](https://docs.aws.amazon.com//AWSCloudFormation/latest/UserGuide/aws-properties-s3-bucket-ownershipcontrols.html) property to enable ACLs, your resource will fail to deploy with any value other than Private. Use cases requiring ACLs are uncommon.  The majority of access control configurations can be successfully and more easily achieved with bucket policies. For more information, see [AWS::S3::BucketPolicy](https://docs.aws.amazon.com//AWSCloudFormation/latest/UserGuide/aws-properties-s3-policy.html). For examples of common policy configurations, including S3 Server Access Logs buckets and more, see [Bucket policy examples](https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "analyticsConfigurations": z.array(AnalyticsConfiguration).describe(
    "Specifies the configuration and any analyses for the analytics filter of an Amazon S3 bucket.",
  ).nullish(),
  "arn": z.string().describe(
    "the Amazon Resource Name (ARN) of the specified bucket.",
  ).nullish(),
  "bucketEncryption": BucketEncryption.describe(
    "Specifies default encryption for a bucket using server-side encryption with Amazon S3-managed keys (SSE-S3), AWS KMS-managed keys (SSE-KMS), or dual-layer server-side encryption with KMS-managed keys (DSSE-KMS). For information about the Amazon S3 default encryption feature, see [Amazon S3 Default Encryption for S3 Buckets](https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-encryption.html) in the *Amazon S3 User Guide*. Specifies default encryption for a bucket using server-side encryption with Amazon S3-managed keys (SSE-S3), AWS KMS-managed keys (SSE-KMS), or dual-layer server-side encryption with KMS-managed keys (DSSE-KMS). For information about the Amazon S3 default encryption feature, see [Amazon S3 Default Encryption for S3 Buckets](https://docs.aws.amazon.com/AmazonS3/latest/dev/bucket-encryption.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "bucketName": z.string().describe(
    "A name for the bucket. If you don't specify a name, AWS CloudFormation generates a unique ID and uses that ID for the bucket name. The bucket name must contain only lowercase letters, numbers, periods (.), and dashes (-) and must follow [Amazon S3 bucket restrictions and limitations](https://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html). For more information, see [Rules for naming Amazon S3 buckets](https://docs.aws.amazon.com/AmazonS3/latest/dev/BucketRestrictions.html#bucketnamingrules) in the *Amazon S3 User Guide*.   If you specify a name, you can't perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you need to replace the resource, specify a new name.",
  ).nullish(),
  "corsConfiguration": CorsConfiguration.describe(
    "Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see [Enabling Cross-Origin Resource Sharing](https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html) in the *Amazon S3 User Guide*. Describes the cross-origin access configuration for objects in an Amazon S3 bucket. For more information, see [Enabling Cross-Origin Resource Sharing](https://docs.aws.amazon.com/AmazonS3/latest/dev/cors.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "domainName": z.string().describe("Property domainName").nullish(),
  "dualStackDomainName": z.string().describe("Property dualStackDomainName")
    .nullish(),
  "intelligentTieringConfigurations": z.array(IntelligentTieringConfiguration)
    .describe("Defines how Amazon S3 handles Intelligent-Tiering storage.")
    .nullish(),
  "inventoryConfigurations": z.array(InventoryConfiguration).describe(
    "Specifies the inventory configuration for an Amazon S3 bucket. For more information, see [GET Bucket inventory](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketGETInventoryConfig.html) in the *Amazon S3 API Reference*.",
  ).nullish(),
  "lifecycleConfiguration": LifecycleConfiguration.describe(
    "Specifies the lifecycle configuration for objects in an Amazon S3 bucket. For more information, see [Object Lifecycle Management](https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lifecycle-mgmt.html) in the *Amazon S3 User Guide*. Specifies the lifecycle configuration for objects in an Amazon S3 bucket. For more information, see [Object Lifecycle Management](https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lifecycle-mgmt.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "loggingConfiguration": LoggingConfiguration.describe(
    "Settings that define where logs are stored. Describes where logs are stored and the prefix that Amazon S3 assigns to all log object keys for a bucket. For examples and more information, see [PUT Bucket logging](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTlogging.html) in the *Amazon S3 API Reference*.  To successfully complete the ``AWS::S3::Bucket LoggingConfiguration`` request, you must have ``s3:PutObject`` and ``s3:PutObjectAcl`` in your IAM permissions.",
  ).nullish(),
  "metricsConfigurations": z.array(MetricsConfiguration).describe(
    "Specifies a metrics configuration for the CloudWatch request metrics (specified by the metrics configuration ID) from an Amazon S3 bucket. If you're updating an existing metrics configuration, note that this is a full replacement of the existing metrics configuration. If you don't include the elements you want to keep, they are erased. For more information, see [PutBucketMetricsConfiguration](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTMetricConfiguration.html).",
  ).nullish(),
  "notificationConfiguration": NotificationConfiguration.describe(
    "Configuration that defines how Amazon S3 handles bucket notifications. Describes the notification configuration for an Amazon S3 bucket.  If you create the target resource and related permissions in the same template, you might have a circular dependency. For example, you might use the ``AWS::Lambda::Permission`` resource to grant the bucket permission to invoke an AWS Lambda function. However, AWS CloudFormation can't create the bucket until the bucket has permission to invoke the function (AWS CloudFormation checks whether the bucket can invoke the function). If you're using Refs to pass the bucket name, this leads to a circular dependency. To avoid this dependency, you can create all resources without specifying the notification configuration. Then, update the stack with a notification configuration. For more information on permissions, see [AWS::Lambda::Permission](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-lambda-permission.html) and [Granting Permissions to Publish Event Notification Messages to a Destination](https://docs.aws.amazon.com/AmazonS3/latest/dev/NotificationHowTo.html#grant-destinations-permissions-to-s3).",
  ).nullish(),
  "objectLockConfiguration": ObjectLockConfiguration.describe(
    "This operation is not supported by directory buckets.  Places an Object Lock configuration on the specified bucket. The rule specified in the Object Lock configuration will be applied by default to every new object placed in the specified bucket. For more information, see [Locking Objects](https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lock.html).    +  The ``DefaultRetention`` settings require both a mode and a period.  +  The ``DefaultRetention`` period can be either ``Days`` or ``Years`` but you must select one. You cannot specify ``Days`` and ``Years`` at the same time.  +  You can enable Object Lock for new or existing buckets. For more information, see [Configuring Object Lock](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lock-configure.html). Places an Object Lock configuration on the specified bucket. The rule specified in the Object Lock configuration will be applied by default to every new object placed in the specified bucket. For more information, see [Locking Objects](https://docs.aws.amazon.com/AmazonS3/latest/dev/object-lock.html).",
  ).nullish(),
  "objectLockEnabled": z.boolean().describe(
    "Indicates whether this bucket has an Object Lock configuration enabled. Enable ``ObjectLockEnabled`` when you apply ``ObjectLockConfiguration`` to a bucket.",
  ).nullish(),
  "ownershipControls": OwnershipControls.describe(
    "Configuration that defines how Amazon S3 handles Object Ownership rules. Specifies the container element for Object Ownership rules. S3 Object Ownership is an Amazon S3 bucket-level setting that you can use to disable access control lists (ACLs) and take ownership of every object in your bucket, simplifying access management for data stored in Amazon S3. For more information, see [Controlling ownership of objects and disabling ACLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/about-object-ownership.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "publicAccessBlockConfiguration": PublicAccessBlockConfiguration.describe(
    "Configuration that defines how Amazon S3 handles public access. The PublicAccessBlock configuration that you want to apply to this Amazon S3 bucket. You can enable the configuration options in any combination. For more information about when Amazon S3 considers a bucket or object public, see [The Meaning of 'Public'](https://docs.aws.amazon.com/AmazonS3/latest/dev/access-control-block-public-access.html#access-control-block-public-access-policy-status) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "regionalDomainName": z.string().describe("Property regionalDomainName")
    .nullish(),
  "replicationConfiguration": ReplicationConfiguration.describe(
    "Configuration for replicating objects in an S3 bucket. To enable replication, you must also enable versioning by using the ``VersioningConfiguration`` property. Amazon S3 can store replicated objects in a single destination bucket or multiple destination buckets. The destination bucket or buckets must already exist. A container for replication rules. You can add up to 1,000 rules. The maximum size of a replication configuration is 2 MB. The latest version of the replication configuration XML is V2. For more information about XML V2 replication configurations, see [Replication configuration](https://docs.aws.amazon.com/AmazonS3/latest/userguide/replication-add-config.html) in the *Amazon S3 User Guide*.",
  ).nullish(),
  "tags": z.array(Tag).describe(
    "An arbitrary set of tags (key-value pairs) for this S3 bucket.",
  ).nullish(),
  "versioningConfiguration": VersioningConfiguration.describe(
    "Enables multiple versions of all objects in this bucket. You might enable versioning to prevent objects from being deleted or overwritten by mistake or to archive objects so that you can retrieve previous versions of them. Describes the versioning state of an Amazon S3 bucket. For more information, see [PUT Bucket versioning](https://docs.aws.amazon.com/AmazonS3/latest/API/RESTBucketPUTVersioningStatus.html) in the *Amazon S3 API Reference*.",
  ).nullish(),
  "websiteConfiguration": WebsiteConfiguration.describe(
    "Information used to configure the bucket as a static website. For more information, see [Hosting Websites on Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/dev/WebsiteHosting.html). Specifies website configuration parameters for an Amazon S3 bucket.",
  ).nullish(),
  "websiteURL": z.string().describe("Property websiteURL").nullish(),
});

const S3BucketProperties = z.looseObject({
  "awsProperties": AwsS3BucketProperties.describe("AWS Properties").nullish(),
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

const S3Bucket = z.looseObject({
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
  "properties": S3BucketProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": S3BucketPropertiesCreate.nullish(),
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
  "name": z.string().describe("Name of the s3-bucket (path parameter name).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": S3BucketPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/s3Buckets. Registered at `@swamp/azure/awsconnector/s3-bucket`. */
export const model = {
  type: "@swamp/azure/awsconnector/s3-bucket",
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
      description: "Microsoft.AwsConnector/s3Buckets as last read from Azure",
      schema: S3Bucket,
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
      description: "A s3-bucket found by list, named from its ARM ID",
      schema: S3Bucket,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the s3-bucket, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a S3Bucket",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the s3-bucket is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a S3Bucket",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a S3Bucket",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List s3-bucket resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
