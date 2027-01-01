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

// Auto-generated extension model for @swamp/azure/awsconnector/wafv2-logging-configuration
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/wafv2LoggingConfigurations.
 *
 * Get a Wafv2LoggingConfiguration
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/wafv2LoggingConfigurations/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/wafv2LoggingConfigurations/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/wafv2LoggingConfigurations/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/wafv2LoggingConfigurations/{name}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/wafv2LoggingConfigurations",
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
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/wafv2LoggingConfigurations",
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
    "resourceType": "wafv2LoggingConfigurations",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/wafv2LoggingConfigurations/{name}",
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

const ActionConditionModelPropertiesInput = z.object({
  "action": z.string().describe(
    "Logic to apply to the filtering conditions. You can specify that, in order to satisfy the filter, a log must match all conditions or must match at least one condition. Known values: ALLOW, BLOCK, CAPTCHA, CHALLENGE, COUNT, EXCLUDED_AS_COUNT.",
  ).nullish(),
});

const LabelNameConditionModelPropertiesInput = z.object({
  "labelName": z.string().describe(
    "The label name that a log record must contain in order to meet the condition. This must be a fully qualified label name. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label.",
  ).nullish(),
});

const ConditionInput = z.object({
  "actionCondition": ActionConditionModelPropertiesInput.describe(
    "A single action condition.",
  ).nullish(),
  "labelNameCondition": LabelNameConditionModelPropertiesInput.describe(
    "A single label name condition.",
  ).nullish(),
});

const FilterInput = z.object({
  "behavior": z.string().describe(
    "How to handle logs that satisfy the filter's conditions and requirement. Known values: DROP, KEEP.",
  ).nullish(),
  "conditions": z.array(ConditionInput).describe(
    "Match conditions for the filter.",
  ).nullish(),
  "requirement": z.string().describe(
    "Logic to apply to the filtering conditions. You can specify that, in order to satisfy the filter, a log must match all conditions or must match at least one condition. Known values: MEETS_ALL, MEETS_ANY.",
  ).nullish(),
});

const LoggingFilterModelPropertiesInput = z.object({
  "defaultBehavior": z.string().describe(
    "Default handling for logs that don't match any of the specified filtering conditions. Known values: DROP, KEEP.",
  ).nullish(),
  "filters": z.array(FilterInput).describe(
    "The filters that you want to apply to the logs.",
  ).nullish(),
});

const SingleHeaderModelPropertiesInput = z.object({
  "name": z.string().describe("The name of the query header to inspect.")
    .nullish(),
});

const FieldToMatchInput = z.object({
  "method": z.unknown().describe(
    "Inspect the HTTP method. The method indicates the type of operation that the request is asking the origin to perform.",
  ).nullish(),
  "queryString": z.unknown().describe(
    "Inspect the query string. This is the part of a URL that appears after a ? character, if any.",
  ).nullish(),
  "singleHeader": SingleHeaderModelPropertiesInput.describe(
    "Inspect a single header. Provide the name of the header to inspect, for example, User-Agent or Referer. This setting isn't case sensitive.",
  ).nullish(),
  "uriPath": z.unknown().describe(
    "Inspect the request URI path. This is the part of a web request that identifies a resource, for example, /images/daily-ad.jpg.",
  ).nullish(),
});

const AwsWafv2LoggingConfigurationPropertiesInput = z.object({
  "logDestinationConfigs": z.array(z.string()).describe(
    "The Amazon Resource Names (ARNs) of the logging destinations that you want to associate with the web ACL.",
  ).nullish(),
  "loggingFilter": LoggingFilterModelPropertiesInput.describe(
    "Filtering that specifies which web requests are kept in the logs and which are dropped. You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation.",
  ).nullish(),
  "managedByFirewallManager": z.boolean().describe(
    "Indicates whether the logging configuration was created by AWS Firewall Manager, as part of an AWS WAF policy configuration. If true, only Firewall Manager can modify or delete the configuration.",
  ).nullish(),
  "redactedFields": z.array(FieldToMatchInput).describe(
    "The parts of the request that you want to keep out of the logs. For example, if you redact the HEADER field, the HEADER field in the firehose will be xxx.",
  ).nullish(),
  "resourceArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the web ACL that you want to associate with LogDestinationConfigs.",
  ).nullish(),
});

const Wafv2LoggingConfigurationPropertiesInput = z.object({
  "awsProperties": AwsWafv2LoggingConfigurationPropertiesInput.describe(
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

const ActionConditionModelPropertiesCreate: z.ZodType = z.object({
  "action": z.string().nullish(),
});

const LabelNameConditionModelPropertiesCreate: z.ZodType = z.object({
  "labelName": z.string().nullish(),
});

const ConditionCreate: z.ZodType = z.object({
  "actionCondition": ActionConditionModelPropertiesCreate.nullish(),
  "labelNameCondition": LabelNameConditionModelPropertiesCreate.nullish(),
});

const FilterCreate: z.ZodType = z.object({
  "behavior": z.string().nullish(),
  "conditions": z.array(ConditionCreate).nullish(),
  "requirement": z.string().nullish(),
});

const LoggingFilterModelPropertiesCreate: z.ZodType = z.object({
  "defaultBehavior": z.string().nullish(),
  "filters": z.array(FilterCreate).nullish(),
});

const SingleHeaderModelPropertiesCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const FieldToMatchCreate: z.ZodType = z.object({
  "method": z.unknown().nullish(),
  "queryString": z.unknown().nullish(),
  "singleHeader": SingleHeaderModelPropertiesCreate.nullish(),
  "uriPath": z.unknown().nullish(),
});

const AwsWafv2LoggingConfigurationPropertiesCreate: z.ZodType = z.object({
  "logDestinationConfigs": z.array(z.string()).nullish(),
  "loggingFilter": LoggingFilterModelPropertiesCreate.nullish(),
  "managedByFirewallManager": z.boolean().nullish(),
  "redactedFields": z.array(FieldToMatchCreate).nullish(),
  "resourceArn": z.string().nullish(),
});

const Wafv2LoggingConfigurationPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsWafv2LoggingConfigurationPropertiesCreate.nullish(),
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

const ActionConditionModelProperties = z.looseObject({
  "action": z.string().describe(
    "Logic to apply to the filtering conditions. You can specify that, in order to satisfy the filter, a log must match all conditions or must match at least one condition.",
  ).nullish(),
});

const LabelNameConditionModelProperties = z.looseObject({
  "labelName": z.string().describe(
    "The label name that a log record must contain in order to meet the condition. This must be a fully qualified label name. Fully qualified labels have a prefix, optional namespaces, and label name. The prefix identifies the rule group or web ACL context of the rule that added the label.",
  ).nullish(),
});

const Condition = z.looseObject({
  "actionCondition": ActionConditionModelProperties.describe(
    "A single action condition.",
  ).nullish(),
  "labelNameCondition": LabelNameConditionModelProperties.describe(
    "A single label name condition.",
  ).nullish(),
});

const Filter = z.looseObject({
  "behavior": z.string().describe(
    "How to handle logs that satisfy the filter's conditions and requirement.",
  ).nullish(),
  "conditions": z.array(Condition).describe("Match conditions for the filter.")
    .nullish(),
  "requirement": z.string().describe(
    "Logic to apply to the filtering conditions. You can specify that, in order to satisfy the filter, a log must match all conditions or must match at least one condition.",
  ).nullish(),
});

const LoggingFilterModelProperties = z.looseObject({
  "defaultBehavior": z.string().describe(
    "Default handling for logs that don't match any of the specified filtering conditions.",
  ).nullish(),
  "filters": z.array(Filter).describe(
    "The filters that you want to apply to the logs.",
  ).nullish(),
});

const SingleHeaderModelProperties = z.looseObject({
  "name": z.string().describe("The name of the query header to inspect.")
    .nullish(),
});

const FieldToMatch = z.looseObject({
  "method": z.unknown().describe(
    "Inspect the HTTP method. The method indicates the type of operation that the request is asking the origin to perform.",
  ).nullish(),
  "queryString": z.unknown().describe(
    "Inspect the query string. This is the part of a URL that appears after a ? character, if any.",
  ).nullish(),
  "singleHeader": SingleHeaderModelProperties.describe(
    "Inspect a single header. Provide the name of the header to inspect, for example, User-Agent or Referer. This setting isn't case sensitive.",
  ).nullish(),
  "uriPath": z.unknown().describe(
    "Inspect the request URI path. This is the part of a web request that identifies a resource, for example, /images/daily-ad.jpg.",
  ).nullish(),
});

const AwsWafv2LoggingConfigurationProperties = z.looseObject({
  "logDestinationConfigs": z.array(z.string()).describe(
    "The Amazon Resource Names (ARNs) of the logging destinations that you want to associate with the web ACL.",
  ).nullish(),
  "loggingFilter": LoggingFilterModelProperties.describe(
    "Filtering that specifies which web requests are kept in the logs and which are dropped. You can filter on the rule action and on the web request labels that were applied by matching rules during web ACL evaluation.",
  ).nullish(),
  "managedByFirewallManager": z.boolean().describe(
    "Indicates whether the logging configuration was created by AWS Firewall Manager, as part of an AWS WAF policy configuration. If true, only Firewall Manager can modify or delete the configuration.",
  ).nullish(),
  "redactedFields": z.array(FieldToMatch).describe(
    "The parts of the request that you want to keep out of the logs. For example, if you redact the HEADER field, the HEADER field in the firehose will be xxx.",
  ).nullish(),
  "resourceArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the web ACL that you want to associate with LogDestinationConfigs.",
  ).nullish(),
});

const Wafv2LoggingConfigurationProperties = z.looseObject({
  "awsProperties": AwsWafv2LoggingConfigurationProperties.describe(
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

const Wafv2LoggingConfiguration = z.looseObject({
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
  "properties": Wafv2LoggingConfigurationProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": Wafv2LoggingConfigurationPropertiesCreate.nullish(),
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
    "Name of the wafv2-logging-configuration (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": Wafv2LoggingConfigurationPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/wafv2LoggingConfigurations. Registered at `@swamp/azure/awsconnector/wafv2-logging-configuration`. */
export const model = {
  type: "@swamp/azure/awsconnector/wafv2-logging-configuration",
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
        "Microsoft.AwsConnector/wafv2LoggingConfigurations as last read from Azure",
      schema: Wafv2LoggingConfiguration,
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
        "A wafv2-logging-configuration found by list, named from its ARM ID",
      schema: Wafv2LoggingConfiguration,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the wafv2-logging-configuration, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Wafv2LoggingConfiguration",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the wafv2-logging-configuration is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a Wafv2LoggingConfiguration",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Wafv2LoggingConfiguration",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List wafv2-logging-configuration resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
