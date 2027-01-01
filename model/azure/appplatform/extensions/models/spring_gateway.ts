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

// Auto-generated extension model for @swamp/azure/appplatform/spring-gateway
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.AppPlatform/Spring/gateways.
 *
 * Get the Spring Cloud Gateway and its properties.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
  },
  "listEnvSecrets": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}/listEnvSecrets",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-11-01-preview",
    ],
  },
  "restart": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}/restart",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
    ],
  },
  "validateDomain": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}/validateDomain",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "nameArg",
        "wire": "name",
      },
    ],
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.AppPlatform",
    "resourceType": "Spring/gateways",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.AppPlatform/Spring/{serviceName}/gateways/{gatewayName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "gatewayName": "name",
    },
    "knownApiVersions": [
      "2024-05-01-preview",
      "2024-01-01-preview",
      "2023-12-01",
      "2023-11-01-preview",
      "2023-09-01-preview",
      "2023-07-01-preview",
      "2023-05-01-preview",
      "2023-03-01-preview",
      "2023-01-01-preview",
      "2022-12-01",
      "2022-11-01-preview",
      "2022-09-01-preview",
      "2022-05-01-preview",
      "2022-03-01-preview",
      "2022-01-01-preview",
    ],
    "fieldVersions": [
      [
        "properties",
        "2022-12-01",
        null,
      ],
      [
        "properties.public",
        "2022-12-01",
        null,
      ],
      [
        "properties.httpsOnly",
        "2022-12-01",
        null,
      ],
      [
        "properties.ssoProperties",
        "2022-12-01",
        null,
      ],
      [
        "properties.ssoProperties.scope",
        "2022-12-01",
        null,
      ],
      [
        "properties.ssoProperties.clientId",
        "2022-12-01",
        null,
      ],
      [
        "properties.ssoProperties.clientSecret",
        "2022-12-01",
        null,
      ],
      [
        "properties.ssoProperties.issuerUri",
        "2022-12-01",
        null,
      ],
      [
        "properties.apiMetadataProperties",
        "2022-12-01",
        null,
      ],
      [
        "properties.apiMetadataProperties.title",
        "2022-12-01",
        null,
      ],
      [
        "properties.apiMetadataProperties.description",
        "2022-12-01",
        null,
      ],
      [
        "properties.apiMetadataProperties.documentation",
        "2022-12-01",
        null,
      ],
      [
        "properties.apiMetadataProperties.version",
        "2022-12-01",
        null,
      ],
      [
        "properties.apiMetadataProperties.serverUrl",
        "2022-12-01",
        null,
      ],
      [
        "properties.corsProperties",
        "2022-12-01",
        null,
      ],
      [
        "properties.corsProperties.allowedOrigins",
        "2022-12-01",
        null,
      ],
      [
        "properties.corsProperties.allowedOriginPatterns",
        "2023-12-01",
        null,
      ],
      [
        "properties.corsProperties.allowedMethods",
        "2022-12-01",
        null,
      ],
      [
        "properties.corsProperties.allowedHeaders",
        "2022-12-01",
        null,
      ],
      [
        "properties.corsProperties.maxAge",
        "2022-12-01",
        null,
      ],
      [
        "properties.corsProperties.allowCredentials",
        "2022-12-01",
        null,
      ],
      [
        "properties.corsProperties.exposedHeaders",
        "2022-12-01",
        null,
      ],
      [
        "properties.clientAuth",
        "2023-12-01",
        null,
      ],
      [
        "properties.clientAuth.certificates",
        "2023-12-01",
        null,
      ],
      [
        "properties.clientAuth.certificateVerification",
        "2023-12-01",
        null,
      ],
      [
        "properties.apmTypes",
        "2022-11-01-preview",
        null,
      ],
      [
        "properties.apms",
        "2023-12-01",
        null,
      ],
      [
        "properties.apms[].resourceId",
        "2023-12-01",
        null,
      ],
      [
        "properties.environmentVariables",
        "2023-12-01",
        null,
      ],
      [
        "properties.environmentVariables.properties",
        "2023-12-01",
        null,
      ],
      [
        "properties.environmentVariables.secrets",
        "2023-12-01",
        null,
      ],
      [
        "properties.resourceRequests",
        "2022-12-01",
        null,
      ],
      [
        "properties.resourceRequests.cpu",
        "2022-12-01",
        null,
      ],
      [
        "properties.resourceRequests.memory",
        "2022-12-01",
        null,
      ],
      [
        "properties.addonConfigs",
        "2023-05-01-preview",
        null,
      ],
      [
        "properties.responseCacheProperties",
        "2023-11-01-preview",
        null,
      ],
      [
        "properties.responseCacheProperties.responseCacheType",
        "2023-11-01-preview",
        null,
      ],
      [
        "sku",
        "2022-12-01",
        null,
      ],
      [
        "sku.name",
        "2022-12-01",
        null,
      ],
      [
        "sku.tier",
        "2022-12-01",
        null,
      ],
      [
        "sku.capacity",
        "2022-12-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const SsoPropertiesInput = z.object({
  "scope": z.array(z.string()).describe(
    "It defines the specific actions applications can be allowed to do on a user's behalf",
  ).nullish(),
  "clientId": z.string().describe("The public identifier for the application")
    .nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The secret known only to the application and the authorization server",
  ).nullish(),
  "issuerUri": z.string().describe("The URI of Issuer Identifier").nullish(),
});

const GatewayApiMetadataPropertiesInput = z.object({
  "title": z.string().describe(
    "Title describing the context of the APIs available on the Gateway instance (default: `Spring Cloud Gateway for K8S`)",
  ).nullish(),
  "description": z.string().describe(
    "Detailed description of the APIs available on the Gateway instance (default: `Generated OpenAPI 3 document that describes the API routes configured.`)",
  ).nullish(),
  "documentation": z.string().describe(
    "Location of additional documentation for the APIs available on the Gateway instance",
  ).nullish(),
  "version": z.string().describe(
    "Version of APIs available on this Gateway instance (default: `unspecified`).",
  ).nullish(),
  "serverUrl": z.string().describe(
    "Base URL that API consumers will use to access APIs on the Gateway instance.",
  ).nullish(),
});

const GatewayCorsPropertiesInput = z.object({
  "allowedOrigins": z.array(z.string()).describe(
    "Allowed origins to make cross-site requests. The special value `*` allows all domains.",
  ).nullish(),
  "allowedOriginPatterns": z.array(z.string()).describe(
    "Allowed origin patterns to make cross-site requests.",
  ).nullish(),
  "allowedMethods": z.array(z.string()).describe(
    "Allowed HTTP methods on cross-site requests. The special value `*` allows all methods. If not set, `GET` and `HEAD` are allowed by default.",
  ).nullish(),
  "allowedHeaders": z.array(z.string()).describe(
    "Allowed headers in cross-site requests. The special value `*` allows actual requests to send any header.",
  ).nullish(),
  "maxAge": z.number().int().describe(
    "How long, in seconds, the response from a pre-flight request can be cached by clients.",
  ).nullish(),
  "allowCredentials": z.boolean().describe(
    "Whether user credentials are supported on cross-site requests. Valid values: `true`, `false`.",
  ).nullish(),
  "exposedHeaders": z.array(z.string()).describe(
    "HTTP response headers to expose for cross-site requests.",
  ).nullish(),
});

const ApmReferenceInput = z.object({
  "resourceId": z.string().describe("Resource Id of the APM"),
});

const GatewayResourceRequestsInput = z.object({
  "cpu": z.string().describe(
    "CPU allocated to each Spring Cloud Gateway instance.",
  ).nullish(),
  "memory": z.string().describe(
    "Memory allocated to each Spring Cloud Gateway instance.",
  ).nullish(),
});

const GatewayResponseCachePropertiesInput = z.looseObject({
  "responseCacheType": z.string().describe(
    "The type of the response cache. Set at create; cannot change.",
  ),
});

const GatewayPropertiesInput = z.object({
  "public": z.boolean().describe(
    "Indicates whether the Spring Cloud Gateway exposes endpoint.",
  ).nullish(),
  "httpsOnly": z.boolean().describe("Indicate if only https is allowed.")
    .nullish(),
  "ssoProperties": SsoPropertiesInput.describe(
    "Single sign-on related configuration",
  ).nullish(),
  "apiMetadataProperties": GatewayApiMetadataPropertiesInput.describe(
    "API metadata property for Spring Cloud Gateway",
  ).nullish(),
  "corsProperties": GatewayCorsPropertiesInput.describe(
    "Cross-Origin Resource Sharing property",
  ).nullish(),
  "clientAuth": z.object({
    "certificates": z.array(z.string()).describe(
      "Collection of certificate resource Ids in Azure Spring Apps.",
    ).nullish(),
    "certificateVerification": z.string().describe(
      "Whether to enable certificate verification or not Known values: Enabled, Disabled.",
    ).nullish(),
  }).describe("Client-Certification Authentication.").nullish(),
  "apmTypes": z.array(z.string()).describe(
    "Collection of APM type used in Spring Cloud Gateway",
  ).nullish(),
  "apms": z.array(ApmReferenceInput).describe(
    "Collection of ApmReferences in service level",
  ).nullish(),
  "environmentVariables": z.object({
    "properties": z.record(z.string(), z.string().nullable()).describe(
      "Non-sensitive properties",
    ).nullish(),
    "secrets": z.record(z.string(), z.string().nullable()).meta({
      sensitive: true,
    }).describe("Sensitive properties").nullish(),
  }).describe("Environment variables of Spring Cloud Gateway").nullish(),
  "resourceRequests": GatewayResourceRequestsInput.describe(
    "The requested resource quantity for required CPU and Memory.",
  ).nullish(),
  "addonConfigs": z.record(z.string(), z.unknown().nullable()).describe(
    "Collection of addons for Spring Cloud Gateway",
  ).nullish(),
  "responseCacheProperties": GatewayResponseCachePropertiesInput.describe(
    "The properties to configure different types of response cache for Spring Cloud Gateway.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("Name of the Sku").nullish(),
  "tier": z.string().describe("Tier of the Sku").nullish(),
  "capacity": z.number().int().describe(
    "Current capacity of the target resource",
  ).nullish(),
});

const SsoPropertiesCreate: z.ZodType = z.object({
  "scope": z.array(z.string()).nullish(),
  "clientId": z.string().nullish(),
  "clientSecret": z.string().nullish(),
  "issuerUri": z.string().nullish(),
});

const GatewayApiMetadataPropertiesCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "documentation": z.string().nullish(),
  "version": z.string().nullish(),
  "serverUrl": z.string().nullish(),
});

const GatewayCorsPropertiesCreate: z.ZodType = z.object({
  "allowedOrigins": z.array(z.string()).nullish(),
  "allowedOriginPatterns": z.array(z.string()).nullish(),
  "allowedMethods": z.array(z.string()).nullish(),
  "allowedHeaders": z.array(z.string()).nullish(),
  "maxAge": z.number().int().nullish(),
  "allowCredentials": z.boolean().nullish(),
  "exposedHeaders": z.array(z.string()).nullish(),
});

const ApmReferenceCreate: z.ZodType = z.object({
  "resourceId": z.string().nullish(),
});

const GatewayResourceRequestsCreate: z.ZodType = z.object({
  "cpu": z.string().nullish(),
  "memory": z.string().nullish(),
});

const GatewayLocalResponseCachePerRoutePropertiesCreate: z.ZodType = z
  .looseObject({
    "responseCacheType": z.literal("LocalCachePerRoute"),
    "size": z.string().nullish(),
    "timeToLive": z.string().nullish(),
  });

const GatewayLocalResponseCachePerInstancePropertiesCreate: z.ZodType = z
  .looseObject({
    "responseCacheType": z.literal("LocalCachePerInstance"),
    "size": z.string().nullish(),
    "timeToLive": z.string().nullish(),
  });

const GatewayResponseCachePropertiesCreate: z.ZodType = z.union([
  GatewayLocalResponseCachePerRoutePropertiesCreate,
  GatewayLocalResponseCachePerInstancePropertiesCreate,
  z.object({
    "responseCacheType": z.string().nullish(),
  }),
]);

const GatewayPropertiesCreate: z.ZodType = z.object({
  "public": z.boolean().nullish(),
  "httpsOnly": z.boolean().nullish(),
  "ssoProperties": SsoPropertiesCreate.nullish(),
  "apiMetadataProperties": GatewayApiMetadataPropertiesCreate.nullish(),
  "corsProperties": GatewayCorsPropertiesCreate.nullish(),
  "clientAuth": z.object({
    "certificates": z.array(z.string()).nullish(),
    "certificateVerification": z.string().nullish(),
  }).nullish(),
  "apmTypes": z.array(z.string()).nullish(),
  "apms": z.array(ApmReferenceCreate).nullish(),
  "environmentVariables": z.object({
    "properties": z.record(z.string(), z.string().nullable()).nullish(),
    "secrets": z.record(z.string(), z.string().nullable()).nullish(),
  }).nullish(),
  "resourceRequests": GatewayResourceRequestsCreate.nullish(),
  "addonConfigs": z.record(z.string(), z.unknown().nullable()).nullish(),
  "responseCacheProperties": GatewayResponseCachePropertiesCreate.nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const SkuUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "capacity": z.number().int().nullish(),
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
    "The timestamp of resource modification (UTC).",
  ).nullish(),
});

const SsoProperties = z.looseObject({
  "scope": z.array(z.string()).describe(
    "It defines the specific actions applications can be allowed to do on a user's behalf",
  ).nullish(),
  "clientId": z.string().describe("The public identifier for the application")
    .nullish(),
  "clientSecret": z.string().meta({ sensitive: true }).describe(
    "The secret known only to the application and the authorization server",
  ).nullish(),
  "issuerUri": z.string().describe("The URI of Issuer Identifier").nullish(),
});

const GatewayApiMetadataProperties = z.looseObject({
  "title": z.string().describe(
    "Title describing the context of the APIs available on the Gateway instance (default: `Spring Cloud Gateway for K8S`)",
  ).nullish(),
  "description": z.string().describe(
    "Detailed description of the APIs available on the Gateway instance (default: `Generated OpenAPI 3 document that describes the API routes configured.`)",
  ).nullish(),
  "documentation": z.string().describe(
    "Location of additional documentation for the APIs available on the Gateway instance",
  ).nullish(),
  "version": z.string().describe(
    "Version of APIs available on this Gateway instance (default: `unspecified`).",
  ).nullish(),
  "serverUrl": z.string().describe(
    "Base URL that API consumers will use to access APIs on the Gateway instance.",
  ).nullish(),
});

const GatewayCorsProperties = z.looseObject({
  "allowedOrigins": z.array(z.string()).describe(
    "Allowed origins to make cross-site requests. The special value `*` allows all domains.",
  ).nullish(),
  "allowedOriginPatterns": z.array(z.string()).describe(
    "Allowed origin patterns to make cross-site requests.",
  ).nullish(),
  "allowedMethods": z.array(z.string()).describe(
    "Allowed HTTP methods on cross-site requests. The special value `*` allows all methods. If not set, `GET` and `HEAD` are allowed by default.",
  ).nullish(),
  "allowedHeaders": z.array(z.string()).describe(
    "Allowed headers in cross-site requests. The special value `*` allows actual requests to send any header.",
  ).nullish(),
  "maxAge": z.number().int().describe(
    "How long, in seconds, the response from a pre-flight request can be cached by clients.",
  ).nullish(),
  "allowCredentials": z.boolean().describe(
    "Whether user credentials are supported on cross-site requests. Valid values: `true`, `false`.",
  ).nullish(),
  "exposedHeaders": z.array(z.string()).describe(
    "HTTP response headers to expose for cross-site requests.",
  ).nullish(),
});

const ApmReference = z.looseObject({
  "resourceId": z.string().describe("Resource Id of the APM").nullish(),
});

const GatewayResourceRequests = z.looseObject({
  "cpu": z.string().describe(
    "CPU allocated to each Spring Cloud Gateway instance.",
  ).nullish(),
  "memory": z.string().describe(
    "Memory allocated to each Spring Cloud Gateway instance.",
  ).nullish(),
});

const GatewayInstance = z.looseObject({
  "name": z.string().describe("Name of the Spring Cloud Gateway instance")
    .nullish(),
  "status": z.string().describe("Status of the Spring Cloud Gateway instance")
    .nullish(),
});

const GatewayOperatorResourceRequests = z.looseObject({
  "cpu": z.string().describe(
    "CPU allocated to each Spring Cloud Gateway Operator instance.",
  ).nullish(),
  "memory": z.string().describe(
    "Memory allocated to each Spring Cloud Gateway Operator instance.",
  ).nullish(),
  "instanceCount": z.number().int().describe(
    "Instance count of the Spring Cloud Gateway Operator.",
  ).nullish(),
});

const GatewayOperatorProperties = z.looseObject({
  "resourceRequests": GatewayOperatorResourceRequests.describe(
    "The requested resource quantity for required CPU and Memory.",
  ).nullish(),
  "instances": z.array(GatewayInstance).describe(
    "Collection of instances belong to Spring Cloud Gateway operator.",
  ).nullish(),
});

const GatewayResponseCacheProperties = z.looseObject({
  "responseCacheType": z.string().describe("The type of the response cache.")
    .nullish(),
});

const GatewayProperties = z.looseObject({
  "provisioningState": z.string().describe("State of the Spring Cloud Gateway.")
    .nullish(),
  "public": z.boolean().describe(
    "Indicates whether the Spring Cloud Gateway exposes endpoint.",
  ).nullish(),
  "url": z.string().describe(
    "URL of the Spring Cloud Gateway, exposed when 'public' is true.",
  ).nullish(),
  "httpsOnly": z.boolean().describe("Indicate if only https is allowed.")
    .nullish(),
  "ssoProperties": SsoProperties.describe(
    "Single sign-on related configuration",
  ).nullish(),
  "apiMetadataProperties": GatewayApiMetadataProperties.describe(
    "API metadata property for Spring Cloud Gateway",
  ).nullish(),
  "corsProperties": GatewayCorsProperties.describe(
    "Cross-Origin Resource Sharing property",
  ).nullish(),
  "clientAuth": z.looseObject({
    "certificates": z.array(z.string()).describe(
      "Collection of certificate resource Ids in Azure Spring Apps.",
    ).nullish(),
    "certificateVerification": z.string().describe(
      "Whether to enable certificate verification or not",
    ).nullish(),
  }).describe("Client-Certification Authentication.").nullish(),
  "apmTypes": z.array(z.string()).describe(
    "Collection of APM type used in Spring Cloud Gateway",
  ).nullish(),
  "apms": z.array(ApmReference).describe(
    "Collection of ApmReferences in service level",
  ).nullish(),
  "environmentVariables": z.looseObject({
    "properties": z.record(z.string(), z.string().nullable()).describe(
      "Non-sensitive properties",
    ).nullish(),
    "secrets": z.record(z.string(), z.string().nullable()).meta({
      sensitive: true,
    }).describe("Sensitive properties").nullish(),
  }).describe("Environment variables of Spring Cloud Gateway").nullish(),
  "resourceRequests": GatewayResourceRequests.describe(
    "The requested resource quantity for required CPU and Memory.",
  ).nullish(),
  "addonConfigs": z.record(z.string(), z.unknown().nullable()).describe(
    "Collection of addons for Spring Cloud Gateway",
  ).nullish(),
  "instances": z.array(GatewayInstance).describe(
    "Collection of instances belong to Spring Cloud Gateway.",
  ).nullish(),
  "operatorProperties": GatewayOperatorProperties.describe(
    "Properties of the Spring Cloud Gateway Operator.",
  ).nullish(),
  "responseCacheProperties": GatewayResponseCacheProperties.describe(
    "The properties to configure different types of response cache for Spring Cloud Gateway.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("Name of the Sku").nullish(),
  "tier": z.string().describe("Tier of the Sku").nullish(),
  "capacity": z.number().int().describe(
    "Current capacity of the target resource",
  ).nullish(),
});

const GatewayResource = z.looseObject({
  "id": z.string().describe("Fully qualified resource Id for the resource.")
    .nullish(),
  "name": z.string().describe("The name of the resource.").nullish(),
  "type": z.string().describe("The type of the resource.").nullish(),
  "systemData": SystemData.describe(
    "Metadata pertaining to creation and last modification of the resource.",
  ).nullish(),
  "properties": GatewayProperties.describe(
    "Spring Cloud Gateway properties payload",
  ).nullish(),
  "sku": Sku.describe("Sku of the Spring Cloud Gateway resource").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": GatewayPropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "sku": SkuUpdate.nullish(),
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
    "Name of the spring-gateway (path parameter gatewayName).",
  ).optional(),
  "properties": GatewayPropertiesInput.describe(
    "Spring Cloud Gateway properties payload",
  ).nullish(),
  "sku": SkuInput.describe("Sku of the Spring Cloud Gateway resource")
    .nullish(),
});

/** Swamp extension model for Microsoft.AppPlatform/Spring/gateways. Registered at `@swamp/azure/appplatform/spring-gateway`. */
export const model = {
  type: "@swamp/azure/appplatform/spring-gateway",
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
        "Microsoft.AppPlatform/Spring/gateways as last read from Azure",
      schema: GatewayResource,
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
      description: "A spring-gateway found by list, named from its ARM ID",
      schema: GatewayResource,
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
        "Create the spring-gateway, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the Spring Cloud Gateway and its properties.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the spring-gateway is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "Operation to update an exiting Spring Cloud Gateway capacity.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Disable the default Spring Cloud Gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List spring-gateway resources; each is stored as an item named from its ARM ID. Operations: list.",
      arguments: z.object({
        listOperation: z.enum(["list"]).default("list")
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
    "listEnvSecrets": {
      description:
        "List sensitive environment variables of Spring Cloud Gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listEnvSecrets"],
          "listEnvSecrets",
          args,
          false,
          "secretResult",
        ),
    },
    "restart": {
      description: "Restart the Spring Cloud Gateway.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["restart"], "restart", args, true),
    },
    "validateDomain": {
      description: "Check the domains are valid as well as not in use.",
      arguments: z.object({
        "nameArg": z.string().describe("Name to be validated").nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["validateDomain"],
          "validateDomain",
          args,
          true,
        ),
    },
  },
};
