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

// Auto-generated extension model for @swamp/azure/logic/integration-account-map
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Logic/integrationAccounts/maps.
 *
 * Gets an integration account map.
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
  runAction,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "create": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/maps/{mapName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/maps/{mapName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/maps/{mapName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/maps",
    "lro": false,
    "query": [
      {
        "arg": "$top",
        "wire": "$top",
      },
      {
        "arg": "$filter",
        "wire": "$filter",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "listContentCallbackUrl": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/maps/{mapName}/listContentCallbackUrl",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "notAfter",
        "wire": "notAfter",
      },
      {
        "arg": "keyType",
        "wire": "keyType",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Logic",
    "resourceType": "integrationAccounts/maps",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Logic/integrationAccounts/{integrationAccountName}/maps/{mapName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "integrationAccountName": "integrationAccountName",
      "mapName": "name",
    },
    "knownApiVersions": [
      "2019-05-01",
      "2018-07-01-preview",
      "2016-06-01",
      "2015-08-01-preview",
    ],
    "fieldVersions": [
      [
        "location",
        "2016-06-01",
        null,
      ],
      [
        "tags",
        "2016-06-01",
        null,
      ],
      [
        "properties",
        "2016-06-01",
        null,
      ],
      [
        "properties.mapType",
        "2016-06-01",
        null,
      ],
      [
        "properties.parametersSchema",
        "2016-06-01",
        null,
      ],
      [
        "properties.parametersSchema.ref",
        "2016-06-01",
        null,
      ],
      [
        "properties.content",
        "2016-06-01",
        null,
      ],
      [
        "properties.contentType",
        "2016-06-01",
        null,
      ],
      [
        "properties.metadata",
        "2016-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const IntegrationAccountMapPropertiesInput = z.object({
  "mapType": z.string().describe(
    "The map type. Known values: NotSpecified, Xslt, Xslt20, Xslt30, Liquid.",
  ),
  "parametersSchema": z.object({
    "ref": z.string().describe("The reference name.").nullish(),
  }).describe("The parameters schema of integration account map.").nullish(),
  "content": z.string().describe("The content.").nullish(),
  "contentType": z.string().describe("The content type.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
});

const IntegrationAccountMapPropertiesCreate: z.ZodType = z.object({
  "mapType": z.string().nullish(),
  "parametersSchema": z.object({
    "ref": z.string().nullish(),
  }).nullish(),
  "content": z.string().nullish(),
  "contentType": z.string().nullish(),
  "metadata": z.unknown().nullish(),
});

const ContentHash = z.looseObject({
  "algorithm": z.string().describe("The algorithm of the content hash.")
    .nullish(),
  "value": z.string().describe("The value of the content hash.").nullish(),
});

const ContentLink = z.looseObject({
  "uri": z.string().describe("The content link URI.").nullish(),
  "contentVersion": z.string().describe("The content version.").nullish(),
  "contentSize": z.number().int().describe("The content size.").nullish(),
  "contentHash": ContentHash.describe("The content hash.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
});

const IntegrationAccountMapProperties = z.looseObject({
  "mapType": z.string().describe("The map type.").nullish(),
  "parametersSchema": z.looseObject({
    "ref": z.string().describe("The reference name.").nullish(),
  }).describe("The parameters schema of integration account map.").nullish(),
  "createdTime": z.string().describe("The created time.").nullish(),
  "changedTime": z.string().describe("The changed time.").nullish(),
  "content": z.string().describe("The content.").nullish(),
  "contentType": z.string().describe("The content type.").nullish(),
  "contentLink": ContentLink.describe("The content link.").nullish(),
  "metadata": z.unknown().describe("The metadata.").nullish(),
});

const IntegrationAccountMap = z.looseObject({
  "id": z.string().describe("The resource id.").nullish(),
  "name": z.string().describe("Gets the resource name.").nullish(),
  "type": z.string().describe("Gets the resource type.").nullish(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationAccountMapProperties.describe(
    "The integration account map properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": IntegrationAccountMapPropertiesCreate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "integrationAccountName": z.string().describe(
    "Path parameter integrationAccountName.",
  ).optional(),
  "name": z.string().describe(
    "Name of the integration-account-map (path parameter mapName).",
  ).optional(),
  "location": z.string().describe("The resource location.").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The resource tags.",
  ).nullish(),
  "properties": IntegrationAccountMapPropertiesInput.describe(
    "The integration account map properties.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Logic/integrationAccounts/maps. Registered at `@swamp/azure/logic/integration-account-map`. */
export const model = {
  type: "@swamp/azure/logic/integration-account-map",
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
        "Microsoft.Logic/integrationAccounts/maps as last read from Azure",
      schema: IntegrationAccountMap,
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
        "A integration-account-map found by list, named from its ARM ID",
      schema: IntegrationAccountMap,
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
        "Create the integration-account-map, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an integration account map.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the integration-account-map is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    delete: {
      description: "Deletes an integration account map.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List integration-account-map resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
          .describe("Which list operation to call"),
        "$top": z.number().int().describe(
          "The number of items to be included in the result.",
        ).optional(),
        "$filter": z.string().describe(
          "The filter to apply on the operation. Options for filters include: MapType.",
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
    "listContentCallbackUrl": {
      description: "Get the content callback url.",
      arguments: z.object({
        "notAfter": z.string().describe("The expiry time.").nullish(),
        "keyType": z.string().describe(
          "The key type. Known values: NotSpecified, Primary, Secondary.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listContentCallbackUrl"],
          "listContentCallbackUrl",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
