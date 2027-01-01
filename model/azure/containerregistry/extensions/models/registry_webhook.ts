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

// Auto-generated extension model for @swamp/azure/containerregistry/registry-webhook
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ContainerRegistry/registries/webhooks.
 *
 * An object that represents a webhook for a container registry.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/webhooks/{webhookName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/webhooks/{webhookName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/webhooks/{webhookName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/webhooks/{webhookName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/webhooks",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
    ],
  },
  "ping": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/webhooks/{webhookName}/ping",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
    ],
  },
  "listEvents": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/webhooks/{webhookName}/listEvents",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
    ],
  },
  "getCallbackConfig": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/webhooks/{webhookName}/getCallbackConfig",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ContainerRegistry",
    "resourceType": "registries/webhooks",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ContainerRegistry/registries/{registryName}/webhooks/{webhookName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "registryName": "registryName",
      "webhookName": "name",
    },
    "knownApiVersions": [
      "2026-11-01",
      "2026-10-15-preview",
      "2026-09-01-preview",
      "2026-03-01-preview",
      "2026-01-01-preview",
      "2025-11-01",
      "2025-06-01-preview",
      "2025-05-01-preview",
      "2025-04-01",
      "2025-03-01-preview",
      "2024-11-01-preview",
      "2023-11-01-preview",
      "2023-08-01-preview",
      "2023-07-01",
      "2023-06-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-02-01-preview",
      "2021-12-01-preview",
      "2021-09-01",
      "2021-08-01-preview",
      "2021-06-01-preview",
      "2020-11-01-preview",
      "2019-12-01-preview",
      "2019-05-01",
      "2017-10-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const WebhookPropertiesCreateParametersCreate: z.ZodType = z.object({
  "serviceUri": z.string().nullish(),
  "customHeaders": z.record(z.string(), z.string().nullable()).nullish(),
  "status": z.string().nullish(),
  "scope": z.string().nullish(),
  "actions": z.array(z.string()).nullish(),
});

const WebhookPropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "serviceUri": z.string().nullish(),
  "customHeaders": z.record(z.string(), z.string().nullable()).nullish(),
  "status": z.string().nullish(),
  "scope": z.string().nullish(),
  "actions": z.array(z.string()).nullish(),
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

const WebhookProperties = z.looseObject({
  "status": z.string().describe(
    "The status of the webhook at the time the operation was called.",
  ).nullish(),
  "scope": z.string().describe(
    "The scope of repositories where the event can be triggered. For example, 'foo:*' means events for all tags under repository 'foo'. 'foo:bar' means events for 'foo:bar' only. 'foo' is equivalent to 'foo:latest'. Empty means all events.",
  ).nullish(),
  "actions": z.array(z.string()).describe(
    "The list of actions that trigger the webhook to post notifications.",
  ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the webhook at the time the operation was called.",
  ).nullish(),
});

const Webhook = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the webhook.").nullish(),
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
  "properties": WebhookProperties.describe("The properties of the webhook.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": WebhookPropertiesCreateParametersCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": WebhookPropertiesUpdateParametersUpdate.nullish(),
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
  "registryName": z.string().describe("Path parameter registryName.")
    .optional(),
  "name": z.string().describe(
    "Name of the registry-webhook (path parameter webhookName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The tags for the webhook.",
  ).nullish(),
  "location": z.string().describe(
    "The location of the webhook. This cannot be changed after the resource is created.",
  ).nullish(),
  "properties": z.object({
    "serviceUri": z.string().meta({ sensitive: true }).describe(
      "The service URI for the webhook to post notifications.",
    ).nullish(),
    "customHeaders": z.record(z.string(), z.string().nullable()).meta({
      sensitive: true,
    }).describe(
      "Custom headers that will be added to the webhook notifications.",
    ).nullish(),
    "status": z.string().describe(
      "The status of the webhook at the time the operation was called. Known values: enabled, disabled.",
    ).nullish(),
    "scope": z.string().describe(
      "The scope of repositories where the event can be triggered. For example, 'foo:*' means events for all tags under repository 'foo'. 'foo:bar' means events for 'foo:bar' only. 'foo' is equivalent to 'foo:latest'. Empty means all events.",
    ).nullish(),
    "actions": z.array(z.string()).describe(
      "The list of actions that trigger the webhook to post notifications.",
    ).nullish(),
  }).describe("The properties that the webhook will be created with.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ContainerRegistry/registries/webhooks. Registered at `@swamp/azure/containerregistry/registry-webhook`. */
export const model = {
  type: "@swamp/azure/containerregistry/registry-webhook",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, registryName, name, tags, location, properties",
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
        "Microsoft.ContainerRegistry/registries/webhooks as last read from Azure",
      schema: Webhook,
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
      description: "A registry-webhook found by list, named from its ARM ID",
      schema: Webhook,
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
        "Create the registry-webhook, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the properties of the specified webhook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the registry-webhook is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a webhook with the specified parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a webhook from a container registry.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List registry-webhook resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "ping": {
      description: "Triggers a ping event to be sent to the webhook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["ping"], "ping", args, true),
    },
    "listEvents": {
      description: "Lists recent events for the specified webhook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listEvents"],
          "listEvents",
          args,
          false,
        ),
    },
    "getCallbackConfig": {
      description:
        "Gets the configuration of service URI and custom headers for the webhook.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["getCallbackConfig"],
          "getCallbackConfig",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
