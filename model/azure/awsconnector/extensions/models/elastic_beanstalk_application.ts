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

// Auto-generated extension model for @swamp/azure/awsconnector/elastic-beanstalk-application
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/elasticBeanstalkApplications.
 *
 * Get a ElasticBeanstalkApplication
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkApplications/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkApplications/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkApplications/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkApplications/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkApplications",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/elasticBeanstalkApplications",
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
    "resourceType": "elasticBeanstalkApplications",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticBeanstalkApplications/{name}",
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

const MaxAgeRuleInput = z.object({
  "deleteSourceFromS3": z.boolean().describe(
    "Set to true to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specify true to apply the rule, or false to disable it.",
  ).nullish(),
  "maxAgeInDays": z.number().int().describe(
    "Specify the number of days to retain an application versions.",
  ).nullish(),
});

const MaxCountRuleInput = z.object({
  "deleteSourceFromS3": z.boolean().describe(
    "Set to true to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specify true to apply the rule, or false to disable it.",
  ).nullish(),
  "maxCount": z.number().int().describe(
    "Specify the maximum number of application versions to retain.",
  ).nullish(),
});

const ApplicationVersionLifecycleConfigInput = z.object({
  "maxAgeRule": MaxAgeRuleInput.describe(
    "Specify a max age rule to restrict the length of time that application versions are retained for an application.",
  ).nullish(),
  "maxCountRule": MaxCountRuleInput.describe(
    "Specify a max count rule to restrict the number of application versions that are retained for an application.",
  ).nullish(),
});

const ApplicationResourceLifecycleConfigInput = z.object({
  "serviceRole": z.string().describe(
    "The ARN of an IAM service role that Elastic Beanstalk has permission to assume. The ServiceRole property is required the first time that you provide a ResourceLifecycleConfig for the application. After you provide it once, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again. You can, however, specify it in subsequent updates to change the Service Role to another value.",
  ).nullish(),
  "versionLifecycleConfig": ApplicationVersionLifecycleConfigInput.describe(
    "Defines lifecycle settings for application versions.",
  ).nullish(),
});

const AwsElasticBeanstalkApplicationPropertiesInput = z.object({
  "applicationName": z.string().describe(
    "A name for the Elastic Beanstalk application. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the application name.",
  ).nullish(),
  "description": z.string().describe("Your description of the application.")
    .nullish(),
  "resourceLifecycleConfig": ApplicationResourceLifecycleConfigInput.describe(
    "Specifies an application resource lifecycle configuration to prevent your application from accumulating too many versions.",
  ).nullish(),
});

const ElasticBeanstalkApplicationPropertiesInput = z.object({
  "awsProperties": AwsElasticBeanstalkApplicationPropertiesInput.describe(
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

const MaxAgeRuleCreate: z.ZodType = z.object({
  "deleteSourceFromS3": z.boolean().nullish(),
  "enabled": z.boolean().nullish(),
  "maxAgeInDays": z.number().int().nullish(),
});

const MaxCountRuleCreate: z.ZodType = z.object({
  "deleteSourceFromS3": z.boolean().nullish(),
  "enabled": z.boolean().nullish(),
  "maxCount": z.number().int().nullish(),
});

const ApplicationVersionLifecycleConfigCreate: z.ZodType = z.object({
  "maxAgeRule": MaxAgeRuleCreate.nullish(),
  "maxCountRule": MaxCountRuleCreate.nullish(),
});

const ApplicationResourceLifecycleConfigCreate: z.ZodType = z.object({
  "serviceRole": z.string().nullish(),
  "versionLifecycleConfig": ApplicationVersionLifecycleConfigCreate.nullish(),
});

const AwsElasticBeanstalkApplicationPropertiesCreate: z.ZodType = z.object({
  "applicationName": z.string().nullish(),
  "description": z.string().nullish(),
  "resourceLifecycleConfig": ApplicationResourceLifecycleConfigCreate.nullish(),
});

const ElasticBeanstalkApplicationPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsElasticBeanstalkApplicationPropertiesCreate.nullish(),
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

const MaxAgeRule = z.looseObject({
  "deleteSourceFromS3": z.boolean().describe(
    "Set to true to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specify true to apply the rule, or false to disable it.",
  ).nullish(),
  "maxAgeInDays": z.number().int().describe(
    "Specify the number of days to retain an application versions.",
  ).nullish(),
});

const MaxCountRule = z.looseObject({
  "deleteSourceFromS3": z.boolean().describe(
    "Set to true to delete a version's source bundle from Amazon S3 when Elastic Beanstalk deletes the application version.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Specify true to apply the rule, or false to disable it.",
  ).nullish(),
  "maxCount": z.number().int().describe(
    "Specify the maximum number of application versions to retain.",
  ).nullish(),
});

const ApplicationVersionLifecycleConfig = z.looseObject({
  "maxAgeRule": MaxAgeRule.describe(
    "Specify a max age rule to restrict the length of time that application versions are retained for an application.",
  ).nullish(),
  "maxCountRule": MaxCountRule.describe(
    "Specify a max count rule to restrict the number of application versions that are retained for an application.",
  ).nullish(),
});

const ApplicationResourceLifecycleConfig = z.looseObject({
  "serviceRole": z.string().describe(
    "The ARN of an IAM service role that Elastic Beanstalk has permission to assume. The ServiceRole property is required the first time that you provide a ResourceLifecycleConfig for the application. After you provide it once, Elastic Beanstalk persists the Service Role with the application, and you don't need to specify it again. You can, however, specify it in subsequent updates to change the Service Role to another value.",
  ).nullish(),
  "versionLifecycleConfig": ApplicationVersionLifecycleConfig.describe(
    "Defines lifecycle settings for application versions.",
  ).nullish(),
});

const AwsElasticBeanstalkApplicationProperties = z.looseObject({
  "applicationName": z.string().describe(
    "A name for the Elastic Beanstalk application. If you don't specify a name, AWS CloudFormation generates a unique physical ID and uses that ID for the application name.",
  ).nullish(),
  "description": z.string().describe("Your description of the application.")
    .nullish(),
  "resourceLifecycleConfig": ApplicationResourceLifecycleConfig.describe(
    "Specifies an application resource lifecycle configuration to prevent your application from accumulating too many versions.",
  ).nullish(),
});

const ElasticBeanstalkApplicationProperties = z.looseObject({
  "awsProperties": AwsElasticBeanstalkApplicationProperties.describe(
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

const ElasticBeanstalkApplication = z.looseObject({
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
  "properties": ElasticBeanstalkApplicationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ElasticBeanstalkApplicationPropertiesCreate.nullish(),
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
    "Name of the elastic-beanstalk-application (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ElasticBeanstalkApplicationPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/elasticBeanstalkApplications. Registered at `@swamp/azure/awsconnector/elastic-beanstalk-application`. */
export const model = {
  type: "@swamp/azure/awsconnector/elastic-beanstalk-application",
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
        "Microsoft.AwsConnector/elasticBeanstalkApplications as last read from Azure",
      schema: ElasticBeanstalkApplication,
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
        "A elastic-beanstalk-application found by list, named from its ARM ID",
      schema: ElasticBeanstalkApplication,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-beanstalk-application, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ElasticBeanstalkApplication",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-beanstalk-application is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ElasticBeanstalkApplication",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ElasticBeanstalkApplication",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-beanstalk-application resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
