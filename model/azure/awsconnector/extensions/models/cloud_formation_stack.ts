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

// Auto-generated extension model for @swamp/azure/awsconnector/cloud-formation-stack
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/cloudFormationStacks.
 *
 * Get a CloudFormationStack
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStacks/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStacks/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStacks/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStacks/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStacks",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/cloudFormationStacks",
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
    "resourceType": "cloudFormationStacks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/cloudFormationStacks/{name}",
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

const OutputInput = z.object({
  "description": z.string().describe("Property description").nullish(),
  "exportName": z.string().describe("Property exportName").nullish(),
  "outputKey": z.string().describe("Property outputKey").nullish(),
  "outputValue": z.string().describe("Property outputValue").nullish(),
});

const TagInput = z.object({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const AwsCloudFormationStackPropertiesInput = z.object({
  "capabilities": z.array(z.string()).describe("Property capabilities")
    .nullish(),
  "changeSetId": z.string().describe("Property changeSetId").nullish(),
  "creationTime": z.string().describe("Property creationTime").nullish(),
  "description": z.string().describe("Property description").nullish(),
  "disableRollback": z.boolean().describe("Property disableRollback").nullish(),
  "enableTerminationProtection": z.boolean().describe(
    "Property enableTerminationProtection",
  ).nullish(),
  "lastUpdateTime": z.string().describe("Property lastUpdateTime").nullish(),
  "notificationARNs": z.array(z.string()).describe("Property notificationARNs")
    .nullish(),
  "outputs": z.array(OutputInput).describe("Property outputs").nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Property parameters",
  ).nullish(),
  "parentId": z.string().describe("Property parentId").nullish(),
  "roleARN": z.string().describe("Property roleARN").nullish(),
  "rootId": z.string().describe("Property rootId").nullish(),
  "stackId": z.string().describe("Property stackId").nullish(),
  "stackName": z.string().describe("Property stackName").nullish(),
  "stackPolicyBody": z.unknown().describe("Property stackPolicyBody").nullish(),
  "stackPolicyURL": z.string().describe("Property stackPolicyURL").nullish(),
  "stackStatus": z.string().describe(
    "Property stackStatus Known values: CREATE_COMPLETE, CREATE_FAILED, CREATE_IN_PROGRESS, DELETE_COMPLETE, DELETE_FAILED, DELETE_IN_PROGRESS, IMPORT_COMPLETE, IMPORT_IN_PROGRESS, IMPORT_ROLLBACK_COMPLETE, IMPORT_ROLLBACK_FAILED, IMPORT_ROLLBACK_IN_PROGRESS, REVIEW_IN_PROGRESS, ROLLBACK_COMPLETE, ROLLBACK_FAILED, ROLLBACK_IN_PROGRESS, UPDATE_COMPLETE, UPDATE_COMPLETE_CLEANUP_IN_PROGRESS, UPDATE_FAILED, UPDATE_IN_PROGRESS, UPDATE_ROLLBACK_COMPLETE, UPDATE_ROLLBACK_COMPLETE_CLEANUP_IN_PROGRESS, UPDATE_ROLLBACK_FAILED, UPDATE_ROLLBACK_IN_PROGRESS.",
  ).nullish(),
  "stackStatusReason": z.string().describe("Property stackStatusReason")
    .nullish(),
  "tags": z.array(TagInput).describe("Property tags").nullish(),
  "templateBody": z.unknown().describe("Property templateBody").nullish(),
  "templateURL": z.string().describe("Property templateURL").nullish(),
  "timeoutInMinutes": z.number().int().describe("Property timeoutInMinutes")
    .nullish(),
});

const CloudFormationStackPropertiesInput = z.object({
  "awsProperties": AwsCloudFormationStackPropertiesInput.describe(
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

const OutputCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "exportName": z.string().nullish(),
  "outputKey": z.string().nullish(),
  "outputValue": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const AwsCloudFormationStackPropertiesCreate: z.ZodType = z.object({
  "capabilities": z.array(z.string()).nullish(),
  "changeSetId": z.string().nullish(),
  "creationTime": z.string().nullish(),
  "description": z.string().nullish(),
  "disableRollback": z.boolean().nullish(),
  "enableTerminationProtection": z.boolean().nullish(),
  "lastUpdateTime": z.string().nullish(),
  "notificationARNs": z.array(z.string()).nullish(),
  "outputs": z.array(OutputCreate).nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).nullish(),
  "parentId": z.string().nullish(),
  "roleARN": z.string().nullish(),
  "rootId": z.string().nullish(),
  "stackId": z.string().nullish(),
  "stackName": z.string().nullish(),
  "stackPolicyBody": z.unknown().nullish(),
  "stackPolicyURL": z.string().nullish(),
  "stackStatus": z.string().nullish(),
  "stackStatusReason": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "templateBody": z.unknown().nullish(),
  "templateURL": z.string().nullish(),
  "timeoutInMinutes": z.number().int().nullish(),
});

const CloudFormationStackPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsCloudFormationStackPropertiesCreate.nullish(),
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

const Output = z.looseObject({
  "description": z.string().describe("Property description").nullish(),
  "exportName": z.string().describe("Property exportName").nullish(),
  "outputKey": z.string().describe("Property outputKey").nullish(),
  "outputValue": z.string().describe("Property outputValue").nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe("Property key").nullish(),
  "value": z.string().describe("Property value").nullish(),
});

const AwsCloudFormationStackProperties = z.looseObject({
  "capabilities": z.array(z.string()).describe("Property capabilities")
    .nullish(),
  "changeSetId": z.string().describe("Property changeSetId").nullish(),
  "creationTime": z.string().describe("Property creationTime").nullish(),
  "description": z.string().describe("Property description").nullish(),
  "disableRollback": z.boolean().describe("Property disableRollback").nullish(),
  "enableTerminationProtection": z.boolean().describe(
    "Property enableTerminationProtection",
  ).nullish(),
  "lastUpdateTime": z.string().describe("Property lastUpdateTime").nullish(),
  "notificationARNs": z.array(z.string()).describe("Property notificationARNs")
    .nullish(),
  "outputs": z.array(Output).describe("Property outputs").nullish(),
  "parameters": z.record(z.string(), z.string().nullable()).describe(
    "Property parameters",
  ).nullish(),
  "parentId": z.string().describe("Property parentId").nullish(),
  "roleARN": z.string().describe("Property roleARN").nullish(),
  "rootId": z.string().describe("Property rootId").nullish(),
  "stackId": z.string().describe("Property stackId").nullish(),
  "stackName": z.string().describe("Property stackName").nullish(),
  "stackPolicyBody": z.unknown().describe("Property stackPolicyBody").nullish(),
  "stackPolicyURL": z.string().describe("Property stackPolicyURL").nullish(),
  "stackStatus": z.string().describe("Property stackStatus").nullish(),
  "stackStatusReason": z.string().describe("Property stackStatusReason")
    .nullish(),
  "tags": z.array(Tag).describe("Property tags").nullish(),
  "templateBody": z.unknown().describe("Property templateBody").nullish(),
  "templateURL": z.string().describe("Property templateURL").nullish(),
  "timeoutInMinutes": z.number().int().describe("Property timeoutInMinutes")
    .nullish(),
});

const CloudFormationStackProperties = z.looseObject({
  "awsProperties": AwsCloudFormationStackProperties.describe("AWS Properties")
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

const CloudFormationStack = z.looseObject({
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
  "properties": CloudFormationStackProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": CloudFormationStackPropertiesCreate.nullish(),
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
    "Name of the cloud-formation-stack (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": CloudFormationStackPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/cloudFormationStacks. Registered at `@swamp/azure/awsconnector/cloud-formation-stack`. */
export const model = {
  type: "@swamp/azure/awsconnector/cloud-formation-stack",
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
        "Microsoft.AwsConnector/cloudFormationStacks as last read from Azure",
      schema: CloudFormationStack,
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
        "A cloud-formation-stack found by list, named from its ARM ID",
      schema: CloudFormationStack,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the cloud-formation-stack, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a CloudFormationStack",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the cloud-formation-stack is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a CloudFormationStack",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a CloudFormationStack",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List cloud-formation-stack resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
