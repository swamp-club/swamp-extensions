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

// Auto-generated extension model for @swamp/azure/web/custom-api
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/customApis.
 *
 * Gets a custom API by name for a specific subscription and resource group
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/customApis/{apiName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/customApis/{apiName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-06-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/customApis/{apiName}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/customApis/{apiName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-06-01",
    ],
  },
  "move": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/customApis/{apiName}/move",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "id",
        "wire": "id",
      },
      {
        "arg": "type",
        "wire": "type",
      },
      {
        "arg": "swagger",
        "wire": "swagger",
      },
      {
        "arg": "brandColor",
        "wire": "brandColor",
      },
      {
        "arg": "description",
        "wire": "description",
      },
      {
        "arg": "displayName",
        "wire": "displayName",
      },
      {
        "arg": "iconUri",
        "wire": "iconUri",
      },
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-06-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "customApis",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Web/customApis/{apiName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "apiName": "name",
    },
    "knownApiVersions": [
      "2016-06-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ApiOAuthSettingsParameterInput = z.object({
  "value": z.string().describe("Value of the setting").nullish(),
  "options": z.unknown().describe("Options available to this parameter")
    .nullish(),
  "uiDefinition": z.unknown().describe(
    "UI definitions per culture as caller can specify the culture",
  ).nullish(),
});

const ApiOAuthSettingsInput = z.object({
  "identityProvider": z.string().describe("Identity provider").nullish(),
  "clientId": z.string().describe("Resource provider client id").nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Client Secret needed for OAuth",
  ).nullish(),
  "scopes": z.array(z.string()).describe("OAuth scopes").nullish(),
  "redirectUrl": z.string().describe("Url").nullish(),
  "properties": z.unknown().describe(
    "Read only properties for this oauth setting.",
  ).nullish(),
  "customParameters": z.record(
    z.string(),
    ApiOAuthSettingsParameterInput.nullable(),
  ).describe("OAuth parameters key is the name of parameter").nullish(),
});

const ConnectionParameterInput = z.object({
  "type": z.enum([
    "string",
    "securestring",
    "secureobject",
    "int",
    "bool",
    "object",
    "array",
    "oauthSetting",
    "connection",
  ]).describe("Type of the parameter").nullish(),
  "oAuthSettings": ApiOAuthSettingsInput.describe(
    "OAuth settings for the connection provider",
  ).nullish(),
});

const ApiResourceBackendServiceInput = z.object({
  "serviceUrl": z.string().describe("The service URL").nullish(),
});

const ApiResourceDefinitionsInput = z.object({
  "originalSwaggerUrl": z.string().describe("The original swagger URL")
    .nullish(),
  "modifiedSwaggerUrl": z.string().describe("The modified swagger URL")
    .nullish(),
});

const WsdlServiceInput = z.object({
  "qualifiedName": z.string().describe("The service's qualified name"),
  "endpointQualifiedNames": z.array(z.string()).describe(
    "List of the endpoints' qualified names",
  ).nullish(),
});

const WsdlDefinitionInput = z.object({
  "url": z.string().describe("The WSDL URL").nullish(),
  "content": z.string().describe("The WSDL content").nullish(),
  "service": WsdlServiceInput.describe(
    "The service with name and endpoint names",
  ).nullish(),
  "importMethod": z.string().describe(
    "The WSDL import method Known values: NotSpecified, SoapToRest, SoapPassThrough.",
  ).nullish(),
});

const CustomApiPropertiesDefinitionInput = z.object({
  "connectionParameters": z.record(
    z.string(),
    ConnectionParameterInput.nullable(),
  ).describe("Connection parameters").nullish(),
  "runtimeUrls": z.array(z.string()).describe("Runtime URLs").nullish(),
  "capabilities": z.array(z.string()).describe("The custom API capabilities")
    .nullish(),
  "swagger": z.unknown().describe("The JSON representation of the swagger")
    .nullish(),
  "brandColor": z.string().describe("Brand color").nullish(),
  "description": z.string().describe("The custom API description").nullish(),
  "displayName": z.string().describe("The display name").nullish(),
  "iconUri": z.string().describe("The icon URI").nullish(),
  "backendService": ApiResourceBackendServiceInput.describe(
    "The API backend service",
  ).nullish(),
  "apiDefinitions": ApiResourceDefinitionsInput.describe("API Definitions")
    .nullish(),
  "apiType": z.string().describe(
    "The API type Known values: NotSpecified, Rest, Soap.",
  ).nullish(),
  "wsdlDefinition": WsdlDefinitionInput.describe("The WSDL definition")
    .nullish(),
});

const ApiOAuthSettingsParameterCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "options": z.unknown().nullish(),
  "uiDefinition": z.unknown().nullish(),
});

const ApiOAuthSettingsCreate: z.ZodType = z.object({
  "identityProvider": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "scopes": z.array(z.string()).nullish(),
  "redirectUrl": z.string().nullish(),
  "properties": z.unknown().nullish(),
  "customParameters": z.record(
    z.string(),
    ApiOAuthSettingsParameterCreate.nullable(),
  ).nullish(),
});

const ConnectionParameterCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "oAuthSettings": ApiOAuthSettingsCreate.nullish(),
});

const ApiResourceBackendServiceCreate: z.ZodType = z.object({
  "serviceUrl": z.string().nullish(),
});

const ApiResourceDefinitionsCreate: z.ZodType = z.object({
  "originalSwaggerUrl": z.string().nullish(),
  "modifiedSwaggerUrl": z.string().nullish(),
});

const WsdlServiceCreate: z.ZodType = z.object({
  "qualifiedName": z.string().nullish(),
  "endpointQualifiedNames": z.array(z.string()).nullish(),
});

const WsdlDefinitionCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "content": z.string().nullish(),
  "service": WsdlServiceCreate.nullish(),
  "importMethod": z.string().nullish(),
});

const CustomApiPropertiesDefinitionCreate: z.ZodType = z.object({
  "connectionParameters": z.record(
    z.string(),
    ConnectionParameterCreate.nullable(),
  ).nullish(),
  "runtimeUrls": z.array(z.string()).nullish(),
  "capabilities": z.array(z.string()).nullish(),
  "swagger": z.unknown().nullish(),
  "brandColor": z.string().nullish(),
  "description": z.string().nullish(),
  "displayName": z.string().nullish(),
  "iconUri": z.string().nullish(),
  "backendService": ApiResourceBackendServiceCreate.nullish(),
  "apiDefinitions": ApiResourceDefinitionsCreate.nullish(),
  "apiType": z.string().nullish(),
  "wsdlDefinition": WsdlDefinitionCreate.nullish(),
});

const ApiOAuthSettingsParameterUpdate: z.ZodType = z.object({
  "value": z.string().nullish(),
  "options": z.unknown().nullish(),
  "uiDefinition": z.unknown().nullish(),
});

const ApiOAuthSettingsUpdate: z.ZodType = z.object({
  "identityProvider": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "scopes": z.array(z.string()).nullish(),
  "redirectUrl": z.string().nullish(),
  "properties": z.unknown().nullish(),
  "customParameters": z.record(
    z.string(),
    ApiOAuthSettingsParameterUpdate.nullable(),
  ).nullish(),
});

const ConnectionParameterUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "oAuthSettings": ApiOAuthSettingsUpdate.nullish(),
});

const ApiResourceBackendServiceUpdate: z.ZodType = z.object({
  "serviceUrl": z.string().nullish(),
});

const ApiResourceDefinitionsUpdate: z.ZodType = z.object({
  "originalSwaggerUrl": z.string().nullish(),
  "modifiedSwaggerUrl": z.string().nullish(),
});

const WsdlServiceUpdate: z.ZodType = z.object({
  "qualifiedName": z.string().nullish(),
  "endpointQualifiedNames": z.array(z.string()).nullish(),
});

const WsdlDefinitionUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "content": z.string().nullish(),
  "service": WsdlServiceUpdate.nullish(),
  "importMethod": z.string().nullish(),
});

const CustomApiPropertiesDefinitionUpdate: z.ZodType = z.object({
  "connectionParameters": z.record(
    z.string(),
    ConnectionParameterUpdate.nullable(),
  ).nullish(),
  "runtimeUrls": z.array(z.string()).nullish(),
  "capabilities": z.array(z.string()).nullish(),
  "swagger": z.unknown().nullish(),
  "brandColor": z.string().nullish(),
  "description": z.string().nullish(),
  "displayName": z.string().nullish(),
  "iconUri": z.string().nullish(),
  "backendService": ApiResourceBackendServiceUpdate.nullish(),
  "apiDefinitions": ApiResourceDefinitionsUpdate.nullish(),
  "apiType": z.string().nullish(),
  "wsdlDefinition": WsdlDefinitionUpdate.nullish(),
});

const ApiOAuthSettingsParameter = z.looseObject({
  "value": z.string().describe("Value of the setting").nullish(),
  "options": z.unknown().describe("Options available to this parameter")
    .nullish(),
  "uiDefinition": z.unknown().describe(
    "UI definitions per culture as caller can specify the culture",
  ).nullish(),
});

const ApiOAuthSettings = z.looseObject({
  "identityProvider": z.string().describe("Identity provider").nullish(),
  "clientId": z.string().describe("Resource provider client id").nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Client Secret needed for OAuth",
  ).nullish(),
  "scopes": z.array(z.string()).describe("OAuth scopes").nullish(),
  "redirectUrl": z.string().describe("Url").nullish(),
  "properties": z.unknown().describe(
    "Read only properties for this oauth setting.",
  ).nullish(),
  "customParameters": z.record(z.string(), ApiOAuthSettingsParameter.nullable())
    .describe("OAuth parameters key is the name of parameter").nullish(),
});

const ConnectionParameter = z.looseObject({
  "type": z.string().describe("Type of the parameter").nullish(),
  "oAuthSettings": ApiOAuthSettings.describe(
    "OAuth settings for the connection provider",
  ).nullish(),
});

const ApiResourceBackendService = z.looseObject({
  "serviceUrl": z.string().describe("The service URL").nullish(),
});

const ApiResourceDefinitions = z.looseObject({
  "originalSwaggerUrl": z.string().describe("The original swagger URL")
    .nullish(),
  "modifiedSwaggerUrl": z.string().describe("The modified swagger URL")
    .nullish(),
});

const WsdlService = z.looseObject({
  "qualifiedName": z.string().describe("The service's qualified name")
    .nullish(),
  "endpointQualifiedNames": z.array(z.string()).describe(
    "List of the endpoints' qualified names",
  ).nullish(),
});

const WsdlDefinition = z.looseObject({
  "url": z.string().describe("The WSDL URL").nullish(),
  "content": z.string().describe("The WSDL content").nullish(),
  "service": WsdlService.describe("The service with name and endpoint names")
    .nullish(),
  "importMethod": z.string().describe("The WSDL import method").nullish(),
});

const CustomApiPropertiesDefinition = z.looseObject({
  "connectionParameters": z.record(z.string(), ConnectionParameter.nullable())
    .describe("Connection parameters").nullish(),
  "runtimeUrls": z.array(z.string()).describe("Runtime URLs").nullish(),
  "capabilities": z.array(z.string()).describe("The custom API capabilities")
    .nullish(),
  "swagger": z.unknown().describe("The JSON representation of the swagger")
    .nullish(),
  "brandColor": z.string().describe("Brand color").nullish(),
  "description": z.string().describe("The custom API description").nullish(),
  "displayName": z.string().describe("The display name").nullish(),
  "iconUri": z.string().describe("The icon URI").nullish(),
  "backendService": ApiResourceBackendService.describe(
    "The API backend service",
  ).nullish(),
  "apiDefinitions": ApiResourceDefinitions.describe("API Definitions")
    .nullish(),
  "apiType": z.string().describe("The API type").nullish(),
  "wsdlDefinition": WsdlDefinition.describe("The WSDL definition").nullish(),
});

const CustomApiDefinition = z.looseObject({
  "id": z.string().describe("Resource id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "etag": z.string().describe("Resource ETag").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": CustomApiPropertiesDefinition.describe("Custom API properties")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": CustomApiPropertiesDefinitionCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": CustomApiPropertiesDefinitionUpdate.nullish(),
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
    "Name of the custom-api (path parameter apiName).",
  ).optional(),
  "location": z.string().describe("Resource location").nullish(),
  "etag": z.string().describe("Resource ETag").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": CustomApiPropertiesDefinitionInput.describe(
    "Custom API properties",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Web/customApis. Registered at `@swamp/azure/web/custom-api`. */
export const model = {
  type: "@swamp/azure/web/custom-api",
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
      description: "Microsoft.Web/customApis as last read from Azure",
      schema: CustomApiDefinition,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
    result: {
      description: "Response body of an action",
      schema: z.looseObject({}),
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the custom-api, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets a custom API by name for a specific subscription and resource group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the custom-api is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing custom API's tags",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a custom API from the resource group",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    "move": {
      description: "Moves a specific custom API",
      arguments: z.object({
        "id": z.string().describe("Resource reference id").nullish(),
        "type": z.string().describe("Resource reference type").nullish(),
        "swagger": z.unknown().describe(
          "The JSON representation of the swagger",
        ).nullish(),
        "brandColor": z.string().describe("Brand color").nullish(),
        "description": z.string().describe("The custom API description")
          .nullish(),
        "displayName": z.string().describe("The display name").nullish(),
        "iconUri": z.string().describe("The icon URI").nullish(),
        "nameArg": z.string().nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["move"], "move", args, true),
    },
  },
};
