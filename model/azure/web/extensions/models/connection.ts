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

// Auto-generated extension model for @swamp/azure/web/connection
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/connections.
 *
 * Get a specific connection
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connections/{connectionName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "confirmConsentCode": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connections/{connectionName}/confirmConsentCode",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "tenantId",
        "wire": "tenantId",
      },
      {
        "arg": "objectId",
        "wire": "objectId",
      },
      {
        "arg": "code",
        "wire": "code",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
  "listConnectionKeys": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connections/{connectionName}/listConnectionKeys",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
      {
        "arg": "kind",
        "wire": "kind",
      },
      {
        "arg": "locationArg",
        "wire": "location",
      },
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "tagsArg",
        "wire": "tags",
      },
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2015-08-01-preview",
    ],
  },
  "listConsentLinks": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connections/{connectionName}/listConsentLinks",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "parameters",
        "wire": "parameters",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
      "2015-08-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "connections",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/connections/{connectionName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "connectionName": "name",
    },
    "knownApiVersions": [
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
        "etag",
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
        "properties.displayName",
        "2016-06-01",
        null,
      ],
      [
        "properties.statuses",
        "2016-06-01",
        null,
      ],
      [
        "properties.statuses[].status",
        "2016-06-01",
        null,
      ],
      [
        "properties.statuses[].target",
        "2016-06-01",
        null,
      ],
      [
        "properties.statuses[].error",
        "2016-06-01",
        null,
      ],
      [
        "properties.statuses[].error.location",
        "2016-06-01",
        null,
      ],
      [
        "properties.statuses[].error.etag",
        "2016-06-01",
        null,
      ],
      [
        "properties.statuses[].error.tags",
        "2016-06-01",
        null,
      ],
      [
        "properties.statuses[].error.properties",
        "2016-06-01",
        null,
      ],
      [
        "properties.statuses[].error.properties.code",
        "2016-06-01",
        null,
      ],
      [
        "properties.statuses[].error.properties.message",
        "2016-06-01",
        null,
      ],
      [
        "properties.parameterValues",
        "2016-06-01",
        null,
      ],
      [
        "properties.customParameterValues",
        "2016-06-01",
        null,
      ],
      [
        "properties.nonSecretParameterValues",
        "2016-06-01",
        null,
      ],
      [
        "properties.createdTime",
        "2016-06-01",
        null,
      ],
      [
        "properties.changedTime",
        "2016-06-01",
        null,
      ],
      [
        "properties.api",
        "2016-06-01",
        null,
      ],
      [
        "properties.api.id",
        "2016-06-01",
        null,
      ],
      [
        "properties.api.type",
        "2016-06-01",
        null,
      ],
      [
        "properties.api.swagger",
        "2016-06-01",
        null,
      ],
      [
        "properties.api.brandColor",
        "2016-06-01",
        null,
      ],
      [
        "properties.api.description",
        "2016-06-01",
        null,
      ],
      [
        "properties.api.displayName",
        "2016-06-01",
        null,
      ],
      [
        "properties.api.iconUri",
        "2016-06-01",
        null,
      ],
      [
        "properties.api.name",
        "2016-06-01",
        null,
      ],
      [
        "properties.testLinks",
        "2016-06-01",
        null,
      ],
      [
        "properties.testLinks[].requestUri",
        "2016-06-01",
        null,
      ],
      [
        "properties.testLinks[].method",
        "2016-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ConnectionErrorInput = z.object({
  "location": z.string().describe("Resource location").nullish(),
  "etag": z.string().describe("Resource ETag").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.object({
    "code": z.string().describe("Code of the status").nullish(),
    "message": z.string().describe("Description of the status").nullish(),
  }).nullish(),
});

const ConnectionStatusDefinitionInput = z.object({
  "status": z.string().describe("The gateway status").nullish(),
  "target": z.string().describe("Target of the error").nullish(),
  "error": ConnectionErrorInput.describe("Connection error").nullish(),
});

const ApiReferenceInput = z.object({
  "id": z.string().describe("Resource reference id").nullish(),
  "type": z.string().describe("Resource reference type").nullish(),
  "swagger": z.unknown().describe("The JSON representation of the swagger")
    .nullish(),
  "brandColor": z.string().describe("Brand color").nullish(),
  "description": z.string().describe("The custom API description").nullish(),
  "displayName": z.string().describe("The display name").nullish(),
  "iconUri": z.string().describe("The icon URI").nullish(),
  "name": z.string().describe("The name of the API").nullish(),
});

const ApiConnectionTestLinkInput = z.object({
  "requestUri": z.string().describe("Test link request URI").nullish(),
  "method": z.string().describe("HTTP Method").nullish(),
});

const ConnectionErrorCreate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.object({
    "code": z.string().nullish(),
    "message": z.string().nullish(),
  }).nullish(),
});

const ConnectionStatusDefinitionCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "target": z.string().nullish(),
  "error": ConnectionErrorCreate.nullish(),
});

const ApiReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
  "swagger": z.unknown().nullish(),
  "brandColor": z.string().nullish(),
  "description": z.string().nullish(),
  "displayName": z.string().nullish(),
  "iconUri": z.string().nullish(),
  "name": z.string().nullish(),
});

const ApiConnectionTestLinkCreate: z.ZodType = z.object({
  "requestUri": z.string().nullish(),
  "method": z.string().nullish(),
});

const ConnectionErrorUpdate: z.ZodType = z.object({
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.object({
    "code": z.string().nullish(),
    "message": z.string().nullish(),
  }).nullish(),
});

const ConnectionStatusDefinitionUpdate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "target": z.string().nullish(),
  "error": ConnectionErrorUpdate.nullish(),
});

const ApiReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
  "swagger": z.unknown().nullish(),
  "brandColor": z.string().nullish(),
  "description": z.string().nullish(),
  "displayName": z.string().nullish(),
  "iconUri": z.string().nullish(),
  "name": z.string().nullish(),
});

const ApiConnectionTestLinkUpdate: z.ZodType = z.object({
  "requestUri": z.string().nullish(),
  "method": z.string().nullish(),
});

const ConsentLinkParameterDefinitionInput = z.object({
  "parameterName": z.string().describe(
    "Name of the parameter in the connection provider's OAuth settings",
  ).nullish(),
  "redirectUrl": z.string().describe(
    "Name of the parameter in the connection provider's OAuth settings",
  ).nullish(),
  "objectId": z.string().describe(
    "AAD OID (user or group) if the principal type is ActiveDirectory. MSA PUID if the principal type is MicrosoftAccount",
  ).nullish(),
  "tenantId": z.string().describe("The tenant id").nullish(),
});

const ConnectionError = z.looseObject({
  "id": z.string().describe("Resource id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "etag": z.string().describe("Resource ETag").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.looseObject({
    "code": z.string().describe("Code of the status").nullish(),
    "message": z.string().describe("Description of the status").nullish(),
  }).nullish(),
});

const ConnectionStatusDefinition = z.looseObject({
  "status": z.string().describe("The gateway status").nullish(),
  "target": z.string().describe("Target of the error").nullish(),
  "error": ConnectionError.describe("Connection error").nullish(),
});

const ApiReference = z.looseObject({
  "id": z.string().describe("Resource reference id").nullish(),
  "type": z.string().describe("Resource reference type").nullish(),
  "swagger": z.unknown().describe("The JSON representation of the swagger")
    .nullish(),
  "brandColor": z.string().describe("Brand color").nullish(),
  "description": z.string().describe("The custom API description").nullish(),
  "displayName": z.string().describe("The display name").nullish(),
  "iconUri": z.string().describe("The icon URI").nullish(),
  "name": z.string().describe("The name of the API").nullish(),
});

const ApiConnectionTestLink = z.looseObject({
  "requestUri": z.string().describe("Test link request URI").nullish(),
  "method": z.string().describe("HTTP Method").nullish(),
});

const ApiConnectionDefinition = z.looseObject({
  "id": z.string().describe("Resource id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "etag": z.string().describe("Resource ETag").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.looseObject({
    "displayName": z.string().describe("Display name").nullish(),
    "statuses": z.array(ConnectionStatusDefinition).describe(
      "Status of the connection",
    ).nullish(),
    "parameterValues": z.record(z.string(), z.string().nullable()).describe(
      "Dictionary of parameter values",
    ).nullish(),
    "customParameterValues": z.record(z.string(), z.string().nullable())
      .describe("Dictionary of custom parameter values").nullish(),
    "nonSecretParameterValues": z.record(z.string(), z.string().nullable())
      .describe("Dictionary of nonsecret parameter values").nullish(),
    "createdTime": z.string().describe("Timestamp of the connection creation")
      .nullish(),
    "changedTime": z.string().describe("Timestamp of last connection change")
      .nullish(),
    "api": ApiReference.nullish(),
    "testLinks": z.array(ApiConnectionTestLink).describe(
      "Links to test the API connection",
    ).nullish(),
  }).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.object({
    "displayName": z.string().nullish(),
    "statuses": z.array(ConnectionStatusDefinitionCreate).nullish(),
    "parameterValues": z.record(z.string(), z.string().nullable()).nullish(),
    "customParameterValues": z.record(z.string(), z.string().nullable())
      .nullish(),
    "nonSecretParameterValues": z.record(z.string(), z.string().nullable())
      .nullish(),
    "createdTime": z.string().nullish(),
    "changedTime": z.string().nullish(),
    "api": ApiReferenceCreate.nullish(),
    "testLinks": z.array(ApiConnectionTestLinkCreate).nullish(),
  }).nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": z.object({
    "displayName": z.string().nullish(),
    "statuses": z.array(ConnectionStatusDefinitionUpdate).nullish(),
    "parameterValues": z.record(z.string(), z.string().nullable()).nullish(),
    "customParameterValues": z.record(z.string(), z.string().nullable())
      .nullish(),
    "nonSecretParameterValues": z.record(z.string(), z.string().nullable())
      .nullish(),
    "createdTime": z.string().nullish(),
    "changedTime": z.string().nullish(),
    "api": ApiReferenceUpdate.nullish(),
    "testLinks": z.array(ApiConnectionTestLinkUpdate).nullish(),
  }).nullish(),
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
    "Name of the connection (path parameter connectionName).",
  ).optional(),
  "location": z.string().describe("Resource location").nullish(),
  "etag": z.string().describe("Resource ETag").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": z.object({
    "displayName": z.string().describe("Display name").nullish(),
    "statuses": z.array(ConnectionStatusDefinitionInput).describe(
      "Status of the connection",
    ).nullish(),
    "parameterValues": z.record(z.string(), z.string().nullable()).describe(
      "Dictionary of parameter values",
    ).nullish(),
    "customParameterValues": z.record(z.string(), z.string().nullable())
      .describe("Dictionary of custom parameter values").nullish(),
    "nonSecretParameterValues": z.record(z.string(), z.string().nullable())
      .describe("Dictionary of nonsecret parameter values").nullish(),
    "createdTime": z.string().describe("Timestamp of the connection creation")
      .nullish(),
    "changedTime": z.string().describe("Timestamp of last connection change")
      .nullish(),
    "api": ApiReferenceInput.nullish(),
    "testLinks": z.array(ApiConnectionTestLinkInput).describe(
      "Links to test the API connection",
    ).nullish(),
  }).nullish(),
});

/** Swamp extension model for Microsoft.Web/connections. Registered at `@swamp/azure/web/connection`. */
export const model = {
  type: "@swamp/azure/web/connection",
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
      description: "Microsoft.Web/connections as last read from Azure",
      schema: ApiConnectionDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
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
        "Create the connection, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a specific connection",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the connection is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a connection's tags",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a connection",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "confirmConsentCode": {
      description: "Confirms consent code of a connection",
      arguments: z.object({
        "tenantId": z.string().describe("Tenant Id").nullish(),
        "objectId": z.string().describe("AAD object ID. This is userId")
          .nullish(),
        "code": z.string().describe(
          "Code that was returned during consent flow",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["confirmConsentCode"],
          "confirmConsentCode",
          args,
          true,
        ),
    },
    "listConnectionKeys": {
      description: "Lists connection keys.",
      arguments: z.object({
        "id": z.string().describe("Resource Id").nullish(),
        "nameArg": z.string().describe("Resource Name").nullish(),
        "kind": z.string().describe("Kind of resource").nullish(),
        "locationArg": z.string().describe("Resource Location").nullish(),
        "type": z.string().describe("Resource type").nullish(),
        "tagsArg": z.record(z.string(), z.string().nullable()).describe(
          "Resource tags",
        ).nullish(),
        "propertiesArg": z.object({
          "validityTimeSpan": z.string().describe(
            "time span for how long the keys will be valid",
          ).nullish(),
        }).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConnectionKeys"],
          "listConnectionKeys",
          args,
          false,
          "secretResult",
        ),
    },
    "listConsentLinks": {
      description: "Lists the consent links of a connection",
      arguments: z.object({
        "parameters": z.array(ConsentLinkParameterDefinitionInput).describe(
          "Collection of resources",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConsentLinks"],
          "listConsentLinks",
          args,
          false,
        ),
    },
  },
};
