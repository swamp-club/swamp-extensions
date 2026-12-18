// Copyright (C) 2026 Elder Swamp Club, Inc.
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

// Auto-generated extension model for @swamp/azure/apimanagement/service-authorization-server
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/authorizationServers.
 *
 * External OAuth authorization server settings.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationServers/{authsid}",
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
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationServers/{authsid}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationServers/{authsid}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationServers/{authsid}",
    "lro": false,
    "query": [],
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationServers",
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
  "listSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationServers/{authsid}/listSecrets",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/authorizationServers",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/authorizationServers/{authsid}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "authsid": "name",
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
        "properties.authorizationMethods",
        "2017-03-01",
        null,
      ],
      [
        "properties.clientAuthenticationMethod",
        "2017-03-01",
        null,
      ],
      [
        "properties.tokenBodyParameters",
        "2017-03-01",
        null,
      ],
      [
        "properties.tokenBodyParameters[].name",
        "2017-03-01",
        null,
      ],
      [
        "properties.tokenBodyParameters[].value",
        "2017-03-01",
        null,
      ],
      [
        "properties.tokenEndpoint",
        "2017-03-01",
        null,
      ],
      [
        "properties.supportState",
        "2017-03-01",
        null,
      ],
      [
        "properties.defaultScope",
        "2017-03-01",
        null,
      ],
      [
        "properties.bearerTokenSendingMethods",
        "2017-03-01",
        null,
      ],
      [
        "properties.resourceOwnerUsername",
        "2017-03-01",
        null,
      ],
      [
        "properties.resourceOwnerPassword",
        "2017-03-01",
        null,
      ],
      [
        "properties.displayName",
        "2017-03-01",
        null,
      ],
      [
        "properties.useInTestConsole",
        "2022-08-01",
        null,
      ],
      [
        "properties.useInApiDocumentation",
        "2022-08-01",
        null,
      ],
      [
        "properties.clientRegistrationEndpoint",
        "2017-03-01",
        null,
      ],
      [
        "properties.authorizationEndpoint",
        "2017-03-01",
        null,
      ],
      [
        "properties.grantTypes",
        "2017-03-01",
        null,
      ],
      [
        "properties.clientId",
        "2017-03-01",
        null,
      ],
      [
        "properties.clientSecret",
        "2017-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TokenBodyParameterContractInput = z.object({
  "name": z.string().describe("body parameter name."),
  "value": z.string().describe("body parameter value."),
});

const AuthorizationServerContractPropertiesInput = z.object({
  "description": z.string().describe(
    "Description of the authorization server. Can contain HTML formatting tags.",
  ).nullish(),
  "authorizationMethods": z.array(
    z.enum([
      "HEAD",
      "OPTIONS",
      "TRACE",
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
    ]),
  ).describe(
    "HTTP verbs supported by the authorization endpoint. GET must be always present. POST is optional.",
  ).nullish(),
  "clientAuthenticationMethod": z.array(z.string()).describe(
    "Method of authentication supported by the token endpoint of this authorization server. Possible values are Basic and/or Body. When Body is specified, client credentials and other parameters are passed within the request body in the application/x-www-form-urlencoded format.",
  ).nullish(),
  "tokenBodyParameters": z.array(TokenBodyParameterContractInput).describe(
    'Additional parameters required by the token endpoint of this authorization server represented as an array of JSON objects with name and value string properties, i.e. {"name" : "name value", "value": "a value"}.',
  ).nullish(),
  "tokenEndpoint": z.string().describe(
    "OAuth token endpoint. Contains absolute URI to entity being referenced.",
  ).nullish(),
  "supportState": z.boolean().describe(
    "If true, authorization server will include state parameter from the authorization request to its response. Client may use state parameter to raise protocol security.",
  ).nullish(),
  "defaultScope": z.string().describe(
    "Access token scope that is going to be requested by default. Can be overridden at the API level. Should be provided in the form of a string containing space-delimited values.",
  ).nullish(),
  "bearerTokenSendingMethods": z.array(z.string()).describe(
    "Specifies the mechanism by which access token is passed to the API.",
  ).nullish(),
  "resourceOwnerUsername": z.string().describe(
    "Can be optionally specified when resource owner password grant type is supported by this authorization server. Default resource owner username.",
  ).nullish(),
  "resourceOwnerPassword": z.string().meta({ sensitive: true }).describe(
    "Can be optionally specified when resource owner password grant type is supported by this authorization server. Default resource owner password.",
  ).nullish(),
  "displayName": z.string().describe(
    "User-friendly authorization server name.",
  ),
  "useInTestConsole": z.boolean().describe(
    "If true, the authorization server may be used in the developer portal test console. True by default if no value is provided.",
  ).nullish(),
  "useInApiDocumentation": z.boolean().describe(
    "If true, the authorization server will be used in the API documentation in the developer portal. False by default if no value is provided.",
  ).nullish(),
  "clientRegistrationEndpoint": z.string().describe(
    "Optional reference to a page where client or app registration for this authorization server is performed. Contains absolute URL to entity being referenced.",
  ),
  "authorizationEndpoint": z.string().describe(
    "OAuth authorization endpoint. See http://tools.ietf.org/html/rfc6749#section-3.2.",
  ),
  "grantTypes": z.array(z.string()).describe(
    "Form of an authorization grant, which the client uses to request the access token.",
  ),
  "clientId": z.string().describe(
    "Client or app id registered with this authorization server.",
  ),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Client or app secret registered with this authorization server. This property will not be filled on 'GET' operations! Use '/listSecrets' POST request to get the value.",
  ).nullish(),
});

const TokenBodyParameterContractCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AuthorizationServerContractPropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "authorizationMethods": z.array(z.string()).nullish(),
  "clientAuthenticationMethod": z.array(z.string()).nullish(),
  "tokenBodyParameters": z.array(TokenBodyParameterContractCreate).nullish(),
  "tokenEndpoint": z.string().nullish(),
  "supportState": z.boolean().nullish(),
  "defaultScope": z.string().nullish(),
  "bearerTokenSendingMethods": z.array(z.string()).nullish(),
  "resourceOwnerUsername": z.string().nullish(),
  "resourceOwnerPassword": z.string().nullish(),
  "displayName": z.string().nullish(),
  "useInTestConsole": z.boolean().nullish(),
  "useInApiDocumentation": z.boolean().nullish(),
  "clientRegistrationEndpoint": z.string().nullish(),
  "authorizationEndpoint": z.string().nullish(),
  "grantTypes": z.array(z.string()).nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
});

const TokenBodyParameterContractUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const AuthorizationServerUpdateContractPropertiesUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "authorizationMethods": z.array(z.string()).nullish(),
  "clientAuthenticationMethod": z.array(z.string()).nullish(),
  "tokenBodyParameters": z.array(TokenBodyParameterContractUpdate).nullish(),
  "tokenEndpoint": z.string().nullish(),
  "supportState": z.boolean().nullish(),
  "defaultScope": z.string().nullish(),
  "bearerTokenSendingMethods": z.array(z.string()).nullish(),
  "resourceOwnerUsername": z.string().nullish(),
  "resourceOwnerPassword": z.string().nullish(),
  "displayName": z.string().nullish(),
  "useInTestConsole": z.boolean().nullish(),
  "useInApiDocumentation": z.boolean().nullish(),
  "clientRegistrationEndpoint": z.string().nullish(),
  "authorizationEndpoint": z.string().nullish(),
  "grantTypes": z.array(z.string()).nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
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

const TokenBodyParameterContract = z.looseObject({
  "name": z.string().describe("body parameter name.").nullish(),
  "value": z.string().describe("body parameter value.").nullish(),
});

const AuthorizationServerContractProperties = z.looseObject({
  "description": z.string().describe(
    "Description of the authorization server. Can contain HTML formatting tags.",
  ).nullish(),
  "authorizationMethods": z.array(z.string()).describe(
    "HTTP verbs supported by the authorization endpoint. GET must be always present. POST is optional.",
  ).nullish(),
  "clientAuthenticationMethod": z.array(z.string()).describe(
    "Method of authentication supported by the token endpoint of this authorization server. Possible values are Basic and/or Body. When Body is specified, client credentials and other parameters are passed within the request body in the application/x-www-form-urlencoded format.",
  ).nullish(),
  "tokenBodyParameters": z.array(TokenBodyParameterContract).describe(
    'Additional parameters required by the token endpoint of this authorization server represented as an array of JSON objects with name and value string properties, i.e. {"name" : "name value", "value": "a value"}.',
  ).nullish(),
  "tokenEndpoint": z.string().describe(
    "OAuth token endpoint. Contains absolute URI to entity being referenced.",
  ).nullish(),
  "supportState": z.boolean().describe(
    "If true, authorization server will include state parameter from the authorization request to its response. Client may use state parameter to raise protocol security.",
  ).nullish(),
  "defaultScope": z.string().describe(
    "Access token scope that is going to be requested by default. Can be overridden at the API level. Should be provided in the form of a string containing space-delimited values.",
  ).nullish(),
  "bearerTokenSendingMethods": z.array(z.string()).describe(
    "Specifies the mechanism by which access token is passed to the API.",
  ).nullish(),
  "resourceOwnerUsername": z.string().describe(
    "Can be optionally specified when resource owner password grant type is supported by this authorization server. Default resource owner username.",
  ).nullish(),
  "resourceOwnerPassword": z.string().meta({ sensitive: true }).describe(
    "Can be optionally specified when resource owner password grant type is supported by this authorization server. Default resource owner password.",
  ).nullish(),
  "displayName": z.string().describe("User-friendly authorization server name.")
    .nullish(),
  "useInTestConsole": z.boolean().describe(
    "If true, the authorization server may be used in the developer portal test console. True by default if no value is provided.",
  ).nullish(),
  "useInApiDocumentation": z.boolean().describe(
    "If true, the authorization server will be used in the API documentation in the developer portal. False by default if no value is provided.",
  ).nullish(),
  "clientRegistrationEndpoint": z.string().describe(
    "Optional reference to a page where client or app registration for this authorization server is performed. Contains absolute URL to entity being referenced.",
  ).nullish(),
  "authorizationEndpoint": z.string().describe(
    "OAuth authorization endpoint. See http://tools.ietf.org/html/rfc6749#section-3.2.",
  ).nullish(),
  "grantTypes": z.array(z.string()).describe(
    "Form of an authorization grant, which the client uses to request the access token.",
  ).nullish(),
  "clientId": z.string().describe(
    "Client or app id registered with this authorization server.",
  ).nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "Client or app secret registered with this authorization server. This property will not be filled on 'GET' operations! Use '/listSecrets' POST request to get the value.",
  ).nullish(),
});

const AuthorizationServerContract = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Identifier of the authorization server.")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": AuthorizationServerContractProperties.describe(
    "Properties of the External OAuth authorization server Contract.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": AuthorizationServerContractPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": AuthorizationServerUpdateContractPropertiesUpdate.nullish(),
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
  "name": z.string().describe(
    "Name of the service-authorization-server (path parameter authsid).",
  ).optional(),
  "properties": z.object({
    "description": z.string().describe(
      "Description of the authorization server. Can contain HTML formatting tags.",
    ).nullish(),
    "authorizationMethods": z.array(
      z.enum([
        "HEAD",
        "OPTIONS",
        "TRACE",
        "GET",
        "POST",
        "PUT",
        "PATCH",
        "DELETE",
      ]),
    ).describe(
      "HTTP verbs supported by the authorization endpoint. GET must be always present. POST is optional.",
    ).nullish(),
    "clientAuthenticationMethod": z.array(z.string()).describe(
      "Method of authentication supported by the token endpoint of this authorization server. Possible values are Basic and/or Body. When Body is specified, client credentials and other parameters are passed within the request body in the application/x-www-form-urlencoded format.",
    ).nullish(),
    "tokenBodyParameters": z.array(TokenBodyParameterContractInput).describe(
      'Additional parameters required by the token endpoint of this authorization server represented as an array of JSON objects with name and value string properties, i.e. {"name" : "name value", "value": "a value"}.',
    ).nullish(),
    "tokenEndpoint": z.string().describe(
      "OAuth token endpoint. Contains absolute URI to entity being referenced.",
    ).nullish(),
    "supportState": z.boolean().describe(
      "If true, authorization server will include state parameter from the authorization request to its response. Client may use state parameter to raise protocol security.",
    ).nullish(),
    "defaultScope": z.string().describe(
      "Access token scope that is going to be requested by default. Can be overridden at the API level. Should be provided in the form of a string containing space-delimited values.",
    ).nullish(),
    "bearerTokenSendingMethods": z.array(z.string()).describe(
      "Specifies the mechanism by which access token is passed to the API.",
    ).nullish(),
    "resourceOwnerUsername": z.string().describe(
      "Can be optionally specified when resource owner password grant type is supported by this authorization server. Default resource owner username.",
    ).nullish(),
    "resourceOwnerPassword": z.string().meta({ sensitive: true }).describe(
      "Can be optionally specified when resource owner password grant type is supported by this authorization server. Default resource owner password.",
    ).nullish(),
    "displayName": z.string().describe(
      "User-friendly authorization server name.",
    ).nullish(),
    "useInTestConsole": z.boolean().describe(
      "If true, the authorization server may be used in the developer portal test console. True by default if no value is provided.",
    ).nullish(),
    "useInApiDocumentation": z.boolean().describe(
      "If true, the authorization server will be used in the API documentation in the developer portal. False by default if no value is provided.",
    ).nullish(),
    "clientRegistrationEndpoint": z.string().describe(
      "Optional reference to a page where client or app registration for this authorization server is performed. Contains absolute URL to entity being referenced.",
    ).nullish(),
    "authorizationEndpoint": z.string().describe(
      "OAuth authorization endpoint. See http://tools.ietf.org/html/rfc6749#section-3.2.",
    ).nullish(),
    "grantTypes": z.array(z.string()).describe(
      "Form of an authorization grant, which the client uses to request the access token.",
    ).nullish(),
    "clientId": z.string().describe(
      "Client or app id registered with this authorization server.",
    ).nullish(),
    "clientSecret": z.string().meta({ sensitive: true }).describe(
      "Client or app secret registered with this authorization server. This property will not be filled on 'GET' operations! Use '/listSecrets' POST request to get the value.",
    ).nullish(),
  }).describe("Properties of the External OAuth authorization server Contract.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/authorizationServers. Registered at `@swamp/azure/apimanagement/service-authorization-server`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-authorization-server",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ApiManagement/service/authorizationServers as last read from Azure",
      schema: AuthorizationServerContract,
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
        "A service-authorization-server found by list, named from its ARM ID",
      schema: AuthorizationServerContract,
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
        "Create the service-authorization-server, or converge it to the definition (PUT is idempotent).",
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
      description:
        "Gets the details of the authorization server specified by its identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-authorization-server is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Updates the details of the authorization server specified by its identifier.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes specific authorization server instance.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service-authorization-server resources; each is stored as an item named from its ARM ID. Operations: listByService.",
      arguments: z.object({
        listOperation: z.enum(["listByService"]).default("listByService")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| displayName | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>",
        ).optional(),
        "$top": z.number().int().describe("Number of records to return.")
          .optional(),
        "$skip": z.number().int().describe("Number of records to skip.")
          .optional(),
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
    "listSecrets": {
      description:
        "Gets the client secret details of the authorization server.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listSecrets"],
          "listSecrets",
          args,
          false,
          "secretResult",
        ),
    },
  },
};
