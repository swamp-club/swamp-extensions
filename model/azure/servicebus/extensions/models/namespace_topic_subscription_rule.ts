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

// Auto-generated extension model for @swamp/azure/servicebus/namespace-topic-subscription-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceBus/namespaces/topics/subscriptions/rules.
 *
 * Description of Rule Resource.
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
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/topics/{topicName}/subscriptions/{subscriptionName}/rules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/topics/{topicName}/subscriptions/{subscriptionName}/rules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/topics/{topicName}/subscriptions/{subscriptionName}/rules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
  "list:listBySubscriptions": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/topics/{topicName}/subscriptions/{subscriptionName}/rules",
    "lro": false,
    "query": [
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "$top",
        "wire": "$top",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceBus",
    "resourceType": "namespaces/topics/subscriptions/rules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceBus/namespaces/{namespaceName}/topics/{topicName}/subscriptions/{subscriptionName}/rules/{ruleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "topicName": "topicName",
      "subscriptionName": "subscriptionName",
      "ruleName": "name",
    },
    "knownApiVersions": [
      "2026-07-01-preview",
      "2026-01-01",
      "2025-05-01-preview",
      "2024-01-01",
      "2023-01-01-preview",
      "2022-10-01-preview",
      "2022-01-01-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-01-preview",
      "2018-01-01-preview",
      "2017-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ActionInput = z.object({
  "sqlExpression": z.string().describe("SQL expression. e.g. MyProperty='ABC'")
    .nullish(),
  "compatibilityLevel": z.number().int().describe(
    "This property is reserved for future use. An integer value showing the compatibility level, currently hard-coded to 20.",
  ).nullish(),
  "requiresPreprocessing": z.boolean().describe(
    "Value that indicates whether the rule action requires preprocessing.",
  ).nullish(),
});

const SqlFilterInput = z.object({
  "sqlExpression": z.string().describe(
    "The SQL expression. e.g. MyProperty='ABC'",
  ).nullish(),
  "compatibilityLevel": z.number().int().describe(
    "This property is reserved for future use. An integer value showing the compatibility level, currently hard-coded to 20.",
  ).nullish(),
  "requiresPreprocessing": z.boolean().describe(
    "Value that indicates whether the rule action requires preprocessing.",
  ).nullish(),
});

const CorrelationFilterInput = z.object({
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "dictionary object for custom filters",
  ).nullish(),
  "correlationId": z.string().describe("Identifier of the correlation.")
    .nullish(),
  "messageId": z.string().describe("Identifier of the message.").nullish(),
  "to": z.string().describe("Address to send to.").nullish(),
  "replyTo": z.string().describe("Address of the queue to reply to.").nullish(),
  "label": z.string().describe("Application specific label.").nullish(),
  "sessionId": z.string().describe("Session identifier.").nullish(),
  "replyToSessionId": z.string().describe("Session identifier to reply to.")
    .nullish(),
  "contentType": z.string().describe("Content type of the message.").nullish(),
  "requiresPreprocessing": z.boolean().describe(
    "Value that indicates whether the rule action requires preprocessing.",
  ).nullish(),
});

const RulepropertiesInput = z.object({
  "action": ActionInput.describe(
    "Represents the filter actions which are allowed for the transformation of a message that have been matched by a filter expression.",
  ).nullish(),
  "filterType": z.enum(["SqlFilter", "CorrelationFilter"]).describe(
    "Filter type that is evaluated against a BrokeredMessage.",
  ).nullish(),
  "sqlFilter": SqlFilterInput.describe("Properties of sqlFilter").nullish(),
  "correlationFilter": CorrelationFilterInput.describe(
    "Properties of correlationFilter",
  ).nullish(),
});

const ActionCreate: z.ZodType = z.object({
  "sqlExpression": z.string().nullish(),
  "compatibilityLevel": z.number().int().nullish(),
  "requiresPreprocessing": z.boolean().nullish(),
});

const SqlFilterCreate: z.ZodType = z.object({
  "sqlExpression": z.string().nullish(),
  "compatibilityLevel": z.number().int().nullish(),
  "requiresPreprocessing": z.boolean().nullish(),
});

const CorrelationFilterCreate: z.ZodType = z.object({
  "properties": z.record(z.string(), z.string().nullable()).nullish(),
  "correlationId": z.string().nullish(),
  "messageId": z.string().nullish(),
  "to": z.string().nullish(),
  "replyTo": z.string().nullish(),
  "label": z.string().nullish(),
  "sessionId": z.string().nullish(),
  "replyToSessionId": z.string().nullish(),
  "contentType": z.string().nullish(),
  "requiresPreprocessing": z.boolean().nullish(),
});

const RulepropertiesCreate: z.ZodType = z.object({
  "action": ActionCreate.nullish(),
  "filterType": z.string().nullish(),
  "sqlFilter": SqlFilterCreate.nullish(),
  "correlationFilter": CorrelationFilterCreate.nullish(),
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

const Action = z.looseObject({
  "sqlExpression": z.string().describe("SQL expression. e.g. MyProperty='ABC'")
    .nullish(),
  "compatibilityLevel": z.number().int().describe(
    "This property is reserved for future use. An integer value showing the compatibility level, currently hard-coded to 20.",
  ).nullish(),
  "requiresPreprocessing": z.boolean().describe(
    "Value that indicates whether the rule action requires preprocessing.",
  ).nullish(),
});

const SqlFilter = z.looseObject({
  "sqlExpression": z.string().describe(
    "The SQL expression. e.g. MyProperty='ABC'",
  ).nullish(),
  "compatibilityLevel": z.number().int().describe(
    "This property is reserved for future use. An integer value showing the compatibility level, currently hard-coded to 20.",
  ).nullish(),
  "requiresPreprocessing": z.boolean().describe(
    "Value that indicates whether the rule action requires preprocessing.",
  ).nullish(),
});

const CorrelationFilter = z.looseObject({
  "properties": z.record(z.string(), z.string().nullable()).describe(
    "dictionary object for custom filters",
  ).nullish(),
  "correlationId": z.string().describe("Identifier of the correlation.")
    .nullish(),
  "messageId": z.string().describe("Identifier of the message.").nullish(),
  "to": z.string().describe("Address to send to.").nullish(),
  "replyTo": z.string().describe("Address of the queue to reply to.").nullish(),
  "label": z.string().describe("Application specific label.").nullish(),
  "sessionId": z.string().describe("Session identifier.").nullish(),
  "replyToSessionId": z.string().describe("Session identifier to reply to.")
    .nullish(),
  "contentType": z.string().describe("Content type of the message.").nullish(),
  "requiresPreprocessing": z.boolean().describe(
    "Value that indicates whether the rule action requires preprocessing.",
  ).nullish(),
});

const Ruleproperties = z.looseObject({
  "action": Action.describe(
    "Represents the filter actions which are allowed for the transformation of a message that have been matched by a filter expression.",
  ).nullish(),
  "filterType": z.string().describe(
    "Filter type that is evaluated against a BrokeredMessage.",
  ).nullish(),
  "sqlFilter": SqlFilter.describe("Properties of sqlFilter").nullish(),
  "correlationFilter": CorrelationFilter.describe(
    "Properties of correlationFilter",
  ).nullish(),
});

const Rule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The rule name.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": Ruleproperties.describe("Properties of Rule resource")
    .nullish(),
  "location": z.string().describe("The geo-location where the resource lives")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RulepropertiesCreate.nullish(),
});

const REQUIRED: string[] = [];

/** The PUT body: the Create-visible fields of the global arguments. */
const CREATE_BODY: BodySpec = { schema: CreateBodySchema };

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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "topicName": z.string().describe("Path parameter topicName.").optional(),
  "subscriptionName": z.string().describe("Path parameter subscriptionName.")
    .optional(),
  "name": z.string().describe(
    "Name of the namespace-topic-subscription-rule (path parameter ruleName).",
  ).optional(),
  "properties": RulepropertiesInput.describe("Properties of Rule resource")
    .nullish(),
});

/** Swamp extension model for Microsoft.ServiceBus/namespaces/topics/subscriptions/rules. Registered at `@swamp/azure/servicebus/namespace-topic-subscription-rule`. */
export const model = {
  type: "@swamp/azure/servicebus/namespace-topic-subscription-rule",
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
        "Microsoft.ServiceBus/namespaces/topics/subscriptions/rules as last read from Azure",
      schema: Rule,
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
        "A namespace-topic-subscription-rule found by list, named from its ARM ID",
      schema: Rule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace-topic-subscription-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Retrieves the description for the specified rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-topic-subscription-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an existing rule.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace-topic-subscription-rule resources; each is stored as an item named from its ARM ID. Operations: listBySubscriptions.",
      arguments: z.object({
        listOperation: z.enum(["listBySubscriptions"]).default(
          "listBySubscriptions",
        )
          .describe("Which list operation to call"),
        "$skip": z.number().int().describe(
          "Skip is only used if a previous operation returned a partial result. If a previous response contains a nextLink element, the value of the nextLink element will include a skip parameter that specifies a starting point to use for subsequent calls.",
        ).optional(),
        "$top": z.number().int().describe(
          "May be used to limit the number of results to the most recent N usageDetails.",
        ).optional(),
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
