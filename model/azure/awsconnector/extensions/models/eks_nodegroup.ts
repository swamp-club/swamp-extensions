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

// Auto-generated extension model for @swamp/azure/awsconnector/eks-nodegroup
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/eksNodegroups.
 *
 * Get a EksNodegroup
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/eksNodegroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/eksNodegroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/eksNodegroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/eksNodegroups/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/eksNodegroups",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/eksNodegroups",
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
    "resourceType": "eksNodegroups",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/eksNodegroups/{name}",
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

const LaunchTemplateSpecificationInput = z.object({
  "id": z.string().describe("Property id").nullish(),
  "name": z.string().describe("Property name").nullish(),
  "version": z.string().describe("Property version").nullish(),
});

const RemoteAccessInput = z.object({
  "ec2SshKey": z.string().describe("Property ec2SshKey").nullish(),
  "sourceSecurityGroups": z.array(z.string()).describe(
    "Property sourceSecurityGroups",
  ).nullish(),
});

const ScalingConfigInput = z.object({
  "desiredSize": z.number().int().describe("Property desiredSize").nullish(),
  "maxSize": z.number().int().describe("Property maxSize").nullish(),
  "minSize": z.number().int().describe("Property minSize").nullish(),
});

const TaintInput = z.object({
  "effect": z.string().describe("Property effect").nullish(),
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const UpdateConfigInput = z.object({
  "maxUnavailable": z.number().int().describe(
    "The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or maxUnavailablePercentage is required to have a value.The maximum number is 100.",
  ).nullish(),
  "maxUnavailablePercentage": z.number().int().describe(
    "The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or maxUnavailable is required to have a value.",
  ).nullish(),
});

const AwsEksNodegroupPropertiesInput = z.object({
  "amiType": z.string().describe("The AMI type for your node group.").nullish(),
  "arn": z.string().describe("Property arn").nullish(),
  "capacityType": z.string().describe(
    "The capacity type of your managed node group.",
  ).nullish(),
  "clusterName": z.string().describe(
    "Name of the cluster to create the node group in.",
  ).nullish(),
  "diskSize": z.number().int().describe(
    "The root device disk size (in GiB) for your node group instances.",
  ).nullish(),
  "forceUpdateEnabled": z.boolean().describe(
    "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue.",
  ).nullish(),
  "id": z.string().describe("Property id").nullish(),
  "instanceTypes": z.array(z.string()).describe(
    "Specify the instance types for a node group.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "The Kubernetes labels to be applied to the nodes in the node group when they are created.",
  ).nullish(),
  "launchTemplate": LaunchTemplateSpecificationInput.describe(
    "An object representing a node group's launch template specification. An object representing a launch template specification for AWS EKS Nodegroup.",
  ).nullish(),
  "nodeRole": z.string().describe(
    "The Amazon Resource Name (ARN) of the IAM role to associate with your node group.",
  ).nullish(),
  "nodegroupName": z.string().describe(
    "The unique name to give your node group.",
  ).nullish(),
  "releaseVersion": z.string().describe(
    "The AMI version of the Amazon EKS-optimized AMI to use with your node group.",
  ).nullish(),
  "remoteAccess": RemoteAccessInput.describe(
    "The remote access (SSH) configuration to use with your node group. An object representing a remote access configuration specification for AWS EKS Nodegroup.",
  ).nullish(),
  "scalingConfig": ScalingConfigInput.describe(
    "The scaling configuration details for the Auto Scaling group that is created for your node group. An object representing a auto scaling group specification for AWS EKS Nodegroup.",
  ).nullish(),
  "subnets": z.array(z.string()).describe(
    "The subnets to use for the Auto Scaling group that is created for your node group.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The metadata, as key-value pairs, to apply to the node group to assist with categorization and organization. Follows same schema as Labels for consistency.",
  ).nullish(),
  "taints": z.array(TaintInput).describe(
    "The Kubernetes taints to be applied to the nodes in the node group when they are created.",
  ).nullish(),
  "updateConfig": UpdateConfigInput.describe(
    "The node group update configuration. The node group update configuration.",
  ).nullish(),
  "version": z.string().describe(
    "The Kubernetes version to use for your managed nodes.",
  ).nullish(),
});

const EksNodegroupPropertiesInput = z.object({
  "awsProperties": AwsEksNodegroupPropertiesInput.describe("AWS Properties")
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

const LaunchTemplateSpecificationCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const RemoteAccessCreate: z.ZodType = z.object({
  "ec2SshKey": z.string().nullish(),
  "sourceSecurityGroups": z.array(z.string()).nullish(),
});

const ScalingConfigCreate: z.ZodType = z.object({
  "desiredSize": z.number().int().nullish(),
  "maxSize": z.number().int().nullish(),
  "minSize": z.number().int().nullish(),
});

const TaintCreate: z.ZodType = z.object({
  "effect": z.string().nullish(),
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const UpdateConfigCreate: z.ZodType = z.object({
  "maxUnavailable": z.number().int().nullish(),
  "maxUnavailablePercentage": z.number().int().nullish(),
});

const AwsEksNodegroupPropertiesCreate: z.ZodType = z.object({
  "amiType": z.string().nullish(),
  "arn": z.string().nullish(),
  "capacityType": z.string().nullish(),
  "clusterName": z.string().nullish(),
  "diskSize": z.number().int().nullish(),
  "forceUpdateEnabled": z.boolean().nullish(),
  "id": z.string().nullish(),
  "instanceTypes": z.array(z.string()).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).nullish(),
  "launchTemplate": LaunchTemplateSpecificationCreate.nullish(),
  "nodeRole": z.string().nullish(),
  "nodegroupName": z.string().nullish(),
  "releaseVersion": z.string().nullish(),
  "remoteAccess": RemoteAccessCreate.nullish(),
  "scalingConfig": ScalingConfigCreate.nullish(),
  "subnets": z.array(z.string()).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "taints": z.array(TaintCreate).nullish(),
  "updateConfig": UpdateConfigCreate.nullish(),
  "version": z.string().nullish(),
});

const EksNodegroupPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsEksNodegroupPropertiesCreate.nullish(),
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

const LaunchTemplateSpecification = z.looseObject({
  "id": z.string().describe("Property id").nullish(),
  "name": z.string().describe("Property name").nullish(),
  "version": z.string().describe("Property version").nullish(),
});

const RemoteAccess = z.looseObject({
  "ec2SshKey": z.string().describe("Property ec2SshKey").nullish(),
  "sourceSecurityGroups": z.array(z.string()).describe(
    "Property sourceSecurityGroups",
  ).nullish(),
});

const ScalingConfig = z.looseObject({
  "desiredSize": z.number().int().describe("Property desiredSize").nullish(),
  "maxSize": z.number().int().describe("Property maxSize").nullish(),
  "minSize": z.number().int().describe("Property minSize").nullish(),
});

const Taint = z.looseObject({
  "effect": z.string().describe("Property effect").nullish(),
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const UpdateConfig = z.looseObject({
  "maxUnavailable": z.number().int().describe(
    "The maximum number of nodes unavailable at once during a version update. Nodes will be updated in parallel. This value or maxUnavailablePercentage is required to have a value.The maximum number is 100.",
  ).nullish(),
  "maxUnavailablePercentage": z.number().int().describe(
    "The maximum percentage of nodes unavailable during a version update. This percentage of nodes will be updated in parallel, up to 100 nodes at once. This value or maxUnavailable is required to have a value.",
  ).nullish(),
});

const AwsEksNodegroupProperties = z.looseObject({
  "amiType": z.string().describe("The AMI type for your node group.").nullish(),
  "arn": z.string().describe("Property arn").nullish(),
  "capacityType": z.string().describe(
    "The capacity type of your managed node group.",
  ).nullish(),
  "clusterName": z.string().describe(
    "Name of the cluster to create the node group in.",
  ).nullish(),
  "diskSize": z.number().int().describe(
    "The root device disk size (in GiB) for your node group instances.",
  ).nullish(),
  "forceUpdateEnabled": z.boolean().describe(
    "Force the update if the existing node group's pods are unable to be drained due to a pod disruption budget issue.",
  ).nullish(),
  "id": z.string().describe("Property id").nullish(),
  "instanceTypes": z.array(z.string()).describe(
    "Specify the instance types for a node group.",
  ).nullish(),
  "labels": z.record(z.string(), z.string().nullable()).describe(
    "The Kubernetes labels to be applied to the nodes in the node group when they are created.",
  ).nullish(),
  "launchTemplate": LaunchTemplateSpecification.describe(
    "An object representing a node group's launch template specification. An object representing a launch template specification for AWS EKS Nodegroup.",
  ).nullish(),
  "nodeRole": z.string().describe(
    "The Amazon Resource Name (ARN) of the IAM role to associate with your node group.",
  ).nullish(),
  "nodegroupName": z.string().describe(
    "The unique name to give your node group.",
  ).nullish(),
  "releaseVersion": z.string().describe(
    "The AMI version of the Amazon EKS-optimized AMI to use with your node group.",
  ).nullish(),
  "remoteAccess": RemoteAccess.describe(
    "The remote access (SSH) configuration to use with your node group. An object representing a remote access configuration specification for AWS EKS Nodegroup.",
  ).nullish(),
  "scalingConfig": ScalingConfig.describe(
    "The scaling configuration details for the Auto Scaling group that is created for your node group. An object representing a auto scaling group specification for AWS EKS Nodegroup.",
  ).nullish(),
  "subnets": z.array(z.string()).describe(
    "The subnets to use for the Auto Scaling group that is created for your node group.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The metadata, as key-value pairs, to apply to the node group to assist with categorization and organization. Follows same schema as Labels for consistency.",
  ).nullish(),
  "taints": z.array(Taint).describe(
    "The Kubernetes taints to be applied to the nodes in the node group when they are created.",
  ).nullish(),
  "updateConfig": UpdateConfig.describe(
    "The node group update configuration. The node group update configuration.",
  ).nullish(),
  "version": z.string().describe(
    "The Kubernetes version to use for your managed nodes.",
  ).nullish(),
});

const EksNodegroupProperties = z.looseObject({
  "awsProperties": AwsEksNodegroupProperties.describe("AWS Properties")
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

const EksNodegroup = z.looseObject({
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
  "properties": EksNodegroupProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": EksNodegroupPropertiesCreate.nullish(),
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
    "Name of the eks-nodegroup (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": EksNodegroupPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/eksNodegroups. Registered at `@swamp/azure/awsconnector/eks-nodegroup`. */
export const model = {
  type: "@swamp/azure/awsconnector/eks-nodegroup",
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
        "Microsoft.AwsConnector/eksNodegroups as last read from Azure",
      schema: EksNodegroup,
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
      description: "A eks-nodegroup found by list, named from its ARM ID",
      schema: EksNodegroup,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the eks-nodegroup, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a EksNodegroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the eks-nodegroup is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a EksNodegroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a EksNodegroup",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List eks-nodegroup resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
