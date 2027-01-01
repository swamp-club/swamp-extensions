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

// Auto-generated extension model for @swamp/azure/botservice/bot-service-connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BotService/botServices/connections.
 *
 * Bot channel resource definition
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "list:listByBotService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/connections",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
  "listWithSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/connections/{connectionName}/listWithSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BotService",
    "resourceType": "botServices/connections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/botServices/{resourceName}/connections/{connectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "resourceName",
      "connectionName": "name",
    },
    "knownApiVersions": [
      "2023-09-15-preview",
      "2022-09-15",
      "2022-06-15-preview",
      "2021-05-01-preview",
      "2021-03-01",
      "2020-06-02",
      "2018-07-12",
      "2017-12-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2023-09-15-preview",
        null,
      ],
      [
        "properties.id",
        "2022-09-15",
        null,
      ],
      [
        "properties.name",
        "2022-09-15",
        null,
      ],
      [
        "properties.provisioningState",
        "2021-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConnectionSettingParameterInput = z.object({
  "key": z.string().describe("Key for the Connection Setting Parameter.")
    .nullish(),
  "value": z.string().nullable().describe(
    "Value associated with the Connection Setting Parameter.",
  ).nullish(),
});

const ConnectionSettingPropertiesInput = z.object({
  "id": z.string().describe("Id of the Connection Setting.").nullish(),
  "name": z.string().describe("Name of the Connection Setting.").nullish(),
  "clientId": z.string().describe(
    "Client Id associated with the Connection Setting.",
  ).nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Client Secret associated with the Connection Setting",
  ).nullish(),
  "scopes": z.string().describe("Scopes associated with the Connection Setting")
    .nullish(),
  "serviceProviderId": z.string().describe(
    "Service Provider Id associated with the Connection Setting",
  ).nullish(),
  "serviceProviderDisplayName": z.string().describe(
    "Service Provider Display Name associated with the Connection Setting",
  ).nullish(),
  "parameters": z.array(ConnectionSettingParameterInput).describe(
    "Service Provider Parameters associated with the Connection Setting",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the resource")
    .nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("The sku name Known values: F0, S1."),
});

const ConnectionSettingParameterCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullable().nullish(),
});

const ConnectionSettingPropertiesCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "scopes": z.string().nullish(),
  "serviceProviderId": z.string().nullish(),
  "serviceProviderDisplayName": z.string().nullish(),
  "parameters": z.array(ConnectionSettingParameterCreate).nullish(),
  "provisioningState": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const ConnectionSettingParameterUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullable().nullish(),
});

const ConnectionSettingPropertiesUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "scopes": z.string().nullish(),
  "serviceProviderId": z.string().nullish(),
  "serviceProviderDisplayName": z.string().nullish(),
  "parameters": z.array(ConnectionSettingParameterUpdate).nullish(),
  "provisioningState": z.string().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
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

const ConnectionSettingParameter = z.looseObject({
  "key": z.string().describe("Key for the Connection Setting Parameter.")
    .nullish(),
  "value": z.string().nullable().describe(
    "Value associated with the Connection Setting Parameter.",
  ).nullish(),
});

const ConnectionSettingProperties = z.looseObject({
  "id": z.string().describe("Id of the Connection Setting.").nullish(),
  "name": z.string().describe("Name of the Connection Setting.").nullish(),
  "clientId": z.string().describe(
    "Client Id associated with the Connection Setting.",
  ).nullish(),
  "settingId": z.string().describe(
    "Setting Id set by the service for the Connection Setting.",
  ).nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Client Secret associated with the Connection Setting",
  ).nullish(),
  "scopes": z.string().describe("Scopes associated with the Connection Setting")
    .nullish(),
  "serviceProviderId": z.string().describe(
    "Service Provider Id associated with the Connection Setting",
  ).nullish(),
  "serviceProviderDisplayName": z.string().describe(
    "Service Provider Display Name associated with the Connection Setting",
  ).nullish(),
  "parameters": z.array(ConnectionSettingParameter).describe(
    "Service Provider Parameters associated with the Connection Setting",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning state of the resource")
    .nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("The sku name").nullish(),
  "tier": z.string().describe(
    "Gets the sku tier. This is based on the SKU name.",
  ).nullish(),
});

const ConnectionSetting = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "The name of the Bot Service Connection Setting resource.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ConnectionSettingProperties.describe(
    "The set of properties specific to bot channel resource",
  ).nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": Sku.describe("Gets or sets the SKU of the resource.").nullish(),
  "kind": z.string().describe(
    "Required. Gets or sets the Kind of the resource.",
  ).nullish(),
  "etag": z.string().describe("Entity Tag.").nullish(),
  "zones": z.array(z.string()).describe("Entity zones").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ConnectionSettingPropertiesCreate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuCreate.nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ConnectionSettingPropertiesUpdate.nullish(),
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuUpdate.nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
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
  "resourceName": z.string().describe("Path parameter resourceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the bot-service-connection (path parameter connectionName).",
  ).optional(),
  "properties": ConnectionSettingPropertiesInput.describe(
    "The set of properties specific to bot channel resource",
  ).nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": SkuInput.describe("Gets or sets the SKU of the resource.").nullish(),
  "kind": z.string().describe(
    "Required. Gets or sets the Kind of the resource. Known values: sdk, designer, bot, function, azurebot.",
  ).nullish(),
  "etag": z.string().describe("Entity Tag.").nullish(),
});

/** Swamp extension model for Microsoft.BotService/botServices/connections. Registered at `@swamp/azure/botservice/bot-service-connection`. */
export const model = {
  type: "@swamp/azure/botservice/bot-service-connection",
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
        "Microsoft.BotService/botServices/connections as last read from Azure",
      schema: ConnectionSetting,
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
        "A bot-service-connection found by list, named from its ARM ID",
      schema: ConnectionSetting,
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
        "Create the bot-service-connection, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a Connection Setting registration for a Bot Service",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the bot-service-connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates a Connection Setting registration for a Bot Service",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes a Connection Setting registration for a Bot Service",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List bot-service-connection resources; each is stored as an item named from its ARM ID. Operations: listByBotService.",
      arguments: z.object({
        listOperation: z.enum(["listByBotService"]).default("listByBotService")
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
    "listWithSecrets": {
      description: "Get a Connection Setting registration for a Bot Service",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listWithSecrets"],
          "listWithSecrets",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
