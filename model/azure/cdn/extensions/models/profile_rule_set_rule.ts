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

// Auto-generated extension model for @swamp/azure/cdn/profile-rule-set-rule
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Cdn/profiles/ruleSets/rules.
 *
 * Friendly Rules name mapping to the any Rules or secret related information.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/ruleSets/{ruleSetName}/rules/{ruleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/ruleSets/{ruleSetName}/rules/{ruleName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/ruleSets/{ruleSetName}/rules/{ruleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/ruleSets/{ruleSetName}/rules/{ruleName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
  "list:listByRuleSet": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/ruleSets/{ruleSetName}/rules",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Cdn",
    "resourceType": "profiles/ruleSets/rules",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Cdn/profiles/{profileName}/ruleSets/{ruleSetName}/rules/{ruleName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "profileName": "profileName",
      "ruleSetName": "ruleSetName",
      "ruleName": "name",
    },
    "knownApiVersions": [
      "2026-10-01",
      "2026-09-01-preview",
      "2026-08-01-preview",
      "2026-07-01",
      "2026-04-01-preview",
      "2025-12-01",
      "2025-09-01-preview",
      "2025-07-01-preview",
      "2025-06-01",
      "2025-05-01-preview",
      "2025-04-15",
      "2025-01-01-preview",
      "2024-09-01",
      "2024-06-01-preview",
      "2024-05-01-preview",
      "2024-02-01",
      "2023-07-01-preview",
      "2023-05-01",
      "2022-11-01-preview",
      "2022-05-01-preview",
      "2021-06-01",
      "2020-09-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-06-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DeliveryRuleConditionInput = z.looseObject({
  "name": z.string().describe(
    "The name of the condition for the delivery rule. Known values: RemoteAddress, RequestMethod, QueryString, PostArgs, RequestUri, RequestHeader, RequestBody, RequestScheme, UrlPath, UrlFileExtension, UrlFileName, HttpVersion, Cookies, IsDevice, SocketAddr, ClientPort, ServerPort, HostName, SslProtocol.",
  ),
});

const DeliveryRuleActionInput = z.looseObject({
  "name": z.string().describe(
    "The name of the action for the delivery rule. Known values: CacheExpiration, CacheKeyQueryString, ModifyRequestHeader, ModifyResponseHeader, UrlRedirect, UrlRewrite, UrlSigning, OriginGroupOverride, RouteConfigurationOverride, EdgeAction, AfdUrlSigning.",
  ),
});

const RemoteAddressMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRemoteAddressConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRemoteAddressConditionCreate: z.ZodType = z.object({
  "name": z.literal("RemoteAddress"),
  "parameters": RemoteAddressMatchConditionParametersCreate.nullish(),
});

const RequestMethodMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestMethodConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "transforms": z.array(z.string()).nullish(),
  "matchValues": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestMethodConditionCreate: z.ZodType = z.object({
  "name": z.literal("RequestMethod"),
  "parameters": RequestMethodMatchConditionParametersCreate.nullish(),
});

const QueryStringMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleQueryStringConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleQueryStringConditionCreate: z.ZodType = z.object({
  "name": z.literal("QueryString"),
  "parameters": QueryStringMatchConditionParametersCreate.nullish(),
});

const PostArgsMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRulePostArgsConditionParameters").nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRulePostArgsConditionCreate: z.ZodType = z.object({
  "name": z.literal("PostArgs"),
  "parameters": PostArgsMatchConditionParametersCreate.nullish(),
});

const RequestUriMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestUriConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestUriConditionCreate: z.ZodType = z.object({
  "name": z.literal("RequestUri"),
  "parameters": RequestUriMatchConditionParametersCreate.nullish(),
});

const RequestHeaderMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestHeaderConditionParameters")
    .nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestHeaderConditionCreate: z.ZodType = z.object({
  "name": z.literal("RequestHeader"),
  "parameters": RequestHeaderMatchConditionParametersCreate.nullish(),
});

const RequestBodyMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestBodyConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestBodyConditionCreate: z.ZodType = z.object({
  "name": z.literal("RequestBody"),
  "parameters": RequestBodyMatchConditionParametersCreate.nullish(),
});

const RequestSchemeMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestSchemeConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "transforms": z.array(z.string()).nullish(),
  "matchValues": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestSchemeConditionCreate: z.ZodType = z.object({
  "name": z.literal("RequestScheme"),
  "parameters": RequestSchemeMatchConditionParametersCreate.nullish(),
});

const UrlPathMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlPathMatchConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlPathConditionCreate: z.ZodType = z.object({
  "name": z.literal("UrlPath"),
  "parameters": UrlPathMatchConditionParametersCreate.nullish(),
});

const UrlFileExtensionMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlFileExtensionMatchConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlFileExtensionConditionCreate: z.ZodType = z.object({
  "name": z.literal("UrlFileExtension"),
  "parameters": UrlFileExtensionMatchConditionParametersCreate.nullish(),
});

const UrlFileNameMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlFilenameConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlFileNameConditionCreate: z.ZodType = z.object({
  "name": z.literal("UrlFileName"),
  "parameters": UrlFileNameMatchConditionParametersCreate.nullish(),
});

const HttpVersionMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHttpVersionConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleHttpVersionConditionCreate: z.ZodType = z.object({
  "name": z.literal("HttpVersion"),
  "parameters": HttpVersionMatchConditionParametersCreate.nullish(),
});

const CookiesMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleCookiesConditionParameters").nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleCookiesConditionCreate: z.ZodType = z.object({
  "name": z.literal("Cookies"),
  "parameters": CookiesMatchConditionParametersCreate.nullish(),
});

const IsDeviceMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleIsDeviceConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleIsDeviceConditionCreate: z.ZodType = z.object({
  "name": z.literal("IsDevice"),
  "parameters": IsDeviceMatchConditionParametersCreate.nullish(),
});

const SocketAddrMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleSocketAddrConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleSocketAddrConditionCreate: z.ZodType = z.object({
  "name": z.literal("SocketAddr"),
  "parameters": SocketAddrMatchConditionParametersCreate.nullish(),
});

const ClientPortMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleClientPortConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleClientPortConditionCreate: z.ZodType = z.object({
  "name": z.literal("ClientPort"),
  "parameters": ClientPortMatchConditionParametersCreate.nullish(),
});

const ServerPortMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleServerPortConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleServerPortConditionCreate: z.ZodType = z.object({
  "name": z.literal("ServerPort"),
  "parameters": ServerPortMatchConditionParametersCreate.nullish(),
});

const HostNameMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHostNameConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleHostNameConditionCreate: z.ZodType = z.object({
  "name": z.literal("HostName"),
  "parameters": HostNameMatchConditionParametersCreate.nullish(),
});

const SslProtocolMatchConditionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleSslProtocolConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleSslProtocolConditionCreate: z.ZodType = z.object({
  "name": z.literal("SslProtocol"),
  "parameters": SslProtocolMatchConditionParametersCreate.nullish(),
});

const DeliveryRuleConditionCreate: z.ZodType = z.union([
  DeliveryRuleRemoteAddressConditionCreate,
  DeliveryRuleRequestMethodConditionCreate,
  DeliveryRuleQueryStringConditionCreate,
  DeliveryRulePostArgsConditionCreate,
  DeliveryRuleRequestUriConditionCreate,
  DeliveryRuleRequestHeaderConditionCreate,
  DeliveryRuleRequestBodyConditionCreate,
  DeliveryRuleRequestSchemeConditionCreate,
  DeliveryRuleUrlPathConditionCreate,
  DeliveryRuleUrlFileExtensionConditionCreate,
  DeliveryRuleUrlFileNameConditionCreate,
  DeliveryRuleHttpVersionConditionCreate,
  DeliveryRuleCookiesConditionCreate,
  DeliveryRuleIsDeviceConditionCreate,
  DeliveryRuleSocketAddrConditionCreate,
  DeliveryRuleClientPortConditionCreate,
  DeliveryRuleServerPortConditionCreate,
  DeliveryRuleHostNameConditionCreate,
  DeliveryRuleSslProtocolConditionCreate,
  z.object({
    "name": z.string().nullish(),
  }),
]);

const ResourceReferenceCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const UrlSigningParamIdentifierCreate: z.ZodType = z.object({
  "paramIndicator": z.string().nullish(),
  "paramName": z.string().nullish(),
});

const AfdUrlSigningActionParametersCreate: z.ZodType = z.object({
  "typeName": z.string().nullish(),
  "keyGroupReference": ResourceReferenceCreate.nullish(),
  "algorithm": z.string().nullish(),
  "parameterNameOverride": z.array(UrlSigningParamIdentifierCreate).nullish(),
});

const AfdUrlSigningActionCreate: z.ZodType = z.object({
  "name": z.literal("AfdUrlSigning"),
  "parameters": AfdUrlSigningActionParametersCreate.nullish(),
});

const UrlRedirectActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlRedirectActionParameters").nullish(),
  "redirectType": z.string().nullish(),
  "destinationProtocol": z.string().nullish(),
  "customPath": z.string().nullish(),
  "customHostname": z.string().nullish(),
  "customQueryString": z.string().nullish(),
  "customFragment": z.string().nullish(),
});

const UrlRedirectActionCreate: z.ZodType = z.object({
  "name": z.literal("UrlRedirect"),
  "parameters": UrlRedirectActionParametersCreate.nullish(),
});

const UrlSigningActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlSigningActionParameters").nullish(),
  "algorithm": z.string().nullish(),
  "parameterNameOverride": z.array(UrlSigningParamIdentifierCreate).nullish(),
});

const UrlSigningActionCreate: z.ZodType = z.object({
  "name": z.literal("UrlSigning"),
  "parameters": UrlSigningActionParametersCreate.nullish(),
});

const OriginGroupOverrideActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleOriginGroupOverrideActionParameters")
    .nullish(),
  "originGroup": ResourceReferenceCreate.nullish(),
});

const OriginGroupOverrideActionCreate: z.ZodType = z.object({
  "name": z.literal("OriginGroupOverride"),
  "parameters": OriginGroupOverrideActionParametersCreate.nullish(),
});

const DeliveryRuleEdgeActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleEdgeActionParameters").nullish(),
  "edgeActionReference": ResourceReferenceCreate.nullish(),
  "invocationPoint": z.string().nullish(),
});

const EdgeActionCreate: z.ZodType = z.object({
  "name": z.literal("EdgeAction"),
  "parameters": DeliveryRuleEdgeActionParametersCreate.nullish(),
});

const UrlRewriteActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlRewriteActionParameters").nullish(),
  "sourcePattern": z.string().nullish(),
  "destination": z.string().nullish(),
  "preserveUnmatchedPath": z.boolean().nullish(),
});

const UrlRewriteActionCreate: z.ZodType = z.object({
  "name": z.literal("UrlRewrite"),
  "parameters": UrlRewriteActionParametersCreate.nullish(),
});

const HeaderActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHeaderActionParameters").nullish(),
  "headerAction": z.string().nullish(),
  "headerName": z.string().nullish(),
  "value": z.string().nullish(),
});

const DeliveryRuleRequestHeaderActionCreate: z.ZodType = z.object({
  "name": z.literal("ModifyRequestHeader"),
  "parameters": HeaderActionParametersCreate.nullish(),
});

const DeliveryRuleResponseHeaderActionCreate: z.ZodType = z.object({
  "name": z.literal("ModifyResponseHeader"),
  "parameters": HeaderActionParametersCreate.nullish(),
});

const CacheExpirationActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleCacheExpirationActionParameters")
    .nullish(),
  "cacheBehavior": z.string().nullish(),
  "cacheType": z.string().nullish(),
  "cacheDuration": z.string().nullable().nullish(),
});

const DeliveryRuleCacheExpirationActionCreate: z.ZodType = z.object({
  "name": z.literal("CacheExpiration"),
  "parameters": CacheExpirationActionParametersCreate.nullish(),
});

const CacheKeyQueryStringActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal(
    "DeliveryRuleCacheKeyQueryStringBehaviorActionParameters",
  ).nullish(),
  "queryStringBehavior": z.string().nullish(),
  "queryParameters": z.string().nullable().nullish(),
});

const DeliveryRuleCacheKeyQueryStringActionCreate: z.ZodType = z.object({
  "name": z.literal("CacheKeyQueryString"),
  "parameters": CacheKeyQueryStringActionParametersCreate.nullish(),
});

const OriginGroupOverrideCreate: z.ZodType = z.object({
  "originGroup": ResourceReferenceCreate.nullish(),
  "forwardingProtocol": z.string().nullish(),
});

const CacheConfigurationCreate: z.ZodType = z.object({
  "queryStringCachingBehavior": z.string().nullish(),
  "queryParameters": z.string().nullish(),
  "isCompressionEnabled": z.string().nullish(),
  "cacheBehavior": z.string().nullish(),
  "cacheDuration": z.string().nullish(),
});

const RouteConfigurationOverrideActionParametersCreate: z.ZodType = z.object({
  "typeName": z.literal(
    "DeliveryRuleRouteConfigurationOverrideActionParameters",
  ).nullish(),
  "originGroupOverride": OriginGroupOverrideCreate.nullish(),
  "cacheConfiguration": CacheConfigurationCreate.nullish(),
});

const DeliveryRuleRouteConfigurationOverrideActionCreate: z.ZodType = z.object({
  "name": z.literal("RouteConfigurationOverride"),
  "parameters": RouteConfigurationOverrideActionParametersCreate.nullish(),
});

const DeliveryRuleActionCreate: z.ZodType = z.union([
  AfdUrlSigningActionCreate,
  UrlRedirectActionCreate,
  UrlSigningActionCreate,
  OriginGroupOverrideActionCreate,
  EdgeActionCreate,
  UrlRewriteActionCreate,
  DeliveryRuleRequestHeaderActionCreate,
  DeliveryRuleResponseHeaderActionCreate,
  DeliveryRuleCacheExpirationActionCreate,
  DeliveryRuleCacheKeyQueryStringActionCreate,
  DeliveryRuleRouteConfigurationOverrideActionCreate,
  z.object({
    "name": z.string().nullish(),
  }),
]);

const RulePropertiesCreate: z.ZodType = z.object({
  "order": z.number().int().nullish(),
  "conditions": z.array(DeliveryRuleConditionCreate).nullish(),
  "actions": z.array(DeliveryRuleActionCreate).nullish(),
  "matchProcessingBehavior": z.string().nullish(),
});

const RemoteAddressMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRemoteAddressConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRemoteAddressConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RemoteAddress"),
  "parameters": RemoteAddressMatchConditionParametersUpdate.nullish(),
});

const RequestMethodMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestMethodConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "transforms": z.array(z.string()).nullish(),
  "matchValues": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestMethodConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RequestMethod"),
  "parameters": RequestMethodMatchConditionParametersUpdate.nullish(),
});

const QueryStringMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleQueryStringConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleQueryStringConditionUpdate: z.ZodType = z.object({
  "name": z.literal("QueryString"),
  "parameters": QueryStringMatchConditionParametersUpdate.nullish(),
});

const PostArgsMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRulePostArgsConditionParameters").nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRulePostArgsConditionUpdate: z.ZodType = z.object({
  "name": z.literal("PostArgs"),
  "parameters": PostArgsMatchConditionParametersUpdate.nullish(),
});

const RequestUriMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestUriConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestUriConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RequestUri"),
  "parameters": RequestUriMatchConditionParametersUpdate.nullish(),
});

const RequestHeaderMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestHeaderConditionParameters")
    .nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestHeaderConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RequestHeader"),
  "parameters": RequestHeaderMatchConditionParametersUpdate.nullish(),
});

const RequestBodyMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestBodyConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestBodyConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RequestBody"),
  "parameters": RequestBodyMatchConditionParametersUpdate.nullish(),
});

const RequestSchemeMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleRequestSchemeConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "transforms": z.array(z.string()).nullish(),
  "matchValues": z.array(z.string()).nullish(),
});

const DeliveryRuleRequestSchemeConditionUpdate: z.ZodType = z.object({
  "name": z.literal("RequestScheme"),
  "parameters": RequestSchemeMatchConditionParametersUpdate.nullish(),
});

const UrlPathMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlPathMatchConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlPathConditionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlPath"),
  "parameters": UrlPathMatchConditionParametersUpdate.nullish(),
});

const UrlFileExtensionMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlFileExtensionMatchConditionParameters")
    .nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlFileExtensionConditionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlFileExtension"),
  "parameters": UrlFileExtensionMatchConditionParametersUpdate.nullish(),
});

const UrlFileNameMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlFilenameConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleUrlFileNameConditionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlFileName"),
  "parameters": UrlFileNameMatchConditionParametersUpdate.nullish(),
});

const HttpVersionMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHttpVersionConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleHttpVersionConditionUpdate: z.ZodType = z.object({
  "name": z.literal("HttpVersion"),
  "parameters": HttpVersionMatchConditionParametersUpdate.nullish(),
});

const CookiesMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleCookiesConditionParameters").nullish(),
  "selector": z.string().nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleCookiesConditionUpdate: z.ZodType = z.object({
  "name": z.literal("Cookies"),
  "parameters": CookiesMatchConditionParametersUpdate.nullish(),
});

const IsDeviceMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleIsDeviceConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleIsDeviceConditionUpdate: z.ZodType = z.object({
  "name": z.literal("IsDevice"),
  "parameters": IsDeviceMatchConditionParametersUpdate.nullish(),
});

const SocketAddrMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleSocketAddrConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleSocketAddrConditionUpdate: z.ZodType = z.object({
  "name": z.literal("SocketAddr"),
  "parameters": SocketAddrMatchConditionParametersUpdate.nullish(),
});

const ClientPortMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleClientPortConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleClientPortConditionUpdate: z.ZodType = z.object({
  "name": z.literal("ClientPort"),
  "parameters": ClientPortMatchConditionParametersUpdate.nullish(),
});

const ServerPortMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleServerPortConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleServerPortConditionUpdate: z.ZodType = z.object({
  "name": z.literal("ServerPort"),
  "parameters": ServerPortMatchConditionParametersUpdate.nullish(),
});

const HostNameMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHostNameConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleHostNameConditionUpdate: z.ZodType = z.object({
  "name": z.literal("HostName"),
  "parameters": HostNameMatchConditionParametersUpdate.nullish(),
});

const SslProtocolMatchConditionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleSslProtocolConditionParameters").nullish(),
  "operator": z.string().nullish(),
  "negateCondition": z.boolean().nullish(),
  "matchValues": z.array(z.string()).nullish(),
  "transforms": z.array(z.string()).nullish(),
});

const DeliveryRuleSslProtocolConditionUpdate: z.ZodType = z.object({
  "name": z.literal("SslProtocol"),
  "parameters": SslProtocolMatchConditionParametersUpdate.nullish(),
});

const DeliveryRuleConditionUpdate: z.ZodType = z.union([
  DeliveryRuleRemoteAddressConditionUpdate,
  DeliveryRuleRequestMethodConditionUpdate,
  DeliveryRuleQueryStringConditionUpdate,
  DeliveryRulePostArgsConditionUpdate,
  DeliveryRuleRequestUriConditionUpdate,
  DeliveryRuleRequestHeaderConditionUpdate,
  DeliveryRuleRequestBodyConditionUpdate,
  DeliveryRuleRequestSchemeConditionUpdate,
  DeliveryRuleUrlPathConditionUpdate,
  DeliveryRuleUrlFileExtensionConditionUpdate,
  DeliveryRuleUrlFileNameConditionUpdate,
  DeliveryRuleHttpVersionConditionUpdate,
  DeliveryRuleCookiesConditionUpdate,
  DeliveryRuleIsDeviceConditionUpdate,
  DeliveryRuleSocketAddrConditionUpdate,
  DeliveryRuleClientPortConditionUpdate,
  DeliveryRuleServerPortConditionUpdate,
  DeliveryRuleHostNameConditionUpdate,
  DeliveryRuleSslProtocolConditionUpdate,
  z.object({
    "name": z.string().nullish(),
  }),
]);

const ResourceReferenceUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
});

const UrlSigningParamIdentifierUpdate: z.ZodType = z.object({
  "paramIndicator": z.string().nullish(),
  "paramName": z.string().nullish(),
});

const AfdUrlSigningActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.string().nullish(),
  "keyGroupReference": ResourceReferenceUpdate.nullish(),
  "algorithm": z.string().nullish(),
  "parameterNameOverride": z.array(UrlSigningParamIdentifierUpdate).nullish(),
});

const AfdUrlSigningActionUpdate: z.ZodType = z.object({
  "name": z.literal("AfdUrlSigning"),
  "parameters": AfdUrlSigningActionParametersUpdate.nullish(),
});

const UrlRedirectActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlRedirectActionParameters").nullish(),
  "redirectType": z.string().nullish(),
  "destinationProtocol": z.string().nullish(),
  "customPath": z.string().nullish(),
  "customHostname": z.string().nullish(),
  "customQueryString": z.string().nullish(),
  "customFragment": z.string().nullish(),
});

const UrlRedirectActionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlRedirect"),
  "parameters": UrlRedirectActionParametersUpdate.nullish(),
});

const UrlSigningActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlSigningActionParameters").nullish(),
  "algorithm": z.string().nullish(),
  "parameterNameOverride": z.array(UrlSigningParamIdentifierUpdate).nullish(),
});

const UrlSigningActionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlSigning"),
  "parameters": UrlSigningActionParametersUpdate.nullish(),
});

const OriginGroupOverrideActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleOriginGroupOverrideActionParameters")
    .nullish(),
  "originGroup": ResourceReferenceUpdate.nullish(),
});

const OriginGroupOverrideActionUpdate: z.ZodType = z.object({
  "name": z.literal("OriginGroupOverride"),
  "parameters": OriginGroupOverrideActionParametersUpdate.nullish(),
});

const DeliveryRuleEdgeActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleEdgeActionParameters").nullish(),
  "edgeActionReference": ResourceReferenceUpdate.nullish(),
  "invocationPoint": z.string().nullish(),
});

const EdgeActionUpdate: z.ZodType = z.object({
  "name": z.literal("EdgeAction"),
  "parameters": DeliveryRuleEdgeActionParametersUpdate.nullish(),
});

const UrlRewriteActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleUrlRewriteActionParameters").nullish(),
  "sourcePattern": z.string().nullish(),
  "destination": z.string().nullish(),
  "preserveUnmatchedPath": z.boolean().nullish(),
});

const UrlRewriteActionUpdate: z.ZodType = z.object({
  "name": z.literal("UrlRewrite"),
  "parameters": UrlRewriteActionParametersUpdate.nullish(),
});

const HeaderActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleHeaderActionParameters").nullish(),
  "headerAction": z.string().nullish(),
  "headerName": z.string().nullish(),
  "value": z.string().nullish(),
});

const DeliveryRuleRequestHeaderActionUpdate: z.ZodType = z.object({
  "name": z.literal("ModifyRequestHeader"),
  "parameters": HeaderActionParametersUpdate.nullish(),
});

const DeliveryRuleResponseHeaderActionUpdate: z.ZodType = z.object({
  "name": z.literal("ModifyResponseHeader"),
  "parameters": HeaderActionParametersUpdate.nullish(),
});

const CacheExpirationActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal("DeliveryRuleCacheExpirationActionParameters")
    .nullish(),
  "cacheBehavior": z.string().nullish(),
  "cacheType": z.string().nullish(),
  "cacheDuration": z.string().nullable().nullish(),
});

const DeliveryRuleCacheExpirationActionUpdate: z.ZodType = z.object({
  "name": z.literal("CacheExpiration"),
  "parameters": CacheExpirationActionParametersUpdate.nullish(),
});

const CacheKeyQueryStringActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal(
    "DeliveryRuleCacheKeyQueryStringBehaviorActionParameters",
  ).nullish(),
  "queryStringBehavior": z.string().nullish(),
  "queryParameters": z.string().nullable().nullish(),
});

const DeliveryRuleCacheKeyQueryStringActionUpdate: z.ZodType = z.object({
  "name": z.literal("CacheKeyQueryString"),
  "parameters": CacheKeyQueryStringActionParametersUpdate.nullish(),
});

const OriginGroupOverrideUpdate: z.ZodType = z.object({
  "originGroup": ResourceReferenceUpdate.nullish(),
  "forwardingProtocol": z.string().nullish(),
});

const CacheConfigurationUpdate: z.ZodType = z.object({
  "queryStringCachingBehavior": z.string().nullish(),
  "queryParameters": z.string().nullish(),
  "isCompressionEnabled": z.string().nullish(),
  "cacheBehavior": z.string().nullish(),
  "cacheDuration": z.string().nullish(),
});

const RouteConfigurationOverrideActionParametersUpdate: z.ZodType = z.object({
  "typeName": z.literal(
    "DeliveryRuleRouteConfigurationOverrideActionParameters",
  ).nullish(),
  "originGroupOverride": OriginGroupOverrideUpdate.nullish(),
  "cacheConfiguration": CacheConfigurationUpdate.nullish(),
});

const DeliveryRuleRouteConfigurationOverrideActionUpdate: z.ZodType = z.object({
  "name": z.literal("RouteConfigurationOverride"),
  "parameters": RouteConfigurationOverrideActionParametersUpdate.nullish(),
});

const DeliveryRuleActionUpdate: z.ZodType = z.union([
  AfdUrlSigningActionUpdate,
  UrlRedirectActionUpdate,
  UrlSigningActionUpdate,
  OriginGroupOverrideActionUpdate,
  EdgeActionUpdate,
  UrlRewriteActionUpdate,
  DeliveryRuleRequestHeaderActionUpdate,
  DeliveryRuleResponseHeaderActionUpdate,
  DeliveryRuleCacheExpirationActionUpdate,
  DeliveryRuleCacheKeyQueryStringActionUpdate,
  DeliveryRuleRouteConfigurationOverrideActionUpdate,
  z.object({
    "name": z.string().nullish(),
  }),
]);

const RuleUpdatePropertiesParametersUpdate: z.ZodType = z.object({
  "order": z.number().int().nullish(),
  "conditions": z.array(DeliveryRuleConditionUpdate).nullish(),
  "actions": z.array(DeliveryRuleActionUpdate).nullish(),
  "matchProcessingBehavior": z.string().nullish(),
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

const DeliveryRuleCondition = z.looseObject({
  "name": z.string().describe(
    "The name of the condition for the delivery rule.",
  ).nullish(),
});

const DeliveryRuleAction = z.looseObject({
  "name": z.string().describe("The name of the action for the delivery rule.")
    .nullish(),
});

const RuleProperties = z.looseObject({
  "ruleSetName": z.string().describe(
    "The name of the rule set containing the rule.",
  ).nullish(),
  "order": z.number().int().describe(
    "The order in which the rules are applied for the endpoint. Possible values {0,1,2,3,………}. A rule with a lesser order will be applied before a rule with a greater order. Rule with order 0 is a special rule. It does not require any condition and actions listed in it will always be applied.",
  ).nullish(),
  "conditions": z.array(DeliveryRuleCondition).describe(
    "A list of conditions that must be matched for the actions to be executed",
  ).nullish(),
  "actions": z.array(DeliveryRuleAction).describe(
    "A list of actions that are executed when all the conditions of a rule are satisfied.",
  ).nullish(),
  "matchProcessingBehavior": z.string().describe(
    "If this rule is a match should the rules engine continue running the remaining rules or stop. If not present, defaults to Continue.",
  ).nullish(),
  "provisioningState": z.string().describe("Provisioning status").nullish(),
  "deploymentStatus": z.string().nullish(),
});

const Rule = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Name of the delivery rule which is unique within the endpoint.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": RuleProperties.describe(
    "The JSON object that contains the properties of the Rules to create.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": RulePropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": RuleUpdatePropertiesParametersUpdate.nullish(),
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
  "profileName": z.string().describe("Path parameter profileName.").optional(),
  "ruleSetName": z.string().describe("Path parameter ruleSetName.").optional(),
  "name": z.string().describe(
    "Name of the profile-rule-set-rule (path parameter ruleName).",
  ).optional(),
  "properties": z.object({
    "order": z.number().int().describe(
      "The order in which the rules are applied for the endpoint. Possible values {0,1,2,3,………}. A rule with a lesser order will be applied before a rule with a greater order. Rule with order 0 is a special rule. It does not require any condition and actions listed in it will always be applied.",
    ).nullish(),
    "conditions": z.array(DeliveryRuleConditionInput).describe(
      "A list of conditions that must be matched for the actions to be executed",
    ).nullish(),
    "actions": z.array(DeliveryRuleActionInput).describe(
      "A list of actions that are executed when all the conditions of a rule are satisfied.",
    ).nullish(),
    "matchProcessingBehavior": z.string().describe(
      "If this rule is a match should the rules engine continue running the remaining rules or stop. If not present, defaults to Continue. Known values: Continue, Stop.",
    ).nullish(),
  }).describe(
    "The JSON object that contains the properties of the Rules to create.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.Cdn/profiles/ruleSets/rules. Registered at `@swamp/azure/cdn/profile-rule-set-rule`. */
export const model = {
  type: "@swamp/azure/cdn/profile-rule-set-rule",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, profileName, ruleSetName, name, properties",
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
        "Microsoft.Cdn/profiles/ruleSets/rules as last read from Azure",
      schema: Rule,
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
        "A profile-rule-set-rule found by list, named from its ARM ID",
      schema: Rule,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the profile-rule-set-rule, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets an existing delivery rule within a rule set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the profile-rule-set-rule is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing delivery rule within a rule set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes an existing delivery rule within a rule set.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List profile-rule-set-rule resources; each is stored as an item named from its ARM ID. Operations: listByRuleSet.",
      arguments: z.object({
        listOperation: z.enum(["listByRuleSet"]).default("listByRuleSet")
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
