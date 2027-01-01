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

// Auto-generated extension model for @swamp/azure/awsconnector/cloud-formation-stack-set
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/cloudFormationStackSets.
 *
 * Get a CloudFormationStackSet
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStackSets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStackSets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStackSets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStackSets/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStackSets",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/cloudFormationStackSets",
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
    "resourceType": "cloudFormationStackSets",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStackSets/{name}",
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

const AutoDeploymentInput = z.object({
  "enabled": z.boolean().describe(
    "If set to true, StackSets automatically deploys additional stack instances to AWS Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.",
  ).nullish(),
  "retainStacksOnAccountRemoval": z.boolean().describe(
    "If set to true, stack resources are retained when an account is removed from a target organization or OU. If set to false, stack resources are deleted. Specify only if Enabled is set to True.",
  ).nullish(),
});

const ActiveModelInput = z.object({
  "active": z.boolean().describe(
    "When true, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.",
  ).nullish(),
});

const OperationPreferencesInput = z.object({
  "failureToleranceCount": z.number().int().describe(
    "Property failureToleranceCount",
  ).nullish(),
  "failureTolerancePercentage": z.number().int().describe(
    "Property failureTolerancePercentage",
  ).nullish(),
  "maxConcurrentCount": z.number().int().describe("Property maxConcurrentCount")
    .nullish(),
  "maxConcurrentPercentage": z.number().int().describe(
    "Property maxConcurrentPercentage",
  ).nullish(),
  "regionConcurrencyType": z.string().describe(
    "The concurrency type of deploying StackSets operations in regions, could be in parallel or one region at a time Known values: PARALLEL, SEQUENTIAL.",
  ).nullish(),
  "regionOrder": z.array(z.string()).describe("Property regionOrder").nullish(),
});

const ParameterInput = z.object({
  "parameterKey": z.string().describe(
    "The key associated with the parameter. If you don't specify a key and value for a particular parameter, AWS CloudFormation uses the default value that is specified in your template.",
  ).nullish(),
  "parameterValue": z.string().describe(
    "The input value associated with the parameter.",
  ).nullish(),
});

const DeploymentTargetsInput = z.object({
  "accountFilterType": z.string().describe(
    "The filter type you want to apply on organizational units and accounts. Known values: DIFFERENCE, INTERSECTION, NONE, UNION.",
  ).nullish(),
  "accounts": z.array(z.string()).describe(
    "AWS accounts that you want to create stack instances in the specified Region(s) for.",
  ).nullish(),
  "accountsUrl": z.string().describe(
    "Returns the value of the AccountsUrl property.",
  ).nullish(),
  "organizationalUnitIds": z.array(z.string()).describe(
    "The organization root ID or organizational unit (OU) IDs to which StackSets deploys.",
  ).nullish(),
});

const StackInstancesInput = z.object({
  "deploymentTargets": DeploymentTargetsInput.describe(
    "The AWS OrganizationalUnitIds or Accounts for which to create stack instances in the specified Regions.",
  ).nullish(),
  "parameterOverrides": z.array(ParameterInput).describe(
    "A list of stack set parameters whose values you want to override in the selected stack instances.",
  ).nullish(),
  "regions": z.array(z.string()).describe(
    "The names of one or more Regions where you want to create stack instances using the specified AWS account(s).",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe(
    "A string used to identify this tag. You can specify a maximum of 127 characters for a tag key.",
  ).nullish(),
  "value": z.string().describe(
    "A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.",
  ).nullish(),
});

const AwsCloudFormationStackSetPropertiesInput = z.object({
  "administrationRoleARN": z.string().describe(
    "The Amazon Resource Number (ARN) of the IAM role to use to create this stack set. Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account.",
  ).nullish(),
  "autoDeployment": AutoDeploymentInput.describe(
    "Describes whether StackSets automatically deploys to AWS Organizations accounts that are added to the target organization or organizational unit (OU). Specify only if PermissionModel is SERVICE_MANAGED.",
  ).nullish(),
  "callAs": z.string().describe(
    "Specifies the AWS account that you are acting from. By default, SELF is specified. For self-managed permissions, specify SELF; for service-managed permissions, if you are signed in to the organization's management account, specify SELF. If you are signed in to a delegated administrator account, specify DELEGATED_ADMIN. Known values: DELEGATED_ADMIN, SELF.",
  ).nullish(),
  "capabilities": z.array(z.string()).describe(
    "In some cases, you must explicitly acknowledge that your stack set template contains certain capabilities in order for AWS CloudFormation to create the stack set and related stack instances.",
  ).nullish(),
  "description": z.string().describe(
    "A description of the stack set. You can use the description to identify the stack set's purpose or other important information.",
  ).nullish(),
  "executionRoleName": z.string().describe(
    "The name of the IAM execution role to use to create the stack set. If you do not specify an execution role, AWS CloudFormation uses the AWSCloudFormationStackSetExecutionRole role for the stack set operation.",
  ).nullish(),
  "managedExecution": ActiveModelInput.describe(
    "Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.",
  ).nullish(),
  "operationPreferences": OperationPreferencesInput.describe(
    "The user-specified preferences for how AWS CloudFormation performs a stack set operation.",
  ).nullish(),
  "parameters": z.array(ParameterInput).describe(
    "The input parameters for the stack set template.",
  ).nullish(),
  "permissionModel": z.string().describe(
    "Describes how the IAM roles required for stack set operations are created. By default, SELF-MANAGED is specified. Known values: SELF_MANAGED, SERVICE_MANAGED.",
  ).nullish(),
  "stackInstancesGroup": z.array(StackInstancesInput).describe(
    "A group of stack instances with parameters in some specific accounts and regions.",
  ).nullish(),
  "stackSetId": z.string().describe(
    "The ID of the stack set that you're creating.",
  ).nullish(),
  "stackSetName": z.string().describe(
    "The name to associate with the stack set. The name must be unique in the Region where you create your stack set.",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "The key-value pairs to associate with this stack set and the stacks created from it. AWS CloudFormation also propagates these tags to supported resources that are created in the stacks. A maximum number of 50 tags can be specified.",
  ).nullish(),
  "templateBody": z.string().describe(
    "The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes.",
  ).nullish(),
  "templateURL": z.string().describe(
    "Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that is located in an Amazon S3 bucket.",
  ).nullish(),
});

const CloudFormationStackSetPropertiesInput = z.object({
  "awsProperties": AwsCloudFormationStackSetPropertiesInput.describe(
    "AWS Properties",
  ).nullish(),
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

const AutoDeploymentCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "retainStacksOnAccountRemoval": z.boolean().nullish(),
});

const ActiveModelCreate: z.ZodType = z.object({
  "active": z.boolean().nullish(),
});

const OperationPreferencesCreate: z.ZodType = z.object({
  "failureToleranceCount": z.number().int().nullish(),
  "failureTolerancePercentage": z.number().int().nullish(),
  "maxConcurrentCount": z.number().int().nullish(),
  "maxConcurrentPercentage": z.number().int().nullish(),
  "regionConcurrencyType": z.string().nullish(),
  "regionOrder": z.array(z.string()).nullish(),
});

const ParameterCreate: z.ZodType = z.object({
  "parameterKey": z.string().nullish(),
  "parameterValue": z.string().nullish(),
});

const DeploymentTargetsCreate: z.ZodType = z.object({
  "accountFilterType": z.string().nullish(),
  "accounts": z.array(z.string()).nullish(),
  "accountsUrl": z.string().nullish(),
  "organizationalUnitIds": z.array(z.string()).nullish(),
});

const StackInstancesCreate: z.ZodType = z.object({
  "deploymentTargets": DeploymentTargetsCreate.nullish(),
  "parameterOverrides": z.array(ParameterCreate).nullish(),
  "regions": z.array(z.string()).nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsCloudFormationStackSetPropertiesCreate: z.ZodType = z.object({
  "administrationRoleARN": z.string().nullish(),
  "autoDeployment": AutoDeploymentCreate.nullish(),
  "callAs": z.string().nullish(),
  "capabilities": z.array(z.string()).nullish(),
  "description": z.string().nullish(),
  "executionRoleName": z.string().nullish(),
  "managedExecution": ActiveModelCreate.nullish(),
  "operationPreferences": OperationPreferencesCreate.nullish(),
  "parameters": z.array(ParameterCreate).nullish(),
  "permissionModel": z.string().nullish(),
  "stackInstancesGroup": z.array(StackInstancesCreate).nullish(),
  "stackSetId": z.string().nullish(),
  "stackSetName": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "templateBody": z.string().nullish(),
  "templateURL": z.string().nullish(),
});

const CloudFormationStackSetPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsCloudFormationStackSetPropertiesCreate.nullish(),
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

const AutoDeployment = z.looseObject({
  "enabled": z.boolean().describe(
    "If set to true, StackSets automatically deploys additional stack instances to AWS Organizations accounts that are added to a target organization or organizational unit (OU) in the specified Regions. If an account is removed from a target organization or OU, StackSets deletes stack instances from the account in the specified Regions.",
  ).nullish(),
  "retainStacksOnAccountRemoval": z.boolean().describe(
    "If set to true, stack resources are retained when an account is removed from a target organization or OU. If set to false, stack resources are deleted. Specify only if Enabled is set to True.",
  ).nullish(),
});

const ActiveModel = z.looseObject({
  "active": z.boolean().describe(
    "When true, StackSets performs non-conflicting operations concurrently and queues conflicting operations. After conflicting operations finish, StackSets starts queued operations in request order.",
  ).nullish(),
});

const OperationPreferences = z.looseObject({
  "failureToleranceCount": z.number().int().describe(
    "Property failureToleranceCount",
  ).nullish(),
  "failureTolerancePercentage": z.number().int().describe(
    "Property failureTolerancePercentage",
  ).nullish(),
  "maxConcurrentCount": z.number().int().describe("Property maxConcurrentCount")
    .nullish(),
  "maxConcurrentPercentage": z.number().int().describe(
    "Property maxConcurrentPercentage",
  ).nullish(),
  "regionConcurrencyType": z.string().describe(
    "The concurrency type of deploying StackSets operations in regions, could be in parallel or one region at a time",
  ).nullish(),
  "regionOrder": z.array(z.string()).describe("Property regionOrder").nullish(),
});

const Parameter = z.looseObject({
  "parameterKey": z.string().describe(
    "The key associated with the parameter. If you don't specify a key and value for a particular parameter, AWS CloudFormation uses the default value that is specified in your template.",
  ).nullish(),
  "parameterValue": z.string().describe(
    "The input value associated with the parameter.",
  ).nullish(),
});

const DeploymentTargets = z.looseObject({
  "accountFilterType": z.string().describe(
    "The filter type you want to apply on organizational units and accounts.",
  ).nullish(),
  "accounts": z.array(z.string()).describe(
    "AWS accounts that you want to create stack instances in the specified Region(s) for.",
  ).nullish(),
  "accountsUrl": z.string().describe(
    "Returns the value of the AccountsUrl property.",
  ).nullish(),
  "organizationalUnitIds": z.array(z.string()).describe(
    "The organization root ID or organizational unit (OU) IDs to which StackSets deploys.",
  ).nullish(),
});

const StackInstances = z.looseObject({
  "deploymentTargets": DeploymentTargets.describe(
    "The AWS OrganizationalUnitIds or Accounts for which to create stack instances in the specified Regions.",
  ).nullish(),
  "parameterOverrides": z.array(Parameter).describe(
    "A list of stack set parameters whose values you want to override in the selected stack instances.",
  ).nullish(),
  "regions": z.array(z.string()).describe(
    "The names of one or more Regions where you want to create stack instances using the specified AWS account(s).",
  ).nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe(
    "A string used to identify this tag. You can specify a maximum of 127 characters for a tag key.",
  ).nullish(),
  "value": z.string().describe(
    "A string containing the value for this tag. You can specify a maximum of 256 characters for a tag value.",
  ).nullish(),
});

const AwsCloudFormationStackSetProperties = z.looseObject({
  "administrationRoleARN": z.string().describe(
    "The Amazon Resource Number (ARN) of the IAM role to use to create this stack set. Specify an IAM role only if you are using customized administrator roles to control which users or groups can manage specific stack sets within the same administrator account.",
  ).nullish(),
  "autoDeployment": AutoDeployment.describe(
    "Describes whether StackSets automatically deploys to AWS Organizations accounts that are added to the target organization or organizational unit (OU). Specify only if PermissionModel is SERVICE_MANAGED.",
  ).nullish(),
  "callAs": z.string().describe(
    "Specifies the AWS account that you are acting from. By default, SELF is specified. For self-managed permissions, specify SELF; for service-managed permissions, if you are signed in to the organization's management account, specify SELF. If you are signed in to a delegated administrator account, specify DELEGATED_ADMIN.",
  ).nullish(),
  "capabilities": z.array(z.string()).describe(
    "In some cases, you must explicitly acknowledge that your stack set template contains certain capabilities in order for AWS CloudFormation to create the stack set and related stack instances.",
  ).nullish(),
  "description": z.string().describe(
    "A description of the stack set. You can use the description to identify the stack set's purpose or other important information.",
  ).nullish(),
  "executionRoleName": z.string().describe(
    "The name of the IAM execution role to use to create the stack set. If you do not specify an execution role, AWS CloudFormation uses the AWSCloudFormationStackSetExecutionRole role for the stack set operation.",
  ).nullish(),
  "managedExecution": ActiveModel.describe(
    "Describes whether StackSets performs non-conflicting operations concurrently and queues conflicting operations.",
  ).nullish(),
  "operationPreferences": OperationPreferences.describe(
    "The user-specified preferences for how AWS CloudFormation performs a stack set operation.",
  ).nullish(),
  "parameters": z.array(Parameter).describe(
    "The input parameters for the stack set template.",
  ).nullish(),
  "permissionModel": z.string().describe(
    "Describes how the IAM roles required for stack set operations are created. By default, SELF-MANAGED is specified.",
  ).nullish(),
  "stackInstancesGroup": z.array(StackInstances).describe(
    "A group of stack instances with parameters in some specific accounts and regions.",
  ).nullish(),
  "stackSetId": z.string().describe(
    "The ID of the stack set that you're creating.",
  ).nullish(),
  "stackSetName": z.string().describe(
    "The name to associate with the stack set. The name must be unique in the Region where you create your stack set.",
  ).nullish(),
  "tags": z.array(Tag).describe(
    "The key-value pairs to associate with this stack set and the stacks created from it. AWS CloudFormation also propagates these tags to supported resources that are created in the stacks. A maximum number of 50 tags can be specified.",
  ).nullish(),
  "templateBody": z.string().describe(
    "The structure that contains the template body, with a minimum length of 1 byte and a maximum length of 51,200 bytes.",
  ).nullish(),
  "templateURL": z.string().describe(
    "Location of file containing the template body. The URL must point to a template (max size: 460,800 bytes) that is located in an Amazon S3 bucket.",
  ).nullish(),
});

const CloudFormationStackSetProperties = z.looseObject({
  "awsProperties": AwsCloudFormationStackSetProperties.describe(
    "AWS Properties",
  ).nullish(),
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

const CloudFormationStackSet = z.looseObject({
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
  "properties": CloudFormationStackSetProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CloudFormationStackSetPropertiesCreate.nullish(),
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
    "Name of the cloud-formation-stack-set (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": CloudFormationStackSetPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/cloudFormationStackSets. Registered at `@swamp/azure/awsconnector/cloud-formation-stack-set`. */
export const model = {
  type: "@swamp/azure/awsconnector/cloud-formation-stack-set",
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
        "Microsoft.AwsConnector/cloudFormationStackSets as last read from Azure",
      schema: CloudFormationStackSet,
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
        "A cloud-formation-stack-set found by list, named from its ARM ID",
      schema: CloudFormationStackSet,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-formation-stack-set, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CloudFormationStackSet",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-formation-stack-set is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a CloudFormationStackSet",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a CloudFormationStackSet",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-formation-stack-set resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
