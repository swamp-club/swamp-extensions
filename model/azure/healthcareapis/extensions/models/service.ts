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

// Auto-generated extension model for @swamp/azure/healthcareapis/service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HealthcareApis/services.
 *
 * The description of the service.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/services/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-11",
      "2020-03-30",
      "2020-03-15",
      "2019-09-16",
      "2018-08-20-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/services/{resourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-11",
      "2020-03-30",
      "2020-03-15",
      "2019-09-16",
      "2018-08-20-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/services/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-11",
      "2020-03-30",
      "2020-03-15",
      "2019-09-16",
      "2018-08-20-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/services/{resourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-11",
      "2020-03-30",
      "2020-03-15",
      "2019-09-16",
      "2018-08-20-preview",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/services",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-11",
      "2020-03-30",
      "2020-03-15",
      "2019-09-16",
      "2018-08-20-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.HealthcareApis/services",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-11",
      "2020-03-30",
      "2020-03-15",
      "2019-09-16",
      "2018-08-20-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HealthcareApis",
    "resourceType": "services",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/services/{resourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "resourceName": "name",
    },
    "knownApiVersions": [
      "2025-04-01-preview",
      "2025-03-01-preview",
      "2024-03-31",
      "2024-03-01",
      "2023-12-01",
      "2023-11-01",
      "2023-09-06",
      "2023-02-28",
      "2022-12-01",
      "2022-10-01-preview",
      "2022-06-01",
      "2022-05-15",
      "2022-01-31-preview",
      "2021-11-01",
      "2021-06-01-preview",
      "2021-01-11",
      "2020-03-30",
      "2020-03-15",
      "2019-09-16",
      "2018-08-20-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2025-04-01-preview",
        null,
      ],
      [
        "tags",
        "2019-09-16",
        null,
      ],
      [
        "location",
        "2019-09-16",
        null,
      ],
      [
        "properties",
        "2019-09-16",
        null,
      ],
      [
        "properties.accessPolicies",
        "2019-09-16",
        null,
      ],
      [
        "properties.accessPolicies[].objectId",
        "2019-09-16",
        null,
      ],
      [
        "properties.cosmosDbConfiguration",
        "2019-09-16",
        null,
      ],
      [
        "properties.cosmosDbConfiguration.offerThroughput",
        "2019-09-16",
        null,
      ],
      [
        "properties.cosmosDbConfiguration.keyVaultKeyUri",
        "2020-03-15",
        null,
      ],
      [
        "properties.cosmosDbConfiguration.crossTenantCmkApplicationId",
        "2023-02-28",
        null,
      ],
      [
        "properties.authenticationConfiguration",
        "2019-09-16",
        null,
      ],
      [
        "properties.authenticationConfiguration.authority",
        "2019-09-16",
        null,
      ],
      [
        "properties.authenticationConfiguration.audience",
        "2019-09-16",
        null,
      ],
      [
        "properties.authenticationConfiguration.smartProxyEnabled",
        "2019-09-16",
        null,
      ],
      [
        "properties.corsConfiguration",
        "2019-09-16",
        null,
      ],
      [
        "properties.corsConfiguration.origins",
        "2019-09-16",
        null,
      ],
      [
        "properties.corsConfiguration.headers",
        "2019-09-16",
        null,
      ],
      [
        "properties.corsConfiguration.methods",
        "2019-09-16",
        null,
      ],
      [
        "properties.corsConfiguration.maxAge",
        "2019-09-16",
        null,
      ],
      [
        "properties.corsConfiguration.allowCredentials",
        "2019-09-16",
        null,
      ],
      [
        "properties.exportConfiguration",
        "2019-09-16",
        null,
      ],
      [
        "properties.exportConfiguration.storageAccountName",
        "2019-09-16",
        null,
      ],
      [
        "properties.privateEndpointConnections",
        "2020-03-30",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties",
        "2020-03-30",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateEndpoint",
        "2020-03-30",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState",
        "2020-03-30",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.status",
        "2020-03-30",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.description",
        "2020-03-30",
        null,
      ],
      [
        "properties.privateEndpointConnections[].properties.privateLinkServiceConnectionState.actionsRequired",
        "2020-03-30",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2020-03-30",
        null,
      ],
      [
        "properties.acrConfiguration",
        "2021-01-11",
        null,
      ],
      [
        "properties.acrConfiguration.loginServers",
        "2021-01-11",
        null,
      ],
      [
        "properties.acrConfiguration.ociArtifacts",
        "2021-11-01",
        null,
      ],
      [
        "properties.acrConfiguration.ociArtifacts[].loginServer",
        "2021-11-01",
        null,
      ],
      [
        "properties.acrConfiguration.ociArtifacts[].imageName",
        "2021-11-01",
        null,
      ],
      [
        "properties.acrConfiguration.ociArtifacts[].digest",
        "2021-11-01",
        null,
      ],
      [
        "properties.importConfiguration",
        "2022-06-01",
        null,
      ],
      [
        "properties.importConfiguration.integrationDataStore",
        "2022-06-01",
        null,
      ],
      [
        "properties.importConfiguration.initialImportMode",
        "2022-06-01",
        null,
      ],
      [
        "properties.importConfiguration.enabled",
        "2022-06-01",
        null,
      ],
      [
        "kind",
        "2019-09-16",
        null,
      ],
      [
        "etag",
        "2019-09-16",
        null,
      ],
      [
        "identity",
        "2019-09-16",
        null,
      ],
      [
        "identity.type",
        "2019-09-16",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ServiceAccessPolicyEntryInput = z.object({
  "objectId": z.string().describe(
    "An Azure AD object ID (User or Apps) that is allowed access to the FHIR service.",
  ),
});

const ServiceCosmosDbConfigurationInfoInput = z.object({
  "offerThroughput": z.number().int().describe(
    "The provisioned throughput for the backing database.",
  ).nullish(),
  "keyVaultKeyUri": z.string().describe(
    "The URI of the customer-managed key for the backing database.",
  ).nullish(),
  "crossTenantCmkApplicationId": z.string().describe(
    "The multi-tenant application id used to enable CMK access for services in a data sovereign region.",
  ).nullish(),
});

const ServiceAuthenticationConfigurationInfoInput = z.object({
  "authority": z.string().describe("The authority url for the service")
    .nullish(),
  "audience": z.string().describe("The audience url for the service").nullish(),
  "smartProxyEnabled": z.boolean().describe(
    "If the SMART on FHIR proxy is enabled",
  ).nullish(),
});

const ServiceCorsConfigurationInfoInput = z.object({
  "origins": z.array(z.string()).describe("The origins to be allowed via CORS.")
    .nullish(),
  "headers": z.array(z.string()).describe("The headers to be allowed via CORS.")
    .nullish(),
  "methods": z.array(z.string()).describe("The methods to be allowed via CORS.")
    .nullish(),
  "maxAge": z.number().int().describe("The max age to be allowed via CORS.")
    .nullish(),
  "allowCredentials": z.boolean().describe(
    "If credentials are allowed via CORS.",
  ).nullish(),
});

const ServiceExportConfigurationInfoInput = z.object({
  "storageAccountName": z.string().describe(
    "The name of the default export storage account.",
  ).nullish(),
});

const PrivateEndpointInput = z.object({});

const PrivateLinkServiceConnectionStateInput = z.object({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service. Known values: Pending, Approved, Rejected.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionPropertiesInput = z.object({
  "privateEndpoint": PrivateEndpointInput.describe(
    "The private endpoint resource.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateInput
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ),
});

const PrivateEndpointConnectionInput = z.object({
  "properties": PrivateEndpointConnectionPropertiesInput.describe(
    "The private endpoint connection properties",
  ).nullish(),
});

const ServiceOciArtifactEntryInput = z.object({
  "loginServer": z.string().describe(
    "The Azure Container Registry login server.",
  ).nullish(),
  "imageName": z.string().describe("The artifact name.").nullish(),
  "digest": z.string().describe("The artifact digest.").nullish(),
});

const ServiceAcrConfigurationInfoInput = z.object({
  "loginServers": z.array(z.string()).describe(
    "The list of the ACR login servers.",
  ).nullish(),
  "ociArtifacts": z.array(ServiceOciArtifactEntryInput).describe(
    "The list of Open Container Initiative (OCI) artifacts.",
  ).nullish(),
});

const ServiceImportConfigurationInfoInput = z.object({
  "integrationDataStore": z.string().describe(
    "The name of the default integration storage account.",
  ).nullish(),
  "initialImportMode": z.boolean().describe(
    "If the FHIR service is in InitialImportMode.",
  ).nullish(),
  "enabled": z.boolean().describe("If the import operation is enabled.")
    .nullish(),
});

const ServicesPropertiesInput = z.object({
  "accessPolicies": z.array(ServiceAccessPolicyEntryInput).describe(
    "The access policies of the service instance.",
  ).nullish(),
  "cosmosDbConfiguration": ServiceCosmosDbConfigurationInfoInput.describe(
    "The settings for the Cosmos DB database backing the service.",
  ).nullish(),
  "authenticationConfiguration": ServiceAuthenticationConfigurationInfoInput
    .describe("The authentication configuration for the service instance.")
    .nullish(),
  "corsConfiguration": ServiceCorsConfigurationInfoInput.describe(
    "The settings for the CORS configuration of the service instance.",
  ).nullish(),
  "exportConfiguration": ServiceExportConfigurationInfoInput.describe(
    "The settings for the export operation of the service instance.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
    .describe(
      "The list of private endpoint connections that are set up for this resource.",
    ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Control permission for data plane traffic coming from public networks while private endpoint is enabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "acrConfiguration": ServiceAcrConfigurationInfoInput.describe(
    "The azure container registry settings used for convert data operation of the service instance.",
  ).nullish(),
  "importConfiguration": ServiceImportConfigurationInfoInput.describe(
    "The settings for the import operation of the service instance.",
  ).nullish(),
});

const ServicesResourceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of identity being specified, currently SystemAssigned and None are allowed. Known values: SystemAssigned, None.",
  ).nullish(),
});

const ServiceAccessPolicyEntryCreate: z.ZodType = z.object({
  "objectId": z.string().nullish(),
});

const ServiceCosmosDbConfigurationInfoCreate: z.ZodType = z.object({
  "offerThroughput": z.number().int().nullish(),
  "keyVaultKeyUri": z.string().nullish(),
  "crossTenantCmkApplicationId": z.string().nullish(),
});

const ServiceAuthenticationConfigurationInfoCreate: z.ZodType = z.object({
  "authority": z.string().nullish(),
  "audience": z.string().nullish(),
  "smartProxyEnabled": z.boolean().nullish(),
});

const ServiceCorsConfigurationInfoCreate: z.ZodType = z.object({
  "origins": z.array(z.string()).nullish(),
  "headers": z.array(z.string()).nullish(),
  "methods": z.array(z.string()).nullish(),
  "maxAge": z.number().int().nullish(),
  "allowCredentials": z.boolean().nullish(),
});

const ServiceExportConfigurationInfoCreate: z.ZodType = z.object({
  "storageAccountName": z.string().nullish(),
});

const PrivateEndpointCreate: z.ZodType = z.object({});

const PrivateLinkServiceConnectionStateCreate: z.ZodType = z.object({
  "status": z.string().nullish(),
  "description": z.string().nullish(),
  "actionsRequired": z.string().nullish(),
});

const PrivateEndpointConnectionPropertiesCreate: z.ZodType = z.object({
  "privateEndpoint": PrivateEndpointCreate.nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionStateCreate
    .nullish(),
});

const PrivateEndpointConnectionCreate: z.ZodType = z.object({
  "properties": PrivateEndpointConnectionPropertiesCreate.nullish(),
});

const ServiceOciArtifactEntryCreate: z.ZodType = z.object({
  "loginServer": z.string().nullish(),
  "imageName": z.string().nullish(),
  "digest": z.string().nullish(),
});

const ServiceAcrConfigurationInfoCreate: z.ZodType = z.object({
  "loginServers": z.array(z.string()).nullish(),
  "ociArtifacts": z.array(ServiceOciArtifactEntryCreate).nullish(),
});

const ServiceImportConfigurationInfoCreate: z.ZodType = z.object({
  "integrationDataStore": z.string().nullish(),
  "initialImportMode": z.boolean().nullish(),
  "enabled": z.boolean().nullish(),
});

const ServicesPropertiesCreate: z.ZodType = z.object({
  "accessPolicies": z.array(ServiceAccessPolicyEntryCreate).nullish(),
  "cosmosDbConfiguration": ServiceCosmosDbConfigurationInfoCreate.nullish(),
  "authenticationConfiguration": ServiceAuthenticationConfigurationInfoCreate
    .nullish(),
  "corsConfiguration": ServiceCorsConfigurationInfoCreate.nullish(),
  "exportConfiguration": ServiceExportConfigurationInfoCreate.nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnectionCreate)
    .nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "acrConfiguration": ServiceAcrConfigurationInfoCreate.nullish(),
  "importConfiguration": ServiceImportConfigurationInfoCreate.nullish(),
});

const ServicesResourceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
});

const ServicesPropertiesUpdateParametersUpdate: z.ZodType = z.object({
  "publicNetworkAccess": z.string().nullish(),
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

const ServiceAccessPolicyEntry = z.looseObject({
  "objectId": z.string().describe(
    "An Azure AD object ID (User or Apps) that is allowed access to the FHIR service.",
  ).nullish(),
});

const ServiceCosmosDbConfigurationInfo = z.looseObject({
  "offerThroughput": z.number().int().describe(
    "The provisioned throughput for the backing database.",
  ).nullish(),
  "keyVaultKeyUri": z.string().describe(
    "The URI of the customer-managed key for the backing database.",
  ).nullish(),
  "crossTenantCmkApplicationId": z.string().describe(
    "The multi-tenant application id used to enable CMK access for services in a data sovereign region.",
  ).nullish(),
});

const ServiceAuthenticationConfigurationInfo = z.looseObject({
  "authority": z.string().describe("The authority url for the service")
    .nullish(),
  "audience": z.string().describe("The audience url for the service").nullish(),
  "smartProxyEnabled": z.boolean().describe(
    "If the SMART on FHIR proxy is enabled",
  ).nullish(),
});

const ServiceCorsConfigurationInfo = z.looseObject({
  "origins": z.array(z.string()).describe("The origins to be allowed via CORS.")
    .nullish(),
  "headers": z.array(z.string()).describe("The headers to be allowed via CORS.")
    .nullish(),
  "methods": z.array(z.string()).describe("The methods to be allowed via CORS.")
    .nullish(),
  "maxAge": z.number().int().describe("The max age to be allowed via CORS.")
    .nullish(),
  "allowCredentials": z.boolean().describe(
    "If credentials are allowed via CORS.",
  ).nullish(),
});

const ServiceExportConfigurationInfo = z.looseObject({
  "storageAccountName": z.string().describe(
    "The name of the default export storage account.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier of the private endpoint")
    .nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe(
    "Indicates whether the connection has been Approved/Rejected/Removed by the owner of the service.",
  ).nullish(),
  "description": z.string().describe(
    "The reason for approval/rejection of the connection.",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "A message indicating if changes on the service provider require any updates on the consumer.",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "groupIds": z.array(z.string()).describe(
    "The group ids for the private endpoint resource.",
  ).nullish(),
  "privateEndpoint": PrivateEndpoint.describe("The private endpoint resource.")
    .nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe(
      "A collection of information about the state of the connection between service consumer and provider.",
    ).nullish(),
  "provisioningState": z.string().describe(
    "The provisioning state of the private endpoint connection resource.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the resource").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The private endpoint connection properties",
  ).nullish(),
});

const ServiceOciArtifactEntry = z.looseObject({
  "loginServer": z.string().describe(
    "The Azure Container Registry login server.",
  ).nullish(),
  "imageName": z.string().describe("The artifact name.").nullish(),
  "digest": z.string().describe("The artifact digest.").nullish(),
});

const ServiceAcrConfigurationInfo = z.looseObject({
  "loginServers": z.array(z.string()).describe(
    "The list of the ACR login servers.",
  ).nullish(),
  "ociArtifacts": z.array(ServiceOciArtifactEntry).describe(
    "The list of Open Container Initiative (OCI) artifacts.",
  ).nullish(),
});

const ServiceImportConfigurationInfo = z.looseObject({
  "integrationDataStore": z.string().describe(
    "The name of the default integration storage account.",
  ).nullish(),
  "initialImportMode": z.boolean().describe(
    "If the FHIR service is in InitialImportMode.",
  ).nullish(),
  "enabled": z.boolean().describe("If the import operation is enabled.")
    .nullish(),
});

const ServicesProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "accessPolicies": z.array(ServiceAccessPolicyEntry).describe(
    "The access policies of the service instance.",
  ).nullish(),
  "cosmosDbConfiguration": ServiceCosmosDbConfigurationInfo.describe(
    "The settings for the Cosmos DB database backing the service.",
  ).nullish(),
  "authenticationConfiguration": ServiceAuthenticationConfigurationInfo
    .describe("The authentication configuration for the service instance.")
    .nullish(),
  "corsConfiguration": ServiceCorsConfigurationInfo.describe(
    "The settings for the CORS configuration of the service instance.",
  ).nullish(),
  "exportConfiguration": ServiceExportConfigurationInfo.describe(
    "The settings for the export operation of the service instance.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of private endpoint connections that are set up for this resource.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Control permission for data plane traffic coming from public networks while private endpoint is enabled.",
  ).nullish(),
  "acrConfiguration": ServiceAcrConfigurationInfo.describe(
    "The azure container registry settings used for convert data operation of the service instance.",
  ).nullish(),
  "importConfiguration": ServiceImportConfigurationInfo.describe(
    "The settings for the import operation of the service instance.",
  ).nullish(),
});

const ServicesResourceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the resource identity.",
  ).nullish(),
  "tenantId": z.string().describe("The tenant ID of the resource.").nullish(),
  "type": z.string().describe(
    "Type of identity being specified, currently SystemAssigned and None are allowed.",
  ).nullish(),
});

const ServicesDescription = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the service instance.").nullish(),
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
  "properties": ServicesProperties.describe(
    "The common properties of a service.",
  ).nullish(),
  "kind": z.string().describe("The kind of the service.").nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
  "identity": ServicesResourceIdentity.describe(
    "Setting indicating whether the service has a managed identity associated with it.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": ServicesPropertiesCreate.nullish(),
  "kind": z.string().nullish(),
  "etag": z.string().nullish(),
  "identity": ServicesResourceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ServicesPropertiesUpdateParametersUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "kind"];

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
    "Name of the service (path parameter resourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "accessPolicies": z.array(ServiceAccessPolicyEntryInput).describe(
      "The access policies of the service instance.",
    ).nullish(),
    "cosmosDbConfiguration": ServiceCosmosDbConfigurationInfoInput.describe(
      "The settings for the Cosmos DB database backing the service.",
    ).nullish(),
    "authenticationConfiguration": ServiceAuthenticationConfigurationInfoInput
      .describe("The authentication configuration for the service instance.")
      .nullish(),
    "corsConfiguration": ServiceCorsConfigurationInfoInput.describe(
      "The settings for the CORS configuration of the service instance.",
    ).nullish(),
    "exportConfiguration": ServiceExportConfigurationInfoInput.describe(
      "The settings for the export operation of the service instance.",
    ).nullish(),
    "privateEndpointConnections": z.array(PrivateEndpointConnectionInput)
      .describe(
        "The list of private endpoint connections that are set up for this resource.",
      ).nullish(),
    "publicNetworkAccess": z.string().describe(
      "Control permission for data plane traffic coming from public networks while private endpoint is enabled. Known values: Enabled, Disabled.",
    ).nullish(),
    "acrConfiguration": ServiceAcrConfigurationInfoInput.describe(
      "The azure container registry settings used for convert data operation of the service instance.",
    ).nullish(),
    "importConfiguration": ServiceImportConfigurationInfoInput.describe(
      "The settings for the import operation of the service instance.",
    ).nullish(),
  }).describe("The common properties of a service.").nullish(),
  "kind": z.enum(["fhir", "fhir-Stu3", "fhir-R4"]).describe(
    "The kind of the service.",
  ).nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
  "identity": ServicesResourceIdentityInput.describe(
    "Setting indicating whether the service has a managed identity associated with it.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HealthcareApis/services. Registered at `@swamp/azure/healthcareapis/service`. */
export const model = {
  type: "@swamp/azure/healthcareapis/service",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description: "Microsoft.HealthcareApis/services as last read from Azure",
      schema: ServicesDescription,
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
      description: "A service found by list, named from its ARM ID",
      schema: ServicesDescription,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the service, or converge it to the definition (PUT is idempotent).",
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
      description: "Get the metadata of a service instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update the metadata of a service instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a service instance.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, list.",
      arguments: z.object({
        listOperation: z.enum(["listByResourceGroup", "list"]).default(
          "listByResourceGroup",
        )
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
