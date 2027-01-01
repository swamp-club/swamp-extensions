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

// Auto-generated extension model for @swamp/azure/awsconnector/elastic-beanstalk-environment
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/elasticBeanstalkEnvironments.
 *
 * Get a ElasticBeanstalkEnvironment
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkEnvironments/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkEnvironments/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkEnvironments/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkEnvironments/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkEnvironments",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/elasticBeanstalkEnvironments",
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
    "resourceType": "elasticBeanstalkEnvironments",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkEnvironments/{name}",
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

const OptionSettingInput = z.object({
  "namespace": z.string().describe(
    "A unique namespace that identifies the option's associated AWS resource.",
  ).nullish(),
  "optionName": z.string().describe("The name of the configuration option.")
    .nullish(),
  "resourceName": z.string().describe(
    "A unique resource name for the option setting. Use it for a time–based scaling configuration option.",
  ).nullish(),
  "value": z.string().describe(
    "The current value for the configuration option.",
  ).nullish(),
});

const TagInput = z.object({
  "key": z.string().describe("The key name of the tag.").nullish(),
  "value": z.string().describe("The value for the tag.").nullish(),
});

const TierInput = z.object({
  "name": z.string().describe("The name of this environment tier.").nullish(),
  "type": z.string().describe("The type of this environment tier.").nullish(),
  "version": z.string().describe(
    "The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.",
  ).nullish(),
});

const AwsElasticBeanstalkEnvironmentPropertiesInput = z.object({
  "applicationName": z.string().describe(
    "The name of the application that is associated with this environment.",
  ).nullish(),
  "cnamePrefix": z.string().describe(
    "If specified, the environment attempts to use this value as the prefix for the CNAME in your Elastic Beanstalk environment URL. If not specified, the CNAME is generated automatically by appending a random alphanumeric string to the environment name.",
  ).nullish(),
  "description": z.string().describe("Your description for this environment.")
    .nullish(),
  "endpointURL": z.string().describe("Property endpointURL").nullish(),
  "environmentName": z.string().describe("A unique name for the environment.")
    .nullish(),
  "operationsRole": z.string().describe(
    "The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment's operations role.",
  ).nullish(),
  "optionSettings": z.array(OptionSettingInput).describe(
    "Key-value pairs defining configuration options for this environment, such as the instance type.",
  ).nullish(),
  "platformArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the custom platform to use with the environment.",
  ).nullish(),
  "solutionStackName": z.string().describe(
    "The name of an Elastic Beanstalk solution stack (platform version) to use with the environment.",
  ).nullish(),
  "tags": z.array(TagInput).describe(
    "Specifies the tags applied to resources in the environment.",
  ).nullish(),
  "templateName": z.string().describe(
    "The name of the Elastic Beanstalk configuration template to use with the environment.",
  ).nullish(),
  "tier": TierInput.describe(
    "Specifies the tier to use in creating this environment. The environment tier that you choose determines whether Elastic Beanstalk provisions resources to support a web application that handles HTTP(S) requests or a web application that handles background-processing tasks.",
  ).nullish(),
  "versionLabel": z.string().describe(
    "The name of the application version to deploy.",
  ).nullish(),
});

const ElasticBeanstalkEnvironmentPropertiesInput = z.object({
  "awsProperties": AwsElasticBeanstalkEnvironmentPropertiesInput.describe(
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

const OptionSettingCreate: z.ZodType = z.object({
  "namespace": z.string().nullish(),
  "optionName": z.string().nullish(),
  "resourceName": z.string().nullish(),
  "value": z.string().nullish(),
});

const TagCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const TierCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
  "version": z.string().nullish(),
});

const AwsElasticBeanstalkEnvironmentPropertiesCreate: z.ZodType = z.object({
  "applicationName": z.string().nullish(),
  "cnamePrefix": z.string().nullish(),
  "description": z.string().nullish(),
  "endpointURL": z.string().nullish(),
  "environmentName": z.string().nullish(),
  "operationsRole": z.string().nullish(),
  "optionSettings": z.array(OptionSettingCreate).nullish(),
  "platformArn": z.string().nullish(),
  "solutionStackName": z.string().nullish(),
  "tags": z.array(TagCreate).nullish(),
  "templateName": z.string().nullish(),
  "tier": TierCreate.nullish(),
  "versionLabel": z.string().nullish(),
});

const ElasticBeanstalkEnvironmentPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsElasticBeanstalkEnvironmentPropertiesCreate.nullish(),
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

const OptionSetting = z.looseObject({
  "namespace": z.string().describe(
    "A unique namespace that identifies the option's associated AWS resource.",
  ).nullish(),
  "optionName": z.string().describe("The name of the configuration option.")
    .nullish(),
  "resourceName": z.string().describe(
    "A unique resource name for the option setting. Use it for a time–based scaling configuration option.",
  ).nullish(),
  "value": z.string().describe(
    "The current value for the configuration option.",
  ).nullish(),
});

const Tag = z.looseObject({
  "key": z.string().describe("The key name of the tag.").nullish(),
  "value": z.string().describe("The value for the tag.").nullish(),
});

const Tier = z.looseObject({
  "name": z.string().describe("The name of this environment tier.").nullish(),
  "type": z.string().describe("The type of this environment tier.").nullish(),
  "version": z.string().describe(
    "The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.",
  ).nullish(),
});

const AwsElasticBeanstalkEnvironmentProperties = z.looseObject({
  "applicationName": z.string().describe(
    "The name of the application that is associated with this environment.",
  ).nullish(),
  "cnamePrefix": z.string().describe(
    "If specified, the environment attempts to use this value as the prefix for the CNAME in your Elastic Beanstalk environment URL. If not specified, the CNAME is generated automatically by appending a random alphanumeric string to the environment name.",
  ).nullish(),
  "description": z.string().describe("Your description for this environment.")
    .nullish(),
  "endpointURL": z.string().describe("Property endpointURL").nullish(),
  "environmentName": z.string().describe("A unique name for the environment.")
    .nullish(),
  "operationsRole": z.string().describe(
    "The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment's operations role.",
  ).nullish(),
  "optionSettings": z.array(OptionSetting).describe(
    "Key-value pairs defining configuration options for this environment, such as the instance type.",
  ).nullish(),
  "platformArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the custom platform to use with the environment.",
  ).nullish(),
  "solutionStackName": z.string().describe(
    "The name of an Elastic Beanstalk solution stack (platform version) to use with the environment.",
  ).nullish(),
  "tags": z.array(Tag).describe(
    "Specifies the tags applied to resources in the environment.",
  ).nullish(),
  "templateName": z.string().describe(
    "The name of the Elastic Beanstalk configuration template to use with the environment.",
  ).nullish(),
  "tier": Tier.describe(
    "Specifies the tier to use in creating this environment. The environment tier that you choose determines whether Elastic Beanstalk provisions resources to support a web application that handles HTTP(S) requests or a web application that handles background-processing tasks.",
  ).nullish(),
  "versionLabel": z.string().describe(
    "The name of the application version to deploy.",
  ).nullish(),
});

const ElasticBeanstalkEnvironmentProperties = z.looseObject({
  "awsProperties": AwsElasticBeanstalkEnvironmentProperties.describe(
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

const ElasticBeanstalkEnvironment = z.looseObject({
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
  "properties": ElasticBeanstalkEnvironmentProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ElasticBeanstalkEnvironmentPropertiesCreate.nullish(),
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
    "Name of the elastic-beanstalk-environment (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ElasticBeanstalkEnvironmentPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/elasticBeanstalkEnvironments. Registered at `@swamp/azure/awsconnector/elastic-beanstalk-environment`. */
export const model = {
  type: "@swamp/azure/awsconnector/elastic-beanstalk-environment",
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
        "Microsoft.AwsConnector/elasticBeanstalkEnvironments as last read from Azure",
      schema: ElasticBeanstalkEnvironment,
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
        "A elastic-beanstalk-environment found by list, named from its ARM ID",
      schema: ElasticBeanstalkEnvironment,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-beanstalk-environment, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ElasticBeanstalkEnvironment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-beanstalk-environment is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ElasticBeanstalkEnvironment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ElasticBeanstalkEnvironment",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-beanstalk-environment resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
