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

// Auto-generated extension model for @swamp/azure/awsconnector/elastic-load-balancing-v2-listener
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AwsConnector/elasticLoadBalancingV2Listeners.
 *
 * Get a ElasticLoadBalancingV2Listener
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2Listeners/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2Listeners/{name}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2Listeners/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2Listeners/{name}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2Listeners",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2Listeners",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-12-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AwsConnector",
    "resourceType": "elasticLoadBalancingV2Listeners",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AwsConnector/elasticLoadBalancingV2Listeners/{name}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "name": "name",
    },
    "knownApiVersions": [
      "2024-12-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const CertificateInput = z.object({
  "certificateArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the certificate.",
  ).nullish(),
});

const AuthenticateCognitoConfigInput = z.object({
  "authenticationRequestExtraParams": z.record(
    z.string(),
    z.string().nullable(),
  ).describe(
    "The query parameters (up to 10) to include in the redirect request to the authorization endpoint.",
  ).nullish(),
  "onUnauthenticatedRequest": z.string().describe(
    "The behavior if the user is not authenticated. The following are possible values:  +  deny```` - Return an HTTP 401 Unauthorized error.  +  allow```` - Allow the request to be forwarded to the target.  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
  ).nullish(),
  "scope": z.string().describe(
    "The set of user claims to be requested from the IdP. The default is ``openid``. To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.",
  ).nullish(),
  "sessionCookieName": z.string().describe(
    "The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.",
  ).nullish(),
  "sessionTimeout": z.string().describe(
    "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
  ).nullish(),
  "userPoolArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the Amazon Cognito user pool.",
  ).nullish(),
  "userPoolClientId": z.string().describe(
    "The ID of the Amazon Cognito user pool client.",
  ).nullish(),
  "userPoolDomain": z.string().describe(
    "The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.",
  ).nullish(),
});

const AuthenticateOidcConfigInput = z.object({
  "authenticationRequestExtraParams": z.record(
    z.string(),
    z.string().nullable(),
  ).describe(
    "The query parameters (up to 10) to include in the redirect request to the authorization endpoint.",
  ).nullish(),
  "authorizationEndpoint": z.string().describe(
    "The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
  ).nullish(),
  "clientId": z.string().describe("The OAuth 2.0 client identifier.").nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set ``UseExistingClientSecret`` to true.",
  ).nullish(),
  "issuer": z.string().describe(
    "The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
  ).nullish(),
  "onUnauthenticatedRequest": z.string().describe(
    "The behavior if the user is not authenticated. The following are possible values:  +  deny```` - Return an HTTP 401 Unauthorized error.  +  allow```` - Allow the request to be forwarded to the target.  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
  ).nullish(),
  "scope": z.string().describe(
    "The set of user claims to be requested from the IdP. The default is ``openid``. To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.",
  ).nullish(),
  "sessionCookieName": z.string().describe(
    "The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.",
  ).nullish(),
  "sessionTimeout": z.string().describe(
    "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
  ).nullish(),
  "tokenEndpoint": z.string().describe(
    "The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
  ).nullish(),
  "useExistingClientSecret": z.boolean().describe(
    "Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.",
  ).nullish(),
  "userInfoEndpoint": z.string().describe(
    "The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
  ).nullish(),
});

const FixedResponseConfigInput = z.object({
  "contentType": z.string().describe(
    "The content type. Valid Values: text/plain | text/css | text/html | application/javascript | application/json",
  ).nullish(),
  "messageBody": z.string().describe("The message.").nullish(),
  "statusCode": z.string().describe(
    "The HTTP response code (2XX, 4XX, or 5XX).",
  ).nullish(),
});

const TargetGroupStickinessConfigInput = z.object({
  "durationSeconds": z.number().int().describe(
    "The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicates whether target group stickiness is enabled.",
  ).nullish(),
});

const TargetGroupTupleInput = z.object({
  "targetGroupArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the target group.",
  ).nullish(),
  "weight": z.number().int().describe("The weight. The range is 0 to 999.")
    .nullish(),
});

const ForwardConfigInput = z.object({
  "targetGroupStickinessConfig": TargetGroupStickinessConfigInput.describe(
    "Information about the target group stickiness for a rule. Information about the target group stickiness for a rule.",
  ).nullish(),
  "targetGroups": z.array(TargetGroupTupleInput).describe(
    "Information about how traffic will be distributed between multiple target groups in a forward rule.",
  ).nullish(),
});

const RedirectConfigInput = z.object({
  "host": z.string().describe(
    "The hostname. This component is not percent-encoded. The hostname can contain #{host}.",
  ).nullish(),
  "path": z.string().describe(
    "The absolute path, starting with the leading '/'. This component is not percent-encoded. The path can contain #{host}, #{path}, and #{port}.",
  ).nullish(),
  "port": z.string().describe(
    "The port. You can specify a value from 1 to 65535 or #{port}.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol. You can specify HTTP, HTTPS, or #{protocol}. You can redirect HTTP to HTTP, HTTP to HTTPS, and HTTPS to HTTPS. You cannot redirect HTTPS to HTTP.",
  ).nullish(),
  "query": z.string().describe(
    "The query parameters, URL-encoded when necessary, but not percent-encoded. Do not include the leading '?', as it is automatically added. You can specify any of the reserved keywords.",
  ).nullish(),
  "statusCode": z.string().describe(
    "The HTTP redirect code. The redirect is either permanent (HTTP 301) or temporary (HTTP 302).",
  ).nullish(),
});

const ActionInput = z.object({
  "authenticateCognitoConfig": AuthenticateCognitoConfigInput.describe(
    "[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when ``Type`` is ``authenticate-cognito``. Specifies information required when integrating with Amazon Cognito to authenticate users.",
  ).nullish(),
  "authenticateOidcConfig": AuthenticateOidcConfigInput.describe(
    "[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when ``Type`` is ``authenticate-oidc``. Specifies information required using an identity provide (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.",
  ).nullish(),
  "fixedResponseConfig": FixedResponseConfigInput.describe(
    "[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when ``Type`` is ``fixed-response``. Specifies information required when returning a custom HTTP response.",
  ).nullish(),
  "forwardConfig": ForwardConfigInput.describe(
    "Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when ``Type`` is ``forward``. If you specify both ``ForwardConfig`` and ``TargetGroupArn``, you can specify only one target group using ``ForwardConfig`` and it must be the same target group specified in ``TargetGroupArn``. Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when ``Type`` is ``forward``. If you specify both ``ForwardConfig`` and ``TargetGroupArn``, you can specify only one target group using ``ForwardConfig`` and it must be the same target group specified in ``TargetGroupArn``.",
  ).nullish(),
  "order": z.number().int().describe(
    "The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.",
  ).nullish(),
  "redirectConfig": RedirectConfigInput.describe(
    "[Application Load Balancer] Information for creating a redirect action. Specify only when ``Type`` is ``redirect``. Information about a redirect action. A URI consists of the following components: protocol://hostname:port/path?query. You must modify at least one of the following components to avoid a redirect loop: protocol, hostname, port, or path. Any components that you do not modify retain their original values. You can reuse URI components using the following reserved keywords:  +  #{protocol}  +  #{host}  +  #{port}  +  #{path} (the leading '/' is removed)  +  #{query}   For example, you can change the path to '/new/#{path}', the hostname to 'example.#{host}', or the query to '#{query}&value=xyz'.",
  ).nullish(),
  "targetGroupArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the target group. Specify only when ``Type`` is ``forward`` and you want to route to a single target group. To route to one or more target groups, use ``ForwardConfig`` instead.",
  ).nullish(),
  "type": z.string().describe("The type of action.").nullish(),
});

const MutualAuthenticationInput = z.object({
  "ignoreClientCertificateExpiry": z.boolean().describe(
    "Indicates whether expired client certificates are ignored.",
  ).nullish(),
  "mode": z.string().describe(
    "The client certificate handling method. Options are ``off``, ``passthrough`` or ``verify``. The default value is ``off``.",
  ).nullish(),
  "trustStoreArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the trust store.",
  ).nullish(),
});

const AwsElasticLoadBalancingV2ListenerPropertiesInput = z.object({
  "alpnPolicy": z.array(z.string()).describe(
    "[TLS listener] The name of the Application-Layer Protocol Negotiation (ALPN) policy.",
  ).nullish(),
  "certificates": z.array(CertificateInput).describe(
    "The default SSL server certificate for a secure listener. You must provide exactly one certificate if the listener protocol is HTTPS or TLS. To create a certificate list for a secure listener, use [AWS::ElasticLoadBalancingV2::ListenerCertificate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-elasticloadbalancingv2-listenercertificate.html).",
  ).nullish(),
  "defaultActions": z.array(ActionInput).describe(
    "The actions for the default rule. You cannot define a condition for a default rule. To create additional rules for an Application Load Balancer, use [AWS::ElasticLoadBalancingV2::ListenerRule](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-elasticloadbalancingv2-listenerrule.html).",
  ).nullish(),
  "listenerArn": z.string().describe("Property listenerArn").nullish(),
  "loadBalancerArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the load balancer.",
  ).nullish(),
  "mutualAuthentication": MutualAuthenticationInput.describe(
    "The mutual authentication configuration information. Specifies the configuration information for mutual authentication.",
  ).nullish(),
  "port": z.number().int().describe(
    "The port on which the load balancer is listening. You cannot specify a port for a Gateway Load Balancer.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol for connections from clients to the load balancer. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, and TCP_UDP. You can’t specify the UDP or TCP_UDP protocol if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.",
  ).nullish(),
  "sslPolicy": z.string().describe(
    "[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported. Updating the security policy can result in interruptions if the load balancer is handling a high volume of traffic. For more information, see [Security policies](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies) in the *Application Load Balancers Guide* and [Security policies](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies) in the *Network Load Balancers Guide*.",
  ).nullish(),
});

const ElasticLoadBalancingV2ListenerPropertiesInput = z.object({
  "awsProperties": AwsElasticLoadBalancingV2ListenerPropertiesInput.describe(
    "AWS Properties",
  ).nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
});

const CertificateCreate: z.ZodType = z.object({
  "certificateArn": z.string().nullish(),
});

const AuthenticateCognitoConfigCreate: z.ZodType = z.object({
  "authenticationRequestExtraParams": z.record(
    z.string(),
    z.string().nullable(),
  ).nullish(),
  "onUnauthenticatedRequest": z.string().nullish(),
  "scope": z.string().nullish(),
  "sessionCookieName": z.string().nullish(),
  "sessionTimeout": z.string().nullish(),
  "userPoolArn": z.string().nullish(),
  "userPoolClientId": z.string().nullish(),
  "userPoolDomain": z.string().nullish(),
});

const AuthenticateOidcConfigCreate: z.ZodType = z.object({
  "authenticationRequestExtraParams": z.record(
    z.string(),
    z.string().nullable(),
  ).nullish(),
  "authorizationEndpoint": z.string().nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "issuer": z.string().nullish(),
  "onUnauthenticatedRequest": z.string().nullish(),
  "scope": z.string().nullish(),
  "sessionCookieName": z.string().nullish(),
  "sessionTimeout": z.string().nullish(),
  "tokenEndpoint": z.string().nullish(),
  "useExistingClientSecret": z.boolean().nullish(),
  "userInfoEndpoint": z.string().nullish(),
});

const FixedResponseConfigCreate: z.ZodType = z.object({
  "contentType": z.string().nullish(),
  "messageBody": z.string().nullish(),
  "statusCode": z.string().nullish(),
});

const TargetGroupStickinessConfigCreate: z.ZodType = z.object({
  "durationSeconds": z.number().int().nullish(),
  "enabled": z.boolean().nullish(),
});

const TargetGroupTupleCreate: z.ZodType = z.object({
  "targetGroupArn": z.string().nullish(),
  "weight": z.number().int().nullish(),
});

const ForwardConfigCreate: z.ZodType = z.object({
  "targetGroupStickinessConfig": TargetGroupStickinessConfigCreate.nullish(),
  "targetGroups": z.array(TargetGroupTupleCreate).nullish(),
});

const RedirectConfigCreate: z.ZodType = z.object({
  "host": z.string().nullish(),
  "path": z.string().nullish(),
  "port": z.string().nullish(),
  "protocol": z.string().nullish(),
  "query": z.string().nullish(),
  "statusCode": z.string().nullish(),
});

const ActionCreate: z.ZodType = z.object({
  "authenticateCognitoConfig": AuthenticateCognitoConfigCreate.nullish(),
  "authenticateOidcConfig": AuthenticateOidcConfigCreate.nullish(),
  "fixedResponseConfig": FixedResponseConfigCreate.nullish(),
  "forwardConfig": ForwardConfigCreate.nullish(),
  "order": z.number().int().nullish(),
  "redirectConfig": RedirectConfigCreate.nullish(),
  "targetGroupArn": z.string().nullish(),
  "type": z.string().nullish(),
});

const MutualAuthenticationCreate: z.ZodType = z.object({
  "ignoreClientCertificateExpiry": z.boolean().nullish(),
  "mode": z.string().nullish(),
  "trustStoreArn": z.string().nullish(),
});

const AwsElasticLoadBalancingV2ListenerPropertiesCreate: z.ZodType = z.object({
  "alpnPolicy": z.array(z.string()).nullish(),
  "certificates": z.array(CertificateCreate).nullish(),
  "defaultActions": z.array(ActionCreate).nullish(),
  "listenerArn": z.string().nullish(),
  "loadBalancerArn": z.string().nullish(),
  "mutualAuthentication": MutualAuthenticationCreate.nullish(),
  "port": z.number().int().nullish(),
  "protocol": z.string().nullish(),
  "sslPolicy": z.string().nullish(),
});

const ElasticLoadBalancingV2ListenerPropertiesCreate: z.ZodType = z.object({
  "awsProperties": AwsElasticLoadBalancingV2ListenerPropertiesCreate.nullish(),
  "publicCloudConnectorsResourceId": z.string().nullish(),
  "awsAccountId": z.string().nullish(),
  "arn": z.string().nullish(),
  "publicCloudResourceName": z.string().nullish(),
  "awsSourceSchema": z.string().nullish(),
  "awsRegion": z.string().nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).nullish(),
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

const Certificate = z.looseObject({
  "certificateArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the certificate.",
  ).nullish(),
});

const AuthenticateCognitoConfig = z.looseObject({
  "authenticationRequestExtraParams": z.record(
    z.string(),
    z.string().nullable(),
  ).describe(
    "The query parameters (up to 10) to include in the redirect request to the authorization endpoint.",
  ).nullish(),
  "onUnauthenticatedRequest": z.string().describe(
    "The behavior if the user is not authenticated. The following are possible values:  +  deny```` - Return an HTTP 401 Unauthorized error.  +  allow```` - Allow the request to be forwarded to the target.  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
  ).nullish(),
  "scope": z.string().describe(
    "The set of user claims to be requested from the IdP. The default is ``openid``. To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.",
  ).nullish(),
  "sessionCookieName": z.string().describe(
    "The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.",
  ).nullish(),
  "sessionTimeout": z.string().describe(
    "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
  ).nullish(),
  "userPoolArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the Amazon Cognito user pool.",
  ).nullish(),
  "userPoolClientId": z.string().describe(
    "The ID of the Amazon Cognito user pool client.",
  ).nullish(),
  "userPoolDomain": z.string().describe(
    "The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.",
  ).nullish(),
});

const AuthenticateOidcConfig = z.looseObject({
  "authenticationRequestExtraParams": z.record(
    z.string(),
    z.string().nullable(),
  ).describe(
    "The query parameters (up to 10) to include in the redirect request to the authorization endpoint.",
  ).nullish(),
  "authorizationEndpoint": z.string().describe(
    "The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
  ).nullish(),
  "clientId": z.string().describe("The OAuth 2.0 client identifier.").nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set ``UseExistingClientSecret`` to true.",
  ).nullish(),
  "issuer": z.string().describe(
    "The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
  ).nullish(),
  "onUnauthenticatedRequest": z.string().describe(
    "The behavior if the user is not authenticated. The following are possible values:  +  deny```` - Return an HTTP 401 Unauthorized error.  +  allow```` - Allow the request to be forwarded to the target.  +  authenticate```` - Redirect the request to the IdP authorization endpoint. This is the default value.",
  ).nullish(),
  "scope": z.string().describe(
    "The set of user claims to be requested from the IdP. The default is ``openid``. To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.",
  ).nullish(),
  "sessionCookieName": z.string().describe(
    "The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.",
  ).nullish(),
  "sessionTimeout": z.string().describe(
    "The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).",
  ).nullish(),
  "tokenEndpoint": z.string().describe(
    "The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
  ).nullish(),
  "useExistingClientSecret": z.boolean().describe(
    "Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.",
  ).nullish(),
  "userInfoEndpoint": z.string().describe(
    "The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.",
  ).nullish(),
});

const FixedResponseConfig = z.looseObject({
  "contentType": z.string().describe(
    "The content type. Valid Values: text/plain | text/css | text/html | application/javascript | application/json",
  ).nullish(),
  "messageBody": z.string().describe("The message.").nullish(),
  "statusCode": z.string().describe(
    "The HTTP response code (2XX, 4XX, or 5XX).",
  ).nullish(),
});

const TargetGroupStickinessConfig = z.looseObject({
  "durationSeconds": z.number().int().describe(
    "The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).",
  ).nullish(),
  "enabled": z.boolean().describe(
    "Indicates whether target group stickiness is enabled.",
  ).nullish(),
});

const TargetGroupTuple = z.looseObject({
  "targetGroupArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the target group.",
  ).nullish(),
  "weight": z.number().int().describe("The weight. The range is 0 to 999.")
    .nullish(),
});

const ForwardConfig = z.looseObject({
  "targetGroupStickinessConfig": TargetGroupStickinessConfig.describe(
    "Information about the target group stickiness for a rule. Information about the target group stickiness for a rule.",
  ).nullish(),
  "targetGroups": z.array(TargetGroupTuple).describe(
    "Information about how traffic will be distributed between multiple target groups in a forward rule.",
  ).nullish(),
});

const RedirectConfig = z.looseObject({
  "host": z.string().describe(
    "The hostname. This component is not percent-encoded. The hostname can contain #{host}.",
  ).nullish(),
  "path": z.string().describe(
    "The absolute path, starting with the leading '/'. This component is not percent-encoded. The path can contain #{host}, #{path}, and #{port}.",
  ).nullish(),
  "port": z.string().describe(
    "The port. You can specify a value from 1 to 65535 or #{port}.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol. You can specify HTTP, HTTPS, or #{protocol}. You can redirect HTTP to HTTP, HTTP to HTTPS, and HTTPS to HTTPS. You cannot redirect HTTPS to HTTP.",
  ).nullish(),
  "query": z.string().describe(
    "The query parameters, URL-encoded when necessary, but not percent-encoded. Do not include the leading '?', as it is automatically added. You can specify any of the reserved keywords.",
  ).nullish(),
  "statusCode": z.string().describe(
    "The HTTP redirect code. The redirect is either permanent (HTTP 301) or temporary (HTTP 302).",
  ).nullish(),
});

const Action = z.looseObject({
  "authenticateCognitoConfig": AuthenticateCognitoConfig.describe(
    "[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when ``Type`` is ``authenticate-cognito``. Specifies information required when integrating with Amazon Cognito to authenticate users.",
  ).nullish(),
  "authenticateOidcConfig": AuthenticateOidcConfig.describe(
    "[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when ``Type`` is ``authenticate-oidc``. Specifies information required using an identity provide (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.",
  ).nullish(),
  "fixedResponseConfig": FixedResponseConfig.describe(
    "[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when ``Type`` is ``fixed-response``. Specifies information required when returning a custom HTTP response.",
  ).nullish(),
  "forwardConfig": ForwardConfig.describe(
    "Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when ``Type`` is ``forward``. If you specify both ``ForwardConfig`` and ``TargetGroupArn``, you can specify only one target group using ``ForwardConfig`` and it must be the same target group specified in ``TargetGroupArn``. Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when ``Type`` is ``forward``. If you specify both ``ForwardConfig`` and ``TargetGroupArn``, you can specify only one target group using ``ForwardConfig`` and it must be the same target group specified in ``TargetGroupArn``.",
  ).nullish(),
  "order": z.number().int().describe(
    "The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.",
  ).nullish(),
  "redirectConfig": RedirectConfig.describe(
    "[Application Load Balancer] Information for creating a redirect action. Specify only when ``Type`` is ``redirect``. Information about a redirect action. A URI consists of the following components: protocol://hostname:port/path?query. You must modify at least one of the following components to avoid a redirect loop: protocol, hostname, port, or path. Any components that you do not modify retain their original values. You can reuse URI components using the following reserved keywords:  +  #{protocol}  +  #{host}  +  #{port}  +  #{path} (the leading '/' is removed)  +  #{query}   For example, you can change the path to '/new/#{path}', the hostname to 'example.#{host}', or the query to '#{query}&value=xyz'.",
  ).nullish(),
  "targetGroupArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the target group. Specify only when ``Type`` is ``forward`` and you want to route to a single target group. To route to one or more target groups, use ``ForwardConfig`` instead.",
  ).nullish(),
  "type": z.string().describe("The type of action.").nullish(),
});

const MutualAuthentication = z.looseObject({
  "ignoreClientCertificateExpiry": z.boolean().describe(
    "Indicates whether expired client certificates are ignored.",
  ).nullish(),
  "mode": z.string().describe(
    "The client certificate handling method. Options are ``off``, ``passthrough`` or ``verify``. The default value is ``off``.",
  ).nullish(),
  "trustStoreArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the trust store.",
  ).nullish(),
});

const AwsElasticLoadBalancingV2ListenerProperties = z.looseObject({
  "alpnPolicy": z.array(z.string()).describe(
    "[TLS listener] The name of the Application-Layer Protocol Negotiation (ALPN) policy.",
  ).nullish(),
  "certificates": z.array(Certificate).describe(
    "The default SSL server certificate for a secure listener. You must provide exactly one certificate if the listener protocol is HTTPS or TLS. To create a certificate list for a secure listener, use [AWS::ElasticLoadBalancingV2::ListenerCertificate](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-elasticloadbalancingv2-listenercertificate.html).",
  ).nullish(),
  "defaultActions": z.array(Action).describe(
    "The actions for the default rule. You cannot define a condition for a default rule. To create additional rules for an Application Load Balancer, use [AWS::ElasticLoadBalancingV2::ListenerRule](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-resource-elasticloadbalancingv2-listenerrule.html).",
  ).nullish(),
  "listenerArn": z.string().describe("Property listenerArn").nullish(),
  "loadBalancerArn": z.string().describe(
    "The Amazon Resource Name (ARN) of the load balancer.",
  ).nullish(),
  "mutualAuthentication": MutualAuthentication.describe(
    "The mutual authentication configuration information. Specifies the configuration information for mutual authentication.",
  ).nullish(),
  "port": z.number().int().describe(
    "The port on which the load balancer is listening. You cannot specify a port for a Gateway Load Balancer.",
  ).nullish(),
  "protocol": z.string().describe(
    "The protocol for connections from clients to the load balancer. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, and TCP_UDP. You can’t specify the UDP or TCP_UDP protocol if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.",
  ).nullish(),
  "sslPolicy": z.string().describe(
    "[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported. Updating the security policy can result in interruptions if the load balancer is handling a high volume of traffic. For more information, see [Security policies](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies) in the *Application Load Balancers Guide* and [Security policies](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies) in the *Network Load Balancers Guide*.",
  ).nullish(),
});

const ElasticLoadBalancingV2ListenerProperties = z.looseObject({
  "awsProperties": AwsElasticLoadBalancingV2ListenerProperties.describe(
    "AWS Properties",
  ).nullish(),
  "publicCloudConnectorsResourceId": z.string().describe(
    "Public Cloud Connectors Resource ID",
  ).nullish(),
  "awsAccountId": z.string().describe("AWS Account ID").nullish(),
  "arn": z.string().describe("Amazon Resource Name (ARN)").nullish(),
  "publicCloudResourceName": z.string().describe("Public Cloud Resource Name")
    .nullish(),
  "awsSourceSchema": z.string().describe("AWS Source Schema").nullish(),
  "awsRegion": z.string().describe("AWS Region").nullish(),
  "awsTags": z.record(z.string(), z.string().nullable()).describe("AWS Tags")
    .nullish(),
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
});

const ElasticLoadBalancingV2Listener = z.looseObject({
  "id": z.string().describe(
    'Fully qualified resource ID for the resource. E.g. "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}"',
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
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
  "properties": ElasticLoadBalancingV2ListenerProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ElasticLoadBalancingV2ListenerPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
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
  "name": z.string().describe(
    "Name of the elastic-load-balancing-v2-listener (path parameter name).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": ElasticLoadBalancingV2ListenerPropertiesInput.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.AwsConnector/elasticLoadBalancingV2Listeners. Registered at `@swamp/azure/awsconnector/elastic-load-balancing-v2-listener`. */
export const model = {
  type: "@swamp/azure/awsconnector/elastic-load-balancing-v2-listener",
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
        "Microsoft.AwsConnector/elasticLoadBalancingV2Listeners as last read from Azure",
      schema: ElasticLoadBalancingV2Listener,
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
        "A elastic-load-balancing-v2-listener found by list, named from its ARM ID",
      schema: ElasticLoadBalancingV2Listener,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the elastic-load-balancing-v2-listener, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a ElasticLoadBalancingV2Listener",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the elastic-load-balancing-v2-listener is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a ElasticLoadBalancingV2Listener",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a ElasticLoadBalancingV2Listener",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List elastic-load-balancing-v2-listener resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "listBySubscription"])
          .default("listByResourceGroup")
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
