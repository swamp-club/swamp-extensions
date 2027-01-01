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

// Auto-generated extension model for @swamp/azure/eventgrid/namespace-topic
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.EventGrid/namespaces/topics.
 *
 * Namespace topic details.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "list:listByNamespace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics",
    "lro": false,
    "query": [
      {
        "arg": "$filter",
        "wire": "$filter",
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
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "listSharedAccessKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}/listKeys",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
  "regenerateKey": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}/regenerateKey",
    "lro": true,
    "query": [],
    "bodyFields": [
      {
        "arg": "keyName",
        "wire": "keyName",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.EventGrid",
    "resourceType": "namespaces/topics",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.EventGrid/namespaces/{namespaceName}/topics/{topicName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "namespaceName": "namespaceName",
      "topicName": "name",
    },
    "knownApiVersions": [
      "2026-06-15-preview",
      "2025-11-15-preview",
      "2025-07-15-preview",
      "2025-04-01-preview",
      "2025-02-15",
      "2024-12-15-preview",
      "2024-06-01-preview",
      "2023-12-15-preview",
      "2023-06-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-11-15-preview",
        null,
      ],
      [
        "properties",
        "2025-02-15",
        null,
      ],
      [
        "properties.publisherType",
        "2025-02-15",
        null,
      ],
      [
        "properties.inputSchema",
        "2025-02-15",
        null,
      ],
      [
        "properties.eventRetentionInDays",
        "2025-02-15",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NamespaceTopicPropertiesCreate: z.ZodType = z.object({
  "publisherType": z.string().nullish(),
  "inputSchema": z.string().nullish(),
  "eventRetentionInDays": z.number().int().nullish(),
});

const NamespaceTopicUpdateParameterPropertiesUpdate: z.ZodType = z.object({
  "eventRetentionInDays": z.number().int().nullish(),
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

const NamespaceTopicProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning state of the namespace topic.",
  ).nullish(),
  "publisherType": z.string().describe("Publisher type of the namespace topic.")
    .nullish(),
  "inputSchema": z.string().describe(
    "This determines the format that is expected for incoming events published to the topic.",
  ).nullish(),
  "eventRetentionInDays": z.number().int().describe(
    "Event retention for the namespace topic expressed in days. The property default value is 1 day.\nMin event retention duration value is 1 day and max event retention duration value is 1 day.",
  ).nullish(),
});

const NamespaceTopic = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the namespace topic.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": NamespaceTopicProperties.describe(
    "Properties of the namespace topic.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": NamespaceTopicPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": NamespaceTopicUpdateParameterPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = [];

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
  "namespaceName": z.string().describe("Path parameter namespaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the namespace-topic (path parameter topicName).",
  ).optional(),
  "properties": z.object({
    "publisherType": z.string().describe(
      "Publisher type of the namespace topic. Known values: Custom.",
    ).nullish(),
    "inputSchema": z.string().describe(
      "This determines the format that is expected for incoming events published to the topic. Known values: CloudEventSchemaV1_0.",
    ).nullish(),
    "eventRetentionInDays": z.number().int().describe(
      "Event retention for the namespace topic expressed in days. The property default value is 1 day.\nMin event retention duration value is 1 day and max event retention duration value is 1 day.",
    ).nullish(),
  }).describe("Properties of the namespace topic.").nullish(),
});

/** Swamp extension model for Microsoft.EventGrid/namespaces/topics. Registered at `@swamp/azure/eventgrid/namespace-topic`. */
export const model = {
  type: "@swamp/azure/eventgrid/namespace-topic",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, namespaceName, name, properties",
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
        "Microsoft.EventGrid/namespaces/topics as last read from Azure",
      schema: NamespaceTopic,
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
      description: "A namespace-topic found by list, named from its ARM ID",
      schema: NamespaceTopic,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    secretResult: {
      description:
        "Response body of an action that can return secrets; stored in a vault",
      schema: z.looseObject({}),
      sensitiveOutput: true,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the namespace-topic, or converge it to the definition (PUT is idempotent).",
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
      description: "Get properties of a namespace topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the namespace-topic is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Asynchronously updates a namespace topic with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete existing namespace topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List namespace-topic resources; each is stored as an item named from its ARM ID. Operations: listByNamespace.",
      arguments: z.object({
        listOperation: z.enum(["listByNamespace"]).default("listByNamespace")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "The query used to filter the search results using OData syntax. Filtering is permitted on the 'name' property only and with limited number of OData operations. These operations are: the 'contains' function as well as the following logical operations: not, and, or, eq (for equal), and ne (for not equal). No arithmetic operations are supported. The following is a valid filter example: $filter=contains(namE, 'PATTERN') and name ne 'PATTERN-1'. The following is not a valid filter example: $filter=location eq 'westus'.",
        ).optional(),
        "$top": z.number().int().describe(
          "The number of results to return per page for the list operation. Valid range for top parameter is 1 to 100. If not specified, the default number of results to be returned is 20 items per page.",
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
    "listSharedAccessKeys": {
      description: "List the two keys used to publish to a namespace topic.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSharedAccessKeys"],
          "listSharedAccessKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "regenerateKey": {
      description: "Regenerate a shared access key for a namespace topic.",
      arguments: z.object({
        "keyName": z.string().describe("Key name to regenerate key1 or key2")
          .nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["regenerateKey"],
          "regenerateKey",
          args,
          true,
          "secretResult",
        ),
    },
  },
};
