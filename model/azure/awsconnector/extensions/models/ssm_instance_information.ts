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

// Auto-generated extension model for @swamp/azure/awsconnector/ssm-instance-information
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/ssmInstanceInformations.
 *
 * Get a SsmInstanceInformation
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmInstanceInformations/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmInstanceInformations/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmInstanceInformations/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmInstanceInformations/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmInstanceInformations",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/ssmInstanceInformations",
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
    "resourceType": "ssmInstanceInformations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmInstanceInformations/{name}",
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

const InstanceAggregatedAssociationOverviewInput = z.object({
  "detailedStatus": z.string().describe(
    "<p>Detailed status information about the aggregated associations.</p>",
  ).nullish(),
  "instanceAssociationStatusAggregatedCount": z.record(
    z.string(),
    z.number().int().nullable(),
  ).describe("<p>The number of associations for the managed nodes.</p>")
    .nullish(),
});

const PingStatusEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: ConnectionLost, Inactive, Online.",
  ).nullish(),
});

const PlatformTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: Linux, MacOS, Windows.",
  ).nullish(),
});

const ResourceTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: EC2Instance, ManagedInstance.",
  ).nullish(),
});

const SourceTypeEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: AWS::EC2::Instance, AWS::IoT::Thing, AWS::SSM::ManagedInstance.",
  ).nullish(),
});

const AwsSsmInstanceInformationPropertiesInput = z.object({
  "activationId": z.string().describe(
    "<p>The activation ID created by Amazon Web Services Systems Manager when the server or virtual machine (VM) was registered.</p>",
  ).nullish(),
  "agentVersion": z.string().describe(
    "<p>The version of SSM Agent running on your Linux managed node. </p>",
  ).nullish(),
  "associationOverview": InstanceAggregatedAssociationOverviewInput.describe(
    "<p>Information about the association.</p>",
  ).nullish(),
  "associationStatus": z.string().describe(
    "<p>The status of the association.</p>",
  ).nullish(),
  "computerName": z.string().describe(
    "<p>The fully qualified host name of the managed node.</p>",
  ).nullish(),
  "ipAddress": z.string().describe("<p>The IP address of the managed node.</p>")
    .nullish(),
  "iamRole": z.string().describe(
    "<p>The Identity and Access Management (IAM) role assigned to the on-premises Systems Manager managed node. This call doesn't return the IAM role for Amazon Elastic Compute Cloud (Amazon EC2) instances. To retrieve the IAM role for an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html'>DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href='https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html'>describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.</p>",
  ).nullish(),
  "instanceId": z.string().describe("<p>The managed node ID. </p>").nullish(),
  "isLatestVersion": z.boolean().describe(
    "<p>Indicates whether the latest version of SSM Agent is running on your Linux managed node. This field doesn't indicate whether or not the latest version is installed on Windows managed nodes, because some older versions of Windows Server use the EC2Config service to process Systems Manager requests.</p>",
  ).nullish(),
  "lastAssociationExecutionDate": z.string().describe(
    "<p>The date the association was last run.</p>",
  ).nullish(),
  "lastPingDateTime": z.string().describe(
    "<p>The date and time when the agent last pinged the Systems Manager service. </p>",
  ).nullish(),
  "lastSuccessfulAssociationExecutionDate": z.string().describe(
    "<p>The last date the association was successfully run.</p>",
  ).nullish(),
  "name": z.string().describe(
    "<p>The name assigned to an on-premises server, edge device, or virtual machine (VM) when it is activated as a Systems Manager managed node. The name is specified as the <code>DefaultInstanceName</code> property using the <a>CreateActivation</a> command. It is applied to the managed node by specifying the Activation Code and Activation ID when you install SSM Agent on the node, as explained in <a href='https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-linux.html'>Install SSM Agent for a hybrid and multicloud environment (Linux)</a> and <a href='https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-win.html'>Install SSM Agent for a hybrid and multicloud environment (Windows)</a>. To retrieve the <code>Name</code> tag of an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html'>DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href='https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html'>describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.</p>",
  ).nullish(),
  "pingStatus": PingStatusEnumValueInput.describe(
    "<p>Connection status of SSM Agent. </p> <note> <p>The status <code>Inactive</code> has been deprecated and is no longer in use.</p> </note>",
  ).nullish(),
  "platformName": z.string().describe(
    "<p>The name of the operating system platform running on your managed node. </p>",
  ).nullish(),
  "platformType": PlatformTypeEnumValueInput.describe(
    "<p>The operating system platform type. </p>",
  ).nullish(),
  "platformVersion": z.string().describe(
    "<p>The version of the OS platform running on your managed node. </p>",
  ).nullish(),
  "registrationDate": z.string().describe(
    "<p>The date the server or VM was registered with Amazon Web Services as a managed node.</p>",
  ).nullish(),
  "resourceType": ResourceTypeEnumValueInput.describe(
    "<p>The type of instance. Instances are either EC2 instances or managed instances. </p>",
  ).nullish(),
  "sourceId": z.string().describe(
    "<p>The ID of the source resource. For IoT Greengrass devices, <code>SourceId</code> is the Thing name. </p>",
  ).nullish(),
  "sourceType": SourceTypeEnumValueInput.describe(
    "<p>The type of the source resource. For IoT Greengrass devices, <code>SourceType</code> is <code>AWS::IoT::Thing</code>. </p>",
  ).nullish(),
});

const SsmInstanceInformationPropertiesInput = z.object({
  "awsProperties": AwsSsmInstanceInformationPropertiesInput.describe(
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

const InstanceAggregatedAssociationOverviewCreate: z.ZodType = z.object({
  "detailedStatus": z.string().nullish(),
  "instanceAssociationStatusAggregatedCount": z.record(
    z.string(),
    z.number().int().nullable(),
  ).nullish(),
});

const PingStatusEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const PlatformTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ResourceTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const SourceTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const AwsSsmInstanceInformationPropertiesCreate: z.ZodType = z.object({
  "activationId": z.string().nullish(),
  "agentVersion": z.string().nullish(),
  "associationOverview": InstanceAggregatedAssociationOverviewCreate.nullish(),
  "associationStatus": z.string().nullish(),
  "computerName": z.string().nullish(),
  "ipAddress": z.string().nullish(),
  "iamRole": z.string().nullish(),
  "instanceId": z.string().nullish(),
  "isLatestVersion": z.boolean().nullish(),
  "lastAssociationExecutionDate": z.string().nullish(),
  "lastPingDateTime": z.string().nullish(),
  "lastSuccessfulAssociationExecutionDate": z.string().nullish(),
  "name": z.string().nullish(),
  "pingStatus": PingStatusEnumValueCreate.nullish(),
  "platformName": z.string().nullish(),
  "platformType": PlatformTypeEnumValueCreate.nullish(),
  "platformVersion": z.string().nullish(),
  "registrationDate": z.string().nullish(),
  "resourceType": ResourceTypeEnumValueCreate.nullish(),
  "sourceId": z.string().nullish(),
  "sourceType": SourceTypeEnumValueCreate.nullish(),
});

const SsmInstanceInformationPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsSsmInstanceInformationPropertiesCreate.nullish(),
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

const InstanceAggregatedAssociationOverview = z.looseObject({
  "detailedStatus": z.string().describe(
    "<p>Detailed status information about the aggregated associations.</p>",
  ).nullish(),
  "instanceAssociationStatusAggregatedCount": z.record(
    z.string(),
    z.number().int().nullable(),
  ).describe("<p>The number of associations for the managed nodes.</p>")
    .nullish(),
});

const PingStatusEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const PlatformTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const ResourceTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const SourceTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const AwsSsmInstanceInformationProperties = z.looseObject({
  "activationId": z.string().describe(
    "<p>The activation ID created by Amazon Web Services Systems Manager when the server or virtual machine (VM) was registered.</p>",
  ).nullish(),
  "agentVersion": z.string().describe(
    "<p>The version of SSM Agent running on your Linux managed node. </p>",
  ).nullish(),
  "associationOverview": InstanceAggregatedAssociationOverview.describe(
    "<p>Information about the association.</p>",
  ).nullish(),
  "associationStatus": z.string().describe(
    "<p>The status of the association.</p>",
  ).nullish(),
  "computerName": z.string().describe(
    "<p>The fully qualified host name of the managed node.</p>",
  ).nullish(),
  "ipAddress": z.string().describe("<p>The IP address of the managed node.</p>")
    .nullish(),
  "iamRole": z.string().describe(
    "<p>The Identity and Access Management (IAM) role assigned to the on-premises Systems Manager managed node. This call doesn't return the IAM role for Amazon Elastic Compute Cloud (Amazon EC2) instances. To retrieve the IAM role for an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html'>DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href='https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html'>describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.</p>",
  ).nullish(),
  "instanceId": z.string().describe("<p>The managed node ID. </p>").nullish(),
  "isLatestVersion": z.boolean().describe(
    "<p>Indicates whether the latest version of SSM Agent is running on your Linux managed node. This field doesn't indicate whether or not the latest version is installed on Windows managed nodes, because some older versions of Windows Server use the EC2Config service to process Systems Manager requests.</p>",
  ).nullish(),
  "lastAssociationExecutionDate": z.string().describe(
    "<p>The date the association was last run.</p>",
  ).nullish(),
  "lastPingDateTime": z.string().describe(
    "<p>The date and time when the agent last pinged the Systems Manager service. </p>",
  ).nullish(),
  "lastSuccessfulAssociationExecutionDate": z.string().describe(
    "<p>The last date the association was successfully run.</p>",
  ).nullish(),
  "name": z.string().describe(
    "<p>The name assigned to an on-premises server, edge device, or virtual machine (VM) when it is activated as a Systems Manager managed node. The name is specified as the <code>DefaultInstanceName</code> property using the <a>CreateActivation</a> command. It is applied to the managed node by specifying the Activation Code and Activation ID when you install SSM Agent on the node, as explained in <a href='https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-linux.html'>Install SSM Agent for a hybrid and multicloud environment (Linux)</a> and <a href='https://docs.aws.amazon.com/systems-manager/latest/userguide/sysman-install-managed-win.html'>Install SSM Agent for a hybrid and multicloud environment (Windows)</a>. To retrieve the <code>Name</code> tag of an EC2 instance, use the Amazon EC2 <code>DescribeInstances</code> operation. For information, see <a href='https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_DescribeInstances.html'>DescribeInstances</a> in the <i>Amazon EC2 API Reference</i> or <a href='https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html'>describe-instances</a> in the <i>Amazon Web Services CLI Command Reference</i>.</p>",
  ).nullish(),
  "pingStatus": PingStatusEnumValue.describe(
    "<p>Connection status of SSM Agent. </p> <note> <p>The status <code>Inactive</code> has been deprecated and is no longer in use.</p> </note>",
  ).nullish(),
  "platformName": z.string().describe(
    "<p>The name of the operating system platform running on your managed node. </p>",
  ).nullish(),
  "platformType": PlatformTypeEnumValue.describe(
    "<p>The operating system platform type. </p>",
  ).nullish(),
  "platformVersion": z.string().describe(
    "<p>The version of the OS platform running on your managed node. </p>",
  ).nullish(),
  "registrationDate": z.string().describe(
    "<p>The date the server or VM was registered with Amazon Web Services as a managed node.</p>",
  ).nullish(),
  "resourceType": ResourceTypeEnumValue.describe(
    "<p>The type of instance. Instances are either EC2 instances or managed instances. </p>",
  ).nullish(),
  "sourceId": z.string().describe(
    "<p>The ID of the source resource. For IoT Greengrass devices, <code>SourceId</code> is the Thing name. </p>",
  ).nullish(),
  "sourceType": SourceTypeEnumValue.describe(
    "<p>The type of the source resource. For IoT Greengrass devices, <code>SourceType</code> is <code>AWS::IoT::Thing</code>. </p>",
  ).nullish(),
});

const SsmInstanceInformationProperties = z.looseObject({
  "awsProperties": AwsSsmInstanceInformationProperties.describe(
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

const SsmInstanceInformation = z.looseObject({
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
  "properties": SsmInstanceInformationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SsmInstanceInformationPropertiesCreate.nullish(),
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
    "Name of the ssm-instance-information (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SsmInstanceInformationPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/ssmInstanceInformations. Registered at `@swamp/azure/awsconnector/ssm-instance-information`. */
export const model = {
  type: "@swamp/azure/awsconnector/ssm-instance-information",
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
        "Microsoft.AwsConnector/ssmInstanceInformations as last read from Azure",
      schema: SsmInstanceInformation,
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
        "A ssm-instance-information found by list, named from its ARM ID",
      schema: SsmInstanceInformation,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ssm-instance-information, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a SsmInstanceInformation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ssm-instance-information is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a SsmInstanceInformation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a SsmInstanceInformation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ssm-instance-information resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
