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

// Auto-generated extension model for @swamp/azure/awsconnector/ssm-parameter
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/ssmParameters.
 *
 * Get a SsmParameter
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmParameters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmParameters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmParameters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmParameters/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmParameters",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/ssmParameters",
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
    "resourceType": "ssmParameters",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/ssmParameters/{name}",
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

const AwsSsmParameterPropertiesInput = z.object({
  "allowedPattern": z.string().describe(
    "A regular expression used to validate the parameter value. For example, for ``String`` types with values restricted to numbers, you can specify the following: ``AllowedPattern=^\\d+$``",
  ).nullish(),
  "dataType": z.string().describe(
    "The data type of the parameter, such as ``text`` or ``aws:ec2:image``. The default is ``text``. Known values: aws:ec2:image, text.",
  ).nullish(),
  "description": z.string().describe("Information about the parameter.")
    .nullish(),
  "name": z.string().describe(
    "The name of the parameter.  The maximum length constraint listed below includes capacity for additional system attributes that aren't part of the name. The maximum length for a parameter name, including the full length of the parameter Amazon Resource Name (ARN), is 1011 characters. For example, the length of the following parameter name is 65 characters, not 20 characters: ``arn:aws:ssm:us-east-2:111222333444:parameter/ExampleParameterName``",
  ).nullish(),
  "policies": z.string().describe(
    "Information about the policies assigned to a parameter.  [Assigning parameter policies](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html) in the *User Guide*.",
  ).nullish(),
  "tags": z.unknown().describe(
    "Optional metadata that you assign to a resource in the form of an arbitrary set of tags (key-value pairs). Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a SYS parameter to identify the type of resource to which it applies, the environment, or the type of configuration data referenced by the parameter.",
  ).nullish(),
  "tier": z.string().describe(
    "The parameter tier. Known values: Advanced, Intelligent-Tiering, Standard.",
  ).nullish(),
  "type": z.string().describe(
    "The type of parameter. Known values: String, StringList.",
  ).nullish(),
  "value": z.string().describe(
    "The parameter value.  If type is ``StringList``, the system returns a comma-separated string with no spaces between commas in the ``Value`` field.",
  ).nullish(),
});

const SsmParameterPropertiesInput = z.object({
  "awsProperties": AwsSsmParameterPropertiesInput.describe("AWS Properties")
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

const AwsSsmParameterPropertiesCreate: z.ZodType = z.object({
  "allowedPattern": z.string().nullish(),
  "dataType": z.string().nullish(),
  "description": z.string().nullish(),
  "name": z.string().nullish(),
  "policies": z.string().nullish(),
  "tags": z.unknown().nullish(),
  "tier": z.string().nullish(),
  "type": z.string().nullish(),
  "value": z.string().nullish(),
});

const SsmParameterPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsSsmParameterPropertiesCreate.nullish(),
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

const AwsSsmParameterProperties = z.looseObject({
  "allowedPattern": z.string().describe(
    "A regular expression used to validate the parameter value. For example, for ``String`` types with values restricted to numbers, you can specify the following: ``AllowedPattern=^\\d+$``",
  ).nullish(),
  "dataType": z.string().describe(
    "The data type of the parameter, such as ``text`` or ``aws:ec2:image``. The default is ``text``.",
  ).nullish(),
  "description": z.string().describe("Information about the parameter.")
    .nullish(),
  "name": z.string().describe(
    "The name of the parameter.  The maximum length constraint listed below includes capacity for additional system attributes that aren't part of the name. The maximum length for a parameter name, including the full length of the parameter Amazon Resource Name (ARN), is 1011 characters. For example, the length of the following parameter name is 65 characters, not 20 characters: ``arn:aws:ssm:us-east-2:111222333444:parameter/ExampleParameterName``",
  ).nullish(),
  "policies": z.string().describe(
    "Information about the policies assigned to a parameter.  [Assigning parameter policies](https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-policies.html) in the *User Guide*.",
  ).nullish(),
  "tags": z.unknown().describe(
    "Optional metadata that you assign to a resource in the form of an arbitrary set of tags (key-value pairs). Tags enable you to categorize a resource in different ways, such as by purpose, owner, or environment. For example, you might want to tag a SYS parameter to identify the type of resource to which it applies, the environment, or the type of configuration data referenced by the parameter.",
  ).nullish(),
  "tier": z.string().describe("The parameter tier.").nullish(),
  "type": z.string().describe("The type of parameter.").nullish(),
  "value": z.string().describe(
    "The parameter value.  If type is ``StringList``, the system returns a comma-separated string with no spaces between commas in the ``Value`` field.",
  ).nullish(),
});

const SsmParameterProperties = z.looseObject({
  "awsProperties": AwsSsmParameterProperties.describe("AWS Properties")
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

const SsmParameter = z.looseObject({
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
  "properties": SsmParameterProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": SsmParameterPropertiesCreate.nullish(),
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
    "Name of the ssm-parameter (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": SsmParameterPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/ssmParameters. Registered at `@swamp/azure/awsconnector/ssm-parameter`. */
export const model = {
  type: "@swamp/azure/awsconnector/ssm-parameter",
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
        "Microsoft.AwsConnector/ssmParameters as last read from Azure",
      schema: SsmParameter,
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
      description: "A ssm-parameter found by list, named from its ARM ID",
      schema: SsmParameter,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the ssm-parameter, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a SsmParameter",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the ssm-parameter is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a SsmParameter",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a SsmParameter",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List ssm-parameter resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
