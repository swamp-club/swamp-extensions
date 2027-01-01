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

// Auto-generated extension model for @swamp/azure/healthcareapis/workspace-fhirservice
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.HealthcareApis/workspaces/fhirservices.
 *
 * The description of Fhir Service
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}",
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
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}",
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
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}",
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
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}",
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
    ],
  },
  "list:listByWorkspace": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices",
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
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.HealthcareApis",
    "resourceType": "workspaces/fhirservices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.HealthcareApis/workspaces/{workspaceName}/fhirservices/{fhirServiceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "workspaceName",
      "fhirServiceName": "name",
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
    ],
    "fieldVersions": [
      [
        "name",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties",
        "2021-11-01",
        null,
      ],
      [
        "properties.acrConfiguration",
        "2021-11-01",
        null,
      ],
      [
        "properties.acrConfiguration.loginServers",
        "2021-11-01",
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
        "properties.authenticationConfiguration",
        "2021-11-01",
        null,
      ],
      [
        "properties.authenticationConfiguration.authority",
        "2021-11-01",
        null,
      ],
      [
        "properties.authenticationConfiguration.audience",
        "2021-11-01",
        null,
      ],
      [
        "properties.authenticationConfiguration.smartProxyEnabled",
        "2021-11-01",
        null,
      ],
      [
        "properties.authenticationConfiguration.smartIdentityProviders",
        "2023-12-01",
        null,
      ],
      [
        "properties.authenticationConfiguration.smartIdentityProviders[].authority",
        "2023-12-01",
        null,
      ],
      [
        "properties.authenticationConfiguration.smartIdentityProviders[].applications",
        "2023-12-01",
        null,
      ],
      [
        "properties.authenticationConfiguration.smartIdentityProviders[].applications[].clientId",
        "2023-12-01",
        null,
      ],
      [
        "properties.authenticationConfiguration.smartIdentityProviders[].applications[].audience",
        "2023-12-01",
        null,
      ],
      [
        "properties.authenticationConfiguration.smartIdentityProviders[].applications[].allowedDataActions",
        "2023-12-01",
        null,
      ],
      [
        "properties.corsConfiguration",
        "2021-11-01",
        null,
      ],
      [
        "properties.corsConfiguration.origins",
        "2021-11-01",
        null,
      ],
      [
        "properties.corsConfiguration.headers",
        "2021-11-01",
        null,
      ],
      [
        "properties.corsConfiguration.methods",
        "2021-11-01",
        null,
      ],
      [
        "properties.corsConfiguration.maxAge",
        "2021-11-01",
        null,
      ],
      [
        "properties.corsConfiguration.allowCredentials",
        "2021-11-01",
        null,
      ],
      [
        "properties.exportConfiguration",
        "2021-11-01",
        null,
      ],
      [
        "properties.exportConfiguration.storageAccountName",
        "2021-11-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2025-04-01-preview",
        null,
      ],
      [
        "properties.resourceVersionPolicyConfiguration",
        "2021-11-01",
        null,
      ],
      [
        "properties.resourceVersionPolicyConfiguration.default",
        "2021-11-01",
        null,
      ],
      [
        "properties.resourceVersionPolicyConfiguration.resourceTypeOverrides",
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
        "properties.implementationGuidesConfiguration",
        "2022-12-01",
        null,
      ],
      [
        "properties.implementationGuidesConfiguration.usCoreMissingData",
        "2022-12-01",
        null,
      ],
      [
        "properties.encryption",
        "2023-11-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption",
        "2023-11-01",
        null,
      ],
      [
        "properties.encryption.customerManagedKeyEncryption.keyEncryptionKeyUrl",
        "2023-11-01",
        null,
      ],
      [
        "tags",
        "2021-11-01",
        null,
      ],
      [
        "location",
        "2021-11-01",
        null,
      ],
      [
        "etag",
        "2021-11-01",
        null,
      ],
      [
        "identity",
        "2021-11-01",
        null,
      ],
      [
        "identity.type",
        "2021-11-01",
        null,
      ],
      [
        "identity.userAssignedIdentities",
        "2021-11-01",
        null,
      ],
      [
        "kind",
        "2021-11-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const ServiceOciArtifactEntryInput = z.object({
  "loginServer": z.string().describe(
    "The Azure Container Registry login server.",
  ).nullish(),
  "imageName": z.string().describe("The artifact name.").nullish(),
  "digest": z.string().describe("The artifact digest.").nullish(),
});

const FhirServiceAcrConfigurationInput = z.object({
  "loginServers": z.array(z.string()).describe(
    "The list of the Azure container registry login servers.",
  ).nullish(),
  "ociArtifacts": z.array(ServiceOciArtifactEntryInput).describe(
    "The list of Open Container Initiative (OCI) artifacts.",
  ).nullish(),
});

const SmartIdentityProviderApplicationInput = z.object({
  "clientId": z.string().describe(
    "The application client id defined in the identity provider. This value will be used to validate bearer tokens against the given authority.",
  ).nullish(),
  "audience": z.string().describe(
    "The audience that will be used to validate bearer tokens against the given authority.",
  ).nullish(),
  "allowedDataActions": z.array(z.string()).describe(
    "The actions that are permitted to be performed on FHIR resources for the application.",
  ).nullish(),
});

const SmartIdentityProviderConfigurationInput = z.object({
  "authority": z.string().describe(
    "The identity provider token authority also known as the token issuing authority.",
  ).nullish(),
  "applications": z.array(SmartIdentityProviderApplicationInput).describe(
    "The array of identity provider applications for SMART on FHIR authentication.",
  ).nullish(),
});

const FhirServiceAuthenticationConfigurationInput = z.object({
  "authority": z.string().describe("The authority url for the service")
    .nullish(),
  "audience": z.string().describe("The audience url for the service").nullish(),
  "smartProxyEnabled": z.boolean().describe(
    "If the SMART on FHIR proxy is enabled",
  ).nullish(),
  "smartIdentityProviders": z.array(SmartIdentityProviderConfigurationInput)
    .describe(
      "The array of identity provider configurations for SMART on FHIR authentication.",
    ).nullish(),
});

const FhirServiceCorsConfigurationInput = z.object({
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

const FhirServiceExportConfigurationInput = z.object({
  "storageAccountName": z.string().describe(
    "The name of the default export storage account.",
  ).nullish(),
});

const ResourceVersionPolicyConfigurationInput = z.object({
  "default": z.string().describe(
    "The default value for tracking history across all resources. Known values: no-version, versioned, versioned-update.",
  ).nullish(),
  "resourceTypeOverrides": z.record(z.string(), z.string().nullable()).describe(
    "A list of FHIR Resources and their version policy overrides.",
  ).nullish(),
});

const FhirServiceImportConfigurationInput = z.object({
  "integrationDataStore": z.string().describe(
    "The name of the default integration storage account.",
  ).nullish(),
  "initialImportMode": z.boolean().describe(
    "If the FHIR service is in InitialImportMode.",
  ).nullish(),
  "enabled": z.boolean().describe("If the import operation is enabled.")
    .nullish(),
});

const ImplementationGuidesConfigurationInput = z.object({
  "usCoreMissingData": z.boolean().describe(
    "If US Core Missing Data requirement is enabled.",
  ).nullish(),
});

const EncryptionCustomerManagedKeyEncryptionInput = z.object({
  "keyEncryptionKeyUrl": z.string().describe(
    "The URL of the key to use for encryption",
  ).nullish(),
});

const EncryptionInput = z.object({
  "customerManagedKeyEncryption": EncryptionCustomerManagedKeyEncryptionInput
    .describe("The encryption settings for the customer-managed key").nullish(),
});

const FhirServicePropertiesInput = z.object({
  "acrConfiguration": FhirServiceAcrConfigurationInput.describe(
    "Fhir Service Azure container registry configuration.",
  ).nullish(),
  "authenticationConfiguration": FhirServiceAuthenticationConfigurationInput
    .describe("Fhir Service authentication configuration.").nullish(),
  "corsConfiguration": FhirServiceCorsConfigurationInput.describe(
    "Fhir Service Cors configuration.",
  ).nullish(),
  "exportConfiguration": FhirServiceExportConfigurationInput.describe(
    "Fhir Service export configuration.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Control permission for data plane traffic coming from public networks while private endpoint is enabled. Known values: Enabled, Disabled.",
  ).nullish(),
  "resourceVersionPolicyConfiguration": ResourceVersionPolicyConfigurationInput
    .describe("Determines tracking of history for resources.").nullish(),
  "importConfiguration": FhirServiceImportConfigurationInput.describe(
    "Fhir Service import configuration.",
  ).nullish(),
  "implementationGuidesConfiguration": ImplementationGuidesConfigurationInput
    .describe("Implementation Guides configuration.").nullish(),
  "encryption": EncryptionInput.describe(
    "The encryption settings of the FHIR service",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ServiceManagedIdentityIdentityInput = z.object({
  "type": z.string().describe(
    "Type of identity being specified, currently SystemAssigned and None are allowed. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const ServiceOciArtifactEntryCreate: z.ZodType = z.object({
  "loginServer": z.string().nullish(),
  "imageName": z.string().nullish(),
  "digest": z.string().nullish(),
});

const FhirServiceAcrConfigurationCreate: z.ZodType = z.object({
  "loginServers": z.array(z.string()).nullish(),
  "ociArtifacts": z.array(ServiceOciArtifactEntryCreate).nullish(),
});

const SmartIdentityProviderApplicationCreate: z.ZodType = z.object({
  "clientId": z.string().nullish(),
  "audience": z.string().nullish(),
  "allowedDataActions": z.array(z.string()).nullish(),
});

const SmartIdentityProviderConfigurationCreate: z.ZodType = z.object({
  "authority": z.string().nullish(),
  "applications": z.array(SmartIdentityProviderApplicationCreate).nullish(),
});

const FhirServiceAuthenticationConfigurationCreate: z.ZodType = z.object({
  "authority": z.string().nullish(),
  "audience": z.string().nullish(),
  "smartProxyEnabled": z.boolean().nullish(),
  "smartIdentityProviders": z.array(SmartIdentityProviderConfigurationCreate)
    .nullish(),
});

const FhirServiceCorsConfigurationCreate: z.ZodType = z.object({
  "origins": z.array(z.string()).nullish(),
  "headers": z.array(z.string()).nullish(),
  "methods": z.array(z.string()).nullish(),
  "maxAge": z.number().int().nullish(),
  "allowCredentials": z.boolean().nullish(),
});

const FhirServiceExportConfigurationCreate: z.ZodType = z.object({
  "storageAccountName": z.string().nullish(),
});

const ResourceVersionPolicyConfigurationCreate: z.ZodType = z.object({
  "default": z.string().nullish(),
  "resourceTypeOverrides": z.record(z.string(), z.string().nullable())
    .nullish(),
});

const FhirServiceImportConfigurationCreate: z.ZodType = z.object({
  "integrationDataStore": z.string().nullish(),
  "initialImportMode": z.boolean().nullish(),
  "enabled": z.boolean().nullish(),
});

const ImplementationGuidesConfigurationCreate: z.ZodType = z.object({
  "usCoreMissingData": z.boolean().nullish(),
});

const EncryptionCustomerManagedKeyEncryptionCreate: z.ZodType = z.object({
  "keyEncryptionKeyUrl": z.string().nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "customerManagedKeyEncryption": EncryptionCustomerManagedKeyEncryptionCreate
    .nullish(),
});

const FhirServicePropertiesCreate: z.ZodType = z.object({
  "acrConfiguration": FhirServiceAcrConfigurationCreate.nullish(),
  "authenticationConfiguration": FhirServiceAuthenticationConfigurationCreate
    .nullish(),
  "corsConfiguration": FhirServiceCorsConfigurationCreate.nullish(),
  "exportConfiguration": FhirServiceExportConfigurationCreate.nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "resourceVersionPolicyConfiguration": ResourceVersionPolicyConfigurationCreate
    .nullish(),
  "importConfiguration": FhirServiceImportConfigurationCreate.nullish(),
  "implementationGuidesConfiguration": ImplementationGuidesConfigurationCreate
    .nullish(),
  "encryption": EncryptionCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ServiceManagedIdentityIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ServiceManagedIdentityIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable(),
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

const ServiceOciArtifactEntry = z.looseObject({
  "loginServer": z.string().describe(
    "The Azure Container Registry login server.",
  ).nullish(),
  "imageName": z.string().describe("The artifact name.").nullish(),
  "digest": z.string().describe("The artifact digest.").nullish(),
});

const FhirServiceAcrConfiguration = z.looseObject({
  "loginServers": z.array(z.string()).describe(
    "The list of the Azure container registry login servers.",
  ).nullish(),
  "ociArtifacts": z.array(ServiceOciArtifactEntry).describe(
    "The list of Open Container Initiative (OCI) artifacts.",
  ).nullish(),
});

const SmartIdentityProviderApplication = z.looseObject({
  "clientId": z.string().describe(
    "The application client id defined in the identity provider. This value will be used to validate bearer tokens against the given authority.",
  ).nullish(),
  "audience": z.string().describe(
    "The audience that will be used to validate bearer tokens against the given authority.",
  ).nullish(),
  "allowedDataActions": z.array(z.string()).describe(
    "The actions that are permitted to be performed on FHIR resources for the application.",
  ).nullish(),
});

const SmartIdentityProviderConfiguration = z.looseObject({
  "authority": z.string().describe(
    "The identity provider token authority also known as the token issuing authority.",
  ).nullish(),
  "applications": z.array(SmartIdentityProviderApplication).describe(
    "The array of identity provider applications for SMART on FHIR authentication.",
  ).nullish(),
});

const FhirServiceAuthenticationConfiguration = z.looseObject({
  "authority": z.string().describe("The authority url for the service")
    .nullish(),
  "audience": z.string().describe("The audience url for the service").nullish(),
  "smartProxyEnabled": z.boolean().describe(
    "If the SMART on FHIR proxy is enabled",
  ).nullish(),
  "smartIdentityProviders": z.array(SmartIdentityProviderConfiguration)
    .describe(
      "The array of identity provider configurations for SMART on FHIR authentication.",
    ).nullish(),
});

const FhirServiceCorsConfiguration = z.looseObject({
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

const FhirServiceExportConfiguration = z.looseObject({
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

const ResourceVersionPolicyConfiguration = z.looseObject({
  "default": z.string().describe(
    "The default value for tracking history across all resources.",
  ).nullish(),
  "resourceTypeOverrides": z.record(z.string(), z.string().nullable()).describe(
    "A list of FHIR Resources and their version policy overrides.",
  ).nullish(),
});

const FhirServiceImportConfiguration = z.looseObject({
  "integrationDataStore": z.string().describe(
    "The name of the default integration storage account.",
  ).nullish(),
  "initialImportMode": z.boolean().describe(
    "If the FHIR service is in InitialImportMode.",
  ).nullish(),
  "enabled": z.boolean().describe("If the import operation is enabled.")
    .nullish(),
});

const ImplementationGuidesConfiguration = z.looseObject({
  "usCoreMissingData": z.boolean().describe(
    "If US Core Missing Data requirement is enabled.",
  ).nullish(),
});

const EncryptionCustomerManagedKeyEncryption = z.looseObject({
  "keyEncryptionKeyUrl": z.string().describe(
    "The URL of the key to use for encryption",
  ).nullish(),
});

const Encryption = z.looseObject({
  "customerManagedKeyEncryption": EncryptionCustomerManagedKeyEncryption
    .describe("The encryption settings for the customer-managed key").nullish(),
});

const FhirServiceProperties = z.looseObject({
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "acrConfiguration": FhirServiceAcrConfiguration.describe(
    "Fhir Service Azure container registry configuration.",
  ).nullish(),
  "authenticationConfiguration": FhirServiceAuthenticationConfiguration
    .describe("Fhir Service authentication configuration.").nullish(),
  "corsConfiguration": FhirServiceCorsConfiguration.describe(
    "Fhir Service Cors configuration.",
  ).nullish(),
  "exportConfiguration": FhirServiceExportConfiguration.describe(
    "Fhir Service export configuration.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "The list of private endpoint connections that are set up for this resource.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "Control permission for data plane traffic coming from public networks while private endpoint is enabled.",
  ).nullish(),
  "eventState": z.string().describe("Fhir Service event support status.")
    .nullish(),
  "resourceVersionPolicyConfiguration": ResourceVersionPolicyConfiguration
    .describe("Determines tracking of history for resources.").nullish(),
  "importConfiguration": FhirServiceImportConfiguration.describe(
    "Fhir Service import configuration.",
  ).nullish(),
  "implementationGuidesConfiguration": ImplementationGuidesConfiguration
    .describe("Implementation Guides configuration.").nullish(),
  "encryption": Encryption.describe(
    "The encryption settings of the FHIR service",
  ).nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ServiceManagedIdentityIdentity = z.looseObject({
  "type": z.string().describe(
    "Type of identity being specified, currently SystemAssigned and None are allowed.",
  ).nullish(),
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const FhirService = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of FHIR Service resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": FhirServiceProperties.describe("Fhir Service configuration.")
    .nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The common properties of tracked resources in the service.",
  ).nullish(),
  "location": z.string().describe(
    "The common properties for any location based resource, tracked or proxy.",
  ).nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
  "identity": ServiceManagedIdentityIdentity.describe(
    "Setting indicating whether the service has a managed identity associated with it.",
  ).nullish(),
  "kind": z.string().describe("The kind of the service.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": FhirServicePropertiesCreate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "etag": z.string().nullish(),
  "identity": ServiceManagedIdentityIdentityCreate.nullish(),
  "kind": z.string().nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "identity": ServiceManagedIdentityIdentityUpdate.nullish(),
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
  "workspaceName": z.string().describe("Path parameter workspaceName.")
    .optional(),
  "name": z.string().describe(
    "Name of the workspace-fhirservice (path parameter fhirServiceName).",
  ).optional(),
  "properties": FhirServicePropertiesInput.describe(
    "Fhir Service configuration.",
  ).nullish(),
  "tags": z.record(z.string(), z.string().nullable()).describe(
    "The common properties of tracked resources in the service.",
  ).nullish(),
  "location": z.string().describe(
    "The common properties for any location based resource, tracked or proxy.",
  ).nullish(),
  "etag": z.string().describe(
    "An etag associated with the resource, used for optimistic concurrency when editing it.",
  ).nullish(),
  "identity": ServiceManagedIdentityIdentityInput.describe(
    "Setting indicating whether the service has a managed identity associated with it.",
  ).nullish(),
  "kind": z.string().describe(
    "The kind of the service. Known values: fhir-Stu3, fhir-R4.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.HealthcareApis/workspaces/fhirservices. Registered at `@swamp/azure/healthcareapis/workspace-fhirservice`. */
export const model = {
  type: "@swamp/azure/healthcareapis/workspace-fhirservice",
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
        "Microsoft.HealthcareApis/workspaces/fhirservices as last read from Azure",
      schema: FhirService,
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
        "A workspace-fhirservice found by list, named from its ARM ID",
      schema: FhirService,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace-fhirservice, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the properties of the specified FHIR Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace-fhirservice is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Patch FHIR Service details.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes a FHIR Service.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace-fhirservice resources; each is stored as an item named from its ARM ID. Operations: listByWorkspace.",
      arguments: z.object({
        listOperation: z.enum(["listByWorkspace"]).default("listByWorkspace")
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
