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

// Auto-generated extension model for @swamp/azure/awsconnector/dynamo-db-table
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/dynamoDBTables.
 *
 * Get a DynamoDBTable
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/dynamoDBTables/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/dynamoDBTables/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/dynamoDBTables/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/dynamoDBTables/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/dynamoDBTables",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/dynamoDBTables",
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
    "resourceType": "dynamoDBTables",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/dynamoDBTables/{name}",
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

const AttributeDefinitionInput = z.object({
  "attributeName": z.string().describe("A name for the attribute.").nullish(),
  "attributeType": z.string().describe(
    "The data type for the attribute, where:  +   ``S`` - the attribute is of type String  +   ``N`` - the attribute is of type Number  +   ``B`` - the attribute is of type Binary",
  ).nullish(),
});

const ContributorInsightsSpecificationInput = z.object({
  "enabled": z.boolean().describe(
    "Indicates whether CloudWatch Contributor Insights are to be enabled (true) or disabled (false).",
  ).nullish(),
});

const KeySchemaInput = z.object({
  "attributeName": z.string().describe("The name of a key attribute.")
    .nullish(),
  "keyType": z.string().describe(
    "The role that this key attribute will assume:  +   ``HASH`` - partition key  +   ``RANGE`` - sort key    The partition key of an item is also known as its *hash attribute*. The term 'hash attribute' derives from DynamoDB's usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values. The sort key of an item is also known as its *range attribute*. The term 'range attribute' derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.",
  ).nullish(),
});

const ProjectionInput = z.object({
  "nonKeyAttributes": z.array(z.string()).describe(
    "Represents the non-key attribute names which will be projected into the index. For local secondary indexes, the total count of ``NonKeyAttributes`` summed across all of the local secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.",
  ).nullish(),
  "projectionType": z.string().describe(
    "The set of attributes that are projected into the index:  +   ``KEYS_ONLY`` - Only the index and primary keys are projected into the index.  +   ``INCLUDE`` - In addition to the attributes described in ``KEYS_ONLY``, the secondary index will include other non-key attributes that you specify.  +   ``ALL`` - All of the table attributes are projected into the index.   When using the DynamoDB console, ``ALL`` is selected by default.",
  ).nullish(),
});

const ProvisionedThroughputInput = z.object({
  "readCapacityUnits": z.number().int().describe(
    "The maximum number of strongly consistent reads consumed per second before DynamoDB returns a ``ThrottlingException``. For more information, see [Specifying Read and Write Requirements](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html) in the *Amazon DynamoDB Developer Guide*. If read/write capacity mode is ``PAY_PER_REQUEST`` the value is set to 0.",
  ).nullish(),
  "writeCapacityUnits": z.number().int().describe(
    "The maximum number of writes consumed per second before DynamoDB returns a ``ThrottlingException``. For more information, see [Specifying Read and Write Requirements](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html) in the *Amazon DynamoDB Developer Guide*. If read/write capacity mode is ``PAY_PER_REQUEST`` the value is set to 0.",
  ).nullish(),
});

const GlobalSecondaryIndexInput = z.object({
  "contributorInsightsSpecification": ContributorInsightsSpecificationInput
    .describe(
      "The settings used to enable or disable CloudWatch Contributor Insights for the specified global secondary index. The settings used to enable or disable CloudWatch Contributor Insights.",
    ).nullish(),
  "indexName": z.string().describe(
    "The name of the global secondary index. The name must be unique among all other indexes on this table.",
  ).nullish(),
  "keySchema": z.array(KeySchemaInput).describe(
    "The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:  +   ``HASH`` - partition key  +   ``RANGE`` - sort key    The partition key of an item is also known as its *hash attribute*. The term 'hash attribute' derives from DynamoDB's usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values. The sort key of an item is also known as its *range attribute*. The term 'range attribute' derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.",
  ).nullish(),
  "projection": ProjectionInput.describe(
    "Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.",
  ).nullish(),
  "provisionedThroughput": ProvisionedThroughputInput.describe(
    "Represents the provisioned throughput settings for the specified global secondary index. For current minimum and maximum provisioned throughput values, see [Service, Account, and Table Quotas](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html) in the *Amazon DynamoDB Developer Guide*. Throughput for the specified table, which consists of values for ``ReadCapacityUnits`` and ``WriteCapacityUnits``. For more information about the contents of a provisioned throughput structure, see [Table ProvisionedThroughput](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_ProvisionedThroughput.html).",
  ).nullish(),
});

const CsvInput = z.object({
  "delimiter": z.string().describe(
    "The delimiter used for separating items in the CSV file being imported.",
  ).nullish(),
  "headerList": z.array(z.string()).describe(
    "List of the headers used to specify a common header for all source CSV files being imported. If this field is specified then the first line of each CSV file is treated as data instead of the header. If this field is not specified the the first line of each CSV file is treated as the header.",
  ).nullish(),
});

const InputFormatOptionsInput = z.object({
  "csv": CsvInput.describe(
    "The options for imported source files in CSV format. The values are Delimiter and HeaderList. The options for imported source files in CSV format. The values are Delimiter and HeaderList.",
  ).nullish(),
});

const S3BucketSourceInput = z.object({
  "s3Bucket": z.string().describe("The S3 bucket that is being imported from.")
    .nullish(),
  "s3BucketOwner": z.string().describe(
    "The account number of the S3 bucket that is being imported from. If the bucket is owned by the requester this is optional.",
  ).nullish(),
  "s3KeyPrefix": z.string().describe(
    "The key prefix shared by all S3 Objects that are being imported.",
  ).nullish(),
});

const ImportSourceSpecificationInput = z.object({
  "inputCompressionType": z.string().describe(
    "Type of compression to be used on the input coming from the imported table.",
  ).nullish(),
  "inputFormat": z.string().describe(
    "The format of the source data. Valid values for ``ImportFormat`` are ``CSV``, ``DYNAMODB_JSON`` or ``ION``.",
  ).nullish(),
  "inputFormatOptions": InputFormatOptionsInput.describe(
    "Additional properties that specify how the input is formatted, The format options for the data that was imported into the target table. There is one value, CsvOption.",
  ).nullish(),
  "s3BucketSource": S3BucketSourceInput.describe(
    "The S3 bucket that provides the source for the import. The S3 bucket that is being imported from.",
  ).nullish(),
});

const KinesisStreamSpecificationInput = z.object({
  "approximateCreationDateTimePrecision": z.string().describe(
    "The precision for the time and date that the stream was created. Known values: MICROSECOND, MILLISECOND.",
  ).nullish(),
  "streamArn": z.string().describe(
    "The ARN for a specific Kinesis data stream. Length Constraints: Minimum length of 37. Maximum length of 1024.",
  ).nullish(),
});

const LocalSecondaryIndexInput = z.object({
  "indexName": z.string().describe(
    "The name of the local secondary index. The name must be unique among all other indexes on this table.",
  ).nullish(),
  "keySchema": z.array(KeySchemaInput).describe(
    "The complete key schema for the local secondary index, consisting of one or more pairs of attribute names and key types:  +   ``HASH`` - partition key  +   ``RANGE`` - sort key    The partition key of an item is also known as its *hash attribute*. The term 'hash attribute' derives from DynamoDB's usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values. The sort key of an item is also known as its *range attribute*. The term 'range attribute' derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.",
  ).nullish(),
  "projection": ProjectionInput.describe(
    "Represents attributes that are copied (projected) from the table into the local secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.",
  ).nullish(),
});

const PointInTimeRecoverySpecificationInput = z.object({
  "pointInTimeRecoveryEnabled": z.boolean().describe(
    "Indicates whether point in time recovery is enabled (true) or disabled (false) on the table.",
  ).nullish(),
});

const ResourcePolicyInput = z.object({
  "policyDocument": z.unknown().describe(
    "A resource-based policy document that contains permissions to add to the specified DDB table, index, or both. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html).",
  ).nullish(),
});

const SSESpecificationInput = z.object({
  "kmsMasterKeyId": z.string().describe(
    "The KMS key that should be used for the KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB key ``alias/aws/dynamodb``.",
  ).nullish(),
  "sseEnabled": z.boolean().describe(
    "Indicates whether server-side encryption is done using an AWS managed key or an AWS owned key. If enabled (true), server-side encryption type is set to ``KMS`` and an AWS managed key is used (KMS charges apply). If disabled (false) or not specified, server-side encryption is set to AWS owned key.",
  ).nullish(),
  "sseType": z.string().describe(
    "Server-side encryption type. The only supported value is:  +   ``KMS`` - Server-side encryption that uses KMSlong. The key is stored in your account and is managed by KMS (KMS charges apply).",
  ).nullish(),
});

const StreamSpecificationInput = z.object({
  "resourcePolicy": ResourcePolicyInput.describe(
    "Creates or updates a resource-based policy document that contains the permissions for DDB resources, such as a table's streams. Resource-based policies let you define access permissions by specifying who has access to each resource, and the actions they are allowed to perform on each resource. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html). Creates or updates a resource-based policy document that contains the permissions for DDB resources, such as a table, its indexes, and stream. Resource-based policies let you define access permissions by specifying who has access to each resource, and the actions they are allowed to perform on each resource. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html). While defining resource-based policies in your CFNshort templates, the following considerations apply:  +  The maximum size supported for a resource-based policy document in JSON format is 20 KB. DDB counts whitespaces when calculating the size of a policy against this limit.   +  Resource-based policies don't support [drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html#). If you update a policy outside of the CFNshort stack template, you'll need to update the CFNshort stack with the changes.  +  Resource-based policies don't support out-of-band changes. If you add, update, or delete a policy outside of the CFNshort template, the change won't be overwritten if there are no changes to the policy within the template. For example, say that your template contains a resource-based policy, which you later update outside of the template. If you don't make any changes to the policy in the template, the updated policy in DDB won’t be synced with the policy in the template. Conversely, say that your template doesn’t contain a resource-based policy, but you add a policy outside of the template. This policy won’t be removed from DDB as long as you don’t add it to the template. When you add a policy to the template and update the stack, the existing policy in DDB will be updated to match the one defined in the template.   For a full list of all considerations, see [Resource-based policy considerations](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-considerations.html).",
  ).nullish(),
  "streamViewType": z.string().describe(
    "When an item in the table is modified, ``StreamViewType`` determines what information is written to the stream for this table. Valid values for ``StreamViewType`` are:  +   ``KEYS_ONLY`` - Only the key attributes of the modified item are written to the stream.  +   ``NEW_IMAGE`` - The entire item, as it appears after it was modified, is written to the stream.  +   ``OLD_IMAGE`` - The entire item, as it appeared before it was modified, is written to the stream.  +   ``NEW_AND_OLD_IMAGES`` - Both the new and the old item images of the item are written to the stream.",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe(
    "The key of the tag. Tag keys are case sensitive. Each DynamoDB table can only have up to one tag with the same key. If you try to add an existing tag (same key), the existing tag value will be updated to the new value.",
  ).nullish(),
  "value": z.string().describe(
    "The value of the tag. Tag values are case-sensitive and can be null.",
  ).nullish(),
});

const TimeToLiveSpecificationInput = z.object({
  "attributeName": z.string().describe(
    "The name of the TTL attribute used to store the expiration time for items in the table.   +  The ``AttributeName`` property is required when enabling the TTL, or when TTL is already enabled.  +  To update this property, you must first disable TTL and then enable TTL with the new attribute name.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicates whether TTL is to be enabled (true) or disabled (false) on the table.",
  ).nullish(),
});

const AwsDynamoDBTablePropertiesInput = z.object({
  "arn": z.string().describe("Property arn").nullish(),
  "attributeDefinitions": z.array(AttributeDefinitionInput).describe(
    "A list of attributes that describe the key schema for the table and indexes. This property is required to create a DDB table. Update requires: [Some interruptions](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-update-behaviors.html#update-some-interrupt). Replacement if you edit an existing AttributeDefinition.",
  ).nullish(),
  "billingMode": z.string().describe(
    "Specify how you are charged for read and write throughput and how you manage capacity. Valid values include:  +   ``PROVISIONED`` - We recommend using ``PROVISIONED`` for predictable workloads. ``PROVISIONED`` sets the billing mode to [Provisioned Mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual).  +   ``PAY_PER_REQUEST`` - We recommend using ``PAY_PER_REQUEST`` for unpredictable workloads. ``PAY_PER_REQUEST`` sets the billing mode to [On-Demand Mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand).   If not specified, the default is ``PROVISIONED``.",
  ).nullish(),
  "contributorInsightsSpecification": ContributorInsightsSpecificationInput
    .describe(
      "The settings used to enable or disable CloudWatch Contributor Insights for the specified table. The settings used to enable or disable CloudWatch Contributor Insights.",
    ).nullish(),
  "deletionProtectionEnabled": z.boolean().describe(
    "Determines if a table is protected from deletion. When enabled, the table cannot be deleted by any user or process. This setting is disabled by default. For more information, see [Using deletion protection](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.Basics.html#WorkingWithTables.Basics.DeletionProtection) in the *Developer Guide*.",
  ).nullish(),
  "globalSecondaryIndexes": z.array(GlobalSecondaryIndexInput).describe(
    "Global secondary indexes to be created on the table. You can create up to 20 global secondary indexes.  If you update a table to include a new global secondary index, CFNlong initiates the index creation and then proceeds with the stack update. CFNlong doesn't wait for the index to complete creation because the backfilling phase can take a long time, depending on the size of the table. You can't use the index or update the table until the index's status is ``ACTIVE``. You can track its status by using the DynamoDB [DescribeTable](https://docs.aws.amazon.com/cli/latest/reference/dynamodb/describe-table.html) command. If you add or delete an index during an update, we recommend that you don't update any other resources. If your stack fails to update and is rolled back while adding a new index, you must manually delete the index.  Updates are not supported. The following are exceptions:  +  If you update either the contributor insights specification or the provisioned throughput values of global secondary indexes, you can update the table without interruption.  +  You can delete or add one global secondary index without interruption. If you do both in the same update (for example, by changing the index's logical ID), the update fails.",
  ).nullish(),
  "importSourceSpecification": ImportSourceSpecificationInput.describe(
    "Specifies the properties of data being imported from the S3 bucket source to the table.  If you specify the ``ImportSourceSpecification`` property, and also specify either the ``StreamSpecification``, the ``TableClass`` property, or the ``DeletionProtectionEnabled`` property, the IAM entity creating/updating stack must have ``UpdateTable`` permission. Specifies the properties of data being imported from the S3 bucket source to the table.",
  ).nullish(),
  "keySchema": z.array(KeySchemaInput).describe(
    "Specifies the attributes that make up the primary key for the table. The attributes in the ``KeySchema`` property must also be defined in the ``AttributeDefinitions`` property.",
  ).nullish(),
  "kinesisStreamSpecification": KinesisStreamSpecificationInput.describe(
    "The Kinesis Data Streams configuration for the specified table. The Kinesis Data Streams configuration for the specified table.",
  ).nullish(),
  "localSecondaryIndexes": z.array(LocalSecondaryIndexInput).describe(
    "Local secondary indexes to be created on the table. You can create up to 5 local secondary indexes. Each index is scoped to a given hash key value. The size of each hash key can be up to 10 gigabytes.",
  ).nullish(),
  "pointInTimeRecoverySpecification": PointInTimeRecoverySpecificationInput
    .describe(
      "The settings used to enable point in time recovery. The settings used to enable point in time recovery.",
    ).nullish(),
  "provisionedThroughput": ProvisionedThroughputInput.describe(
    "Throughput for the specified table, which consists of values for ``ReadCapacityUnits`` and ``WriteCapacityUnits``. For more information about the contents of a provisioned throughput structure, see [Amazon DynamoDB Table ProvisionedThroughput](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_ProvisionedThroughput.html).  If you set ``BillingMode`` as ``PROVISIONED``, you must specify this property. If you set ``BillingMode`` as ``PAY_PER_REQUEST``, you cannot specify this property. Throughput for the specified table, which consists of values for ``ReadCapacityUnits`` and ``WriteCapacityUnits``. For more information about the contents of a provisioned throughput structure, see [Table ProvisionedThroughput](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_ProvisionedThroughput.html).",
  ).nullish(),
  "resourcePolicy": ResourcePolicyInput.describe(
    "A resource-based policy document that contains permissions to add to the specified table. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html). When you attach a resource-based policy while creating a table, the policy creation is *strongly consistent*. For information about the considerations that you should keep in mind while attaching a resource-based policy, see [Resource-based policy considerations](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-considerations.html). Creates or updates a resource-based policy document that contains the permissions for DDB resources, such as a table, its indexes, and stream. Resource-based policies let you define access permissions by specifying who has access to each resource, and the actions they are allowed to perform on each resource. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html). While defining resource-based policies in your CFNshort templates, the following considerations apply:  +  The maximum size supported for a resource-based policy document in JSON format is 20 KB. DDB counts whitespaces when calculating the size of a policy against this limit.   +  Resource-based policies don't support [drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html#). If you update a policy outside of the CFNshort stack template, you'll need to update the CFNshort stack with the changes.  +  Resource-based policies don't support out-of-band changes. If you add, update, or delete a policy outside of the CFNshort template, the change won't be overwritten if there are no changes to the policy within the template. For example, say that your template contains a resource-based policy, which you later update outside of the template. If you don't make any changes to the policy in the template, the updated policy in DDB won’t be synced with the policy in the template. Conversely, say that your template doesn’t contain a resource-based policy, but you add a policy outside of the template. This policy won’t be removed from DDB as long as you don’t add it to the template. When you add a policy to the template and update the stack, the existing policy in DDB will be updated to match the one defined in the template.   For a full list of all considerations, see [Resource-based policy considerations](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-considerations.html).",
  ).nullish(),
  "sseSpecification": SSESpecificationInput.describe(
    "Specifies the settings to enable server-side encryption. Represents the settings used to enable server-side encryption.",
  ).nullish(),
  "streamArn": z.string().describe("Property streamArn").nullish(),
  "streamSpecification": StreamSpecificationInput.describe(
    "The settings for the DDB table stream, which capture changes to items stored in the table. Represents the DynamoDB Streams configuration for a table in DynamoDB.",
  ).nullish(),
  "tableClass": z.string().describe(
    "The table class of the new table. Valid values are ``STANDARD`` and ``STANDARD_INFREQUENT_ACCESS``.",
  ).nullish(),
  "tableName": z.string().describe(
    "A name for the table. If you don't specify a name, CFNlong generates a unique physical ID and uses that ID for the table name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "An array of key-value pairs to apply to this resource. For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  ).nullish(),
  "timeToLiveSpecification": TimeToLiveSpecificationInput.describe(
    "Specifies the Time to Live (TTL) settings for the table.  For detailed information about the limits in DynamoDB, see [Limits in Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html) in the Amazon DynamoDB Developer Guide. Represents the settings used to enable or disable Time to Live (TTL) for the specified table.",
  ).nullish(),
});

const DynamoDBTablePropertiesInput = z.object({
  "awsProperties": AwsDynamoDBTablePropertiesInput.describe("AWS Properties")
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

const AttributeDefinitionCreate: z.ZodType = z.object({
  "attributeName": z.string().nullish(),
  "attributeType": z.string().nullish(),
});

const ContributorInsightsSpecificationCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
});

const KeySchemaCreate: z.ZodType = z.object({
  "attributeName": z.string().nullish(),
  "keyType": z.string().nullish(),
});

const ProjectionCreate: z.ZodType = z.object({
  "nonKeyAttributes": z.array(z.string()).nullish(),
  "projectionType": z.string().nullish(),
});

const ProvisionedThroughputCreate: z.ZodType = z.object({
  "readCapacityUnits": z.number().int().nullish(),
  "writeCapacityUnits": z.number().int().nullish(),
});

const GlobalSecondaryIndexCreate: z.ZodType = z.object({
  "contributorInsightsSpecification": ContributorInsightsSpecificationCreate
    .nullish(),
  "indexName": z.string().nullish(),
  "keySchema": z.array(KeySchemaCreate).nullish(),
  "projection": ProjectionCreate.nullish(),
  "provisionedThroughput": ProvisionedThroughputCreate.nullish(),
});

const CsvCreate: z.ZodType = z.object({
  "delimiter": z.string().nullish(),
  "headerList": z.array(z.string()).nullish(),
});

const InputFormatOptionsCreate: z.ZodType = z.object({
  "csv": CsvCreate.nullish(),
});

const S3BucketSourceCreate: z.ZodType = z.object({
  "s3Bucket": z.string().nullish(),
  "s3BucketOwner": z.string().nullish(),
  "s3KeyPrefix": z.string().nullish(),
});

const ImportSourceSpecificationCreate: z.ZodType = z.object({
  "inputCompressionType": z.string().nullish(),
  "inputFormat": z.string().nullish(),
  "inputFormatOptions": InputFormatOptionsCreate.nullish(),
  "s3BucketSource": S3BucketSourceCreate.nullish(),
});

const KinesisStreamSpecificationCreate: z.ZodType = z.object({
  "approximateCreationDateTimePrecision": z.string().nullish(),
  "streamArn": z.string().nullish(),
});

const LocalSecondaryIndexCreate: z.ZodType = z.object({
  "indexName": z.string().nullish(),
  "keySchema": z.array(KeySchemaCreate).nullish(),
  "projection": ProjectionCreate.nullish(),
});

const PointInTimeRecoverySpecificationCreate: z.ZodType = z.object({
  "pointInTimeRecoveryEnabled": z.boolean().nullish(),
});

const ResourcePolicyCreate: z.ZodType = z.object({
  "policyDocument": z.unknown().nullish(),
});

const SSESpecificationCreate: z.ZodType = z.object({
  "kmsMasterKeyId": z.string().nullish(),
  "sseEnabled": z.boolean().nullish(),
  "sseType": z.string().nullish(),
});

const StreamSpecificationCreate: z.ZodType = z.object({
  "resourcePolicy": ResourcePolicyCreate.nullish(),
  "streamViewType": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const TimeToLiveSpecificationCreate: z.ZodType = z.object({
  "attributeName": z.string().nullish(),
  "enabled": z.boolean().nullish(),
});

const AwsDynamoDBTablePropertiesCreate: z.ZodType = z.object({
  "arn": z.string().nullish(),
  "attributeDefinitions": z.array(AttributeDefinitionCreate).nullish(),
  "billingMode": z.string().nullish(),
  "contributorInsightsSpecification": ContributorInsightsSpecificationCreate
    .nullish(),
  "deletionProtectionEnabled": z.boolean().nullish(),
  "globalSecondaryIndexes": z.array(GlobalSecondaryIndexCreate).nullish(),
  "importSourceSpecification": ImportSourceSpecificationCreate.nullish(),
  "keySchema": z.array(KeySchemaCreate).nullish(),
  "kinesisStreamSpecification": KinesisStreamSpecificationCreate.nullish(),
  "localSecondaryIndexes": z.array(LocalSecondaryIndexCreate).nullish(),
  "pointInTimeRecoverySpecification": PointInTimeRecoverySpecificationCreate
    .nullish(),
  "provisionedThroughput": ProvisionedThroughputCreate.nullish(),
  "resourcePolicy": ResourcePolicyCreate.nullish(),
  "sseSpecification": SSESpecificationCreate.nullish(),
  "streamArn": z.string().nullish(),
  "streamSpecification": StreamSpecificationCreate.nullish(),
  "tableClass": z.string().nullish(),
  "tableName": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "timeToLiveSpecification": TimeToLiveSpecificationCreate.nullish(),
});

const DynamoDBTablePropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsDynamoDBTablePropertiesCreate.nullish(),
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

const AttributeDefinition = z.looseObject({
  "attributeName": z.string().describe("A name for the attribute.").nullish(),
  "attributeType": z.string().describe(
    "The data type for the attribute, where:  +   ``S`` - the attribute is of type String  +   ``N`` - the attribute is of type Number  +   ``B`` - the attribute is of type Binary",
  ).nullish(),
});

const ContributorInsightsSpecification = z.looseObject({
  "enabled": z.boolean().describe(
    "Indicates whether CloudWatch Contributor Insights are to be enabled (true) or disabled (false).",
  ).nullish(),
});

const KeySchema = z.looseObject({
  "attributeName": z.string().describe("The name of a key attribute.")
    .nullish(),
  "keyType": z.string().describe(
    "The role that this key attribute will assume:  +   ``HASH`` - partition key  +   ``RANGE`` - sort key    The partition key of an item is also known as its *hash attribute*. The term 'hash attribute' derives from DynamoDB's usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values. The sort key of an item is also known as its *range attribute*. The term 'range attribute' derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.",
  ).nullish(),
});

const Projection = z.looseObject({
  "nonKeyAttributes": z.array(z.string()).describe(
    "Represents the non-key attribute names which will be projected into the index. For local secondary indexes, the total count of ``NonKeyAttributes`` summed across all of the local secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total.",
  ).nullish(),
  "projectionType": z.string().describe(
    "The set of attributes that are projected into the index:  +   ``KEYS_ONLY`` - Only the index and primary keys are projected into the index.  +   ``INCLUDE`` - In addition to the attributes described in ``KEYS_ONLY``, the secondary index will include other non-key attributes that you specify.  +   ``ALL`` - All of the table attributes are projected into the index.   When using the DynamoDB console, ``ALL`` is selected by default.",
  ).nullish(),
});

const ProvisionedThroughput = z.looseObject({
  "readCapacityUnits": z.number().int().describe(
    "The maximum number of strongly consistent reads consumed per second before DynamoDB returns a ``ThrottlingException``. For more information, see [Specifying Read and Write Requirements](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html) in the *Amazon DynamoDB Developer Guide*. If read/write capacity mode is ``PAY_PER_REQUEST`` the value is set to 0.",
  ).nullish(),
  "writeCapacityUnits": z.number().int().describe(
    "The maximum number of writes consumed per second before DynamoDB returns a ``ThrottlingException``. For more information, see [Specifying Read and Write Requirements](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html) in the *Amazon DynamoDB Developer Guide*. If read/write capacity mode is ``PAY_PER_REQUEST`` the value is set to 0.",
  ).nullish(),
});

const GlobalSecondaryIndex = z.looseObject({
  "contributorInsightsSpecification": ContributorInsightsSpecification.describe(
    "The settings used to enable or disable CloudWatch Contributor Insights for the specified global secondary index. The settings used to enable or disable CloudWatch Contributor Insights.",
  ).nullish(),
  "indexName": z.string().describe(
    "The name of the global secondary index. The name must be unique among all other indexes on this table.",
  ).nullish(),
  "keySchema": z.array(KeySchema).describe(
    "The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:  +   ``HASH`` - partition key  +   ``RANGE`` - sort key    The partition key of an item is also known as its *hash attribute*. The term 'hash attribute' derives from DynamoDB's usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values. The sort key of an item is also known as its *range attribute*. The term 'range attribute' derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.",
  ).nullish(),
  "projection": Projection.describe(
    "Represents attributes that are copied (projected) from the table into the global secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.",
  ).nullish(),
  "provisionedThroughput": ProvisionedThroughput.describe(
    "Represents the provisioned throughput settings for the specified global secondary index. For current minimum and maximum provisioned throughput values, see [Service, Account, and Table Quotas](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html) in the *Amazon DynamoDB Developer Guide*. Throughput for the specified table, which consists of values for ``ReadCapacityUnits`` and ``WriteCapacityUnits``. For more information about the contents of a provisioned throughput structure, see [Table ProvisionedThroughput](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_ProvisionedThroughput.html).",
  ).nullish(),
});

const Csv = z.looseObject({
  "delimiter": z.string().describe(
    "The delimiter used for separating items in the CSV file being imported.",
  ).nullish(),
  "headerList": z.array(z.string()).describe(
    "List of the headers used to specify a common header for all source CSV files being imported. If this field is specified then the first line of each CSV file is treated as data instead of the header. If this field is not specified the the first line of each CSV file is treated as the header.",
  ).nullish(),
});

const InputFormatOptions = z.looseObject({
  "csv": Csv.describe(
    "The options for imported source files in CSV format. The values are Delimiter and HeaderList. The options for imported source files in CSV format. The values are Delimiter and HeaderList.",
  ).nullish(),
});

const S3BucketSource = z.looseObject({
  "s3Bucket": z.string().describe("The S3 bucket that is being imported from.")
    .nullish(),
  "s3BucketOwner": z.string().describe(
    "The account number of the S3 bucket that is being imported from. If the bucket is owned by the requester this is optional.",
  ).nullish(),
  "s3KeyPrefix": z.string().describe(
    "The key prefix shared by all S3 Objects that are being imported.",
  ).nullish(),
});

const ImportSourceSpecification = z.looseObject({
  "inputCompressionType": z.string().describe(
    "Type of compression to be used on the input coming from the imported table.",
  ).nullish(),
  "inputFormat": z.string().describe(
    "The format of the source data. Valid values for ``ImportFormat`` are ``CSV``, ``DYNAMODB_JSON`` or ``ION``.",
  ).nullish(),
  "inputFormatOptions": InputFormatOptions.describe(
    "Additional properties that specify how the input is formatted, The format options for the data that was imported into the target table. There is one value, CsvOption.",
  ).nullish(),
  "s3BucketSource": S3BucketSource.describe(
    "The S3 bucket that provides the source for the import. The S3 bucket that is being imported from.",
  ).nullish(),
});

const KinesisStreamSpecification = z.looseObject({
  "approximateCreationDateTimePrecision": z.string().describe(
    "The precision for the time and date that the stream was created.",
  ).nullish(),
  "streamArn": z.string().describe(
    "The ARN for a specific Kinesis data stream. Length Constraints: Minimum length of 37. Maximum length of 1024.",
  ).nullish(),
});

const LocalSecondaryIndex = z.looseObject({
  "indexName": z.string().describe(
    "The name of the local secondary index. The name must be unique among all other indexes on this table.",
  ).nullish(),
  "keySchema": z.array(KeySchema).describe(
    "The complete key schema for the local secondary index, consisting of one or more pairs of attribute names and key types:  +   ``HASH`` - partition key  +   ``RANGE`` - sort key    The partition key of an item is also known as its *hash attribute*. The term 'hash attribute' derives from DynamoDB's usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values. The sort key of an item is also known as its *range attribute*. The term 'range attribute' derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.",
  ).nullish(),
  "projection": Projection.describe(
    "Represents attributes that are copied (projected) from the table into the local secondary index. These are in addition to the primary key attributes and index key attributes, which are automatically projected. Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.",
  ).nullish(),
});

const PointInTimeRecoverySpecification = z.looseObject({
  "pointInTimeRecoveryEnabled": z.boolean().describe(
    "Indicates whether point in time recovery is enabled (true) or disabled (false) on the table.",
  ).nullish(),
});

const ResourcePolicy = z.looseObject({
  "policyDocument": z.unknown().describe(
    "A resource-based policy document that contains permissions to add to the specified DDB table, index, or both. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html).",
  ).nullish(),
});

const SSESpecification = z.looseObject({
  "kmsMasterKeyId": z.string().describe(
    "The KMS key that should be used for the KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB key ``alias/aws/dynamodb``.",
  ).nullish(),
  "sseEnabled": z.boolean().describe(
    "Indicates whether server-side encryption is done using an AWS managed key or an AWS owned key. If enabled (true), server-side encryption type is set to ``KMS`` and an AWS managed key is used (KMS charges apply). If disabled (false) or not specified, server-side encryption is set to AWS owned key.",
  ).nullish(),
  "sseType": z.string().describe(
    "Server-side encryption type. The only supported value is:  +   ``KMS`` - Server-side encryption that uses KMSlong. The key is stored in your account and is managed by KMS (KMS charges apply).",
  ).nullish(),
});

const StreamSpecification = z.looseObject({
  "resourcePolicy": ResourcePolicy.describe(
    "Creates or updates a resource-based policy document that contains the permissions for DDB resources, such as a table's streams. Resource-based policies let you define access permissions by specifying who has access to each resource, and the actions they are allowed to perform on each resource. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html). Creates or updates a resource-based policy document that contains the permissions for DDB resources, such as a table, its indexes, and stream. Resource-based policies let you define access permissions by specifying who has access to each resource, and the actions they are allowed to perform on each resource. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html). While defining resource-based policies in your CFNshort templates, the following considerations apply:  +  The maximum size supported for a resource-based policy document in JSON format is 20 KB. DDB counts whitespaces when calculating the size of a policy against this limit.   +  Resource-based policies don't support [drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html#). If you update a policy outside of the CFNshort stack template, you'll need to update the CFNshort stack with the changes.  +  Resource-based policies don't support out-of-band changes. If you add, update, or delete a policy outside of the CFNshort template, the change won't be overwritten if there are no changes to the policy within the template. For example, say that your template contains a resource-based policy, which you later update outside of the template. If you don't make any changes to the policy in the template, the updated policy in DDB won’t be synced with the policy in the template. Conversely, say that your template doesn’t contain a resource-based policy, but you add a policy outside of the template. This policy won’t be removed from DDB as long as you don’t add it to the template. When you add a policy to the template and update the stack, the existing policy in DDB will be updated to match the one defined in the template.   For a full list of all considerations, see [Resource-based policy considerations](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-considerations.html).",
  ).nullish(),
  "streamViewType": z.string().describe(
    "When an item in the table is modified, ``StreamViewType`` determines what information is written to the stream for this table. Valid values for ``StreamViewType`` are:  +   ``KEYS_ONLY`` - Only the key attributes of the modified item are written to the stream.  +   ``NEW_IMAGE`` - The entire item, as it appears after it was modified, is written to the stream.  +   ``OLD_IMAGE`` - The entire item, as it appeared before it was modified, is written to the stream.  +   ``NEW_AND_OLD_IMAGES`` - Both the new and the old item images of the item are written to the stream.",
  ).nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe(
    "The key of the tag. Tag keys are case sensitive. Each DynamoDB table can only have up to one tag with the same key. If you try to add an existing tag (same key), the existing tag value will be updated to the new value.",
  ).nullish(),
  "value": z.string().describe(
    "The value of the tag. Tag values are case-sensitive and can be null.",
  ).nullish(),
});

const TimeToLiveSpecification = z.looseObject({
  "attributeName": z.string().describe(
    "The name of the TTL attribute used to store the expiration time for items in the table.   +  The ``AttributeName`` property is required when enabling the TTL, or when TTL is already enabled.  +  To update this property, you must first disable TTL and then enable TTL with the new attribute name.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicates whether TTL is to be enabled (true) or disabled (false) on the table.",
  ).nullish(),
});

const AwsDynamoDBTableProperties = z.looseObject({
  "arn": z.string().describe("Property arn").nullish(),
  "attributeDefinitions": z.array(AttributeDefinition).describe(
    "A list of attributes that describe the key schema for the table and indexes. This property is required to create a DDB table. Update requires: [Some interruptions](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-update-behaviors.html#update-some-interrupt). Replacement if you edit an existing AttributeDefinition.",
  ).nullish(),
  "billingMode": z.string().describe(
    "Specify how you are charged for read and write throughput and how you manage capacity. Valid values include:  +   ``PROVISIONED`` - We recommend using ``PROVISIONED`` for predictable workloads. ``PROVISIONED`` sets the billing mode to [Provisioned Mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.ProvisionedThroughput.Manual).  +   ``PAY_PER_REQUEST`` - We recommend using ``PAY_PER_REQUEST`` for unpredictable workloads. ``PAY_PER_REQUEST`` sets the billing mode to [On-Demand Mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadWriteCapacityMode.html#HowItWorks.OnDemand).   If not specified, the default is ``PROVISIONED``.",
  ).nullish(),
  "contributorInsightsSpecification": ContributorInsightsSpecification.describe(
    "The settings used to enable or disable CloudWatch Contributor Insights for the specified table. The settings used to enable or disable CloudWatch Contributor Insights.",
  ).nullish(),
  "deletionProtectionEnabled": z.boolean().describe(
    "Determines if a table is protected from deletion. When enabled, the table cannot be deleted by any user or process. This setting is disabled by default. For more information, see [Using deletion protection](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.Basics.html#WorkingWithTables.Basics.DeletionProtection) in the *Developer Guide*.",
  ).nullish(),
  "globalSecondaryIndexes": z.array(GlobalSecondaryIndex).describe(
    "Global secondary indexes to be created on the table. You can create up to 20 global secondary indexes.  If you update a table to include a new global secondary index, CFNlong initiates the index creation and then proceeds with the stack update. CFNlong doesn't wait for the index to complete creation because the backfilling phase can take a long time, depending on the size of the table. You can't use the index or update the table until the index's status is ``ACTIVE``. You can track its status by using the DynamoDB [DescribeTable](https://docs.aws.amazon.com/cli/latest/reference/dynamodb/describe-table.html) command. If you add or delete an index during an update, we recommend that you don't update any other resources. If your stack fails to update and is rolled back while adding a new index, you must manually delete the index.  Updates are not supported. The following are exceptions:  +  If you update either the contributor insights specification or the provisioned throughput values of global secondary indexes, you can update the table without interruption.  +  You can delete or add one global secondary index without interruption. If you do both in the same update (for example, by changing the index's logical ID), the update fails.",
  ).nullish(),
  "importSourceSpecification": ImportSourceSpecification.describe(
    "Specifies the properties of data being imported from the S3 bucket source to the table.  If you specify the ``ImportSourceSpecification`` property, and also specify either the ``StreamSpecification``, the ``TableClass`` property, or the ``DeletionProtectionEnabled`` property, the IAM entity creating/updating stack must have ``UpdateTable`` permission. Specifies the properties of data being imported from the S3 bucket source to the table.",
  ).nullish(),
  "keySchema": z.array(KeySchema).describe(
    "Specifies the attributes that make up the primary key for the table. The attributes in the ``KeySchema`` property must also be defined in the ``AttributeDefinitions`` property.",
  ).nullish(),
  "kinesisStreamSpecification": KinesisStreamSpecification.describe(
    "The Kinesis Data Streams configuration for the specified table. The Kinesis Data Streams configuration for the specified table.",
  ).nullish(),
  "localSecondaryIndexes": z.array(LocalSecondaryIndex).describe(
    "Local secondary indexes to be created on the table. You can create up to 5 local secondary indexes. Each index is scoped to a given hash key value. The size of each hash key can be up to 10 gigabytes.",
  ).nullish(),
  "pointInTimeRecoverySpecification": PointInTimeRecoverySpecification.describe(
    "The settings used to enable point in time recovery. The settings used to enable point in time recovery.",
  ).nullish(),
  "provisionedThroughput": ProvisionedThroughput.describe(
    "Throughput for the specified table, which consists of values for ``ReadCapacityUnits`` and ``WriteCapacityUnits``. For more information about the contents of a provisioned throughput structure, see [Amazon DynamoDB Table ProvisionedThroughput](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_ProvisionedThroughput.html).  If you set ``BillingMode`` as ``PROVISIONED``, you must specify this property. If you set ``BillingMode`` as ``PAY_PER_REQUEST``, you cannot specify this property. Throughput for the specified table, which consists of values for ``ReadCapacityUnits`` and ``WriteCapacityUnits``. For more information about the contents of a provisioned throughput structure, see [Table ProvisionedThroughput](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_ProvisionedThroughput.html).",
  ).nullish(),
  "resourcePolicy": ResourcePolicy.describe(
    "A resource-based policy document that contains permissions to add to the specified table. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html). When you attach a resource-based policy while creating a table, the policy creation is *strongly consistent*. For information about the considerations that you should keep in mind while attaching a resource-based policy, see [Resource-based policy considerations](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-considerations.html). Creates or updates a resource-based policy document that contains the permissions for DDB resources, such as a table, its indexes, and stream. Resource-based policies let you define access permissions by specifying who has access to each resource, and the actions they are allowed to perform on each resource. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html). While defining resource-based policies in your CFNshort templates, the following considerations apply:  +  The maximum size supported for a resource-based policy document in JSON format is 20 KB. DDB counts whitespaces when calculating the size of a policy against this limit.   +  Resource-based policies don't support [drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html#). If you update a policy outside of the CFNshort stack template, you'll need to update the CFNshort stack with the changes.  +  Resource-based policies don't support out-of-band changes. If you add, update, or delete a policy outside of the CFNshort template, the change won't be overwritten if there are no changes to the policy within the template. For example, say that your template contains a resource-based policy, which you later update outside of the template. If you don't make any changes to the policy in the template, the updated policy in DDB won’t be synced with the policy in the template. Conversely, say that your template doesn’t contain a resource-based policy, but you add a policy outside of the template. This policy won’t be removed from DDB as long as you don’t add it to the template. When you add a policy to the template and update the stack, the existing policy in DDB will be updated to match the one defined in the template.   For a full list of all considerations, see [Resource-based policy considerations](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-considerations.html).",
  ).nullish(),
  "sseSpecification": SSESpecification.describe(
    "Specifies the settings to enable server-side encryption. Represents the settings used to enable server-side encryption.",
  ).nullish(),
  "streamArn": z.string().describe("Property streamArn").nullish(),
  "streamSpecification": StreamSpecification.describe(
    "The settings for the DDB table stream, which capture changes to items stored in the table. Represents the DynamoDB Streams configuration for a table in DynamoDB.",
  ).nullish(),
  "tableClass": z.string().describe(
    "The table class of the new table. Valid values are ``STANDARD`` and ``STANDARD_INFREQUENT_ACCESS``.",
  ).nullish(),
  "tableName": z.string().describe(
    "A name for the table. If you don't specify a name, CFNlong generates a unique physical ID and uses that ID for the table name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
  ).nullish(),
  "tags": z.array(Tag).describe(
    "An array of key-value pairs to apply to this resource. For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  ).nullish(),
  "timeToLiveSpecification": TimeToLiveSpecification.describe(
    "Specifies the Time to Live (TTL) settings for the table.  For detailed information about the limits in DynamoDB, see [Limits in Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Limits.html) in the Amazon DynamoDB Developer Guide. Represents the settings used to enable or disable Time to Live (TTL) for the specified table.",
  ).nullish(),
});

const DynamoDBTableProperties = z.looseObject({
  "awsProperties": AwsDynamoDBTableProperties.describe("AWS Properties")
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

const DynamoDBTable = z.looseObject({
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
  "properties": DynamoDBTableProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DynamoDBTablePropertiesCreate.nullish(),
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
    "Name of the dynamo-db-table (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": DynamoDBTablePropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/dynamoDBTables. Registered at `@swamp/azure/awsconnector/dynamo-db-table`. */
export const model = {
  type: "@swamp/azure/awsconnector/dynamo-db-table",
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
        "Microsoft.AwsConnector/dynamoDBTables as last read from Azure",
      schema: DynamoDBTable,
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
      description: "A dynamo-db-table found by list, named from its ARM ID",
      schema: DynamoDBTable,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the dynamo-db-table, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DynamoDBTable",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the dynamo-db-table is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a DynamoDBTable",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a DynamoDBTable",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List dynamo-db-table resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
