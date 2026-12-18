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

// Auto-generated extension model for @swamp/azure/apimanagement/service-backend
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ApiManagement/service/backends.
 *
 * Backend details.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/backends/{backendId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/backends/{backendId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/backends/{backendId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/backends/{backendId}",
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/backends",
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
  "reconnect": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/backends/{backendId}/reconnect",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "propertiesArg",
        "wire": "properties",
      },
    ],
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ApiManagement",
    "resourceType": "service/backends",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ApiManagement/service/{serviceName}/backends/{backendId}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "serviceName": "serviceName",
      "backendId": "name",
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
        "name",
        "2025-09-01-preview",
        null,
      ],
      [
        "properties",
        "2016-10-10",
        null,
      ],
      [
        "properties.title",
        "2017-03-01",
        null,
      ],
      [
        "properties.description",
        "2017-03-01",
        null,
      ],
      [
        "properties.resourceId",
        "2017-03-01",
        null,
      ],
      [
        "properties.properties",
        "2017-03-01",
        null,
      ],
      [
        "properties.properties.serviceFabricCluster",
        "2017-03-01",
        null,
      ],
      [
        "properties.properties.serviceFabricCluster.clientCertificateId",
        "2020-12-01",
        null,
      ],
      [
        "properties.properties.serviceFabricCluster.clientCertificatethumbprint",
        "2017-03-01",
        null,
      ],
      [
        "properties.properties.serviceFabricCluster.maxPartitionResolutionRetries",
        "2017-03-01",
        null,
      ],
      [
        "properties.properties.serviceFabricCluster.managementEndpoints",
        "2017-03-01",
        null,
      ],
      [
        "properties.properties.serviceFabricCluster.serverCertificateThumbprints",
        "2017-03-01",
        null,
      ],
      [
        "properties.properties.serviceFabricCluster.serverX509Names",
        "2017-03-01",
        null,
      ],
      [
        "properties.properties.serviceFabricCluster.serverX509Names[].name",
        "2017-03-01",
        null,
      ],
      [
        "properties.properties.serviceFabricCluster.serverX509Names[].issuerCertificateThumbprint",
        "2017-03-01",
        null,
      ],
      [
        "properties.credentials",
        "2017-03-01",
        null,
      ],
      [
        "properties.credentials.certificateIds",
        "2020-12-01",
        null,
      ],
      [
        "properties.credentials.certificate",
        "2017-03-01",
        null,
      ],
      [
        "properties.credentials.query",
        "2017-03-01",
        null,
      ],
      [
        "properties.credentials.header",
        "2017-03-01",
        null,
      ],
      [
        "properties.credentials.authorization",
        "2017-03-01",
        null,
      ],
      [
        "properties.credentials.authorization.scheme",
        "2017-03-01",
        null,
      ],
      [
        "properties.credentials.authorization.parameter",
        "2017-03-01",
        null,
      ],
      [
        "properties.proxy",
        "2017-03-01",
        null,
      ],
      [
        "properties.proxy.url",
        "2017-03-01",
        null,
      ],
      [
        "properties.proxy.username",
        "2017-03-01",
        null,
      ],
      [
        "properties.proxy.password",
        "2017-03-01",
        null,
      ],
      [
        "properties.tls",
        "2017-03-01",
        null,
      ],
      [
        "properties.tls.validateCertificateChain",
        "2017-03-01",
        null,
      ],
      [
        "properties.tls.validateCertificateName",
        "2017-03-01",
        null,
      ],
      [
        "properties.tls.serverCertificateThumbprints",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.tls.serverX509Names",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.tls.serverX509Names[].name",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.tls.serverX509Names[].issuerCertificateThumbprint",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.circuitBreaker",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].name",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].failureCondition",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].failureCondition.count",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].failureCondition.percentage",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].failureCondition.interval",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].failureCondition.statusCodeRanges",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].failureCondition.statusCodeRanges[].min",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].failureCondition.statusCodeRanges[].max",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].failureCondition.errorReasons",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].tripDuration",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].acceptRetryAfter",
        "2024-05-01",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].failureResponse",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.circuitBreaker.rules[].failureResponse.statusCode",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.azureRegion",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.pool",
        "2024-05-01",
        null,
      ],
      [
        "properties.pool.services",
        "2024-05-01",
        null,
      ],
      [
        "properties.pool.services[].id",
        "2024-05-01",
        null,
      ],
      [
        "properties.pool.services[].weight",
        "2024-05-01",
        null,
      ],
      [
        "properties.pool.services[].priority",
        "2024-05-01",
        null,
      ],
      [
        "properties.pool.services[].preferredCarbonEmission",
        "2025-03-01-preview",
        null,
      ],
      [
        "properties.pool.failureResponse",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.pool.failureResponse.statusCode",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.pool.sessionAffinity",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.pool.sessionAffinity.sessionId",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.pool.sessionAffinity.sessionId.source",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.pool.sessionAffinity.sessionId.name",
        "2024-10-01-preview",
        null,
      ],
      [
        "properties.type",
        "2024-05-01",
        null,
      ],
      [
        "properties.url",
        "2017-03-01",
        null,
      ],
      [
        "properties.protocol",
        "2017-03-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const X509CertificateNameInput = z.object({
  "name": z.string().describe("Common Name of the Certificate.").nullish(),
  "issuerCertificateThumbprint": z.string().describe(
    "Thumbprint for the Issuer of the Certificate.",
  ).nullish(),
});

const BackendServiceFabricClusterPropertiesInput = z.object({
  "clientCertificateId": z.string().describe(
    "The client certificate id for the management endpoint.",
  ).nullish(),
  "clientCertificatethumbprint": z.string().describe(
    "The client certificate thumbprint for the management endpoint. Will be ignored if certificatesIds are provided",
  ).nullish(),
  "maxPartitionResolutionRetries": z.number().int().describe(
    "Maximum number of retries while attempting resolve the partition.",
  ).nullish(),
  "managementEndpoints": z.array(z.string()).describe(
    "The cluster management endpoint.",
  ),
  "serverCertificateThumbprints": z.array(z.string()).describe(
    "Thumbprints of certificates cluster management service uses for tls communication",
  ).nullish(),
  "serverX509Names": z.array(X509CertificateNameInput).describe(
    "Server X509 Certificate Names Collection",
  ).nullish(),
});

const BackendPropertiesInput = z.object({
  "serviceFabricCluster": BackendServiceFabricClusterPropertiesInput.describe(
    "Backend Service Fabric Cluster Properties",
  ).nullish(),
});

const BackendAuthorizationHeaderCredentialsInput = z.object({
  "scheme": z.string().describe("Authentication Scheme name."),
  "parameter": z.string().describe("Authentication Parameter value."),
});

const BackendCredentialsContractInput = z.object({
  "certificateIds": z.array(z.string()).describe(
    "List of Client Certificate Ids.",
  ).nullish(),
  "certificate": z.array(z.string()).describe(
    "List of Client Certificate Thumbprints. Will be ignored if certificatesIds are provided.",
  ).nullish(),
  "query": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "Query Parameter description.",
  ).nullish(),
  "header": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "Header Parameter description.",
  ).nullish(),
  "authorization": BackendAuthorizationHeaderCredentialsInput.describe(
    "Authorization header authentication",
  ).nullish(),
});

const BackendProxyContractInput = z.object({
  "url": z.string().describe(
    "WebProxy Server AbsoluteUri property which includes the entire URI stored in the Uri instance, including all fragments and query strings.",
  ),
  "username": z.string().describe("Username to connect to the WebProxy server")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password to connect to the WebProxy Server",
  ).nullish(),
});

const BackendTlsPropertiesInput = z.object({
  "validateCertificateChain": z.boolean().describe(
    "Flag indicating whether SSL certificate chain validation should be done when using self-signed certificates for this backend host.",
  ).nullish(),
  "validateCertificateName": z.boolean().describe(
    "Flag indicating whether SSL certificate name validation should be done when using self-signed certificates for this backend host.",
  ).nullish(),
  "serverCertificateThumbprints": z.array(z.string()).describe(
    "Thumbprints of certificates used by the backend host for TLS communication.",
  ).nullish(),
  "serverX509Names": z.array(X509CertificateNameInput).describe(
    "Server X509 Certificate Names of the Backend Host.",
  ).nullish(),
});

const FailureStatusCodeRangeInput = z.object({
  "min": z.number().int().describe("The minimum http status code.").nullish(),
  "max": z.number().int().describe("The maximum http status code.").nullish(),
});

const CircuitBreakerFailureConditionInput = z.object({
  "count": z.number().int().describe("The threshold for opening the circuit.")
    .nullish(),
  "percentage": z.number().int().describe(
    "The threshold for opening the circuit.",
  ).nullish(),
  "interval": z.string().describe(
    "The interval during which the failures are counted.",
  ).nullish(),
  "statusCodeRanges": z.array(FailureStatusCodeRangeInput).describe(
    "The status code ranges which are considered as failure.",
  ).nullish(),
  "errorReasons": z.array(z.string()).describe(
    "The error reasons which are considered as failure.",
  ).nullish(),
});

const BackendFailureResponseInput = z.object({
  "statusCode": z.number().int().describe("The status code of the response.")
    .nullish(),
});

const CircuitBreakerRuleInput = z.object({
  "name": z.string().describe("The rule name.").nullish(),
  "failureCondition": CircuitBreakerFailureConditionInput.describe(
    "The conditions for tripping the circuit breaker.",
  ).nullish(),
  "tripDuration": z.string().describe(
    "The duration for which the circuit will be tripped.",
  ).nullish(),
  "acceptRetryAfter": z.boolean().describe(
    "flag to accept Retry-After header from the backend.",
  ).nullish(),
  "failureResponse": BackendFailureResponseInput.describe(
    "The response of the backend when the circuit breaker gets open.",
  ).nullish(),
});

const BackendCircuitBreakerInput = z.object({
  "rules": z.array(CircuitBreakerRuleInput).describe(
    "The rules for tripping the backend.",
  ).nullish(),
});

const BackendPoolItemInput = z.object({
  "id": z.string().describe(
    "The unique ARM id of the backend entity. The ARM id should refer to an already existing backend entity.",
  ),
  "weight": z.number().int().describe(
    "The weight of the backend entity in the backend pool. Must be between 0 and 100. It can be also null if the value not specified.",
  ).nullish(),
  "priority": z.number().int().describe(
    "The priority of the backend entity in the backend pool. Must be between 0 and 100. It can be also null if the value not specified.",
  ).nullish(),
  "preferredCarbonEmission": z.string().describe(
    "Scope 2 carbon emission preference for the backend. When specified, the load balancer will optimize traffic flow by routing to regions that have carbon emission less than or equal to the specified category. However, when all other backends are not available it will route traffic to these regions anyway. This requires the backend to be attributed with 'azureRegion' information. Known values: VeryLow, Low, Medium, High, VeryHigh.",
  ).nullish(),
});

const BackendSessionIdInput = z.object({
  "source": z.string().describe(
    "Source from where the session id is extracted. Known values: cookie.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the variable that refers to the session id.",
  ).nullish(),
});

const BackendSessionAffinityInput = z.object({
  "sessionId": BackendSessionIdInput.describe(
    "The id that identifies the requests belonging to the same session.",
  ).nullish(),
});

const BackendBaseParametersPoolInput = z.object({
  "services": z.array(BackendPoolItemInput).describe(
    "The list of backend entities belonging to a pool.",
  ).nullish(),
  "failureResponse": BackendFailureResponseInput.describe(
    "The response to be returned when all the backends in the pool are inactive.",
  ).nullish(),
  "sessionAffinity": BackendSessionAffinityInput.describe(
    "The session stickiness properties of the backend pool.",
  ).nullish(),
});

const BackendContractPropertiesInput = z.object({
  "title": z.string().describe("Backend Title.").nullish(),
  "description": z.string().describe("Backend Description.").nullish(),
  "resourceId": z.string().describe(
    "Management Uri of the Resource in External System. This URL can be the Arm Resource Id of Logic Apps, Function Apps or API Apps.",
  ).nullish(),
  "properties": BackendPropertiesInput.describe("Backend Properties contract")
    .nullish(),
  "credentials": BackendCredentialsContractInput.describe(
    "Backend Credentials Contract Properties",
  ).nullish(),
  "proxy": BackendProxyContractInput.describe(
    "Backend gateway Contract Properties",
  ).nullish(),
  "tls": BackendTlsPropertiesInput.describe("Backend TLS Properties").nullish(),
  "circuitBreaker": BackendCircuitBreakerInput.describe(
    "Backend Circuit Breaker Configuration",
  ).nullish(),
  "azureRegion": z.string().describe(
    "Azure region in which the backend is deployed. Can be optionally specified to use features such as carbon-optimized load balancer.",
  ).nullish(),
  "pool": BackendBaseParametersPoolInput.describe("Backend Pool Properties")
    .nullish(),
  "type": z.string().describe(
    "Type of the backend. A backend can be either Single or Pool. Known values: Single, Pool.",
  ).nullish(),
  "url": z.string().describe(
    "Runtime Url of the Backend. Required when backend type is 'Single'.",
  ).nullish(),
  "protocol": z.string().describe(
    "Backend communication protocol. Required when backend type is 'Single'. Known values: http, soap.",
  ).nullish(),
});

const X509CertificateNameCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "issuerCertificateThumbprint": z.string().nullish(),
});

const BackendServiceFabricClusterPropertiesCreate: z.ZodType = z.object({
  "clientCertificateId": z.string().nullish(),
  "clientCertificatethumbprint": z.string().nullish(),
  "maxPartitionResolutionRetries": z.number().int().nullish(),
  "managementEndpoints": z.array(z.string()).nullish(),
  "serverCertificateThumbprints": z.array(z.string()).nullish(),
  "serverX509Names": z.array(X509CertificateNameCreate).nullish(),
});

const BackendPropertiesCreate: z.ZodType = z.object({
  "serviceFabricCluster": BackendServiceFabricClusterPropertiesCreate.nullish(),
});

const BackendAuthorizationHeaderCredentialsCreate: z.ZodType = z.object({
  "scheme": z.string().nullish(),
  "parameter": z.string().nullish(),
});

const BackendCredentialsContractCreate: z.ZodType = z.object({
  "certificateIds": z.array(z.string()).nullish(),
  "certificate": z.array(z.string()).nullish(),
  "query": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
  "header": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
  "authorization": BackendAuthorizationHeaderCredentialsCreate.nullish(),
});

const BackendProxyContractCreate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const BackendTlsPropertiesCreate: z.ZodType = z.object({
  "validateCertificateChain": z.boolean().nullish(),
  "validateCertificateName": z.boolean().nullish(),
  "serverCertificateThumbprints": z.array(z.string()).nullish(),
  "serverX509Names": z.array(X509CertificateNameCreate).nullish(),
});

const FailureStatusCodeRangeCreate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const CircuitBreakerFailureConditionCreate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "percentage": z.number().int().nullish(),
  "interval": z.string().nullish(),
  "statusCodeRanges": z.array(FailureStatusCodeRangeCreate).nullish(),
  "errorReasons": z.array(z.string()).nullish(),
});

const BackendFailureResponseCreate: z.ZodType = z.object({
  "statusCode": z.number().int().nullish(),
});

const CircuitBreakerRuleCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "failureCondition": CircuitBreakerFailureConditionCreate.nullish(),
  "tripDuration": z.string().nullish(),
  "acceptRetryAfter": z.boolean().nullish(),
  "failureResponse": BackendFailureResponseCreate.nullish(),
});

const BackendCircuitBreakerCreate: z.ZodType = z.object({
  "rules": z.array(CircuitBreakerRuleCreate).nullish(),
});

const BackendPoolItemCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "weight": z.number().int().nullish(),
  "priority": z.number().int().nullish(),
  "preferredCarbonEmission": z.string().nullish(),
});

const BackendSessionIdCreate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "name": z.string().nullish(),
});

const BackendSessionAffinityCreate: z.ZodType = z.object({
  "sessionId": BackendSessionIdCreate.nullish(),
});

const BackendBaseParametersPoolCreate: z.ZodType = z.object({
  "services": z.array(BackendPoolItemCreate).nullish(),
  "failureResponse": BackendFailureResponseCreate.nullish(),
  "sessionAffinity": BackendSessionAffinityCreate.nullish(),
});

const BackendContractPropertiesCreate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "properties": BackendPropertiesCreate.nullish(),
  "credentials": BackendCredentialsContractCreate.nullish(),
  "proxy": BackendProxyContractCreate.nullish(),
  "tls": BackendTlsPropertiesCreate.nullish(),
  "circuitBreaker": BackendCircuitBreakerCreate.nullish(),
  "azureRegion": z.string().nullish(),
  "pool": BackendBaseParametersPoolCreate.nullish(),
  "type": z.string().nullish(),
  "url": z.string().nullish(),
  "protocol": z.string().nullish(),
});

const X509CertificateNameUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "issuerCertificateThumbprint": z.string().nullish(),
});

const BackendServiceFabricClusterPropertiesUpdate: z.ZodType = z.object({
  "clientCertificateId": z.string().nullish(),
  "clientCertificatethumbprint": z.string().nullish(),
  "maxPartitionResolutionRetries": z.number().int().nullish(),
  "managementEndpoints": z.array(z.string()).nullish(),
  "serverCertificateThumbprints": z.array(z.string()).nullish(),
  "serverX509Names": z.array(X509CertificateNameUpdate).nullish(),
});

const BackendPropertiesUpdate: z.ZodType = z.object({
  "serviceFabricCluster": BackendServiceFabricClusterPropertiesUpdate.nullish(),
});

const BackendAuthorizationHeaderCredentialsUpdate: z.ZodType = z.object({
  "scheme": z.string().nullish(),
  "parameter": z.string().nullish(),
});

const BackendCredentialsContractUpdate: z.ZodType = z.object({
  "certificateIds": z.array(z.string()).nullish(),
  "certificate": z.array(z.string()).nullish(),
  "query": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
  "header": z.record(z.string(), z.array(z.string()).nullable()).nullish(),
  "authorization": BackendAuthorizationHeaderCredentialsUpdate.nullish(),
});

const BackendProxyContractUpdate: z.ZodType = z.object({
  "url": z.string().nullish(),
  "username": z.string().nullish(),
  "password": z.string().nullish(),
});

const BackendTlsPropertiesUpdate: z.ZodType = z.object({
  "validateCertificateChain": z.boolean().nullish(),
  "validateCertificateName": z.boolean().nullish(),
  "serverCertificateThumbprints": z.array(z.string()).nullish(),
  "serverX509Names": z.array(X509CertificateNameUpdate).nullish(),
});

const FailureStatusCodeRangeUpdate: z.ZodType = z.object({
  "min": z.number().int().nullish(),
  "max": z.number().int().nullish(),
});

const CircuitBreakerFailureConditionUpdate: z.ZodType = z.object({
  "count": z.number().int().nullish(),
  "percentage": z.number().int().nullish(),
  "interval": z.string().nullish(),
  "statusCodeRanges": z.array(FailureStatusCodeRangeUpdate).nullish(),
  "errorReasons": z.array(z.string()).nullish(),
});

const BackendFailureResponseUpdate: z.ZodType = z.object({
  "statusCode": z.number().int().nullish(),
});

const CircuitBreakerRuleUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "failureCondition": CircuitBreakerFailureConditionUpdate.nullish(),
  "tripDuration": z.string().nullish(),
  "acceptRetryAfter": z.boolean().nullish(),
  "failureResponse": BackendFailureResponseUpdate.nullish(),
});

const BackendCircuitBreakerUpdate: z.ZodType = z.object({
  "rules": z.array(CircuitBreakerRuleUpdate).nullish(),
});

const BackendPoolItemUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "weight": z.number().int().nullish(),
  "priority": z.number().int().nullish(),
  "preferredCarbonEmission": z.string().nullish(),
});

const BackendSessionIdUpdate: z.ZodType = z.object({
  "source": z.string().nullish(),
  "name": z.string().nullish(),
});

const BackendSessionAffinityUpdate: z.ZodType = z.object({
  "sessionId": BackendSessionIdUpdate.nullish(),
});

const BackendBaseParametersPoolUpdate: z.ZodType = z.object({
  "services": z.array(BackendPoolItemUpdate).nullish(),
  "failureResponse": BackendFailureResponseUpdate.nullish(),
  "sessionAffinity": BackendSessionAffinityUpdate.nullish(),
});

const BackendUpdateParameterPropertiesUpdate: z.ZodType = z.object({
  "title": z.string().nullish(),
  "description": z.string().nullish(),
  "resourceId": z.string().nullish(),
  "properties": BackendPropertiesUpdate.nullish(),
  "credentials": BackendCredentialsContractUpdate.nullish(),
  "proxy": BackendProxyContractUpdate.nullish(),
  "tls": BackendTlsPropertiesUpdate.nullish(),
  "circuitBreaker": BackendCircuitBreakerUpdate.nullish(),
  "azureRegion": z.string().nullish(),
  "pool": BackendBaseParametersPoolUpdate.nullish(),
  "type": z.string().nullish(),
  "url": z.string().nullish(),
  "protocol": z.string().nullish(),
});

const BackendReconnectPropertiesInput = z.object({
  "after": z.string().describe(
    "Duration in ISO8601 format after which reconnect will be initiated. Minimum duration of the Reconnect is PT2M.",
  ).nullish(),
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

const X509CertificateName = z.looseObject({
  "name": z.string().describe("Common Name of the Certificate.").nullish(),
  "issuerCertificateThumbprint": z.string().describe(
    "Thumbprint for the Issuer of the Certificate.",
  ).nullish(),
});

const BackendServiceFabricClusterProperties = z.looseObject({
  "clientCertificateId": z.string().describe(
    "The client certificate id for the management endpoint.",
  ).nullish(),
  "clientCertificatethumbprint": z.string().describe(
    "The client certificate thumbprint for the management endpoint. Will be ignored if certificatesIds are provided",
  ).nullish(),
  "maxPartitionResolutionRetries": z.number().int().describe(
    "Maximum number of retries while attempting resolve the partition.",
  ).nullish(),
  "managementEndpoints": z.array(z.string()).describe(
    "The cluster management endpoint.",
  ).nullish(),
  "serverCertificateThumbprints": z.array(z.string()).describe(
    "Thumbprints of certificates cluster management service uses for tls communication",
  ).nullish(),
  "serverX509Names": z.array(X509CertificateName).describe(
    "Server X509 Certificate Names Collection",
  ).nullish(),
});

const BackendProperties = z.looseObject({
  "serviceFabricCluster": BackendServiceFabricClusterProperties.describe(
    "Backend Service Fabric Cluster Properties",
  ).nullish(),
});

const BackendAuthorizationHeaderCredentials = z.looseObject({
  "scheme": z.string().describe("Authentication Scheme name.").nullish(),
  "parameter": z.string().describe("Authentication Parameter value.").nullish(),
});

const BackendCredentialsContract = z.looseObject({
  "certificateIds": z.array(z.string()).describe(
    "List of Client Certificate Ids.",
  ).nullish(),
  "certificate": z.array(z.string()).describe(
    "List of Client Certificate Thumbprints. Will be ignored if certificatesIds are provided.",
  ).nullish(),
  "query": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "Query Parameter description.",
  ).nullish(),
  "header": z.record(z.string(), z.array(z.string()).nullable()).describe(
    "Header Parameter description.",
  ).nullish(),
  "authorization": BackendAuthorizationHeaderCredentials.describe(
    "Authorization header authentication",
  ).nullish(),
});

const BackendProxyContract = z.looseObject({
  "url": z.string().describe(
    "WebProxy Server AbsoluteUri property which includes the entire URI stored in the Uri instance, including all fragments and query strings.",
  ).nullish(),
  "username": z.string().describe("Username to connect to the WebProxy server")
    .nullish(),
  "password": z.string().meta({ sensitive: true }).describe(
    "Password to connect to the WebProxy Server",
  ).nullish(),
});

const BackendTlsProperties = z.looseObject({
  "validateCertificateChain": z.boolean().describe(
    "Flag indicating whether SSL certificate chain validation should be done when using self-signed certificates for this backend host.",
  ).nullish(),
  "validateCertificateName": z.boolean().describe(
    "Flag indicating whether SSL certificate name validation should be done when using self-signed certificates for this backend host.",
  ).nullish(),
  "serverCertificateThumbprints": z.array(z.string()).describe(
    "Thumbprints of certificates used by the backend host for TLS communication.",
  ).nullish(),
  "serverX509Names": z.array(X509CertificateName).describe(
    "Server X509 Certificate Names of the Backend Host.",
  ).nullish(),
});

const FailureStatusCodeRange = z.looseObject({
  "min": z.number().int().describe("The minimum http status code.").nullish(),
  "max": z.number().int().describe("The maximum http status code.").nullish(),
});

const CircuitBreakerFailureCondition = z.looseObject({
  "count": z.number().int().describe("The threshold for opening the circuit.")
    .nullish(),
  "percentage": z.number().int().describe(
    "The threshold for opening the circuit.",
  ).nullish(),
  "interval": z.string().describe(
    "The interval during which the failures are counted.",
  ).nullish(),
  "statusCodeRanges": z.array(FailureStatusCodeRange).describe(
    "The status code ranges which are considered as failure.",
  ).nullish(),
  "errorReasons": z.array(z.string()).describe(
    "The error reasons which are considered as failure.",
  ).nullish(),
});

const BackendFailureResponse = z.looseObject({
  "statusCode": z.number().int().describe("The status code of the response.")
    .nullish(),
});

const CircuitBreakerRule = z.looseObject({
  "name": z.string().describe("The rule name.").nullish(),
  "failureCondition": CircuitBreakerFailureCondition.describe(
    "The conditions for tripping the circuit breaker.",
  ).nullish(),
  "tripDuration": z.string().describe(
    "The duration for which the circuit will be tripped.",
  ).nullish(),
  "acceptRetryAfter": z.boolean().describe(
    "flag to accept Retry-After header from the backend.",
  ).nullish(),
  "failureResponse": BackendFailureResponse.describe(
    "The response of the backend when the circuit breaker gets open.",
  ).nullish(),
});

const BackendCircuitBreaker = z.looseObject({
  "rules": z.array(CircuitBreakerRule).describe(
    "The rules for tripping the backend.",
  ).nullish(),
});

const BackendPoolItem = z.looseObject({
  "id": z.string().describe(
    "The unique ARM id of the backend entity. The ARM id should refer to an already existing backend entity.",
  ).nullish(),
  "weight": z.number().int().describe(
    "The weight of the backend entity in the backend pool. Must be between 0 and 100. It can be also null if the value not specified.",
  ).nullish(),
  "priority": z.number().int().describe(
    "The priority of the backend entity in the backend pool. Must be between 0 and 100. It can be also null if the value not specified.",
  ).nullish(),
  "preferredCarbonEmission": z.string().describe(
    "Scope 2 carbon emission preference for the backend. When specified, the load balancer will optimize traffic flow by routing to regions that have carbon emission less than or equal to the specified category. However, when all other backends are not available it will route traffic to these regions anyway. This requires the backend to be attributed with 'azureRegion' information.",
  ).nullish(),
});

const BackendSessionId = z.looseObject({
  "source": z.string().describe(
    "Source from where the session id is extracted.",
  ).nullish(),
  "name": z.string().describe(
    "Name of the variable that refers to the session id.",
  ).nullish(),
});

const BackendSessionAffinity = z.looseObject({
  "sessionId": BackendSessionId.describe(
    "The id that identifies the requests belonging to the same session.",
  ).nullish(),
});

const BackendBaseParametersPool = z.looseObject({
  "services": z.array(BackendPoolItem).describe(
    "The list of backend entities belonging to a pool.",
  ).nullish(),
  "failureResponse": BackendFailureResponse.describe(
    "The response to be returned when all the backends in the pool are inactive.",
  ).nullish(),
  "sessionAffinity": BackendSessionAffinity.describe(
    "The session stickiness properties of the backend pool.",
  ).nullish(),
});

const BackendContractProperties = z.looseObject({
  "title": z.string().describe("Backend Title.").nullish(),
  "description": z.string().describe("Backend Description.").nullish(),
  "resourceId": z.string().describe(
    "Management Uri of the Resource in External System. This URL can be the Arm Resource Id of Logic Apps, Function Apps or API Apps.",
  ).nullish(),
  "properties": BackendProperties.describe("Backend Properties contract")
    .nullish(),
  "credentials": BackendCredentialsContract.describe(
    "Backend Credentials Contract Properties",
  ).nullish(),
  "proxy": BackendProxyContract.describe("Backend gateway Contract Properties")
    .nullish(),
  "tls": BackendTlsProperties.describe("Backend TLS Properties").nullish(),
  "circuitBreaker": BackendCircuitBreaker.describe(
    "Backend Circuit Breaker Configuration",
  ).nullish(),
  "azureRegion": z.string().describe(
    "Azure region in which the backend is deployed. Can be optionally specified to use features such as carbon-optimized load balancer.",
  ).nullish(),
  "pool": BackendBaseParametersPool.describe("Backend Pool Properties")
    .nullish(),
  "type": z.string().describe(
    "Type of the backend. A backend can be either Single or Pool.",
  ).nullish(),
  "url": z.string().describe(
    "Runtime Url of the Backend. Required when backend type is 'Single'.",
  ).nullish(),
  "protocol": z.string().describe(
    "Backend communication protocol. Required when backend type is 'Single'.",
  ).nullish(),
});

const BackendContract = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe(
    "Identifier of the Backend entity. Must be unique in the current API Management service instance.",
  ).nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": BackendContractProperties.describe(
    "Backend entity contract properties.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": BackendContractPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": BackendUpdateParameterPropertiesUpdate.nullish(),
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
    "Name of the service-backend (path parameter backendId).",
  ).optional(),
  "properties": z.object({
    "title": z.string().describe("Backend Title.").nullish(),
    "description": z.string().describe("Backend Description.").nullish(),
    "resourceId": z.string().describe(
      "Management Uri of the Resource in External System. This URL can be the Arm Resource Id of Logic Apps, Function Apps or API Apps.",
    ).nullish(),
    "properties": BackendPropertiesInput.describe("Backend Properties contract")
      .nullish(),
    "credentials": BackendCredentialsContractInput.describe(
      "Backend Credentials Contract Properties",
    ).nullish(),
    "proxy": BackendProxyContractInput.describe(
      "Backend gateway Contract Properties",
    ).nullish(),
    "tls": BackendTlsPropertiesInput.describe("Backend TLS Properties")
      .nullish(),
    "circuitBreaker": BackendCircuitBreakerInput.describe(
      "Backend Circuit Breaker Configuration",
    ).nullish(),
    "azureRegion": z.string().describe(
      "Azure region in which the backend is deployed. Can be optionally specified to use features such as carbon-optimized load balancer.",
    ).nullish(),
    "pool": BackendBaseParametersPoolInput.describe("Backend Pool Properties")
      .nullish(),
    "type": z.string().describe(
      "Type of the backend. A backend can be either Single or Pool. Known values: Single, Pool.",
    ).nullish(),
    "url": z.string().describe(
      "Runtime Url of the Backend. Required when backend type is 'Single'.",
    ).nullish(),
    "protocol": z.string().describe(
      "Backend communication protocol. Required when backend type is 'Single'. Known values: http, soap.",
    ).nullish(),
  }).describe("Backend entity contract properties.").nullish(),
});

/** Swamp extension model for Microsoft.ApiManagement/service/backends. Registered at `@swamp/azure/apimanagement/service-backend`. */
export const model = {
  type: "@swamp/azure/apimanagement/service-backend",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ApiManagement/service/backends as last read from Azure",
      schema: BackendContract,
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
      description: "A service-backend found by list, named from its ARM ID",
      schema: BackendContract,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service-backend, or converge it to the definition (PUT is idempotent).",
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
        "Gets the details of the backend specified by its identifier.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service-backend is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates an existing backend.",
      arguments: z.object({
        "If-Match": z.string().describe(
          "ETag of the Entity. ETag should match the current entity state from the header response of the GET request or it should be * for unconditional update.",
        ),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the specified backend.",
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
        "List service-backend resources; each is stored as an item named from its ARM ID. Operations: listByService.",
      arguments: z.object({
        listOperation: z.enum(["listByService"]).default("listByService")
          .describe("Which list operation to call"),
        "$filter": z.string().describe(
          "|     Field     |     Usage     |     Supported operators     |     Supported functions     |</br>|-------------|-------------|-------------|-------------|</br>| name | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| title | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>| url | filter | ge, le, eq, ne, gt, lt | substringof, contains, startswith, endswith |</br>",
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
    "reconnect": {
      description:
        "Notifies the API Management gateway to create a new connection to the backend after the specified timeout. If no timeout was specified, timeout of 2 minutes is used.",
      arguments: z.object({
        "propertiesArg": BackendReconnectPropertiesInput.describe(
          "Reconnect request properties.",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["reconnect"], "reconnect", args, true),
    },
  },
};
