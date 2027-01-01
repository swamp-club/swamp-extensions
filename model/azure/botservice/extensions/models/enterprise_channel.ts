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

// Auto-generated extension model for @swamp/azure/botservice/enterprise-channel
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.BotService/enterpriseChannels.
 *
 * Returns an Enterprise Channel specified by the parameters.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/enterpriseChannels/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-07-12",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/enterpriseChannels/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-07-12",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/enterpriseChannels/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-07-12",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/enterpriseChannels/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2018-07-12",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/enterpriseChannels",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2018-07-12",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.BotService",
    "resourceType": "enterpriseChannels",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.BotService/enterpriseChannels/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2018-07-12",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const SkuInput = z.object({
  "name": z.string().describe("The sku name Known values: F0, S1."),
});

const EnterpriseChannelNodeInput = z.object({
  "state": z.string().describe(
    "The current state of the Enterprise Channel Node. Known values: Creating, CreateFailed, Started, Starting, StartFailed, Stopped, Stopping, StopFailed, Deleting, DeleteFailed.",
  ).nullish(),
  "name": z.string().describe("The name of the Enterprise Channel Node."),
  "azureSku": z.string().describe("The sku of the Enterprise Channel Node."),
  "azureLocation": z.string().describe(
    "The location of the Enterprise Channel Node.",
  ),
});

const EnterpriseChannelPropertiesInput = z.object({
  "state": z.string().describe(
    "The current state of the Enterprise Channel. Known values: Creating, CreateFailed, Started, Starting, StartFailed, Stopped, Stopping, StopFailed, Deleting, DeleteFailed.",
  ).nullish(),
  "nodes": z.array(EnterpriseChannelNodeInput).describe(
    "The nodes associated with the Enterprise Channel.",
  ),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const EnterpriseChannelNodeCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "name": z.string().nullish(),
  "azureSku": z.string().nullish(),
  "azureLocation": z.string().nullish(),
});

const EnterpriseChannelPropertiesCreate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "nodes": z.array(EnterpriseChannelNodeCreate).nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
});

const EnterpriseChannelNodeUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "name": z.string().nullish(),
  "azureSku": z.string().nullish(),
  "azureLocation": z.string().nullish(),
});

const EnterpriseChannelPropertiesUpdate: z.ZodType = z.object({
  "state": z.string().nullish(),
  "nodes": z.array(EnterpriseChannelNodeUpdate).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("The sku name").nullish(),
  "tier": z.string().describe(
    "Gets the sku tier. This is based on the SKU name.",
  ).nullish(),
});

const EnterpriseChannelNode = z.looseObject({
  "id": z.string().describe(
    "Id of Enterprise Channel Node. This is generated by the Bot Framework.",
  ).nullish(),
  "state": z.string().describe(
    "The current state of the Enterprise Channel Node.",
  ).nullish(),
  "name": z.string().describe("The name of the Enterprise Channel Node.")
    .nullish(),
  "azureSku": z.string().describe("The sku of the Enterprise Channel Node.")
    .nullish(),
  "azureLocation": z.string().describe(
    "The location of the Enterprise Channel Node.",
  ).nullish(),
});

const EnterpriseChannelProperties = z.looseObject({
  "state": z.string().describe("The current state of the Enterprise Channel.")
    .nullish(),
  "nodes": z.array(EnterpriseChannelNode).describe(
    "The nodes associated with the Enterprise Channel.",
  ).nullish(),
});

const EnterpriseChannel = z.looseObject({
  "id": z.string().describe("Specifies the resource ID.").nullish(),
  "name": z.string().describe("Specifies the name of the resource.").nullish(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "type": z.string().describe("Specifies the type of the resource.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": Sku.describe("Gets or sets the SKU of the resource.").nullish(),
  "kind": z.string().describe(
    "Required. Gets or sets the Kind of the resource.",
  ).nullish(),
  "etag": z.string().describe("Entity Tag").nullish(),
  "properties": EnterpriseChannelProperties.describe(
    "The set of properties specific to an Enterprise Channel resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuCreate.nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
  "properties": EnterpriseChannelPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "sku": SkuUpdate.nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
  "properties": EnterpriseChannelPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the enterprise-channel (path parameter resourceName).",
  ).optional(),
  "location": z.string().describe("Specifies the location of the resource.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "Contains resource tags defined as key/value pairs.",
  ).nullish(),
  "sku": SkuInput.describe("Gets or sets the SKU of the resource.").nullish(),
  "kind": z.string().describe(
    "Required. Gets or sets the Kind of the resource. Known values: sdk, designer, bot, function.",
  ).nullish(),
  "etag": z.string().describe("Entity Tag").nullish(),
  "properties": EnterpriseChannelPropertiesInput.describe(
    "The set of properties specific to an Enterprise Channel resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.BotService/enterpriseChannels. Registered at `@swamp/azure/botservice/enterprise-channel`. */
export const model = {
  type: "@swamp/azure/botservice/enterprise-channel",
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
        "Microsoft.BotService/enterpriseChannels as last read from Azure",
      schema: EnterpriseChannel,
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
      description: "A enterprise-channel found by list, named from its ARM ID",
      schema: EnterpriseChannel,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the enterprise-channel, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns an Enterprise Channel specified by the parameters.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the enterprise-channel is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an Enterprise Channel.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an Enterprise Channel from the resource group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List enterprise-channel resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup"]).default(
          "listByResourceGroup",
        )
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
