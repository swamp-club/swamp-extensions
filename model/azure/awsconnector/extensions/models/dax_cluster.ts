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

// Auto-generated extension model for @swamp/azure/awsconnector/dax-cluster
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/daxClusters.
 *
 * Get a DaxCluster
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/daxClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/daxClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/daxClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/daxClusters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/daxClusters",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/daxClusters",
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
    "resourceType": "daxClusters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/daxClusters/{name}",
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

const EndpointInput = z.object({
  "address": z.string().describe("<p>The DNS hostname of the endpoint.</p>")
    .nullish(),
  "port": z.number().int().describe(
    "<p>The port number that applications should use to connect to the endpoint.</p>",
  ).nullish(),
  "url": z.string().describe(
    "<p>The URL that applications should use to connect to the endpoint. The default ports are 8111 for the 'dax' protocol and 9111 for the 'daxs' protocol.</p>",
  ).nullish(),
});

const ClusterEndpointEncryptionTypeEnumValueInput = z.object({
  "value": z.string().describe("Property value Known values: NONE, TLS.")
    .nullish(),
});

const NodeInput = z.object({
  "availabilityZone": z.string().describe(
    "<p>The Availability Zone (AZ) in which the node has been deployed.</p>",
  ).nullish(),
  "endpoint": EndpointInput.describe(
    "<p>The endpoint for the node, consisting of a DNS name and a port number. Client applications can connect directly to a node endpoint, if desired (as an alternative to allowing DAX client software to intelligently route requests and responses to nodes in the DAX cluster.</p>",
  ).nullish(),
  "nodeCreateTime": z.string().describe(
    "<p>The date and time (in UNIX epoch format) when the node was launched.</p>",
  ).nullish(),
  "nodeId": z.string().describe(
    "<p>A system-generated identifier for the node.</p>",
  ).nullish(),
  "nodeStatus": z.string().describe(
    "<p>The current status of the node. For example: <code>available</code>.</p>",
  ).nullish(),
  "parameterGroupStatus": z.string().describe(
    "<p>The status of the parameter group associated with this node. For example, <code>in-sync</code>.</p>",
  ).nullish(),
});

const NotificationConfigurationInput = z.object({
  "topicArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) that identifies the topic. </p>",
  ).nullish(),
  "topicStatus": z.string().describe(
    "<p>The current state of the topic. A value of “active” means that notifications will be sent to the topic. A value of “inactive” means that notifications will not be sent to the topic.</p>",
  ).nullish(),
});

const ParameterGroupStatusInput = z.object({
  "nodeIdsToReboot": z.array(z.string()).describe(
    "<p>The node IDs of one or more nodes to be rebooted.</p>",
  ).nullish(),
  "parameterApplyStatus": z.string().describe(
    "<p>The status of parameter updates. </p>",
  ).nullish(),
  "parameterGroupName": z.string().describe(
    "<p>The name of the parameter group.</p>",
  ).nullish(),
});

const SSEStatusEnumValueInput = z.object({
  "value": z.string().describe(
    "Property value Known values: DISABLED, DISABLING, ENABLED, ENABLING.",
  ).nullish(),
});

const SSEDescriptionInput = z.object({
  "status": SSEStatusEnumValueInput.describe(
    "<p>The current state of server-side encryption:</p> <ul> <li> <p> <code>ENABLING</code> - Server-side encryption is being enabled.</p> </li> <li> <p> <code>ENABLED</code> - Server-side encryption is enabled.</p> </li> <li> <p> <code>DISABLING</code> - Server-side encryption is being disabled.</p> </li> <li> <p> <code>DISABLED</code> - Server-side encryption is disabled.</p> </li> </ul>",
  ).nullish(),
});

const SecurityGroupMembershipInput = z.object({
  "securityGroupIdentifier": z.string().describe(
    "<p>The unique ID for this security group.</p>",
  ).nullish(),
  "status": z.string().describe("<p>The status of this security group.</p>")
    .nullish(),
});

const AwsDaxClusterPropertiesInput = z.object({
  "activeNodes": z.number().int().describe(
    "<p>The number of nodes in the cluster that are active (i.e., capable of serving requests).</p>",
  ).nullish(),
  "clusterArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) that uniquely identifies the cluster. </p>",
  ).nullish(),
  "clusterDiscoveryEndpoint": EndpointInput.describe(
    "<p>The endpoint for this DAX cluster, consisting of a DNS name, a port number, and a URL. Applications should use the URL to configure the DAX client to find their cluster.</p>",
  ).nullish(),
  "clusterEndpointEncryptionType": ClusterEndpointEncryptionTypeEnumValueInput
    .describe(
      "<p>The type of encryption supported by the cluster's endpoint. Values are:</p> <ul> <li> <p> <code>NONE</code> for no encryption</p> <p> <code>TLS</code> for Transport Layer Security</p> </li> </ul>",
    ).nullish(),
  "clusterName": z.string().describe("<p>The name of the DAX cluster.</p>")
    .nullish(),
  "description": z.string().describe("<p>The description of the cluster.</p>")
    .nullish(),
  "iamRoleArn": z.string().describe(
    "<p>A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume this role and use the role's permissions to access DynamoDB on your behalf.</p>",
  ).nullish(),
  "nodeIdsToRemove": z.array(z.string()).describe(
    "<p>A list of nodes to be removed from the cluster.</p>",
  ).nullish(),
  "nodeType": z.string().describe(
    "<p>The node type for the nodes in the cluster. (All nodes in a DAX cluster are of the same type.)</p>",
  ).nullish(),
  "nodes": z.array(NodeInput).describe(
    "<p>A list of nodes that are currently in the cluster.</p>",
  ).nullish(),
  "notificationConfiguration": NotificationConfigurationInput.describe(
    "<p>Describes a notification topic and its status. Notification topics are used for publishing DAX events to subscribers using Amazon Simple Notification Service (SNS).</p>",
  ).nullish(),
  "parameterGroup": ParameterGroupStatusInput.describe(
    "<p>The parameter group being used by nodes in the cluster.</p>",
  ).nullish(),
  "preferredMaintenanceWindow": z.string().describe(
    "<p>A range of time when maintenance of DAX cluster software will be performed. For example: <code>sun:01:00-sun:09:00</code>. Cluster maintenance normally takes less than 30 minutes, and is performed automatically within the maintenance window.</p>",
  ).nullish(),
  "sseDescription": SSEDescriptionInput.describe(
    "<p>The description of the server-side encryption status on the specified DAX cluster.</p>",
  ).nullish(),
  "securityGroups": z.array(SecurityGroupMembershipInput).describe(
    "<p>A list of security groups, and the status of each, for the nodes in the cluster.</p>",
  ).nullish(),
  "status": z.string().describe("<p>The current status of the cluster.</p>")
    .nullish(),
  "subnetGroup": z.string().describe(
    "<p>The subnet group where the DAX cluster is running.</p>",
  ).nullish(),
  "totalNodes": z.number().int().describe(
    "<p>The total number of nodes in the cluster.</p>",
  ).nullish(),
});

const DaxClusterPropertiesInput = z.object({
  "awsProperties": AwsDaxClusterPropertiesInput.describe("AWS Properties")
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

const EndpointCreate: z.ZodType = z.object({
  "address": z.string().nullish(),
  "port": z.number().int().nullish(),
  "url": z.string().nullish(),
});

const ClusterEndpointEncryptionTypeEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const NodeCreate: z.ZodType = z.object({
  "availabilityZone": z.string().nullish(),
  "endpoint": EndpointCreate.nullish(),
  "nodeCreateTime": z.string().nullish(),
  "nodeId": z.string().nullish(),
  "nodeStatus": z.string().nullish(),
  "parameterGroupStatus": z.string().nullish(),
});

const NotificationConfigurationCreate: z.ZodType = z.object({
  "topicArn": z.string().nullish(),
  "topicStatus": z.string().nullish(),
});

const ParameterGroupStatusCreate: z.ZodType = z.object({
  "nodeIdsToReboot": z.array(z.string()).nullish(),
  "parameterApplyStatus": z.string().nullish(),
  "parameterGroupName": z.string().nullish(),
});

const SSEStatusEnumValueCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const SSEDescriptionCreate: z.ZodType = z.object({
  "status": SSEStatusEnumValueCreate.nullish(),
});

const SecurityGroupMembershipCreate: z.ZodType = z.object({
  "securityGroupIdentifier": z.string().nullish(),
  "status": z.string().nullish(),
});

const AwsDaxClusterPropertiesCreate: z.ZodType = z.object({
  "activeNodes": z.number().int().nullish(),
  "clusterArn": z.string().nullish(),
  "clusterDiscoveryEndpoint": EndpointCreate.nullish(),
  "clusterEndpointEncryptionType": ClusterEndpointEncryptionTypeEnumValueCreate
    .nullish(),
  "clusterName": z.string().nullish(),
  "description": z.string().nullish(),
  "iamRoleArn": z.string().nullish(),
  "nodeIdsToRemove": z.array(z.string()).nullish(),
  "nodeType": z.string().nullish(),
  "nodes": z.array(NodeCreate).nullish(),
  "notificationConfiguration": NotificationConfigurationCreate.nullish(),
  "parameterGroup": ParameterGroupStatusCreate.nullish(),
  "preferredMaintenanceWindow": z.string().nullish(),
  "sseDescription": SSEDescriptionCreate.nullish(),
  "securityGroups": z.array(SecurityGroupMembershipCreate).nullish(),
  "status": z.string().nullish(),
  "subnetGroup": z.string().nullish(),
  "totalNodes": z.number().int().nullish(),
});

const DaxClusterPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsDaxClusterPropertiesCreate.nullish(),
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

const Endpoint = z.looseObject({
  "address": z.string().describe("<p>The DNS hostname of the endpoint.</p>")
    .nullish(),
  "port": z.number().int().describe(
    "<p>The port number that applications should use to connect to the endpoint.</p>",
  ).nullish(),
  "url": z.string().describe(
    "<p>The URL that applications should use to connect to the endpoint. The default ports are 8111 for the 'dax' protocol and 9111 for the 'daxs' protocol.</p>",
  ).nullish(),
});

const ClusterEndpointEncryptionTypeEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const Node = z.looseObject({
  "availabilityZone": z.string().describe(
    "<p>The Availability Zone (AZ) in which the node has been deployed.</p>",
  ).nullish(),
  "endpoint": Endpoint.describe(
    "<p>The endpoint for the node, consisting of a DNS name and a port number. Client applications can connect directly to a node endpoint, if desired (as an alternative to allowing DAX client software to intelligently route requests and responses to nodes in the DAX cluster.</p>",
  ).nullish(),
  "nodeCreateTime": z.string().describe(
    "<p>The date and time (in UNIX epoch format) when the node was launched.</p>",
  ).nullish(),
  "nodeId": z.string().describe(
    "<p>A system-generated identifier for the node.</p>",
  ).nullish(),
  "nodeStatus": z.string().describe(
    "<p>The current status of the node. For example: <code>available</code>.</p>",
  ).nullish(),
  "parameterGroupStatus": z.string().describe(
    "<p>The status of the parameter group associated with this node. For example, <code>in-sync</code>.</p>",
  ).nullish(),
});

const NotificationConfiguration = z.looseObject({
  "topicArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) that identifies the topic. </p>",
  ).nullish(),
  "topicStatus": z.string().describe(
    "<p>The current state of the topic. A value of “active” means that notifications will be sent to the topic. A value of “inactive” means that notifications will not be sent to the topic.</p>",
  ).nullish(),
});

const ParameterGroupStatus = z.looseObject({
  "nodeIdsToReboot": z.array(z.string()).describe(
    "<p>The node IDs of one or more nodes to be rebooted.</p>",
  ).nullish(),
  "parameterApplyStatus": z.string().describe(
    "<p>The status of parameter updates. </p>",
  ).nullish(),
  "parameterGroupName": z.string().describe(
    "<p>The name of the parameter group.</p>",
  ).nullish(),
});

const SSEStatusEnumValue = z.looseObject({
  "value": z.string().describe("Property value").nullish(),
});

const SSEDescription = z.looseObject({
  "status": SSEStatusEnumValue.describe(
    "<p>The current state of server-side encryption:</p> <ul> <li> <p> <code>ENABLING</code> - Server-side encryption is being enabled.</p> </li> <li> <p> <code>ENABLED</code> - Server-side encryption is enabled.</p> </li> <li> <p> <code>DISABLING</code> - Server-side encryption is being disabled.</p> </li> <li> <p> <code>DISABLED</code> - Server-side encryption is disabled.</p> </li> </ul>",
  ).nullish(),
});

const SecurityGroupMembership = z.looseObject({
  "securityGroupIdentifier": z.string().describe(
    "<p>The unique ID for this security group.</p>",
  ).nullish(),
  "status": z.string().describe("<p>The status of this security group.</p>")
    .nullish(),
});

const AwsDaxClusterProperties = z.looseObject({
  "activeNodes": z.number().int().describe(
    "<p>The number of nodes in the cluster that are active (i.e., capable of serving requests).</p>",
  ).nullish(),
  "clusterArn": z.string().describe(
    "<p>The Amazon Resource Name (ARN) that uniquely identifies the cluster. </p>",
  ).nullish(),
  "clusterDiscoveryEndpoint": Endpoint.describe(
    "<p>The endpoint for this DAX cluster, consisting of a DNS name, a port number, and a URL. Applications should use the URL to configure the DAX client to find their cluster.</p>",
  ).nullish(),
  "clusterEndpointEncryptionType": ClusterEndpointEncryptionTypeEnumValue
    .describe(
      "<p>The type of encryption supported by the cluster's endpoint. Values are:</p> <ul> <li> <p> <code>NONE</code> for no encryption</p> <p> <code>TLS</code> for Transport Layer Security</p> </li> </ul>",
    ).nullish(),
  "clusterName": z.string().describe("<p>The name of the DAX cluster.</p>")
    .nullish(),
  "description": z.string().describe("<p>The description of the cluster.</p>")
    .nullish(),
  "iamRoleArn": z.string().describe(
    "<p>A valid Amazon Resource Name (ARN) that identifies an IAM role. At runtime, DAX will assume this role and use the role's permissions to access DynamoDB on your behalf.</p>",
  ).nullish(),
  "nodeIdsToRemove": z.array(z.string()).describe(
    "<p>A list of nodes to be removed from the cluster.</p>",
  ).nullish(),
  "nodeType": z.string().describe(
    "<p>The node type for the nodes in the cluster. (All nodes in a DAX cluster are of the same type.)</p>",
  ).nullish(),
  "nodes": z.array(Node).describe(
    "<p>A list of nodes that are currently in the cluster.</p>",
  ).nullish(),
  "notificationConfiguration": NotificationConfiguration.describe(
    "<p>Describes a notification topic and its status. Notification topics are used for publishing DAX events to subscribers using Amazon Simple Notification Service (SNS).</p>",
  ).nullish(),
  "parameterGroup": ParameterGroupStatus.describe(
    "<p>The parameter group being used by nodes in the cluster.</p>",
  ).nullish(),
  "preferredMaintenanceWindow": z.string().describe(
    "<p>A range of time when maintenance of DAX cluster software will be performed. For example: <code>sun:01:00-sun:09:00</code>. Cluster maintenance normally takes less than 30 minutes, and is performed automatically within the maintenance window.</p>",
  ).nullish(),
  "sseDescription": SSEDescription.describe(
    "<p>The description of the server-side encryption status on the specified DAX cluster.</p>",
  ).nullish(),
  "securityGroups": z.array(SecurityGroupMembership).describe(
    "<p>A list of security groups, and the status of each, for the nodes in the cluster.</p>",
  ).nullish(),
  "status": z.string().describe("<p>The current status of the cluster.</p>")
    .nullish(),
  "subnetGroup": z.string().describe(
    "<p>The subnet group where the DAX cluster is running.</p>",
  ).nullish(),
  "totalNodes": z.number().int().describe(
    "<p>The total number of nodes in the cluster.</p>",
  ).nullish(),
});

const DaxClusterProperties = z.looseObject({
  "awsProperties": AwsDaxClusterProperties.describe("AWS Properties").nullish(),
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

const DaxCluster = z.looseObject({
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
  "properties": DaxClusterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": DaxClusterPropertiesCreate.nullish(),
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
  "name": z.string().describe("Name of the dax-cluster (path parameter name).")
    .optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": DaxClusterPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/daxClusters. Registered at `@swamp/azure/awsconnector/dax-cluster`. */
export const model = {
  type: "@swamp/azure/awsconnector/dax-cluster",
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
      description: "Microsoft.AwsConnector/daxClusters as last read from Azure",
      schema: DaxCluster,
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
      description: "A dax-cluster found by list, named from its ARM ID",
      schema: DaxCluster,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the dax-cluster, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a DaxCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the dax-cluster is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a DaxCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a DaxCluster",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List dax-cluster resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
