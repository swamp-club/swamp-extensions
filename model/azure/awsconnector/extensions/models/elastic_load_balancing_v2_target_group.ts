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

// Auto-generated extension model for @swamp/azure/awsconnector/elastic-load-balancing-v2-target-group
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/elasticLoadBalancingV2TargetGroups.
 *
 * Get a ElasticLoadBalancingV2TargetGroup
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2TargetGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2TargetGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2TargetGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2TargetGroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2TargetGroups",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2TargetGroups",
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
    "resourceType": "elasticLoadBalancingV2TargetGroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2TargetGroups/{name}",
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

const MatcherInput = z.object({
  "grpcCode": z.string().describe(
    "You can specify values between 0 and 99. You can specify multiple values, or a range of values. The default value is 12.",
  ).nullish(),
  "httpCode": z.string().describe(
    "For Application Load Balancers, you can specify values between 200 and 499, and the default value is 200. You can specify multiple values or a range of values.",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe("The value for the tag.").nullish(),
  "value": z.string().describe("The key name of the tag.").nullish(),
});

const TargetGroupAttributeInput = z.object({
  "key": z.string().describe("The value of the attribute.").nullish(),
  "value": z.string().describe("The name of the attribute.").nullish(),
});

const TargetDescriptionInput = z.object({
  "availabilityZone": z.string().describe(
    "An Availability Zone or all. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.",
  ).nullish(),
  "id": z.string().describe(
    "The ID of the target. If the target type of the target group is instance, specify an instance ID. If the target type is ip, specify an IP address. If the target type is lambda, specify the ARN of the Lambda function. If the target type is alb, specify the ARN of the Application Load Balancer target.",
  ).nullish(),
  "port": z.number().int().describe(
    "The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is alb, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.",
  ).nullish(),
});

const AwsElasticLoadBalancingV2TargetGroupPropertiesInput = z.object({
  "healthCheckEnabled": z.boolean().describe(
    "Indicates whether health checks are enabled. If the target type is lambda, health checks are disabled by default but can be enabled. If the target type is instance, ip, or alb, health checks are always enabled and cannot be disabled.",
  ).nullish(),
  "healthCheckIntervalSeconds": z.number().int().describe(
    "The approximate amount of time, in seconds, between health checks of an individual target.",
  ).nullish(),
  "healthCheckPath": z.string().describe(
    "[HTTP/HTTPS health checks] The destination for health checks on the targets. [HTTP1 or HTTP2 protocol version] The ping path. The default is /. [GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /AWS.ALB/healthcheck.",
  ).nullish(),
  "healthCheckPort": z.string().describe(
    "The port the load balancer uses when performing health checks on targets.",
  ).nullish(),
  "healthCheckProtocol": z.string().describe(
    "The protocol the load balancer uses when performing health checks on targets.",
  ).nullish(),
  "healthCheckTimeoutSeconds": z.number().int().describe(
    "The amount of time, in seconds, during which no response from a target means a failed health check.",
  ).nullish(),
  "healthyThresholdCount": z.number().int().describe(
    "The number of consecutive health checks successes required before considering an unhealthy target healthy.",
  ).nullish(),
  "ipAddressType": z.string().describe(
    "The type of IP address used for this target group. The possible values are ipv4 and ipv6.",
  ).nullish(),
  "loadBalancerArns": z.array(z.string()).describe(
    "The Amazon Resource Names (ARNs) of the load balancers that route traffic to this target group.",
  ).nullish(),
  "matcher": MatcherInput.describe(
    "[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target.",
  ).nullish(),
  "name": z.string().describe("The name of the target group.").nullish(),
  "port": z.number().int().describe(
    "The port on which the targets receive traffic. This port is used unless you specify a port override when registering the target. If the target is a Lambda function, this parameter does not apply. If the protocol is GENEVE, the supported port is 6081.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol to use for routing traffic to the targets.",
  ).nullish(),
  "protocolVersion": z.string().describe(
    "[HTTP/HTTPS protocol] The protocol version. The possible values are GRPC, HTTP1, and HTTP2.",
  ).nullish(),
  "tags": z.array(TagInput).describe("The tags.").nullish(),
  "targetGroupArn": z.string().describe("The ARN of the Target Group")
    .nullish(),
  "targetGroupAttributes": z.array(TargetGroupAttributeInput).describe(
    "The attributes.",
  ).nullish(),
  "targetGroupFullName": z.string().describe(
    "The full name of the target group.",
  ).nullish(),
  "targetGroupName": z.string().describe("The name of the target group.")
    .nullish(),
  "targetType": z.string().describe(
    "The type of target that you must specify when registering targets with this target group. You can't specify targets for a target group using more than one target type.",
  ).nullish(),
  "targets": z.array(TargetDescriptionInput).describe("The targets.").nullish(),
  "unhealthyThresholdCount": z.number().int().describe(
    "The number of consecutive health check failures required before considering a target unhealthy.",
  ).nullish(),
  "vpcId": z.string().describe(
    "The identifier of the virtual private cloud (VPC). If the target is a Lambda function, this parameter does not apply.",
  ).nullish(),
});

const ElasticLoadBalancingV2TargetGroupPropertiesInput = z.object({
  "awsProperties": AwsElasticLoadBalancingV2TargetGroupPropertiesInput.describe(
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

const MatcherCreate: z.ZodType = z.object({
  "grpcCode": z.string().nullish(),
  "httpCode": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const TargetGroupAttributeCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const TargetDescriptionCreate: z.ZodType = z.object({
  "availabilityZone": z.string().nullish(),
  "id": z.string().nullish(),
  "port": z.number().int().nullish(),
});

const AwsElasticLoadBalancingV2TargetGroupPropertiesCreate: z.ZodType = z
  .object({
    "healthCheckEnabled": z.boolean().nullish(),
    "healthCheckIntervalSeconds": z.number().int().nullish(),
    "healthCheckPath": z.string().nullish(),
    "healthCheckPort": z.string().nullish(),
    "healthCheckProtocol": z.string().nullish(),
    "healthCheckTimeoutSeconds": z.number().int().nullish(),
    "healthyThresholdCount": z.number().int().nullish(),
    "ipAddressType": z.string().nullish(),
    "loadBalancerArns": z.array(z.string()).nullish(),
    "matcher": MatcherCreate.nullish(),
    "name": z.string().nullish(),
    "port": z.number().int().nullish(),
    "protocol": z.string().nullish(),
    "protocolVersion": z.string().nullish(),
    "tags": z.array(TagCreate).nullish(),
    "targetGroupArn": z.string().nullish(),
    "targetGroupAttributes": z.array(TargetGroupAttributeCreate).nullish(),
    "targetGroupFullName": z.string().nullish(),
    "targetGroupName": z.string().nullish(),
    "targetType": z.string().nullish(),
    "targets": z.array(TargetDescriptionCreate).nullish(),
    "unhealthyThresholdCount": z.number().int().nullish(),
    "vpcId": z.string().nullish(),
  });

const ElasticLoadBalancingV2TargetGroupPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsElasticLoadBalancingV2TargetGroupPropertiesCreate
    .nullish(),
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

const Matcher = z.looseObject({
  "grpcCode": z.string().describe(
    "You can specify values between 0 and 99. You can specify multiple values, or a range of values. The default value is 12.",
  ).nullish(),
  "httpCode": z.string().describe(
    "For Application Load Balancers, you can specify values between 200 and 499, and the default value is 200. You can specify multiple values or a range of values.",
  ).nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe("The value for the tag.").nullish(),
  "value": z.string().describe("The key name of the tag.").nullish(),
});

const TargetGroupAttribute = z.looseObject({
  "key": z.string().describe("The value of the attribute.").nullish(),
  "value": z.string().describe("The name of the attribute.").nullish(),
});

const TargetDescription = z.looseObject({
  "availabilityZone": z.string().describe(
    "An Availability Zone or all. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.",
  ).nullish(),
  "id": z.string().describe(
    "The ID of the target. If the target type of the target group is instance, specify an instance ID. If the target type is ip, specify an IP address. If the target type is lambda, specify the ARN of the Lambda function. If the target type is alb, specify the ARN of the Application Load Balancer target.",
  ).nullish(),
  "port": z.number().int().describe(
    "The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is alb, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.",
  ).nullish(),
});

const AwsElasticLoadBalancingV2TargetGroupProperties = z.looseObject({
  "healthCheckEnabled": z.boolean().describe(
    "Indicates whether health checks are enabled. If the target type is lambda, health checks are disabled by default but can be enabled. If the target type is instance, ip, or alb, health checks are always enabled and cannot be disabled.",
  ).nullish(),
  "healthCheckIntervalSeconds": z.number().int().describe(
    "The approximate amount of time, in seconds, between health checks of an individual target.",
  ).nullish(),
  "healthCheckPath": z.string().describe(
    "[HTTP/HTTPS health checks] The destination for health checks on the targets. [HTTP1 or HTTP2 protocol version] The ping path. The default is /. [GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /AWS.ALB/healthcheck.",
  ).nullish(),
  "healthCheckPort": z.string().describe(
    "The port the load balancer uses when performing health checks on targets.",
  ).nullish(),
  "healthCheckProtocol": z.string().describe(
    "The protocol the load balancer uses when performing health checks on targets.",
  ).nullish(),
  "healthCheckTimeoutSeconds": z.number().int().describe(
    "The amount of time, in seconds, during which no response from a target means a failed health check.",
  ).nullish(),
  "healthyThresholdCount": z.number().int().describe(
    "The number of consecutive health checks successes required before considering an unhealthy target healthy.",
  ).nullish(),
  "ipAddressType": z.string().describe(
    "The type of IP address used for this target group. The possible values are ipv4 and ipv6.",
  ).nullish(),
  "loadBalancerArns": z.array(z.string()).describe(
    "The Amazon Resource Names (ARNs) of the load balancers that route traffic to this target group.",
  ).nullish(),
  "matcher": Matcher.describe(
    "[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target.",
  ).nullish(),
  "name": z.string().describe("The name of the target group.").nullish(),
  "port": z.number().int().describe(
    "The port on which the targets receive traffic. This port is used unless you specify a port override when registering the target. If the target is a Lambda function, this parameter does not apply. If the protocol is GENEVE, the supported port is 6081.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol to use for routing traffic to the targets.",
  ).nullish(),
  "protocolVersion": z.string().describe(
    "[HTTP/HTTPS protocol] The protocol version. The possible values are GRPC, HTTP1, and HTTP2.",
  ).nullish(),
  "tags": z.array(Tag).describe("The tags.").nullish(),
  "targetGroupArn": z.string().describe("The ARN of the Target Group")
    .nullish(),
  "targetGroupAttributes": z.array(TargetGroupAttribute).describe(
    "The attributes.",
  ).nullish(),
  "targetGroupFullName": z.string().describe(
    "The full name of the target group.",
  ).nullish(),
  "targetGroupName": z.string().describe("The name of the target group.")
    .nullish(),
  "targetType": z.string().describe(
    "The type of target that you must specify when registering targets with this target group. You can't specify targets for a target group using more than one target type.",
  ).nullish(),
  "targets": z.array(TargetDescription).describe("The targets.").nullish(),
  "unhealthyThresholdCount": z.number().int().describe(
    "The number of consecutive health check failures required before considering a target unhealthy.",
  ).nullish(),
  "vpcId": z.string().describe(
    "The identifier of the virtual private cloud (VPC). If the target is a Lambda function, this parameter does not apply.",
  ).nullish(),
});

const ElasticLoadBalancingV2TargetGroupProperties = z.looseObject({
  "awsProperties": AwsElasticLoadBalancingV2TargetGroupProperties.describe(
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

const ElasticLoadBalancingV2TargetGroup = z.looseObject({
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
  "properties": ElasticLoadBalancingV2TargetGroupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ElasticLoadBalancingV2TargetGroupPropertiesCreate.nullish(),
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
    "Name of the elastic-load-balancing-v2-target-group (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ElasticLoadBalancingV2TargetGroupPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/elasticLoadBalancingV2TargetGroups. Registered at `@swamp/azure/awsconnector/elastic-load-balancing-v2-target-group`. */
export const model = {
  type: "@swamp/azure/awsconnector/elastic-load-balancing-v2-target-group",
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
        "Microsoft.AwsConnector/elasticLoadBalancingV2TargetGroups as last read from Azure",
      schema: ElasticLoadBalancingV2TargetGroup,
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
        "A elastic-load-balancing-v2-target-group found by list, named from its ARM ID",
      schema: ElasticLoadBalancingV2TargetGroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-load-balancing-v2-target-group, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ElasticLoadBalancingV2TargetGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-load-balancing-v2-target-group is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ElasticLoadBalancingV2TargetGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ElasticLoadBalancingV2TargetGroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-load-balancing-v2-target-group resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
