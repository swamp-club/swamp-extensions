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

// Auto-generated extension model for @swamp/azure/apimanagement/service-api
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/apis.
 *
 * API details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}",
    "lro": true,
    "query": [
      {
        "arg": "deleteRevisions",
        "wire": "deleteRevisions",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "list:listByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis",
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
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "tags",
        "wire": "tags",
      },
      {
        "arg": "expandApiVersionSet",
        "wire": "expandApiVersionSet",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "apiRevisionListByService": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/revisions",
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
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "listByApis": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/products",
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
      {
        "arg": "$skip",
        "wire": "$skip",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
  },
  "listByTags": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/operationsByTags",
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
      {
        "arg": "$skip",
        "wire": "$skip",
      },
      {
        "arg": "includeNotTaggedOperations",
        "wire": "includeNotTaggedOperations",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
    ],
  },
  "apiPolicyGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/policy",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2016-10-10",
    ],
  },
  "apiExportGet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}?export=true",
    "lro": false,
    "query": [
      {
        "arg": "format",
        "wire": "format",
      },
      {
        "arg": "export",
        "wire": "export",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-09-01-preview",
    ],
  },
  "apiPolicyDelete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/policy",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2016-10-10",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
  "apiPolicyCreateOrUpdate": {
    "verb": "PUT",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}/policy",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": "body",
    "returnsBody": false,
    "versions": [
      "2016-10-10",
    ],
    "headers": [
      {
        "arg": "If-Match",
        "wire": "If-Match",
      },
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/apis",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/apis/{apiId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "apiId": "name",
    },
    "knownApiVersions": [
      "2025-09-01-preview",
      "2025-03-01-preview",
      "2024-10-01-preview",
      "2024-06-01-preview",
      "2024-05-01",
      "2023-09-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2022-09-01-preview",
      "2022-08-01",
      "2022-04-01-preview",
      "2021-12-01-preview",
      "2021-08-01",
      "2021-04-01-preview",
      "2021-01-01-preview",
      "2020-12-01",
      "2020-06-01-preview",
      "2019-12-01-preview",
      "2019-12-01",
      "2019-01-01",
      "2018-06-01-preview",
      "2018-01-01",
      "2017-03-01",
      "2016-10-10",
      "2016-07-07",
    ],
    "fieldVersions": [
      [
        "properties",
        "2017-03-01",
        null,
      ],
      [
        "properties.description",
        "2017-03-01",
        null,
      ],
      [
        "properties.authenticationSettings",
        "2017-03-01",
        null,
      ],
      [
        "properties.authenticationSettings.oAuth2",
        "2017-03-01",
        null,
      ],
      [
        "properties.authenticationSettings.oAuth2.authorizationServerId",
        "2017-03-01",
        null,
      ],
      [
        "properties.authenticationSettings.oAuth2.scope",
        "2017-03-01",
        null,
      ],
      [
        "properties.authenticationSettings.openid",
        "2018-01-01",
        null,
      ],
      [
        "properties.authenticationSettings.openid.openidProviderId",
        "2018-01-01",
        null,
      ],
      [
        "properties.authenticationSettings.openid.bearerTokenSendingMethods",
        "2018-01-01",
        null,
      ],
      [
        "properties.authenticationSettings.oAuth2AuthenticationSettings",
        "2022-08-01",
        null,
      ],
      [
        "properties.authenticationSettings.oAuth2AuthenticationSettings[].authorizationServerId",
        "2022-08-01",
        null,
      ],
      [
        "properties.authenticationSettings.oAuth2AuthenticationSettings[].scope",
        "2022-08-01",
        null,
      ],
      [
        "properties.authenticationSettings.openidAuthenticationSettings",
        "2022-08-01",
        null,
      ],
      [
        "properties.authenticationSettings.openidAuthenticationSettings[].openidProviderId",
        "2022-08-01",
        null,
      ],
      [
        "properties.authenticationSettings.openidAuthenticationSettings[].bearerTokenSendingMethods",
        "2022-08-01",
        null,
      ],
      [
        "properties.subscriptionKeyParameterNames",
        "2017-03-01",
        null,
      ],
      [
        "properties.subscriptionKeyParameterNames.header",
        "2017-03-01",
        null,
      ],
      [
        "properties.subscriptionKeyParameterNames.query",
        "2017-03-01",
        null,
      ],
      [
        "properties.type",
        "2017-03-01",
        null,
      ],
      [
        "properties.apiRevision",
        "2017-03-01",
        null,
      ],
      [
        "properties.apiVersion",
        "2017-03-01",
        null,
      ],
      [
        "properties.isCurrent",
        "2019-01-01",
        null,
      ],
      [
        "properties.apiRevisionDescription",
        "2018-01-01",
        null,
      ],
      [
        "properties.apiVersionDescription",
        "2018-01-01",
        null,
      ],
      [
        "properties.apiVersionSetId",
        "2017-03-01",
        null,
      ],
      [
        "properties.subscriptionRequired",
        "2019-01-01",
        null,
      ],
      [
        "properties.termsOfServiceUrl",
        "2021-08-01",
        null,
      ],
      [
        "properties.contact",
        "2021-08-01",
        null,
      ],
      [
        "properties.contact.name",
        "2021-08-01",
        null,
      ],
      [
        "properties.contact.url",
        "2021-08-01",
        null,
      ],
      [
        "properties.contact.email",
        "2021-08-01",
        null,
      ],
      [
        "properties.license",
        "2021-08-01",
        null,
      ],
      [
        "properties.license.name",
        "2021-08-01",
        null,
      ],
      [
        "properties.license.url",
        "2021-08-01",
        null,
      ],
      [
        "properties.mcpProperties",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.mcpProperties.transportType",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.mcpProperties.endpoints",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.mcpProperties.endpoints[].name",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.mcpProperties.endpoints[].uriTemplate",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties.sourceApiId",
        "2019-01-01",
        null,
      ],
      [
        "properties.displayName",
        "2017-03-01",
        null,
      ],
      [
        "properties.serviceUrl",
        "2017-03-01",
        null,
      ],
      [
        "properties.path",
        "2017-03-01",
        null,
      ],
      [
        "properties.protocols",
        "2017-03-01",
        null,
      ],
      [
        "properties.apiVersionSet",
        "2017-03-01",
        null,
      ],
      [
        "properties.apiVersionSet.id",
        "2018-01-01",
        null,
      ],
      [
        "properties.apiVersionSet.name",
        "2019-01-01",
        null,
      ],
      [
        "properties.apiVersionSet.description",
        "2018-01-01",
        null,
      ],
      [
        "properties.apiVersionSet.versioningScheme",
        "2018-01-01",
        null,
      ],
      [
        "properties.apiVersionSet.versionQueryName",
        "2018-01-01",
        null,
      ],
      [
        "properties.apiVersionSet.versionHeaderName",
        "2018-01-01",
        null,
      ],
      [
        "properties.value",
        "2019-01-01",
        null,
      ],
      [
        "properties.format",
        "2019-01-01",
        null,
      ],
      [
        "properties.wsdlSelector",
        "2017-03-01",
        null,
      ],
      [
        "properties.wsdlSelector.wsdlServiceName",
        "2017-03-01",
        null,
      ],
      [
        "properties.wsdlSelector.wsdlEndpointName",
        "2017-03-01",
        null,
      ],
      [
        "properties.apiType",
        "2018-01-01",
        null,
      ],
      [
        "properties.translateRequiredQueryParameters",
        "2022-08-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const OAuth2AuthenticationSettingsContractInput = z.object({
  "authorizationServerId": z.string().describe(
    "OAuth authorization server identifier.",
  ).nullish(),
  "scope": z.string().describe("operations scope.").nullish(),
});

const OpenIdAuthenticationSettingsContractInput = z.object({
  "openidProviderId": z.string().describe(
    "OAuth authorization server identifier.",
  ).nullish(),
  "bearerTokenSendingMethods": z.array(z.string()).describe(
    "How to send token to the server.",
  ).nullish(),
});

const AuthenticationSettingsContractInput = z.object({
  "oAuth2": OAuth2AuthenticationSettingsContractInput.describe(
    "OAuth2 Authentication settings",
  ).nullish(),
  "openid": OpenIdAuthenticationSettingsContractInput.describe(
    "OpenID Connect Authentication Settings",
  ).nullish(),
  "oAuth2AuthenticationSettings": z.array(
    OAuth2AuthenticationSettingsContractInput,
  ).describe(
    "Collection of OAuth2 authentication settings included into this API.",
  ).nullish(),
  "openidAuthenticationSettings": z.array(
    OpenIdAuthenticationSettingsContractInput,
  ).describe(
    "Collection of Open ID Connect authentication settings included into this API.",
  ).nullish(),
});

const SubscriptionKeyParameterNamesContractInput = z.object({
  "header": z.string().describe("Subscription key header name.").nullish(),
  "query": z.string().describe("Subscription key query string parameter name.")
    .nullish(),
});

const ApiContactInformationInput = z.object({
  "name": z.string().describe(
    "The identifying name of the contact person/organization",
  ).nullish(),
  "url": z.string().describe(
    "The URL pointing to the contact information. MUST be in the format of a URL",
  ).nullish(),
  "email": z.string().describe(
    "The email address of the contact person/organization. MUST be in the format of an email address",
  ).nullish(),
});

const ApiLicenseInformationInput = z.object({
  "name": z.string().describe("The license name used for the API").nullish(),
  "url": z.string().describe(
    "A URL to the license used for the API. MUST be in the format of a URL",
  ).nullish(),
});

const McpEndpointInput = z.object({
  "name": z.string().describe("MCP endpoint name, e.g. 'sse' or 'messages'."),
  "uriTemplate": z.string().describe(
    "Relative URL path that must start with '/'.",
  ).nullish(),
});

const McpPropertiesInput = z.object({
  "transportType": z.string().describe(
    "Transport type for Model Context Protocol API. Known values: sse, streamable.",
  ).nullish(),
  "endpoints": z.array(McpEndpointInput).describe(
    "Collection of MCP endpoint definitions with relative URLs.",
  ).nullish(),
});

const ApiVersionSetContractDetailsInput = z.object({
  "id": z.string().describe(
    "Identifier for existing API Version Set. Omit this value to create a new Version Set.",
  ).nullish(),
  "name": z.string().describe("The display Name of the API Version Set.")
    .nullish(),
  "description": z.string().describe("Description of API Version Set.")
    .nullish(),
  "versioningScheme": z.string().describe(
    "An value that determines where the API Version identifier will be located in a HTTP request. Known values: Segment, Query, Header.",
  ).nullish(),
  "versionQueryName": z.string().describe(
    "Name of query parameter that indicates the API Version if versioningScheme is set to `query`.",
  ).nullish(),
  "versionHeaderName": z.string().describe(
    "Name of HTTP header parameter that indicates the API Version if versioningScheme is set to `header`.",
  ).nullish(),
});

const ApiCreateOrUpdatePropertiesWsdlSelectorInput = z.object({
  "wsdlServiceName": z.string().describe("Name of service to import from WSDL")
    .nullish(),
  "wsdlEndpointName": z.string().describe(
    "Name of endpoint(port) to import from WSDL",
  ).nullish(),
});

const OAuth2AuthenticationSettingsContractCreate: z.ZodType = z.object({
  "authorizationServerId": z.string().nullish(),
  "scope": z.string().nullish(),
});

const OpenIdAuthenticationSettingsContractCreate: z.ZodType = z.object({
  "openidProviderId": z.string().nullish(),
  "bearerTokenSendingMethods": z.array(z.string()).nullish(),
});

const AuthenticationSettingsContractCreate: z.ZodType = z.object({
  "oAuth2": OAuth2AuthenticationSettingsContractCreate.nullish(),
  "openid": OpenIdAuthenticationSettingsContractCreate.nullish(),
  "oAuth2AuthenticationSettings": z.array(
    OAuth2AuthenticationSettingsContractCreate,
  ).nullish(),
  "openidAuthenticationSettings": z.array(
    OpenIdAuthenticationSettingsContractCreate,
  ).nullish(),
});

const SubscriptionKeyParameterNamesContractCreate: z.ZodType = z.object({
  "header": z.string().nullish(),
  "query": z.string().nullish(),
});

const ApiContactInformationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "url": z.string().nullish(),
  "email": z.string().nullish(),
});

const ApiLicenseInformationCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "url": z.string().nullish(),
});

const McpEndpointCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "uriTemplate": z.string().nullish(),
});

const McpPropertiesCreate: z.ZodType = z.object({
  "transportType": z.string().nullish(),
  "endpoints": z.array(McpEndpointCreate).nullish(),
});

const ApiVersionSetContractDetailsCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "name": z.string().nullish(),
  "description": z.string().nullish(),
  "versioningScheme": z.string().nullish(),
  "versionQueryName": z.string().nullish(),
  "versionHeaderName": z.string().nullish(),
});

const ApiCreateOrUpdatePropertiesWsdlSelectorCreate: z.ZodType = z.object({
  "wsdlServiceName": z.string().nullish(),
  "wsdlEndpointName": z.string().nullish(),
});

const ApiCreateOrUpdatePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "authenticationSettings": AuthenticationSettingsContractCreate.nullish(),
  "subscriptionKeyParameterNames": SubscriptionKeyParameterNamesContractCreate
    .nullish(),
  "type": z.string().nullish(),
  "apiRevision": z.string().nullish(),
  "apiVersion": z.string().nullish(),
  "isCurrent": z.boolean().nullish(),
  "apiRevisionDescription": z.string().nullish(),
  "apiVersionDescription": z.string().nullish(),
  "apiVersionSetId": z.string().nullish(),
  "subscriptionRequired": z.boolean().nullish(),
  "termsOfServiceUrl": z.string().nullish(),
  "contact": ApiContactInformationCreate.nullish(),
  "license": ApiLicenseInformationCreate.nullish(),
  "mcpProperties": McpPropertiesCreate.nullish(),
  "sourceApiId": z.string().nullish(),
  "displayName": z.string().nullish(),
  "serviceUrl": z.string().nullish(),
  "path": z.string().nullish(),
  "protocols": z.array(z.string()).nullish(),
  "apiVersionSet": ApiVersionSetContractDetailsCreate.nullish(),
  "value": z.string().nullish(),
  "format": z.string().nullish(),
  "wsdlSelector": ApiCreateOrUpdatePropertiesWsdlSelectorCreate.nullish(),
  "apiType": z.string().nullish(),
  "translateRequiredQueryParameters": z.string().nullish(),
});

const OAuth2AuthenticationSettingsContractUpdate: z.ZodType = z.object({
  "authorizationServerId": z.string().nullish(),
  "scope": z.string().nullish(),
});

const OpenIdAuthenticationSettingsContractUpdate: z.ZodType = z.object({
  "openidProviderId": z.string().nullish(),
  "bearerTokenSendingMethods": z.array(z.string()).nullish(),
});

const AuthenticationSettingsContractUpdate: z.ZodType = z.object({
  "oAuth2": OAuth2AuthenticationSettingsContractUpdate.nullish(),
  "openid": OpenIdAuthenticationSettingsContractUpdate.nullish(),
  "oAuth2AuthenticationSettings": z.array(
    OAuth2AuthenticationSettingsContractUpdate,
  ).nullish(),
  "openidAuthenticationSettings": z.array(
    OpenIdAuthenticationSettingsContractUpdate,
  ).nullish(),
});

const SubscriptionKeyParameterNamesContractUpdate: z.ZodType = z.object({
  "header": z.string().nullish(),
  "query": z.string().nullish(),
});

const ApiContactInformationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "url": z.string().nullish(),
  "email": z.string().nullish(),
});

const ApiLicenseInformationUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "url": z.string().nullish(),
});

const McpEndpointUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "uriTemplate": z.string().nullish(),
});

const McpPropertiesUpdate: z.ZodType = z.object({
  "transportType": z.string().nullish(),
  "endpoints": z.array(McpEndpointUpdate).nullish(),
});

const ApiContractUpdatePropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "authenticationSettings": AuthenticationSettingsContractUpdate.nullish(),
  "subscriptionKeyParameterNames": SubscriptionKeyParameterNamesContractUpdate
    .nullish(),
  "type": z.string().nullish(),
  "apiRevision": z.string().nullish(),
  "apiVersion": z.string().nullish(),
  "isCurrent": z.boolean().nullish(),
  "apiRevisionDescription": z.string().nullish(),
  "apiVersionDescription": z.string().nullish(),
  "apiVersionSetId": z.string().nullish(),
  "subscriptionRequired": z.boolean().nullish(),
  "termsOfServiceUrl": z.string().nullish(),
  "contact": ApiContactInformationUpdate.nullish(),
  "license": ApiLicenseInformationUpdate.nullish(),
  "mcpProperties": McpPropertiesUpdate.nullish(),
  "displayName": z.string().nullish(),
  "serviceUrl": z.string().nullish(),
  "path": z.string().nullish(),
  "protocols": z.array(z.string()).nullish(),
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

const OAuth2AuthenticationSettingsContract = z.looseObject({
  "authorizationServerId": z.string().describe(
    "OAuth authorization server identifier.",
  ).nullish(),
  "scope": z.string().describe("operations scope.").nullish(),
});

const OpenIdAuthenticationSettingsContract = z.looseObject({
  "openidProviderId": z.string().describe(
    "OAuth authorization server identifier.",
  ).nullish(),
  "bearerTokenSendingMethods": z.array(z.string()).describe(
    "How to send token to the server.",
  ).nullish(),
});

const AuthenticationSettingsContract = z.looseObject({
  "oAuth2": OAuth2AuthenticationSettingsContract.describe(
    "OAuth2 Authentication settings",
  ).nullish(),
  "openid": OpenIdAuthenticationSettingsContract.describe(
    "OpenID Connect Authentication Settings",
  ).nullish(),
  "oAuth2AuthenticationSettings": z.array(OAuth2AuthenticationSettingsContract)
    .describe(
      "Collection of OAuth2 authentication settings included into this API.",
    ).nullish(),
  "openidAuthenticationSettings": z.array(OpenIdAuthenticationSettingsContract)
    .describe(
      "Collection of Open ID Connect authentication settings included into this API.",
    ).nullish(),
});

const SubscriptionKeyParameterNamesContract = z.looseObject({
  "header": z.string().describe("Subscription key header name.").nullish(),
  "query": z.string().describe("Subscription key query string parameter name.")
    .nullish(),
});

const ApiContactInformation = z.looseObject({
  "name": z.string().describe(
    "The identifying name of the contact person/organization",
  ).nullish(),
  "url": z.string().describe(
    "The URL pointing to the contact information. MUST be in the format of a URL",
  ).nullish(),
  "email": z.string().describe(
    "The email address of the contact person/organization. MUST be in the format of an email address",
  ).nullish(),
});

const ApiLicenseInformation = z.looseObject({
  "name": z.string().describe("The license name used for the API").nullish(),
  "url": z.string().describe(
    "A URL to the license used for the API. MUST be in the format of a URL",
  ).nullish(),
});

const McpEndpoint = z.looseObject({
  "name": z.string().describe("MCP endpoint name, e.g. 'sse' or 'messages'.")
    .nullish(),
  "uriTemplate": z.string().describe(
    "Relative URL path that must start with '/'.",
  ).nullish(),
});

const McpProperties = z.looseObject({
  "transportType": z.string().describe(
    "Transport type for Model Context Protocol API.",
  ).nullish(),
  "endpoints": z.array(McpEndpoint).describe(
    "Collection of MCP endpoint definitions with relative URLs.",
  ).nullish(),
});

const ApiVersionSetContractDetails = z.looseObject({
  "id": z.string().describe(
    "Identifier for existing API Version Set. Omit this value to create a new Version Set.",
  ).nullish(),
  "name": z.string().describe("The display Name of the API Version Set.")
    .nullish(),
  "description": z.string().describe("Description of API Version Set.")
    .nullish(),
  "versioningScheme": z.string().describe(
    "An value that determines where the API Version identifier will be located in a HTTP request.",
  ).nullish(),
  "versionQueryName": z.string().describe(
    "Name of query parameter that indicates the API Version if versioningScheme is set to `query`.",
  ).nullish(),
  "versionHeaderName": z.string().describe(
    "Name of HTTP header parameter that indicates the API Version if versioningScheme is set to `header`.",
  ).nullish(),
});

const ApiContractProperties = z.looseObject({
  "description": z.string().describe(
    "Description of the API. May include HTML formatting tags.",
  ).nullish(),
  "authenticationSettings": AuthenticationSettingsContract.describe(
    "Collection of authentication settings included into this API.",
  ).nullish(),
  "subscriptionKeyParameterNames": SubscriptionKeyParameterNamesContract
    .describe("Protocols over which API is made available.").nullish(),
  "type": z.string().describe("Type of API.").nullish(),
  "apiRevision": z.string().describe(
    "Describes the revision of the API. If no value is provided, default revision 1 is created",
  ).nullish(),
  "apiVersion": z.string().describe(
    "Indicates the version identifier of the API if the API is versioned",
  ).nullish(),
  "isCurrent": z.boolean().describe(
    "Indicates if API revision is current api revision.",
  ).nullish(),
  "isOnline": z.boolean().describe(
    "Indicates if API revision is accessible via the gateway.",
  ).nullish(),
  "apiRevisionDescription": z.string().describe(
    "Description of the API Revision.",
  ).nullish(),
  "apiVersionDescription": z.string().describe(
    "Description of the API Version.",
  ).nullish(),
  "apiVersionSetId": z.string().describe(
    "A resource identifier for the related ApiVersionSet.",
  ).nullish(),
  "subscriptionRequired": z.boolean().describe(
    "Specifies whether an API or Product subscription is required for accessing the API.",
  ).nullish(),
  "termsOfServiceUrl": z.string().describe(
    "A URL to the Terms of Service for the API. MUST be in the format of a URL.",
  ).nullish(),
  "contact": ApiContactInformation.describe("Contact information for the API.")
    .nullish(),
  "license": ApiLicenseInformation.describe("License information for the API.")
    .nullish(),
  "mcpProperties": McpProperties.describe(
    "Properties specific to MCP API type.",
  ).nullish(),
  "sourceApiId": z.string().describe("API identifier of the source API.")
    .nullish(),
  "displayName": z.string().describe(
    "API name. Must be 1 to 300 characters long.",
  ).nullish(),
  "serviceUrl": z.string().describe(
    "Absolute URL of the backend service implementing this API. Cannot be more than 2000 characters long.",
  ).nullish(),
  "path": z.string().describe(
    "Relative URL uniquely identifying this API and all of its resource paths within the API Management service instance. It is appended to the API endpoint base URL specified during the service instance creation to form a public URL for this API.",
  ).nullish(),
  "protocols": z.array(z.string()).describe(
    "Describes on which protocols the operations in this API can be invoked.",
  ).nullish(),
  "apiVersionSet": ApiVersionSetContractDetails.describe("Version set details")
    .nullish(),
  "provisioningState": z.string().describe("The provisioning state").nullish(),
});

const ApiContract = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "API revision identifier. Must be unique in the current API Management service instance. Non-current revision has ;rev=n as a suffix where n is the revision number.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": ApiContractProperties.describe(
    "API entity contract properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": ApiCreateOrUpdatePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": ApiContractUpdatePropertiesUpdate.nullish(),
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
  "serviceName": z.string().describe("Path parameter serviceName.").optional(),
  "name": z.string().describe("Name of the service-api (path parameter apiId).")
    .optional(),
  "properties": z.object({
    "description": z.string().describe(
      "Description of the API. May include HTML formatting tags.",
    ).nullish(),
    "authenticationSettings": AuthenticationSettingsContractInput.describe(
      "Collection of authentication settings included into this API.",
    ).nullish(),
    "subscriptionKeyParameterNames": SubscriptionKeyParameterNamesContractInput
      .describe("Protocols over which API is made available.").nullish(),
    "type": z.string().describe(
      "Type of API. Known values: http, soap, websocket, graphql, odata, grpc, mcp.",
    ).nullish(),
    "apiRevision": z.string().describe(
      "Describes the revision of the API. If no value is provided, default revision 1 is created",
    ).nullish(),
    "apiVersion": z.string().describe(
      "Indicates the version identifier of the API if the API is versioned",
    ).nullish(),
    "isCurrent": z.boolean().describe(
      "Indicates if API revision is current api revision.",
    ).nullish(),
    "apiRevisionDescription": z.string().describe(
      "Description of the API Revision.",
    ).nullish(),
    "apiVersionDescription": z.string().describe(
      "Description of the API Version.",
    ).nullish(),
    "apiVersionSetId": z.string().describe(
      "A resource identifier for the related ApiVersionSet.",
    ).nullish(),
    "subscriptionRequired": z.boolean().describe(
      "Specifies whether an API or Product subscription is required for accessing the API.",
    ).nullish(),
    "termsOfServiceUrl": z.string().describe(
      "A URL to the Terms of Service for the API. MUST be in the format of a URL.",
    ).nullish(),
    "contact": ApiContactInformationInput.describe(
      "Contact information for the API.",
    ).nullish(),
    "license": ApiLicenseInformationInput.describe(
      "License information for the API.",
    ).nullish(),
    "mcpProperties": McpPropertiesInput.describe(
      "Properties specific to MCP API type.",
    ).nullish(),
    "sourceApiId": z.string().describe("API identifier of the source API.")
      .nullish(),
    "displayName": z.string().describe(
      "API name. Must be 1 to 300 characters long.",
    ).nullish(),
    "serviceUrl": z.string().describe(
      "Absolute URL of the backend service implementing this API. Cannot be more than 2000 characters long.",
    ).nullish(),
    "path": z.string().describe(
      "Relative URL uniquely identifying this API and all of its resource paths within the API Management service instance. It is appended to the API endpoint base URL specified during the service instance creation to form a public URL for this API.",
    ).nullish(),
    "protocols": z.array(z.string()).describe(
      "Describes on which protocols the operations in this API can be invoked.",
    ).nullish(),
    "apiVersionSet": ApiVersionSetContractDetailsInput.describe(
      "Version set details",
    ).nullish(),
    "value": z.string().describe("Content value when Importing an API.")
      .nullish(),
    "format": z.string().describe(
      "Format of the Content in which the API is getting imported. New formats can be added in the future Known values: wadl-xml, wadl-link-json, swagger-json, swagger-link-json, wsdl, wsdl-link, openapi, openapi+json, openapi-link, openapi+json-link, graphql-link, odata, odata-link, grpc, grpc-link.",
    ).nullish(),
    "wsdlSelector": ApiCreateOrUpdatePropertiesWsdlSelectorInput.describe(
      "Criteria to limit import of WSDL to a subset of the document.",
    ).nullish(),
    "apiType": z.string().describe(
      "Type of API to create.\n* `http` creates a REST API\n* `soap` creates a SOAP pass-through API\n* `websocket` creates websocket API\n* `graphql` creates GraphQL API.\nNew types can be added in the future. Known values: http, soap, websocket, graphql, odata, grpc, mcp.",
    ).nullish(),
    "translateRequiredQueryParameters": z.string().describe(
      "Strategy of translating required query parameters to template ones. By default has value 'template'. Possible values: 'template', 'query' Known values: template, query.",
    ).nullish(),
  }).describe("API entity create of update properties.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/apis. Registered at `@swamp/azure/apimanagement/service-api`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-api",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, serviceName, name, properties",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.19.1",
      description: "Methods added: apiPolicyGet",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.1",
      description: "The shared library changed; the model itself is unchanged",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.2",
      description:
        "Methods added: apiExportGet, apiPolicyDelete, apiPolicyCreateOrUpdate",
      upgradeAttributes: (old: Record<string, unknown>) => old,
    },
    {
      toVersion: "2026.12.21.3",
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
        "Microsoft.ApiManagement/service/apis as last read from Azure",
      schema: ApiContract,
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
      description: "A service-api found by list, named from its ARM ID",
      schema: ApiContract,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-api, or converge it to the definition (PUT is idempotent).",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. Not required when creating an entity, but required when updating an entity.",
        ).optional(),
      }),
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
      description: "Gets the details of the API specified by its identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-api is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the specified API of the API Management service instance.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description:
        "Deletes the specified API of the API Management service instance.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
        "deleteRevisions": z.boolean().describe(
          "Delete all revisions of the Api.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-api resources; each is stored as an item named from its ARM ID. Operations: listByService.",
      arguments: z.object({
        listOperation: z.enum(["listByService"]).default("listByService")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| description | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| serviceUrl | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| path | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| isCurrent | filter | eq, ne |  |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "tags": z.string().describe("Include tags in the response.").optional(),
        "expandApiVersionSet": z.boolean().describe(
          "Include full ApiVersionSet resource in response",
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
    "apiRevisionListByService": {
      description: "Lists all revisions of an API.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| apiRevision | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["apiRevisionListByService"],
          "apiRevisionListByService",
          args,
          false,
        ),
    },
    "listByApis": {
      description: "Lists all Products, which the API is part of.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByApis"],
          "listByApis",
          args,
          false,
        ),
    },
    "listByTags": {
      description: "Lists a collection of operations associated with tags.",
      arguments: z.object({
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| apiName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| description | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| method | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| urlTemplate | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
        "includeNotTaggedOperations": z.boolean().describe(
          "Include not tagged Operations.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listByTags"],
          "listByTags",
          args,
          false,
        ),
    },
    "apiPolicyGet": {
      description: "Get the policy configuration at the API level.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["apiPolicyGet"],
          "apiPolicyGet",
          args,
          false,
        ),
    },
    "apiExportGet": {
      description:
        "Gets the details of the API specified by its identifier in the format specified to the Storage Blob with SAS Key valid for 5 minutes.",
      arguments: z.object({
        "format": z.string().describe(
          "Format in which to export the Api Details to the Storage Blob with Sas Key valid for 5 minutes. New formats can be added in the future. Known values: swagger-link, wsdl-link, wadl-link, openapi-link, openapi+json-link.",
        ),
        "export": z.string().describe(
          "Query parameter required to export the API details. Known values: true.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["apiExportGet"],
          "apiExportGet",
          args,
          false,
        ),
    },
    "apiPolicyDelete": {
      description: "Deletes the policy configuration at the Api.",
      arguments: z.object({
        "If-Match": z.string().describe(
          'The entity state (Etag) version of the Api policy to update. A value of "*" can be used for If-Match to unconditionally apply the operation.',
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["apiPolicyDelete"],
          "apiPolicyDelete",
          args,
          true,
        ),
    },
    "apiPolicyCreateOrUpdate": {
      description: "Creates or updates policy configuration for the API.",
      arguments: z.object({
        "If-Match": z.string().describe(
          'The entity state (Etag) version of the Api Policy to update. A value of "*" can be used for If-Match to unconditionally apply the operation.',
        ),
        "body": z.unknown().describe("Request body").optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["apiPolicyCreateOrUpdate"],
          "apiPolicyCreateOrUpdate",
          args,
          true,
        ),
    },
  },
};
