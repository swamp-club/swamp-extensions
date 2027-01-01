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

// Auto-generated extension model for @swamp/azure/app/managed-environment-dapr-subscription
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.App/managedEnvironments/daprSubscriptions.
 *
 * Dapr PubSub Event Subscription.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprSubscriptions/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprSubscriptions/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprSubscriptions/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprSubscriptions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.App",
    "resourceType": "managedEnvironments/daprSubscriptions",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.App/managedEnvironments/{environmentName}/daprSubscriptions/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "environmentName": "environmentName",
      "name": "name",
    },
    "knownApiVersions": [
      "2026-03-02-preview",
      "2025-10-02-preview",
      "2025-02-02-preview",
      "2024-10-02-preview",
      "2024-08-02-preview",
      "2024-02-02-preview",
      "2023-11-02-preview",
      "2023-08-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties",
        "2026-01-01",
        null,
      ],
      [
        "properties.pubsubName",
        "2026-01-01",
        null,
      ],
      [
        "properties.topic",
        "2026-01-01",
        null,
      ],
      [
        "properties.deadLetterTopic",
        "2026-01-01",
        null,
      ],
      [
        "properties.routes",
        "2026-01-01",
        null,
      ],
      [
        "properties.routes.rules",
        "2026-01-01",
        null,
      ],
      [
        "properties.routes.rules[].match",
        "2026-01-01",
        null,
      ],
      [
        "properties.routes.rules[].path",
        "2026-01-01",
        null,
      ],
      [
        "properties.routes.default",
        "2026-01-01",
        null,
      ],
      [
        "properties.scopes",
        "2026-01-01",
        null,
      ],
      [
        "properties.metadata",
        "2026-01-01",
        null,
      ],
      [
        "properties.bulkSubscribe",
        "2026-01-01",
        null,
      ],
      [
        "properties.bulkSubscribe.enabled",
        "2026-01-01",
        null,
      ],
      [
        "properties.bulkSubscribe.maxMessagesCount",
        "2026-01-01",
        null,
      ],
      [
        "properties.bulkSubscribe.maxAwaitDurationMs",
        "2026-01-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DaprSubscriptionRouteRuleInput = z.object({
  "match": z.string().describe(
    "The optional CEL expression used to match the event. If the match is not specified, then the route is considered the default. The rules are tested in the order specified, so they should be define from most-to-least specific. The default route should appear last in the list.",
  ).nullish(),
  "path": z.string().describe("The path for events that match this rule")
    .nullish(),
});

const DaprSubscriptionRoutesInput = z.object({
  "rules": z.array(DaprSubscriptionRouteRuleInput).describe(
    "The list of Dapr PubSub Event Subscription Route Rules.",
  ).nullish(),
  "default": z.string().describe(
    "The default path to deliver events that do not match any of the rules.",
  ).nullish(),
});

const DaprSubscriptionBulkSubscribeOptionsInput = z.object({
  "enabled": z.boolean().describe("Enable bulk subscription").nullish(),
  "maxMessagesCount": z.number().int().describe(
    "Maximum number of messages to deliver in a bulk message.",
  ).nullish(),
  "maxAwaitDurationMs": z.number().int().describe(
    "Maximum duration in milliseconds to wait before a bulk message is sent to the app.",
  ).nullish(),
});

const DaprSubscriptionPropertiesInput = z.object({
  "pubsubName": z.string().describe("Dapr PubSub component name").nullish(),
  "topic": z.string().describe("Topic name").nullish(),
  "deadLetterTopic": z.string().describe("Deadletter topic name").nullish(),
  "routes": DaprSubscriptionRoutesInput.describe("Subscription routes")
    .nullish(),
  "scopes": z.array(z.string()).describe(
    "Application scopes to restrict the subscription to specific apps.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Subscription metadata",
  ).nullish(),
  "bulkSubscribe": DaprSubscriptionBulkSubscribeOptionsInput.describe(
    "Bulk subscription options",
  ).nullish(),
});

const DaprSubscriptionRouteRuleCreate: z.ZodType = z.object({
  "match": z.string().nullish(),
  "path": z.string().nullish(),
});

const DaprSubscriptionRoutesCreate: z.ZodType = z.object({
  "rules": z.array(DaprSubscriptionRouteRuleCreate).nullish(),
  "default": z.string().nullish(),
});

const DaprSubscriptionBulkSubscribeOptionsCreate: z.ZodType = z.object({
  "enabled": z.boolean().nullish(),
  "maxMessagesCount": z.number().int().nullish(),
  "maxAwaitDurationMs": z.number().int().nullish(),
});

const DaprSubscriptionPropertiesCreate: z.ZodType = z.object({
  "pubsubName": z.string().nullish(),
  "topic": z.string().nullish(),
  "deadLetterTopic": z.string().nullish(),
  "routes": DaprSubscriptionRoutesCreate.nullish(),
  "scopes": z.array(z.string()).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).nullish(),
  "bulkSubscribe": DaprSubscriptionBulkSubscribeOptionsCreate.nullish(),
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

const DaprSubscriptionRouteRule = z.looseObject({
  "match": z.string().describe(
    "The optional CEL expression used to match the event. If the match is not specified, then the route is considered the default. The rules are tested in the order specified, so they should be define from most-to-least specific. The default route should appear last in the list.",
  ).nullish(),
  "path": z.string().describe("The path for events that match this rule")
    .nullish(),
});

const DaprSubscriptionRoutes = z.looseObject({
  "rules": z.array(DaprSubscriptionRouteRule).describe(
    "The list of Dapr PubSub Event Subscription Route Rules.",
  ).nullish(),
  "default": z.string().describe(
    "The default path to deliver events that do not match any of the rules.",
  ).nullish(),
});

const DaprSubscriptionBulkSubscribeOptions = z.looseObject({
  "enabled": z.boolean().describe("Enable bulk subscription").nullish(),
  "maxMessagesCount": z.number().int().describe(
    "Maximum number of messages to deliver in a bulk message.",
  ).nullish(),
  "maxAwaitDurationMs": z.number().int().describe(
    "Maximum duration in milliseconds to wait before a bulk message is sent to the app.",
  ).nullish(),
});

const DaprSubscriptionProperties = z.looseObject({
  "pubsubName": z.string().describe("Dapr PubSub component name").nullish(),
  "topic": z.string().describe("Topic name").nullish(),
  "deadLetterTopic": z.string().describe("Deadletter topic name").nullish(),
  "routes": DaprSubscriptionRoutes.describe("Subscription routes").nullish(),
  "scopes": z.array(z.string()).describe(
    "Application scopes to restrict the subscription to specific apps.",
  ).nullish(),
  "metadata": z.record(z.string(), z.string().nullable()).describe(
    "Subscription metadata",
  ).nullish(),
  "bulkSubscribe": DaprSubscriptionBulkSubscribeOptions.describe(
    "Bulk subscription options",
  ).nullish(),
});

const DaprSubscription = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Dapr subscription.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DaprSubscriptionProperties.describe(
    "Dapr PubSub Event Subscription resource specific properties",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DaprSubscriptionPropertiesCreate.nullish(),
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
  "environmentName": z.string().describe("Path parameter environmentName.")
    .optional(),
  "name": z.string().describe(
    "Name of the managed-environment-dapr-subscription (path parameter name).",
  ).optional(),
  "properties": DaprSubscriptionPropertiesInput.describe(
    "Dapr PubSub Event Subscription resource specific properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.App/managedEnvironments/daprSubscriptions. Registered at `@swamp/azure/app/managed-environment-dapr-subscription`. */
export const model = {
  type: "@swamp/azure/app/managed-environment-dapr-subscription",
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
        "Microsoft.App/managedEnvironments/daprSubscriptions as last read from Azure",
      schema: DaprSubscription,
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
        "A managed-environment-dapr-subscription found by list, named from its ARM ID",
      schema: DaprSubscription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the managed-environment-dapr-subscription, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a dapr subscription.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the managed-environment-dapr-subscription is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Delete a Dapr subscription from a Managed Environment.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List managed-environment-dapr-subscription resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
