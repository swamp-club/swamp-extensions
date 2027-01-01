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

// Auto-generated extension model for @swamp/azure/awsconnector/cloud-trail-trail
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/cloudTrailTrails.
 *
 * Get a CloudTrailTrail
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudTrailTrails/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudTrailTrails/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudTrailTrails/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudTrailTrails/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudTrailTrails",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/cloudTrailTrails",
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
    "resourceType": "cloudTrailTrails",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudTrailTrails/{name}",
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

const AdvancedFieldSelectorInput = z.object({
  "endsWith": z.array(z.string()).describe(
    "An operator that includes events that match the last few characters of the event record field specified as the value of Field.",
  ).nullish(),
  "equals": z.array(z.string()).describe(
    "An operator that includes events that match the exact value of the event record field specified as the value of Field. This is the only valid operator that you can use with the readOnly, eventCategory, and resources.type fields.",
  ).nullish(),
  "field": z.string().describe(
    "A field in an event record on which to filter events to be logged. Supported fields include readOnly, eventCategory, eventSource (for management events), eventName, resources.type, and resources.ARN.",
  ).nullish(),
  "notEndsWith": z.array(z.string()).describe(
    "An operator that excludes events that match the last few characters of the event record field specified as the value of Field.",
  ).nullish(),
  "notEquals": z.array(z.string()).describe(
    "An operator that excludes events that match the exact value of the event record field specified as the value of Field.",
  ).nullish(),
  "notStartsWith": z.array(z.string()).describe(
    "An operator that excludes events that match the first few characters of the event record field specified as the value of Field.",
  ).nullish(),
  "startsWith": z.array(z.string()).describe(
    "An operator that includes events that match the first few characters of the event record field specified as the value of Field.",
  ).nullish(),
});

const AdvancedEventSelectorInput = z.object({
  "fieldSelectors": z.array(AdvancedFieldSelectorInput).describe(
    "Contains all selector statements in an advanced event selector.",
  ).nullish(),
  "name": z.string().describe(
    "An optional, descriptive name for an advanced event selector, such as 'Log data events for only two S3 buckets'.",
  ).nullish(),
});

const DataResourceInput = z.object({
  "type": z.string().describe(
    "The resource type in which you want to log data events. You can specify AWS::S3::Object or AWS::Lambda::Function resources.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "An array of Amazon Resource Name (ARN) strings or partial ARN strings for the specified objects.",
  ).nullish(),
});

const EventSelectorInput = z.object({
  "dataResources": z.array(DataResourceInput).describe("Property dataResources")
    .nullish(),
  "excludeManagementEventSources": z.array(z.string()).describe(
    "An optional list of service event sources from which you do not want management events to be logged on your trail. In this release, the list can be empty (disables the filter), or it can filter out AWS Key Management Service events by containing 'kms.amazonaws.com'. By default, ExcludeManagementEventSources is empty, and AWS KMS events are included in events that are logged to your trail.",
  ).nullish(),
  "includeManagementEvents": z.boolean().describe(
    "Specify if you want your event selector to include management events for your trail.",
  ).nullish(),
  "readWriteType": z.string().describe(
    "Specify if you want your trail to log read-only events, write-only events, or all. For example, the EC2 GetConsoleOutput is a read-only API operation and RunInstances is a write-only API operation. Known values: All, ReadOnly, WriteOnly.",
  ).nullish(),
});

const InsightSelectorInput = z.object({
  "insightType": z.string().describe("The type of insight to log on a trail.")
    .nullish(),
});

const TagInput = z.object({
  "key": z.string().describe(
    "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
  "value": z.string().describe(
    "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
});

const AwsCloudTrailTrailPropertiesInput = z.object({
  "advancedEventSelectors": z.array(AdvancedEventSelectorInput).describe(
    "The advanced event selectors that were used to select events for the data store.",
  ).nullish(),
  "arn": z.string().describe("Property arn").nullish(),
  "cloudWatchLogsLogGroupArn": z.string().describe(
    "Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered. Not required unless you specify CloudWatchLogsRoleArn.",
  ).nullish(),
  "cloudWatchLogsRoleArn": z.string().describe(
    "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
  ).nullish(),
  "enableLogFileValidation": z.boolean().describe(
    "Specifies whether log file validation is enabled. The default is false.",
  ).nullish(),
  "eventSelectors": z.array(EventSelectorInput).describe(
    "Use event selectors to further specify the management and data event settings for your trail. By default, trails created without specific event selectors will be configured to log all read and write management events, and no data events. When an event occurs in your account, CloudTrail evaluates the event selector for all trails. For each trail, if the event matches any event selector, the trail processes and logs the event. If the event doesn't match any event selector, the trail doesn't log the event. You can configure up to five event selectors for a trail.",
  ).nullish(),
  "includeGlobalServiceEvents": z.boolean().describe(
    "Specifies whether the trail is publishing events from global services such as IAM to the log files.",
  ).nullish(),
  "insightSelectors": z.array(InsightSelectorInput).describe(
    "Lets you enable Insights event logging by specifying the Insights selectors that you want to enable on an existing trail.",
  ).nullish(),
  "isLogging": z.boolean().describe(
    "Whether the CloudTrail is currently logging AWS API calls.",
  ).nullish(),
  "isMultiRegionTrail": z.boolean().describe(
    "Specifies whether the trail applies only to the current region or to all regions. The default is false. If the trail exists only in the current region and this value is set to true, shadow trails (replications of the trail) will be created in the other regions. If the trail exists in all regions and this value is set to false, the trail will remain in the region where it was created, and its shadow trails in other regions will be deleted. As a best practice, consider using trails that log events in all regions.",
  ).nullish(),
  "isOrganizationTrail": z.boolean().describe(
    "Specifies whether the trail is created for all accounts in an organization in AWS Organizations, or only for the current AWS account. The default is false, and cannot be true unless the call is made on behalf of an AWS account that is the master account for an organization in AWS Organizations.",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by 'alias/', a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.",
  ).nullish(),
  "s3BucketName": z.string().describe(
    "Specifies the name of the Amazon S3 bucket designated for publishing log files. See Amazon S3 Bucket Naming Requirements.",
  ).nullish(),
  "s3KeyPrefix": z.string().describe(
    "Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see Finding Your CloudTrail Log Files. The maximum length is 200 characters.",
  ).nullish(),
  "snsTopicArn": z.string().describe("Property snsTopicArn").nullish(),
  "snsTopicName": z.string().describe(
    "Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.",
  ).nullish(),
  "tags": z.array(TagInput).describe("Property tags").nullish(),
  "trailName": z.string().describe("Property trailName").nullish(),
});

const CloudTrailTrailPropertiesInput = z.object({
  "awsProperties": AwsCloudTrailTrailPropertiesInput.describe("AWS Properties")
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

const AdvancedFieldSelectorCreate: z.ZodType = z.object({
  "endsWith": z.array(z.string()).nullish(),
  "equals": z.array(z.string()).nullish(),
  "field": z.string().nullish(),
  "notEndsWith": z.array(z.string()).nullish(),
  "notEquals": z.array(z.string()).nullish(),
  "notStartsWith": z.array(z.string()).nullish(),
  "startsWith": z.array(z.string()).nullish(),
});

const AdvancedEventSelectorCreate: z.ZodType = z.object({
  "fieldSelectors": z.array(AdvancedFieldSelectorCreate).nullish(),
  "name": z.string().nullish(),
});

const DataResourceCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "values": z.array(z.string()).nullish(),
});

const EventSelectorCreate: z.ZodType = z.object({
  "dataResources": z.array(DataResourceCreate).nullish(),
  "excludeManagementEventSources": z.array(z.string()).nullish(),
  "includeManagementEvents": z.boolean().nullish(),
  "readWriteType": z.string().nullish(),
});

const InsightSelectorCreate: z.ZodType = z.object({
  "insightType": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsCloudTrailTrailPropertiesCreate: z.ZodType = z.object({
  "advancedEventSelectors": z.array(AdvancedEventSelectorCreate).nullish(),
  "arn": z.string().nullish(),
  "cloudWatchLogsLogGroupArn": z.string().nullish(),
  "cloudWatchLogsRoleArn": z.string().nullish(),
  "enableLogFileValidation": z.boolean().nullish(),
  "eventSelectors": z.array(EventSelectorCreate).nullish(),
  "includeGlobalServiceEvents": z.boolean().nullish(),
  "insightSelectors": z.array(InsightSelectorCreate).nullish(),
  "isLogging": z.boolean().nullish(),
  "isMultiRegionTrail": z.boolean().nullish(),
  "isOrganizationTrail": z.boolean().nullish(),
  "kmsKeyId": z.string().nullish(),
  "s3BucketName": z.string().nullish(),
  "s3KeyPrefix": z.string().nullish(),
  "snsTopicArn": z.string().nullish(),
  "snsTopicName": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "trailName": z.string().nullish(),
});

const CloudTrailTrailPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsCloudTrailTrailPropertiesCreate.nullish(),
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

const AdvancedFieldSelector = z.looseObject({
  "endsWith": z.array(z.string()).describe(
    "An operator that includes events that match the last few characters of the event record field specified as the value of Field.",
  ).nullish(),
  "equals": z.array(z.string()).describe(
    "An operator that includes events that match the exact value of the event record field specified as the value of Field. This is the only valid operator that you can use with the readOnly, eventCategory, and resources.type fields.",
  ).nullish(),
  "field": z.string().describe(
    "A field in an event record on which to filter events to be logged. Supported fields include readOnly, eventCategory, eventSource (for management events), eventName, resources.type, and resources.ARN.",
  ).nullish(),
  "notEndsWith": z.array(z.string()).describe(
    "An operator that excludes events that match the last few characters of the event record field specified as the value of Field.",
  ).nullish(),
  "notEquals": z.array(z.string()).describe(
    "An operator that excludes events that match the exact value of the event record field specified as the value of Field.",
  ).nullish(),
  "notStartsWith": z.array(z.string()).describe(
    "An operator that excludes events that match the first few characters of the event record field specified as the value of Field.",
  ).nullish(),
  "startsWith": z.array(z.string()).describe(
    "An operator that includes events that match the first few characters of the event record field specified as the value of Field.",
  ).nullish(),
});

const AdvancedEventSelector = z.looseObject({
  "fieldSelectors": z.array(AdvancedFieldSelector).describe(
    "Contains all selector statements in an advanced event selector.",
  ).nullish(),
  "name": z.string().describe(
    "An optional, descriptive name for an advanced event selector, such as 'Log data events for only two S3 buckets'.",
  ).nullish(),
});

const DataResource = z.looseObject({
  "type": z.string().describe(
    "The resource type in which you want to log data events. You can specify AWS::S3::Object or AWS::Lambda::Function resources.",
  ).nullish(),
  "values": z.array(z.string()).describe(
    "An array of Amazon Resource Name (ARN) strings or partial ARN strings for the specified objects.",
  ).nullish(),
});

const EventSelector = z.looseObject({
  "dataResources": z.array(DataResource).describe("Property dataResources")
    .nullish(),
  "excludeManagementEventSources": z.array(z.string()).describe(
    "An optional list of service event sources from which you do not want management events to be logged on your trail. In this release, the list can be empty (disables the filter), or it can filter out AWS Key Management Service events by containing 'kms.amazonaws.com'. By default, ExcludeManagementEventSources is empty, and AWS KMS events are included in events that are logged to your trail.",
  ).nullish(),
  "includeManagementEvents": z.boolean().describe(
    "Specify if you want your event selector to include management events for your trail.",
  ).nullish(),
  "readWriteType": z.string().describe(
    "Specify if you want your trail to log read-only events, write-only events, or all. For example, the EC2 GetConsoleOutput is a read-only API operation and RunInstances is a write-only API operation.",
  ).nullish(),
});

const InsightSelector = z.looseObject({
  "insightType": z.string().describe("The type of insight to log on a trail.")
    .nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe(
    "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
  "value": z.string().describe(
    "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  ).nullish(),
});

const AwsCloudTrailTrailProperties = z.looseObject({
  "advancedEventSelectors": z.array(AdvancedEventSelector).describe(
    "The advanced event selectors that were used to select events for the data store.",
  ).nullish(),
  "arn": z.string().describe("Property arn").nullish(),
  "cloudWatchLogsLogGroupArn": z.string().describe(
    "Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered. Not required unless you specify CloudWatchLogsRoleArn.",
  ).nullish(),
  "cloudWatchLogsRoleArn": z.string().describe(
    "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
  ).nullish(),
  "enableLogFileValidation": z.boolean().describe(
    "Specifies whether log file validation is enabled. The default is false.",
  ).nullish(),
  "eventSelectors": z.array(EventSelector).describe(
    "Use event selectors to further specify the management and data event settings for your trail. By default, trails created without specific event selectors will be configured to log all read and write management events, and no data events. When an event occurs in your account, CloudTrail evaluates the event selector for all trails. For each trail, if the event matches any event selector, the trail processes and logs the event. If the event doesn't match any event selector, the trail doesn't log the event. You can configure up to five event selectors for a trail.",
  ).nullish(),
  "includeGlobalServiceEvents": z.boolean().describe(
    "Specifies whether the trail is publishing events from global services such as IAM to the log files.",
  ).nullish(),
  "insightSelectors": z.array(InsightSelector).describe(
    "Lets you enable Insights event logging by specifying the Insights selectors that you want to enable on an existing trail.",
  ).nullish(),
  "isLogging": z.boolean().describe(
    "Whether the CloudTrail is currently logging AWS API calls.",
  ).nullish(),
  "isMultiRegionTrail": z.boolean().describe(
    "Specifies whether the trail applies only to the current region or to all regions. The default is false. If the trail exists only in the current region and this value is set to true, shadow trails (replications of the trail) will be created in the other regions. If the trail exists in all regions and this value is set to false, the trail will remain in the region where it was created, and its shadow trails in other regions will be deleted. As a best practice, consider using trails that log events in all regions.",
  ).nullish(),
  "isOrganizationTrail": z.boolean().describe(
    "Specifies whether the trail is created for all accounts in an organization in AWS Organizations, or only for the current AWS account. The default is false, and cannot be true unless the call is made on behalf of an AWS account that is the master account for an organization in AWS Organizations.",
  ).nullish(),
  "kmsKeyId": z.string().describe(
    "Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by 'alias/', a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.",
  ).nullish(),
  "s3BucketName": z.string().describe(
    "Specifies the name of the Amazon S3 bucket designated for publishing log files. See Amazon S3 Bucket Naming Requirements.",
  ).nullish(),
  "s3KeyPrefix": z.string().describe(
    "Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see Finding Your CloudTrail Log Files. The maximum length is 200 characters.",
  ).nullish(),
  "snsTopicArn": z.string().describe("Property snsTopicArn").nullish(),
  "snsTopicName": z.string().describe(
    "Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.",
  ).nullish(),
  "tags": z.array(Tag).describe("Property tags").nullish(),
  "trailName": z.string().describe("Property trailName").nullish(),
});

const CloudTrailTrailProperties = z.looseObject({
  "awsProperties": AwsCloudTrailTrailProperties.describe("AWS Properties")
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

const CloudTrailTrail = z.looseObject({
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
  "properties": CloudTrailTrailProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CloudTrailTrailPropertiesCreate.nullish(),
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
    "Name of the cloud-trail-trail (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": CloudTrailTrailPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/cloudTrailTrails. Registered at `@swamp/azure/awsconnector/cloud-trail-trail`. */
export const model = {
  type: "@swamp/azure/awsconnector/cloud-trail-trail",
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
        "Microsoft.AwsConnector/cloudTrailTrails as last read from Azure",
      schema: CloudTrailTrail,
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
      description: "A cloud-trail-trail found by list, named from its ARM ID",
      schema: CloudTrailTrail,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-trail-trail, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CloudTrailTrail",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-trail-trail is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a CloudTrailTrail",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a CloudTrailTrail",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-trail-trail resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
