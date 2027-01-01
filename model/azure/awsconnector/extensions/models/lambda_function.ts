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

// Auto-generated extension model for @swamp/azure/awsconnector/lambda-function
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/lambdaFunctions.
 *
 * Get a LambdaFunction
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lambdaFunctions/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lambdaFunctions/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lambdaFunctions/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lambdaFunctions/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lambdaFunctions",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/lambdaFunctions",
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
    "resourceType": "lambdaFunctions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/lambdaFunctions/{name}",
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

const CodeInput = z.object({
  "imageUri": z.string().describe(
    "URI of a [container image](https://docs.aws.amazon.com/lambda/latest/dg/lambda-images.html) in the Amazon ECR registry.",
  ).nullish(),
  "s3Bucket": z.string().describe(
    "An Amazon S3 bucket in the same AWS-Region as your function. The bucket can be in a different AWS-account.",
  ).nullish(),
  "s3Key": z.string().describe("The Amazon S3 key of the deployment package.")
    .nullish(),
  "s3ObjectVersion": z.string().describe(
    "For versioned objects, the version of the deployment package object to use.",
  ).nullish(),
  "zipFile": z.string().describe(
    "(Node.js and Python) The source code of your Lambda function. If you include your function source inline with this parameter, CFN places it in a file named ``index`` and zips it to create a [deployment package](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-package.html). This zip file cannot exceed 4MB. For the ``Handler`` property, the first part of the handler identifier must be ``index``. For example, ``index.handler``.  For JSON, you must escape quotes and special characters such as newline (``\\n``) with a backslash. If you specify a function that interacts with an AWS CloudFormation custom resource, you don't have to write your own functions to send responses to the custom resource that invoked the function. AWS CloudFormation provides a response module ([cfn-response](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-lambda-function-code-cfnresponsemodule.html)) that simplifies sending responses. See [Using Lambda with CloudFormation](https://docs.aws.amazon.com/lambda/latest/dg/services-cloudformation.html) for details.",
  ).nullish(),
});

const DeadLetterConfigInput = z.object({
  "targetArn": z.string().describe(
    "The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.",
  ).nullish(),
});

const EnvironmentInput = z.object({
  "variables": z.record(z.string(), z.string().nullable()).describe(
    "Environment variable key-value pairs. For more information, see [Using Lambda environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html).",
  ).nullish(),
});

const EphemeralStorageInput = z.object({
  "size": z.number().int().describe(
    "The size of the function's ``/tmp`` directory.",
  ).nullish(),
});

const FileSystemConfigInput = z.object({
  "arn": z.string().describe(
    "The Amazon Resource Name (ARN) of the Amazon EFS access point that provides access to the file system.",
  ).nullish(),
  "localMountPath": z.string().describe(
    "The path where the function can access the file system, starting with ``/mnt/``.",
  ).nullish(),
});

const ImageConfigInput = z.object({
  "command": z.array(z.string()).describe(
    "Specifies parameters that you want to pass in with ENTRYPOINT. You can specify a maximum of 1,500 parameters in the list.",
  ).nullish(),
  "entryPoint": z.array(z.string()).describe(
    "Specifies the entry point to their application, which is typically the location of the runtime executable. You can specify a maximum of 1,500 string entries in the list.",
  ).nullish(),
  "workingDirectory": z.string().describe(
    "Specifies the working directory. The length of the directory string cannot exceed 1,000 characters.",
  ).nullish(),
});

const LoggingConfigInput = z.object({
  "applicationLogLevel": z.string().describe(
    "Set this property to filter the application logs for your function that Lambda sends to CloudWatch. Lambda only sends application logs at the selected level of detail and lower, where ``TRACE`` is the highest level and ``FATAL`` is the lowest. Known values: DEBUG, ERROR, FATAL, INFO, TRACE, WARN.",
  ).nullish(),
  "logFormat": z.string().describe(
    "The format in which Lambda sends your function's application and system logs to CloudWatch. Select between plain text and structured JSON. Known values: JSON, Text.",
  ).nullish(),
  "logGroup": z.string().describe(
    "The name of the Amazon CloudWatch log group the function sends logs to. By default, Lambda functions send logs to a default log group named ``/aws/lambda/<function name>``. To use a different log group, enter an existing log group or enter a new log group name.",
  ).nullish(),
  "systemLogLevel": z.string().describe(
    "Set this property to filter the system logs for your function that Lambda sends to CloudWatch. Lambda only sends system logs at the selected level of detail and lower, where ``DEBUG`` is the highest level and ``WARN`` is the lowest. Known values: DEBUG, INFO, WARN.",
  ).nullish(),
});

const RuntimeManagementConfigInput = z.object({
  "runtimeVersionArn": z.string().describe(
    "The ARN of the runtime version you want the function to use.  This is only required if you're using the *Manual* runtime update mode.",
  ).nullish(),
  "updateRuntimeOn": z.string().describe(
    "Specify the runtime update mode.  +   *Auto (default)* - Automatically update to the most recent and secure runtime version using a [Two-phase runtime version rollout](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-two-phase). This is the best choice for most customers to ensure they always benefit from runtime updates.  +   *FunctionUpdate* - LAM updates the runtime of you function to the most recent and secure runtime version when you update your function. This approach synchronizes runtime updates with function deployments, giving you control over when runtime updates are applied and allowing you to detect and mitigate rare runtime update incompatibilities early. When using this setting, you need to regularly update your functions to keep their runtime up-to-date.  +   *Manual* - You specify a runtime version in your function configuration. The function will use this runtime version indefinitely. In the rare case where a new runtime version is incompatible with an existing function, this allows you to roll back your function to an earlier runtime version. For more information, see [Roll back a runtime version](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-rollback).    *Valid Values*: ``Auto`` | ``FunctionUpdate`` | ``Manual`` Known values: Auto, FunctionUpdate, Manual.",
  ).nullish(),
});

const SnapStartInput = z.object({
  "applyOn": z.string().describe(
    "Set ``ApplyOn`` to ``PublishedVersions`` to create a snapshot of the initialized execution environment when you publish a function version. Known values: None, PublishedVersions.",
  ).nullish(),
});

const SnapStartResponseInput = z.object({
  "applyOn": z.string().describe(
    "When set to ``PublishedVersions``, Lambda creates a snapshot of the execution environment when you publish a function version. Known values: None, PublishedVersions.",
  ).nullish(),
  "optimizationStatus": z.string().describe(
    "When you provide a [qualified Amazon Resource Name (ARN)](https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using), this response element indicates whether SnapStart is activated for the specified function version. Known values: Off, On.",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const TracingConfigInput = z.object({
  "mode": z.string().describe(
    "The tracing mode. Known values: Active, PassThrough.",
  ).nullish(),
});

const VpcConfigInput = z.object({
  "ipv6AllowedForDualStack": z.boolean().describe(
    "Allows outbound IPv6 traffic on VPC functions that are connected to dual-stack subnets.",
  ).nullish(),
  "securityGroupIds": z.array(z.string()).describe(
    "A list of VPC security group IDs.",
  ).nullish(),
  "subnetIds": z.array(z.string()).describe("A list of VPC subnet IDs.")
    .nullish(),
});

const AwsLambdaFunctionPropertiesInput = z.object({
  "architectures": z.array(z.string()).describe(
    "The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is ``x86_64``.",
  ).nullish(),
  "arn": z.string().describe("Property arn").nullish(),
  "code": CodeInput.describe(
    "The code for the function. The [deployment package](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-package.html) for a Lambda function. To deploy a function defined as a container image, you specify the location of a container image in the Amazon ECR registry. For a .zip file deployment package, you can specify the location of an object in Amazon S3. For Node.js and Python functions, you can specify the function code inline in the template. Changes to a deployment package in Amazon S3 or a container image in ECR are not detected automatically during stack updates. To update the function code, change the object key or version in the template.",
  ).nullish(),
  "codeSigningConfigArn": z.string().describe(
    "To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.",
  ).nullish(),
  "deadLetterConfig": DeadLetterConfigInput.describe(
    "A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see [Dead-letter queues](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq). The [dead-letter queue](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq) for failed asynchronous invocations.",
  ).nullish(),
  "description": z.string().describe("A description of the function.")
    .nullish(),
  "environment": EnvironmentInput.describe(
    "Environment variables that are accessible from function code during execution. A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
  ).nullish(),
  "ephemeralStorage": EphemeralStorageInput.describe(
    "The size of the function's ``/tmp`` directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB. The size of the function's ``/tmp`` directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
  ).nullish(),
  "fileSystemConfigs": z.array(FileSystemConfigInput).describe(
    "Connection settings for an Amazon EFS file system. To connect a function to a file system, a mount target must be available in every Availability Zone that your function connects to. If your template contains an [AWS::EFS::MountTarget](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-efs-mounttarget.html) resource, you must also specify a ``DependsOn`` attribute to ensure that the mount target is created or updated before the function. For more information about using the ``DependsOn`` attribute, see [DependsOn Attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-dependson.html).",
  ).nullish(),
  "functionName": z.string().describe(
    "The name of the Lambda function, up to 64 characters in length. If you don't specify a name, CFN generates one. If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
  ).nullish(),
  "handler": z.string().describe(
    "The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see [Lambda programming model](https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html).",
  ).nullish(),
  "imageConfig": ImageConfigInput.describe(
    "Configuration values that override the container image Dockerfile settings. For more information, see [Container image settings](https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms). Configuration values that override the container image Dockerfile settings. For more information, see [Container image settings](https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms).",
  ).nullish(),
  "kmsKeyArn": z.string().describe(
    "The ARN of the KMSlong (KMS) customer managed key that's used to encrypt your function's [environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption). When [Lambda SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html) is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
  ).nullish(),
  "layers": z.array(z.string()).describe(
    "A list of [function layers](https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html) to add to the function's execution environment. Specify each layer by its ARN, including the version.",
  ).nullish(),
  "loggingConfig": LoggingConfigInput.describe(
    "The function's Amazon CloudWatch Logs configuration settings. The function's Amazon CloudWatch Logs configuration settings.",
  ).nullish(),
  "memorySize": z.number().int().describe(
    "The amount of [memory available to the function](https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console) at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB. Note that new AWS accounts have reduced concurrency and memory quotas. AWS raises these quotas automatically based on your usage. You can also request a quota increase.",
  ).nullish(),
  "packageType": z.string().describe(
    "The type of deployment package. Set to ``Image`` for container image and set ``Zip`` for .zip file archive. Known values: Image, Zip.",
  ).nullish(),
  "reservedConcurrentExecutions": z.number().int().describe(
    "The number of simultaneous executions to reserve for the function.",
  ).nullish(),
  "role": z.string().describe(
    "The Amazon Resource Name (ARN) of the function's execution role.",
  ).nullish(),
  "runtime": z.string().describe(
    "The identifier of the function's [runtime](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html). Runtime is required if the deployment package is a .zip file archive. The following list includes deprecated runtimes. For more information, see [Runtime deprecation policy](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy).",
  ).nullish(),
  "runtimeManagementConfig": RuntimeManagementConfigInput.describe(
    "Sets the runtime management configuration for a function's version. For more information, see [Runtime updates](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html). Sets the runtime management configuration for a function's version. For more information, see [Runtime updates](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html).",
  ).nullish(),
  "snapStart": SnapStartInput.describe(
    "The function's [SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html) setting. The function's [SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html) setting.",
  ).nullish(),
  "snapStartResponse": SnapStartResponseInput.describe(
    "The function's [SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html) setting.",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "A list of [tags](https://docs.aws.amazon.com/lambda/latest/dg/tagging.html) to apply to the function.",
  ).nullish(),
  "timeout": z.number().int().describe(
    "The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see [Lambda execution environment](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html).",
  ).nullish(),
  "tracingConfig": TracingConfigInput.describe(
    "Set ``Mode`` to ``Active`` to sample and trace a subset of incoming requests with [X-Ray](https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html). The function's [](https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html) tracing configuration. To sample and record incoming requests, set ``Mode`` to ``Active``.",
  ).nullish(),
  "vpcConfig": VpcConfigInput.describe(
    "For network connectivity to AWS resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see [Configuring a Lambda function to access resources in a VPC](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html). The VPC security groups and subnets that are attached to a Lambda function. When you connect a function to a VPC, Lambda creates an elastic network interface for each combination of security group and subnet in the function's VPC configuration. The function can only access resources and the internet through that VPC. For more information, see [VPC Settings](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html).  When you delete a function, CFN monitors the state of its network interfaces and waits for Lambda to delete them before proceeding. If the VPC is defined in the same stack, the network interfaces need to be deleted by Lambda before CFN can delete the VPC's resources. To monitor network interfaces, CFN needs the ``ec2:DescribeNetworkInterfaces`` permission. It obtains this from the user or role that modifies the stack. If you don't provide this permission, CFN does not wait for network interfaces to be deleted.",
  ).nullish(),
});

const LambdaFunctionPropertiesInput = z.object({
  "awsProperties": AwsLambdaFunctionPropertiesInput.describe("AWS Properties")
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

const CodeCreate: z.ZodType = z.object({
  "imageUri": z.string().nullish(),
  "s3Bucket": z.string().nullish(),
  "s3Key": z.string().nullish(),
  "s3ObjectVersion": z.string().nullish(),
  "zipFile": z.string().nullish(),
});

const DeadLetterConfigCreate: z.ZodType = z.object({
  "targetArn": z.string().nullish(),
});

const EnvironmentCreate: z.ZodType = z.object({
  "variables": z.record(z.string(), z.string().nullable()).nullish(),
});

const EphemeralStorageCreate: z.ZodType = z.object({
  "size": z.number().int().nullish(),
});

const FileSystemConfigCreate: z.ZodType = z.object({
  "arn": z.string().nullish(),
  "localMountPath": z.string().nullish(),
});

const ImageConfigCreate: z.ZodType = z.object({
  "command": z.array(z.string()).nullish(),
  "entryPoint": z.array(z.string()).nullish(),
  "workingDirectory": z.string().nullish(),
});

const LoggingConfigCreate: z.ZodType = z.object({
  "applicationLogLevel": z.string().nullish(),
  "logFormat": z.string().nullish(),
  "logGroup": z.string().nullish(),
  "systemLogLevel": z.string().nullish(),
});

const RuntimeManagementConfigCreate: z.ZodType = z.object({
  "runtimeVersionArn": z.string().nullish(),
  "updateRuntimeOn": z.string().nullish(),
});

const SnapStartCreate: z.ZodType = z.object({
  "applyOn": z.string().nullish(),
});

const SnapStartResponseCreate: z.ZodType = z.object({
  "applyOn": z.string().nullish(),
  "optimizationStatus": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const TracingConfigCreate: z.ZodType = z.object({
  "mode": z.string().nullish(),
});

const VpcConfigCreate: z.ZodType = z.object({
  "ipv6AllowedForDualStack": z.boolean().nullish(),
  "securityGroupIds": z.array(z.string()).nullish(),
  "subnetIds": z.array(z.string()).nullish(),
});

const AwsLambdaFunctionPropertiesCreate: z.ZodType = z.object({
  "architectures": z.array(z.string()).nullish(),
  "arn": z.string().nullish(),
  "code": CodeCreate.nullish(),
  "codeSigningConfigArn": z.string().nullish(),
  "deadLetterConfig": DeadLetterConfigCreate.nullish(),
  "description": z.string().nullish(),
  "environment": EnvironmentCreate.nullish(),
  "ephemeralStorage": EphemeralStorageCreate.nullish(),
  "fileSystemConfigs": z.array(FileSystemConfigCreate).nullish(),
  "functionName": z.string().nullish(),
  "handler": z.string().nullish(),
  "imageConfig": ImageConfigCreate.nullish(),
  "kmsKeyArn": z.string().nullish(),
  "layers": z.array(z.string()).nullish(),
  "loggingConfig": LoggingConfigCreate.nullish(),
  "memorySize": z.number().int().nullish(),
  "packageType": z.string().nullish(),
  "reservedConcurrentExecutions": z.number().int().nullish(),
  "role": z.string().nullish(),
  "runtime": z.string().nullish(),
  "runtimeManagementConfig": RuntimeManagementConfigCreate.nullish(),
  "snapStart": SnapStartCreate.nullish(),
  "snapStartResponse": SnapStartResponseCreate.nullish(),
  "tags": z.array(TagCreate).nullish(),
  "timeout": z.number().int().nullish(),
  "tracingConfig": TracingConfigCreate.nullish(),
  "vpcConfig": VpcConfigCreate.nullish(),
});

const LambdaFunctionPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsLambdaFunctionPropertiesCreate.nullish(),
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

const Code = z.looseObject({
  "imageUri": z.string().describe(
    "URI of a [container image](https://docs.aws.amazon.com/lambda/latest/dg/lambda-images.html) in the Amazon ECR registry.",
  ).nullish(),
  "s3Bucket": z.string().describe(
    "An Amazon S3 bucket in the same AWS-Region as your function. The bucket can be in a different AWS-account.",
  ).nullish(),
  "s3Key": z.string().describe("The Amazon S3 key of the deployment package.")
    .nullish(),
  "s3ObjectVersion": z.string().describe(
    "For versioned objects, the version of the deployment package object to use.",
  ).nullish(),
  "zipFile": z.string().describe(
    "(Node.js and Python) The source code of your Lambda function. If you include your function source inline with this parameter, CFN places it in a file named ``index`` and zips it to create a [deployment package](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-package.html). This zip file cannot exceed 4MB. For the ``Handler`` property, the first part of the handler identifier must be ``index``. For example, ``index.handler``.  For JSON, you must escape quotes and special characters such as newline (``\\n``) with a backslash. If you specify a function that interacts with an AWS CloudFormation custom resource, you don't have to write your own functions to send responses to the custom resource that invoked the function. AWS CloudFormation provides a response module ([cfn-response](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cfn-lambda-function-code-cfnresponsemodule.html)) that simplifies sending responses. See [Using Lambda with CloudFormation](https://docs.aws.amazon.com/lambda/latest/dg/services-cloudformation.html) for details.",
  ).nullish(),
});

const DeadLetterConfig = z.looseObject({
  "targetArn": z.string().describe(
    "The Amazon Resource Name (ARN) of an Amazon SQS queue or Amazon SNS topic.",
  ).nullish(),
});

const Environment = z.looseObject({
  "variables": z.record(z.string(), z.string().nullable()).describe(
    "Environment variable key-value pairs. For more information, see [Using Lambda environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html).",
  ).nullish(),
});

const EphemeralStorage = z.looseObject({
  "size": z.number().int().describe(
    "The size of the function's ``/tmp`` directory.",
  ).nullish(),
});

const FileSystemConfig = z.looseObject({
  "arn": z.string().describe(
    "The Amazon Resource Name (ARN) of the Amazon EFS access point that provides access to the file system.",
  ).nullish(),
  "localMountPath": z.string().describe(
    "The path where the function can access the file system, starting with ``/mnt/``.",
  ).nullish(),
});

const ImageConfig = z.looseObject({
  "command": z.array(z.string()).describe(
    "Specifies parameters that you want to pass in with ENTRYPOINT. You can specify a maximum of 1,500 parameters in the list.",
  ).nullish(),
  "entryPoint": z.array(z.string()).describe(
    "Specifies the entry point to their application, which is typically the location of the runtime executable. You can specify a maximum of 1,500 string entries in the list.",
  ).nullish(),
  "workingDirectory": z.string().describe(
    "Specifies the working directory. The length of the directory string cannot exceed 1,000 characters.",
  ).nullish(),
});

const LoggingConfig = z.looseObject({
  "applicationLogLevel": z.string().describe(
    "Set this property to filter the application logs for your function that Lambda sends to CloudWatch. Lambda only sends application logs at the selected level of detail and lower, where ``TRACE`` is the highest level and ``FATAL`` is the lowest.",
  ).nullish(),
  "logFormat": z.string().describe(
    "The format in which Lambda sends your function's application and system logs to CloudWatch. Select between plain text and structured JSON.",
  ).nullish(),
  "logGroup": z.string().describe(
    "The name of the Amazon CloudWatch log group the function sends logs to. By default, Lambda functions send logs to a default log group named ``/aws/lambda/<function name>``. To use a different log group, enter an existing log group or enter a new log group name.",
  ).nullish(),
  "systemLogLevel": z.string().describe(
    "Set this property to filter the system logs for your function that Lambda sends to CloudWatch. Lambda only sends system logs at the selected level of detail and lower, where ``DEBUG`` is the highest level and ``WARN`` is the lowest.",
  ).nullish(),
});

const RuntimeManagementConfig = z.looseObject({
  "runtimeVersionArn": z.string().describe(
    "The ARN of the runtime version you want the function to use.  This is only required if you're using the *Manual* runtime update mode.",
  ).nullish(),
  "updateRuntimeOn": z.string().describe(
    "Specify the runtime update mode.  +   *Auto (default)* - Automatically update to the most recent and secure runtime version using a [Two-phase runtime version rollout](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-two-phase). This is the best choice for most customers to ensure they always benefit from runtime updates.  +   *FunctionUpdate* - LAM updates the runtime of you function to the most recent and secure runtime version when you update your function. This approach synchronizes runtime updates with function deployments, giving you control over when runtime updates are applied and allowing you to detect and mitigate rare runtime update incompatibilities early. When using this setting, you need to regularly update your functions to keep their runtime up-to-date.  +   *Manual* - You specify a runtime version in your function configuration. The function will use this runtime version indefinitely. In the rare case where a new runtime version is incompatible with an existing function, this allows you to roll back your function to an earlier runtime version. For more information, see [Roll back a runtime version](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html#runtime-management-rollback).    *Valid Values*: ``Auto`` | ``FunctionUpdate`` | ``Manual``",
  ).nullish(),
});

const SnapStart = z.looseObject({
  "applyOn": z.string().describe(
    "Set ``ApplyOn`` to ``PublishedVersions`` to create a snapshot of the initialized execution environment when you publish a function version.",
  ).nullish(),
});

const SnapStartResponse = z.looseObject({
  "applyOn": z.string().describe(
    "When set to ``PublishedVersions``, Lambda creates a snapshot of the execution environment when you publish a function version.",
  ).nullish(),
  "optimizationStatus": z.string().describe(
    "When you provide a [qualified Amazon Resource Name (ARN)](https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using), this response element indicates whether SnapStart is activated for the specified function version.",
  ).nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const TracingConfig = z.looseObject({
  "mode": z.string().describe("The tracing mode.").nullish(),
});

const VpcConfig = z.looseObject({
  "ipv6AllowedForDualStack": z.boolean().describe(
    "Allows outbound IPv6 traffic on VPC functions that are connected to dual-stack subnets.",
  ).nullish(),
  "securityGroupIds": z.array(z.string()).describe(
    "A list of VPC security group IDs.",
  ).nullish(),
  "subnetIds": z.array(z.string()).describe("A list of VPC subnet IDs.")
    .nullish(),
});

const AwsLambdaFunctionProperties = z.looseObject({
  "architectures": z.array(z.string()).describe(
    "The instruction set architecture that the function supports. Enter a string array with one of the valid values (arm64 or x86_64). The default value is ``x86_64``.",
  ).nullish(),
  "arn": z.string().describe("Property arn").nullish(),
  "code": Code.describe(
    "The code for the function. The [deployment package](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-package.html) for a Lambda function. To deploy a function defined as a container image, you specify the location of a container image in the Amazon ECR registry. For a .zip file deployment package, you can specify the location of an object in Amazon S3. For Node.js and Python functions, you can specify the function code inline in the template. Changes to a deployment package in Amazon S3 or a container image in ECR are not detected automatically during stack updates. To update the function code, change the object key or version in the template.",
  ).nullish(),
  "codeSigningConfigArn": z.string().describe(
    "To enable code signing for this function, specify the ARN of a code-signing configuration. A code-signing configuration includes a set of signing profiles, which define the trusted publishers for this function.",
  ).nullish(),
  "deadLetterConfig": DeadLetterConfig.describe(
    "A dead-letter queue configuration that specifies the queue or topic where Lambda sends asynchronous events when they fail processing. For more information, see [Dead-letter queues](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#invocation-dlq). The [dead-letter queue](https://docs.aws.amazon.com/lambda/latest/dg/invocation-async.html#dlq) for failed asynchronous invocations.",
  ).nullish(),
  "description": z.string().describe("A description of the function.")
    .nullish(),
  "environment": Environment.describe(
    "Environment variables that are accessible from function code during execution. A function's environment variable settings. You can use environment variables to adjust your function's behavior without updating code. An environment variable is a pair of strings that are stored in a function's version-specific configuration.",
  ).nullish(),
  "ephemeralStorage": EphemeralStorage.describe(
    "The size of the function's ``/tmp`` directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB. The size of the function's ``/tmp`` directory in MB. The default value is 512, but it can be any whole number between 512 and 10,240 MB.",
  ).nullish(),
  "fileSystemConfigs": z.array(FileSystemConfig).describe(
    "Connection settings for an Amazon EFS file system. To connect a function to a file system, a mount target must be available in every Availability Zone that your function connects to. If your template contains an [AWS::EFS::MountTarget](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-efs-mounttarget.html) resource, you must also specify a ``DependsOn`` attribute to ensure that the mount target is created or updated before the function. For more information about using the ``DependsOn`` attribute, see [DependsOn Attribute](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-attribute-dependson.html).",
  ).nullish(),
  "functionName": z.string().describe(
    "The name of the Lambda function, up to 64 characters in length. If you don't specify a name, CFN generates one. If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
  ).nullish(),
  "handler": z.string().describe(
    "The name of the method within your code that Lambda calls to run your function. Handler is required if the deployment package is a .zip file archive. The format includes the file name. It can also include namespaces and other qualifiers, depending on the runtime. For more information, see [Lambda programming model](https://docs.aws.amazon.com/lambda/latest/dg/foundation-progmodel.html).",
  ).nullish(),
  "imageConfig": ImageConfig.describe(
    "Configuration values that override the container image Dockerfile settings. For more information, see [Container image settings](https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms). Configuration values that override the container image Dockerfile settings. For more information, see [Container image settings](https://docs.aws.amazon.com/lambda/latest/dg/images-create.html#images-parms).",
  ).nullish(),
  "kmsKeyArn": z.string().describe(
    "The ARN of the KMSlong (KMS) customer managed key that's used to encrypt your function's [environment variables](https://docs.aws.amazon.com/lambda/latest/dg/configuration-envvars.html#configuration-envvars-encryption). When [Lambda SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart-security.html) is activated, Lambda also uses this key is to encrypt your function's snapshot. If you deploy your function using a container image, Lambda also uses this key to encrypt your function when it's deployed. Note that this is not the same key that's used to protect your container image in the Amazon Elastic Container Registry (Amazon ECR). If you don't provide a customer managed key, Lambda uses a default service key.",
  ).nullish(),
  "layers": z.array(z.string()).describe(
    "A list of [function layers](https://docs.aws.amazon.com/lambda/latest/dg/configuration-layers.html) to add to the function's execution environment. Specify each layer by its ARN, including the version.",
  ).nullish(),
  "loggingConfig": LoggingConfig.describe(
    "The function's Amazon CloudWatch Logs configuration settings. The function's Amazon CloudWatch Logs configuration settings.",
  ).nullish(),
  "memorySize": z.number().int().describe(
    "The amount of [memory available to the function](https://docs.aws.amazon.com/lambda/latest/dg/configuration-function-common.html#configuration-memory-console) at runtime. Increasing the function memory also increases its CPU allocation. The default value is 128 MB. The value can be any multiple of 1 MB. Note that new AWS accounts have reduced concurrency and memory quotas. AWS raises these quotas automatically based on your usage. You can also request a quota increase.",
  ).nullish(),
  "packageType": z.string().describe(
    "The type of deployment package. Set to ``Image`` for container image and set ``Zip`` for .zip file archive.",
  ).nullish(),
  "reservedConcurrentExecutions": z.number().int().describe(
    "The number of simultaneous executions to reserve for the function.",
  ).nullish(),
  "role": z.string().describe(
    "The Amazon Resource Name (ARN) of the function's execution role.",
  ).nullish(),
  "runtime": z.string().describe(
    "The identifier of the function's [runtime](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html). Runtime is required if the deployment package is a .zip file archive. The following list includes deprecated runtimes. For more information, see [Runtime deprecation policy](https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html#runtime-support-policy).",
  ).nullish(),
  "runtimeManagementConfig": RuntimeManagementConfig.describe(
    "Sets the runtime management configuration for a function's version. For more information, see [Runtime updates](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html). Sets the runtime management configuration for a function's version. For more information, see [Runtime updates](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-update.html).",
  ).nullish(),
  "snapStart": SnapStart.describe(
    "The function's [SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html) setting. The function's [SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html) setting.",
  ).nullish(),
  "snapStartResponse": SnapStartResponse.describe(
    "The function's [SnapStart](https://docs.aws.amazon.com/lambda/latest/dg/snapstart.html) setting.",
  ).nullish(),
  "tags": z.array(Tag).describe(
    "A list of [tags](https://docs.aws.amazon.com/lambda/latest/dg/tagging.html) to apply to the function.",
  ).nullish(),
  "timeout": z.number().int().describe(
    "The amount of time (in seconds) that Lambda allows a function to run before stopping it. The default is 3 seconds. The maximum allowed value is 900 seconds. For more information, see [Lambda execution environment](https://docs.aws.amazon.com/lambda/latest/dg/runtimes-context.html).",
  ).nullish(),
  "tracingConfig": TracingConfig.describe(
    "Set ``Mode`` to ``Active`` to sample and trace a subset of incoming requests with [X-Ray](https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html). The function's [](https://docs.aws.amazon.com/lambda/latest/dg/services-xray.html) tracing configuration. To sample and record incoming requests, set ``Mode`` to ``Active``.",
  ).nullish(),
  "vpcConfig": VpcConfig.describe(
    "For network connectivity to AWS resources in a VPC, specify a list of security groups and subnets in the VPC. When you connect a function to a VPC, it can access resources and the internet only through that VPC. For more information, see [Configuring a Lambda function to access resources in a VPC](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html). The VPC security groups and subnets that are attached to a Lambda function. When you connect a function to a VPC, Lambda creates an elastic network interface for each combination of security group and subnet in the function's VPC configuration. The function can only access resources and the internet through that VPC. For more information, see [VPC Settings](https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html).  When you delete a function, CFN monitors the state of its network interfaces and waits for Lambda to delete them before proceeding. If the VPC is defined in the same stack, the network interfaces need to be deleted by Lambda before CFN can delete the VPC's resources. To monitor network interfaces, CFN needs the ``ec2:DescribeNetworkInterfaces`` permission. It obtains this from the user or role that modifies the stack. If you don't provide this permission, CFN does not wait for network interfaces to be deleted.",
  ).nullish(),
});

const LambdaFunctionProperties = z.looseObject({
  "awsProperties": AwsLambdaFunctionProperties.describe("AWS Properties")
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

const LambdaFunction = z.looseObject({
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
  "properties": LambdaFunctionProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": LambdaFunctionPropertiesCreate.nullish(),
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
    "Name of the lambda-function (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": LambdaFunctionPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/lambdaFunctions. Registered at `@swamp/azure/awsconnector/lambda-function`. */
export const model = {
  type: "@swamp/azure/awsconnector/lambda-function",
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
        "Microsoft.AwsConnector/lambdaFunctions as last read from Azure",
      schema: LambdaFunction,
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
      description: "A lambda-function found by list, named from its ARM ID",
      schema: LambdaFunction,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the lambda-function, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a LambdaFunction",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the lambda-function is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a LambdaFunction",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a LambdaFunction",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List lambda-function resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
