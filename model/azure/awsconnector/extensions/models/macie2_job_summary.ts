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

// Auto-generated extension model for @swamp/azure/awsconnector/macie2-job-summary
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/macie2JobSummaries.
 *
 * Get a Macie2JobSummary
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/macie2JobSummaries/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/macie2JobSummaries/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/macie2JobSummaries/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/macie2JobSummaries/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/macie2JobSummaries",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/macie2JobSummaries",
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
    "resourceType": "macie2JobSummaries",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/macie2JobSummaries/{name}",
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

const JobComparatorEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: CONTAINS, EQ, GT, GTE, LT, LTE, NE, STARTS_WITH.",
  ).nullish(),
});

const SimpleCriterionKeyForJobEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: ACCOUNT_ID, S3_BUCKET_EFFECTIVE_PERMISSION, S3_BUCKET_NAME, S3_BUCKET_SHARED_ACCESS.",
  ).nullish(),
});

const SimpleCriterionForJobInput = z.object({
  "comparator": JobComparatorEnumValueInput.describe(
    "<p>The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).</p>",
  ).nullish(),
  "key": SimpleCriterionKeyForJobEnumValueInput.describe(
    "<p>The property to use in the condition.</p>",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "<p>An array that lists one or more values to use in the condition. If you specify multiple values, Amazon Macie uses OR logic to join the values. Valid values for each supported property (key) are:</p> <ul><li><p>ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services account that owns the bucket.</p></li> <li><p>S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an enumerated value that Macie defines for the <a href='https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketpublicaccess-effectivepermission'>BucketPublicAccess.effectivePermission</a> property of a bucket.</p></li> <li><p>S3_BUCKET_NAME - A string that represents the name of a bucket.</p></li> <li><p>S3_BUCKET_SHARED_ACCESS - A string that represents an enumerated value that Macie defines for the <a href='https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketmetadata-sharedaccess'>BucketMetadata.sharedAccess</a> property of a bucket.</p></li></ul> <p>Values are case sensitive. Also, Macie doesn't support use of partial values or wildcard characters in these values.</p>",
  ).nullish(),
});

const TagCriterionPairForJobInput = z.object({
  "key": z.string().describe(
    "<p>The value for the tag key to use in the condition.</p>",
  ).nullish(),
  "value": z.string().describe("<p>The tag value to use in the condition.</p>")
    .nullish(),
});

const TagCriterionForJobInput = z.object({
  "comparator": JobComparatorEnumValueInput.describe(
    "<p>The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).</p>",
  ).nullish(),
  "tagValues": z.array(TagCriterionPairForJobInput).describe(
    "<p>The tag keys, tag values, or tag key and value pairs to use in the condition.</p>",
  ).nullish(),
});

const CriteriaForJobInput = z.object({
  "simpleCriterion": SimpleCriterionForJobInput.describe(
    "<p>A property-based condition that defines a property, operator, and one or more values for including or excluding buckets from the job.</p>",
  ).nullish(),
  "tagCriterion": TagCriterionForJobInput.describe(
    "<p>A tag-based condition that defines an operator and tag keys, tag values, or tag key and value pairs for including or excluding buckets from the job.</p>",
  ).nullish(),
});

const CriteriaBlockForJobInput = z.object({
  "and": z.array(CriteriaForJobInput).describe(
    "<p>An array of conditions, one for each condition that determines which buckets to include or exclude from the job. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.</p>",
  ).nullish(),
});

const S3BucketCriteriaForJobInput = z.object({
  "excludes": CriteriaBlockForJobInput.describe(
    "<p>The property- and tag-based conditions that determine which buckets to exclude from the job.</p>",
  ).nullish(),
  "includes": CriteriaBlockForJobInput.describe(
    "<p>The property- and tag-based conditions that determine which buckets to include in the job.</p>",
  ).nullish(),
});

const S3BucketDefinitionForJobInput = z.object({
  "accountId": z.string().describe(
    "<p>The unique identifier for the Amazon Web Services account that owns the buckets.</p>",
  ).nullish(),
  "buckets": z.array(z.string()).describe(
    "<p>An array that lists the names of the buckets.</p>",
  ).nullish(),
});

const JobStatusEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: CANCELLED, COMPLETE, IDLE, PAUSED, RUNNING, USER_PAUSED.",
  ).nullish(),
});

const JobTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: ONE_TIME, SCHEDULED.",
  ).nullish(),
});

const LastRunErrorStatusCodeEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: ERROR, NONE.")
    .nullish(),
});

const LastRunErrorStatusInput = z.object({
  "code": LastRunErrorStatusCodeEnumValueInput.describe(
    "<p>Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run. Possible values are:</p> <ul><li><p>ERROR - One or more errors occurred. Amazon Macie didn't process all the data specified for the job.</p></li> <li><p>NONE - No errors occurred. Macie processed all the data specified for the job.</p></li></ul>",
  ).nullish(),
});

const UserPausedDetailsInput = z.object({
  "jobExpiresAt": z.string().describe(
    "<p>The date and time, in UTC and extended ISO 8601 format, when the job or job run will expire and be cancelled if you don't resume it first.</p>",
  ).nullish(),
  "jobImminentExpirationHealthEventArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the Health event that Amazon Macie sent to notify you of the job or job run's pending expiration and cancellation. This value is null if a job has been paused for less than 23 days.</p>",
  ).nullish(),
  "jobPausedAt": z.string().describe(
    "<p>The date and time, in UTC and extended ISO 8601 format, when you paused the job.</p>",
  ).nullish(),
});

const AwsMacie2JobSummaryPropertiesInput = z.object({
  "bucketCriteria": S3BucketCriteriaForJobInput.describe(
    "<p>The property- and tag-based conditions that determine which S3 buckets are included or excluded from the job's analysis. Each time the job runs, the job uses these criteria to determine which buckets to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.</p>",
  ).nullish(),
  "bucketDefinitions": z.array(S3BucketDefinitionForJobInput).describe(
    "<p>An array of objects, one for each Amazon Web Services account that owns specific S3 buckets for the job to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.</p>",
  ).nullish(),
  "createdAt": z.string().describe(
    "<p>The date and time, in UTC and extended ISO 8601 format, when the job was created.</p>",
  ).nullish(),
  "jobId": z.string().describe("<p>The unique identifier for the job.</p>")
    .nullish(),
  "jobStatus": JobStatusEnumValueInput.describe(
    "<p>The current status of the job. Possible values are:</p> <ul><li><p>CANCELLED - You cancelled the job or, if it's a one-time job, you paused the job and didn't resume it within 30 days.</p></li> <li><p>COMPLETE - For a one-time job, Amazon Macie finished processing the data specified for the job. This value doesn't apply to recurring jobs.</p></li> <li><p>IDLE - For a recurring job, the previous scheduled run is complete and the next scheduled run is pending. This value doesn't apply to one-time jobs.</p></li> <li><p>PAUSED - Macie started running the job but additional processing would exceed the monthly sensitive data discovery quota for your account or one or more member accounts that the job analyzes data for.</p></li> <li><p>RUNNING - For a one-time job, the job is in progress. For a recurring job, a scheduled run is in progress.</p></li> <li><p>USER_PAUSED - You paused the job. If you paused the job while it had a status of RUNNING and you don't resume it within 30 days of pausing it, the job or job run will expire and be cancelled, depending on the job's type. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
  ).nullish(),
  "jobType": JobTypeEnumValueInput.describe(
    "<p>The schedule for running the job. Possible values are:</p> <ul><li><p>ONE_TIME - The job runs only once.</p></li> <li><p>SCHEDULED - The job runs on a daily, weekly, or monthly basis.</p></li></ul>",
  ).nullish(),
  "lastRunErrorStatus": LastRunErrorStatusInput.describe(
    "<p>Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run.</p>",
  ).nullish(),
  "name": z.string().describe("<p>The custom name of the job.</p>").nullish(),
  "userPausedDetails": UserPausedDetailsInput.describe(
    "<p>If the current status of the job is USER_PAUSED, specifies when the job was paused and when the job or job run will expire and be cancelled if it isn't resumed. This value is present only if the value for jobStatus is USER_PAUSED.</p>",
  ).nullish(),
});

const Macie2JobSummaryPropertiesInput = z.object({
  "awsProperties": AwsMacie2JobSummaryPropertiesInput.describe("AWS Properties")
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

const JobComparatorEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const SimpleCriterionKeyForJobEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const SimpleCriterionForJobCreate: z.ZodType = z.object({
  "comparator": JobComparatorEnumValueCreate.nullish(),
  "key": SimpleCriterionKeyForJobEnumValueCreate.nullish(),
  "values": z.array(z.string()).nullish(),
});

const TagCriterionPairForJobCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const TagCriterionForJobCreate: z.ZodType = z.object({
  "comparator": JobComparatorEnumValueCreate.nullish(),
  "tagValues": z.array(TagCriterionPairForJobCreate).nullish(),
});

const CriteriaForJobCreate: z.ZodType = z.object({
  "simpleCriterion": SimpleCriterionForJobCreate.nullish(),
  "tagCriterion": TagCriterionForJobCreate.nullish(),
});

const CriteriaBlockForJobCreate: z.ZodType = z.object({
  "and": z.array(CriteriaForJobCreate).nullish(),
});

const S3BucketCriteriaForJobCreate: z.ZodType = z.object({
  "excludes": CriteriaBlockForJobCreate.nullish(),
  "includes": CriteriaBlockForJobCreate.nullish(),
});

const S3BucketDefinitionForJobCreate: z.ZodType = z.object({
  "accountId": z.string().nullish(),
  "buckets": z.array(z.string()).nullish(),
});

const JobStatusEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const JobTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const LastRunErrorStatusCodeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const LastRunErrorStatusCreate: z.ZodType = z.object({
  "code": LastRunErrorStatusCodeEnumValueCreate.nullish(),
});

const UserPausedDetailsCreate: z.ZodType = z.object({
  "jobExpiresAt": z.string().nullish(),
  "jobImminentExpirationHealthEventArn": z.string().nullish(),
  "jobPausedAt": z.string().nullish(),
});

const AwsMacie2JobSummaryPropertiesCreate: z.ZodType = z.object({
  "bucketCriteria": S3BucketCriteriaForJobCreate.nullish(),
  "bucketDefinitions": z.array(S3BucketDefinitionForJobCreate).nullish(),
  "createdAt": z.string().nullish(),
  "jobId": z.string().nullish(),
  "jobStatus": JobStatusEnumValueCreate.nullish(),
  "jobType": JobTypeEnumValueCreate.nullish(),
  "lastRunErrorStatus": LastRunErrorStatusCreate.nullish(),
  "name": z.string().nullish(),
  "userPausedDetails": UserPausedDetailsCreate.nullish(),
});

const Macie2JobSummaryPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsMacie2JobSummaryPropertiesCreate.nullish(),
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

const JobComparatorEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const SimpleCriterionKeyForJobEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const SimpleCriterionForJob = z.looseObject({
  "comparator": JobComparatorEnumValue.describe(
    "<p>The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).</p>",
  ).nullish(),
  "key": SimpleCriterionKeyForJobEnumValue.describe(
    "<p>The property to use in the condition.</p>",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "<p>An array that lists one or more values to use in the condition. If you specify multiple values, Amazon Macie uses OR logic to join the values. Valid values for each supported property (key) are:</p> <ul><li><p>ACCOUNT_ID - A string that represents the unique identifier for the Amazon Web Services account that owns the bucket.</p></li> <li><p>S3_BUCKET_EFFECTIVE_PERMISSION - A string that represents an enumerated value that Macie defines for the <a href='https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketpublicaccess-effectivepermission'>BucketPublicAccess.effectivePermission</a> property of a bucket.</p></li> <li><p>S3_BUCKET_NAME - A string that represents the name of a bucket.</p></li> <li><p>S3_BUCKET_SHARED_ACCESS - A string that represents an enumerated value that Macie defines for the <a href='https://docs.aws.amazon.com/macie/latest/APIReference/datasources-s3.html#datasources-s3-prop-bucketmetadata-sharedaccess'>BucketMetadata.sharedAccess</a> property of a bucket.</p></li></ul> <p>Values are case sensitive. Also, Macie doesn't support use of partial values or wildcard characters in these values.</p>",
  ).nullish(),
});

const TagCriterionPairForJob = z.looseObject({
  "key": z.string().describe(
    "<p>The value for the tag key to use in the condition.</p>",
  ).nullish(),
  "value": z.string().describe("<p>The tag value to use in the condition.</p>")
    .nullish(),
});

const TagCriterionForJob = z.looseObject({
  "comparator": JobComparatorEnumValue.describe(
    "<p>The operator to use in the condition. Valid values are EQ (equals) and NE (not equals).</p>",
  ).nullish(),
  "tagValues": z.array(TagCriterionPairForJob).describe(
    "<p>The tag keys, tag values, or tag key and value pairs to use in the condition.</p>",
  ).nullish(),
});

const CriteriaForJob = z.looseObject({
  "simpleCriterion": SimpleCriterionForJob.describe(
    "<p>A property-based condition that defines a property, operator, and one or more values for including or excluding buckets from the job.</p>",
  ).nullish(),
  "tagCriterion": TagCriterionForJob.describe(
    "<p>A tag-based condition that defines an operator and tag keys, tag values, or tag key and value pairs for including or excluding buckets from the job.</p>",
  ).nullish(),
});

const CriteriaBlockForJob = z.looseObject({
  "and": z.array(CriteriaForJob).describe(
    "<p>An array of conditions, one for each condition that determines which buckets to include or exclude from the job. If you specify more than one condition, Amazon Macie uses AND logic to join the conditions.</p>",
  ).nullish(),
});

const S3BucketCriteriaForJob = z.looseObject({
  "excludes": CriteriaBlockForJob.describe(
    "<p>The property- and tag-based conditions that determine which buckets to exclude from the job.</p>",
  ).nullish(),
  "includes": CriteriaBlockForJob.describe(
    "<p>The property- and tag-based conditions that determine which buckets to include in the job.</p>",
  ).nullish(),
});

const S3BucketDefinitionForJob = z.looseObject({
  "accountId": z.string().describe(
    "<p>The unique identifier for the Amazon Web Services account that owns the buckets.</p>",
  ).nullish(),
  "buckets": z.array(z.string()).describe(
    "<p>An array that lists the names of the buckets.</p>",
  ).nullish(),
});

const JobStatusEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const JobTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const LastRunErrorStatusCodeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const LastRunErrorStatus = z.looseObject({
  "code": LastRunErrorStatusCodeEnumValue.describe(
    "<p>Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run. Possible values are:</p> <ul><li><p>ERROR - One or more errors occurred. Amazon Macie didn't process all the data specified for the job.</p></li> <li><p>NONE - No errors occurred. Macie processed all the data specified for the job.</p></li></ul>",
  ).nullish(),
});

const UserPausedDetails = z.looseObject({
  "jobExpiresAt": z.string().describe(
    "<p>The date and time, in UTC and extended ISO 8601 format, when the job or job run will expire and be cancelled if you don't resume it first.</p>",
  ).nullish(),
  "jobImminentExpirationHealthEventArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) of the Health event that Amazon Macie sent to notify you of the job or job run's pending expiration and cancellation. This value is null if a job has been paused for less than 23 days.</p>",
  ).nullish(),
  "jobPausedAt": z.string().describe(
    "<p>The date and time, in UTC and extended ISO 8601 format, when you paused the job.</p>",
  ).nullish(),
});

const AwsMacie2JobSummaryProperties = z.looseObject({
  "bucketCriteria": S3BucketCriteriaForJob.describe(
    "<p>The property- and tag-based conditions that determine which S3 buckets are included or excluded from the job's analysis. Each time the job runs, the job uses these criteria to determine which buckets to analyze. A job's definition can contain a bucketCriteria object or a bucketDefinitions array, not both.</p>",
  ).nullish(),
  "bucketDefinitions": z.array(S3BucketDefinitionForJob).describe(
    "<p>An array of objects, one for each Amazon Web Services account that owns specific S3 buckets for the job to analyze. Each object specifies the account ID for an account and one or more buckets to analyze for that account. A job's definition can contain a bucketDefinitions array or a bucketCriteria object, not both.</p>",
  ).nullish(),
  "createdAt": z.string().describe(
    "<p>The date and time, in UTC and extended ISO 8601 format, when the job was created.</p>",
  ).nullish(),
  "jobId": z.string().describe("<p>The unique identifier for the job.</p>")
    .nullish(),
  "jobStatus": JobStatusEnumValue.describe(
    "<p>The current status of the job. Possible values are:</p> <ul><li><p>CANCELLED - You cancelled the job or, if it's a one-time job, you paused the job and didn't resume it within 30 days.</p></li> <li><p>COMPLETE - For a one-time job, Amazon Macie finished processing the data specified for the job. This value doesn't apply to recurring jobs.</p></li> <li><p>IDLE - For a recurring job, the previous scheduled run is complete and the next scheduled run is pending. This value doesn't apply to one-time jobs.</p></li> <li><p>PAUSED - Macie started running the job but additional processing would exceed the monthly sensitive data discovery quota for your account or one or more member accounts that the job analyzes data for.</p></li> <li><p>RUNNING - For a one-time job, the job is in progress. For a recurring job, a scheduled run is in progress.</p></li> <li><p>USER_PAUSED - You paused the job. If you paused the job while it had a status of RUNNING and you don't resume it within 30 days of pausing it, the job or job run will expire and be cancelled, depending on the job's type. To check the expiration date, refer to the UserPausedDetails.jobExpiresAt property.</p></li></ul>",
  ).nullish(),
  "jobType": JobTypeEnumValue.describe(
    "<p>The schedule for running the job. Possible values are:</p> <ul><li><p>ONE_TIME - The job runs only once.</p></li> <li><p>SCHEDULED - The job runs on a daily, weekly, or monthly basis.</p></li></ul>",
  ).nullish(),
  "lastRunErrorStatus": LastRunErrorStatus.describe(
    "<p>Specifies whether any account- or bucket-level access errors occurred when the job ran. For a recurring job, this value indicates the error status of the job's most recent run.</p>",
  ).nullish(),
  "name": z.string().describe("<p>The custom name of the job.</p>").nullish(),
  "userPausedDetails": UserPausedDetails.describe(
    "<p>If the current status of the job is USER_PAUSED, specifies when the job was paused and when the job or job run will expire and be cancelled if it isn't resumed. This value is present only if the value for jobStatus is USER_PAUSED.</p>",
  ).nullish(),
});

const Macie2JobSummaryProperties = z.looseObject({
  "awsProperties": AwsMacie2JobSummaryProperties.describe("AWS Properties")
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

const Macie2JobSummary = z.looseObject({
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
  "properties": Macie2JobSummaryProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": Macie2JobSummaryPropertiesCreate.nullish(),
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
    "Name of the macie2-job-summary (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": Macie2JobSummaryPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/macie2JobSummaries. Registered at `@swamp/azure/awsconnector/macie2-job-summary`. */
export const model = {
  type: "@swamp/azure/awsconnector/macie2-job-summary",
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
        "Microsoft.AwsConnector/macie2JobSummaries as last read from Azure",
      schema: Macie2JobSummary,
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
      description: "A macie2-job-summary found by list, named from its ARM ID",
      schema: Macie2JobSummary,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the macie2-job-summary, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Macie2JobSummary",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the macie2-job-summary is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Macie2JobSummary",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Macie2JobSummary",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List macie2-job-summary resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
