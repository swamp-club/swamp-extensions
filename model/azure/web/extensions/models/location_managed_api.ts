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

// Auto-generated extension model for @swamp/azure/web/location-managed-api
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Web/locations/managedApis.
 *
 * Gets a managed API
 *
 * One definition manages one resource; identity and desired state are global
 * arguments. The API version is chosen at run time from the target cloud.
 *
 * @module
 */

import { z } from "npm:zod@4.6.7";
import {
  type ModelContext,
  type OpDescriptor,
  readState,
  type ResourceDescriptor,
} from "./_lib/azure.ts";

const OPS: Record<string, OpDescriptor> = {
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/managedApis/{apiName}",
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
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Web",
    "resourceType": "locations/managedApis",
    "instancePath":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Web/locations/{location}/managedApis/{apiName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "location": "location",
      "apiName": "name",
    },
    "knownApiVersions": [
      "2016-06-01",
      "2015-08-01-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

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

const WsdlService = z.looseObject({
  "qualifiedName": z.string().describe("The service's qualified name")
    .nullish(),
  "endpointQualifiedNames": z.array(z.string()).describe(
    "List of the endpoints' qualified names",
  ).nullish(),
});

const ApiResourceMetadata = z.looseObject({
  "source": z.string().describe("The source").nullish(),
  "brandColor": z.string().describe("Brand color").nullish(),
  "hideKey": z.string().describe("Hide key").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "apiType": z.string().describe("The API type").nullish(),
  "wsdlService": WsdlService.describe(
    "The service with name and endpoint names",
  ).nullish(),
  "wsdlImportMethod": z.string().describe("The WSDL import method").nullish(),
  "connectionType": z.string().describe("The connection type").nullish(),
});

const ApiResourceGeneralInformation = z.looseObject({
  "iconUrl": z.string().describe("The icon URL").nullish(),
  "displayName": z.string().describe("Display name").nullish(),
  "description": z.string().describe("The API description").nullish(),
  "termsOfUseUrl": z.string().describe("URL to the Terms of Use").nullish(),
  "releaseTag": z.string().describe("Release tag").nullish(),
});

const ApiResourceBackendService = z.looseObject({
  "serviceUrl": z.string().describe("The service URL").nullish(),
});

const ApiResourcePolicies = z.looseObject({
  "content": z.string().describe("API level policies as XML").nullish(),
  "contentLink": z.string().describe("Link to the JSON of the policies")
    .nullish(),
});

const ApiResourceDefinitions = z.looseObject({
  "originalSwaggerUrl": z.string().describe("The original swagger URL")
    .nullish(),
  "modifiedSwaggerUrl": z.string().describe("The modified swagger URL")
    .nullish(),
});

const ApiResourceProperties = z.looseObject({
  "name": z.string().nullish(),
  "connectionParameters": z.record(z.string(), ConnectionParameter.nullable())
    .describe("Connection parameters").nullish(),
  "metadata": ApiResourceMetadata.nullish(),
  "runtimeUrls": z.array(z.string()).describe("Runtime URLs").nullish(),
  "generalInformation": ApiResourceGeneralInformation.describe(
    "General information about the API",
  ).nullish(),
  "capabilities": z.array(z.string()).describe("The managed API capabilities")
    .nullish(),
  "swagger": z.unknown().describe("The JSON representation of the swagger")
    .nullish(),
  "backendService": ApiResourceBackendService.describe(
    "The API backend service",
  ).nullish(),
  "policies": ApiResourcePolicies.describe(
    "Describes the API policies either as embedded content or as a link to uploaded content",
  ).nullish(),
  "apiDefinitionUrl": z.string().describe(
    "URL where the swagger can be downloaded from",
  ).nullish(),
  "apiDefinitions": ApiResourceDefinitions.describe("API Definitions")
    .nullish(),
});

const ManagedApiDefinition = z.looseObject({
  "id": z.string().describe("Resource id").nullish(),
  "name": z.string().describe("Resource name").nullish(),
  "type": z.string().describe("Resource type").nullish(),
  "location": z.string().describe("Resource location").nullish(),
  "etag": z.string().describe("Resource ETag").nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags")
    .nullish(),
  "properties": ApiResourceProperties.describe("API resource properties")
    .nullish(),
});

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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-managed-api (path parameter apiName).",
  ).optional(),
});

/** Swamp extension model for Microsoft.Web/locations/managedApis. Registered at `@swamp/azure/web/location-managed-api`. */
export const model = {
  type: "@swamp/azure/web/location-managed-api",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description: "Added: subscriptionId, location, name",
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
        "Microsoft.Web/locations/managedApis as last read from Azure",
      schema: ManagedApiDefinition,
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
    get: {
      description: "Gets a managed API",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-managed-api is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
  },
};
