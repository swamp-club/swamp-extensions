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

// Auto-generated extension model for @swamp/azure/manufacturingplatform/manufacturing-data-service
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ManufacturingPlatform/manufacturingDataServices.
 *
 * Get a MdsResource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManufacturingPlatform/manufacturingDataServices/{mdsResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManufacturingPlatform/manufacturingDataServices/{mdsResourceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManufacturingPlatform/manufacturingDataServices/{mdsResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManufacturingPlatform/manufacturingDataServices/{mdsResourceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-03-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManufacturingPlatform/manufacturingDataServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.ManufacturingPlatform/manufacturingDataServices",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
    ],
  },
  "listAvailableVersions": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManufacturingPlatform/manufacturingDataServices/{mdsResourceName}/listAvailableVersions",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-03-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ManufacturingPlatform",
    "resourceType": "manufacturingDataServices",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManufacturingPlatform/manufacturingDataServices/{mdsResourceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mdsResourceName": "name",
    },
    "knownApiVersions": [
      "2025-03-01",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const OpenAIProfileInput = z.object({
  "gptModelName": z.string().describe("GPT Model Name").nullish(),
  "gptModelVersion": z.string().describe("GPT Model Version").nullish(),
  "gptModelCapacity": z.number().int().describe("GPT Model Capacity").nullish(),
  "gptModelSkuName": z.string().describe("GPT Model SKU Name").nullish(),
  "embeddingModelName": z.string().describe(
    "Embedding Model Name Set at create; cannot change.",
  ).nullish(),
  "embeddingModelVersion": z.string().describe(
    "Embedding Model Version Set at create; cannot change.",
  ).nullish(),
  "embeddingModelSkuName": z.string().describe("Embedding Model SKU Name")
    .nullish(),
  "embeddingModelCapacity": z.number().int().describe(
    "Embedding Model Capacity",
  ).nullish(),
});

const CmkProfileInput = z.object({
  "keyUri": z.string().describe(
    "URI of Key in AKV Set at create; cannot change.",
  ),
});

const FabricProfileInput = z.object({
  "keyUri": z.string().describe("Azure Key Vault Uri"),
  "oneLakeUri": z.string().describe("URI of One Lake"),
  "oneLakePath": z.string().describe("One Lake Path"),
});

const UserManagedOpenAIProfileInput = z.object({
  "id": z.string().describe("Resource Id of OpenAI Resource"),
  "gptModelDeploymentName": z.string().describe("GPT Model Deployment Name"),
  "embeddingModelDeploymentName": z.string().describe(
    "Embedding Model Deployment Name",
  ),
});

const DenyAssignmentExclusionInput = z.object({
  "id": z.string().describe("Object Id of Identity"),
  "type": z.string().describe("Type of Identity"),
});

const MdsResourcePropertiesInput = z.object({
  "version": z.string().describe("Mds Resource Version.").nullish(),
  "enableCopilot": z.boolean().describe("Enable Copilot.").nullish(),
  "enableDiagnosticSettings": z.boolean().describe(
    "Enable Diagnostic Settings.",
  ).nullish(),
  "aadApplicationId": z.string().describe(
    "AAD Application Id. Set at create; cannot change.",
  ),
  "aksAdminGroupId": z.string().describe(
    "AKS Admin Group Id. Set at create; cannot change.",
  ).nullish(),
  "openAIProfile": OpenAIProfileInput.describe("Profile of OpenAI Resource.")
    .nullish(),
  "cmkProfile": CmkProfileInput.describe(
    "Profile of CMK Settings. Set at create; cannot change.",
  ).nullish(),
  "fabricProfile": FabricProfileInput.describe("Profile of Fabric resources.")
    .nullish(),
  "userManagedOpenAIProfile": UserManagedOpenAIProfileInput.describe(
    "Profile of User Managed OpenAI Resource.",
  ).nullish(),
  "denyAssignmentExclusions": z.array(DenyAssignmentExclusionInput).describe(
    "Deny Assignments exclusion list.",
  ).nullish(),
  "resourceState": z.string().describe(
    "State of the resource Known values: Active, Inactive.",
  ).nullish(),
  "redundancyState": z.string().describe(
    "Zone redundancy state for resources Known values: Zonal, None. Set at create; cannot change.",
  ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe(
    "The name of the SKU. E.g. P3. It is typically a letter+number code",
  ),
  "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code. ",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const OpenAIProfileCreate: z.ZodType = z.object({
  "gptModelName": z.string().nullish(),
  "gptModelVersion": z.string().nullish(),
  "gptModelCapacity": z.number().int().nullish(),
  "gptModelSkuName": z.string().nullish(),
  "embeddingModelName": z.string().nullish(),
  "embeddingModelVersion": z.string().nullish(),
  "embeddingModelSkuName": z.string().nullish(),
  "embeddingModelCapacity": z.number().int().nullish(),
});

const CmkProfileCreate: z.ZodType = z.object({
  "keyUri": z.string().nullish(),
});

const FabricProfileCreate: z.ZodType = z.object({
  "keyUri": z.string().nullish(),
  "oneLakeUri": z.string().nullish(),
  "oneLakePath": z.string().nullish(),
});

const UserManagedOpenAIProfileCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "gptModelDeploymentName": z.string().nullish(),
  "embeddingModelDeploymentName": z.string().nullish(),
});

const DenyAssignmentExclusionCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
});

const MdsResourcePropertiesCreate: z.ZodType = z.object({
  "version": z.string().nullish(),
  "enableCopilot": z.boolean().nullish(),
  "enableDiagnosticSettings": z.boolean().nullish(),
  "aadApplicationId": z.string().nullish(),
  "aksAdminGroupId": z.string().nullish(),
  "openAIProfile": OpenAIProfileCreate.nullish(),
  "cmkProfile": CmkProfileCreate.nullish(),
  "fabricProfile": FabricProfileCreate.nullish(),
  "userManagedOpenAIProfile": UserManagedOpenAIProfileCreate.nullish(),
  "denyAssignmentExclusions": z.array(DenyAssignmentExclusionCreate).nullish(),
  "resourceState": z.string().nullish(),
  "redundancyState": z.string().nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable(),
  ).nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const AzureResourceManagerCommonTypesManagedServiceIdentityUpdateUpdate:
  z.ZodType = z.object({
    "type": z.string().nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityUpdate.nullable(),
    ).nullish(),
  });

const AzureResourceManagerCommonTypesSkuUpdateUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
  "size": z.string().nullish(),
  "family": z.string().nullish(),
  "capacity": z.number().int().nullish(),
});

const OpenAIProfileUpdate: z.ZodType = z.object({
  "gptModelName": z.string().nullish(),
  "gptModelVersion": z.string().nullish(),
  "gptModelCapacity": z.number().int().nullish(),
  "gptModelSkuName": z.string().nullish(),
  "embeddingModelSkuName": z.string().nullish(),
  "embeddingModelCapacity": z.number().int().nullish(),
});

const FabricProfileUpdateUpdate: z.ZodType = z.object({
  "keyUri": z.string().nullish(),
  "oneLakeUri": z.string().nullish(),
  "oneLakePath": z.string().nullish(),
});

const UserManagedOpenAIProfileUpdateUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "gptModelDeploymentName": z.string().nullish(),
  "embeddingModelDeploymentName": z.string().nullish(),
});

const DenyAssignmentExclusionUpdate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "type": z.string().nullish(),
});

const MdsResourceUpdatePropertiesUpdate: z.ZodType = z.object({
  "version": z.string().nullish(),
  "enableCopilot": z.boolean().nullish(),
  "enableDiagnosticSettings": z.boolean().nullish(),
  "openAIProfile": OpenAIProfileUpdate.nullish(),
  "fabricProfile": FabricProfileUpdateUpdate.nullish(),
  "userManagedOpenAIProfile": UserManagedOpenAIProfileUpdateUpdate.nullish(),
  "denyAssignmentExclusions": z.array(DenyAssignmentExclusionUpdate).nullish(),
  "resourceState": z.string().nullish(),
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

const AksProfile = z.looseObject({
  "id": z.string().describe("Resource Id of AKS Resource").nullish(),
});

const StorageProfile = z.looseObject({
  "id": z.string().describe("Resource Id of Storage Resource").nullish(),
});

const DatabaseProfile = z.looseObject({
  "cosmosId": z.string().describe("Resource Id of Cosmos Resource").nullish(),
});

const AdxProfile = z.looseObject({
  "id": z.string().describe("Resource Id of Adx Resource").nullish(),
  "uri": z.string().describe("Uri of Adx Resource").nullish(),
  "dataIngestionUri": z.string().describe("Data Ingestion Uri of Adx Resource")
    .nullish(),
});

const RedisProfile = z.looseObject({
  "id": z.string().describe("Resource Id of Azure Redis Cache Resource")
    .nullish(),
});

const MonitoringProfile = z.looseObject({
  "id": z.string().describe("Resource Id of Application Insights Resource")
    .nullish(),
});

const EventHubProfile = z.looseObject({
  "adxInstanceId": z.string().describe("Resource Id of Adx Instance").nullish(),
  "hostName": z.string().describe("Host Name").nullish(),
});

const FunctionAppProfile = z.looseObject({
  "id": z.string().describe("Resource Id of Azure Function App Resource")
    .nullish(),
});

const OpenAIProfile = z.looseObject({
  "id": z.string().describe("Resource Id of OpenAI Resource").nullish(),
  "gptModelName": z.string().describe("GPT Model Name").nullish(),
  "gptModelVersion": z.string().describe("GPT Model Version").nullish(),
  "gptModelCapacity": z.number().int().describe("GPT Model Capacity").nullish(),
  "gptModelSkuName": z.string().describe("GPT Model SKU Name").nullish(),
  "embeddingModelName": z.string().describe("Embedding Model Name").nullish(),
  "embeddingModelVersion": z.string().describe("Embedding Model Version")
    .nullish(),
  "embeddingModelSkuName": z.string().describe("Embedding Model SKU Name")
    .nullish(),
  "embeddingModelCapacity": z.number().int().describe(
    "Embedding Model Capacity",
  ).nullish(),
});

const ManagedResourceGroupConfiguration = z.looseObject({
  "name": z.string().describe("The resource group name.").nullish(),
  "location": z.string().describe("The resource group location.").nullish(),
});

const MoboBrokerResource = z.looseObject({
  "id": z.string().describe("Resource Id of MoboBrokerResource").nullish(),
});

const ManagedOnBehalfOfConfiguration = z.looseObject({
  "moboBrokerResources": z.array(MoboBrokerResource).describe(
    "Associated MoboBrokerResources.",
  ).nullish(),
});

const CmkProfile = z.looseObject({
  "keyUri": z.string().describe("URI of Key in AKV").nullish(),
});

const FabricProfile = z.looseObject({
  "keyUri": z.string().describe("Azure Key Vault Uri").nullish(),
  "oneLakeUri": z.string().describe("URI of One Lake").nullish(),
  "oneLakePath": z.string().describe("One Lake Path").nullish(),
});

const UserManagedOpenAIProfile = z.looseObject({
  "id": z.string().describe("Resource Id of OpenAI Resource").nullish(),
  "gptModelDeploymentName": z.string().describe("GPT Model Deployment Name")
    .nullish(),
  "embeddingModelDeploymentName": z.string().describe(
    "Embedding Model Deployment Name",
  ).nullish(),
  "embeddingModelType": z.string().describe("Embedding Model Type").nullish(),
});

const DenyAssignmentExclusion = z.looseObject({
  "id": z.string().describe("Object Id of Identity").nullish(),
  "type": z.string().describe("Type of Identity").nullish(),
});

const MdsResourceProperties = z.looseObject({
  "provisioningState": z.string().describe("The status of the last operation.")
    .nullish(),
  "version": z.string().describe("Mds Resource Version.").nullish(),
  "enableCopilot": z.boolean().describe("Enable Copilot.").nullish(),
  "enableDiagnosticSettings": z.boolean().describe(
    "Enable Diagnostic Settings.",
  ).nullish(),
  "aadApplicationId": z.string().describe("AAD Application Id.").nullish(),
  "aksAdminGroupId": z.string().describe("AKS Admin Group Id.").nullish(),
  "serviceUrl": z.string().describe("Service Url").nullish(),
  "aksProfile": AksProfile.describe("Profile of AKS Created.").nullish(),
  "storageProfile": StorageProfile.describe("Profile of Storage Created.")
    .nullish(),
  "databaseProfile": DatabaseProfile.describe("Profile of Database Created.")
    .nullish(),
  "adxProfile": AdxProfile.describe("Profile of Adx Created.").nullish(),
  "redisProfile": RedisProfile.describe("Profile of Azure Redis Created.")
    .nullish(),
  "monitoringProfile": MonitoringProfile.describe(
    "Profile of Monitoring Resource Created.",
  ).nullish(),
  "eventHubProfile": EventHubProfile.describe("Profile of EventHub Resource.")
    .nullish(),
  "functionAppProfile": FunctionAppProfile.describe(
    "Profile of Function App Resource.",
  ).nullish(),
  "openAIProfile": OpenAIProfile.describe("Profile of OpenAI Resource.")
    .nullish(),
  "managedResourceGroupConfiguration": ManagedResourceGroupConfiguration
    .describe(
      "Configuration of the managed resource group associated with the resource.",
    ).nullish(),
  "managedOnBehalfOfConfiguration": ManagedOnBehalfOfConfiguration.describe(
    "Managed On Behalf Of Configuration.",
  ).nullish(),
  "cmkProfile": CmkProfile.describe("Profile of CMK Settings.").nullish(),
  "fabricProfile": FabricProfile.describe("Profile of Fabric resources.")
    .nullish(),
  "userManagedOpenAIProfile": UserManagedOpenAIProfile.describe(
    "Profile of User Managed OpenAI Resource.",
  ).nullish(),
  "denyAssignmentExclusions": z.array(DenyAssignmentExclusion).describe(
    "Deny Assignments exclusion list.",
  ).nullish(),
  "resourceState": z.string().describe("State of the resource").nullish(),
  "redundancyState": z.string().describe("Zone redundancy state for resources")
    .nullish(),
});

const UserAssignedIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The principal ID of the assigned identity.",
  ).nullish(),
  "clientId": z.string().describe("The client ID of the assigned identity.")
    .nullish(),
});

const ManagedServiceIdentity = z.looseObject({
  "principalId": z.string().describe(
    "The service principal ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant ID of the system assigned identity. This property will only be provided for a system assigned identity.",
  ).nullish(),
  "type": z.string().describe(
    "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed).",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable(),
  ).describe(
    "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe(
    "The name of the SKU. E.g. P3. It is typically a letter+number code",
  ).nullish(),
  "tier": z.string().describe(
    "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
  ).nullish(),
  "size": z.string().describe(
    "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code. ",
  ).nullish(),
  "family": z.string().describe(
    "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
  ).nullish(),
  "capacity": z.number().int().describe(
    "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
  ).nullish(),
});

const MdsResource = z.looseObject({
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
  "properties": MdsResourceProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
  "sku": Sku.describe("The SKU (Stock Keeping Unit) assigned to this resource.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": MdsResourcePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": AzureResourceManagerCommonTypesManagedServiceIdentityUpdateUpdate
    .nullish(),
  "sku": AzureResourceManagerCommonTypesSkuUpdateUpdate.nullish(),
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": MdsResourceUpdatePropertiesUpdate.nullish(),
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
    "Name of the manufacturing-data-service (path parameter mdsResourceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "version": z.string().describe("Mds Resource Version.").nullish(),
    "enableCopilot": z.boolean().describe("Enable Copilot.").nullish(),
    "enableDiagnosticSettings": z.boolean().describe(
      "Enable Diagnostic Settings.",
    ).nullish(),
    "aadApplicationId": z.string().describe(
      "AAD Application Id. Set at create; cannot change.",
    ).nullish(),
    "aksAdminGroupId": z.string().describe(
      "AKS Admin Group Id. Set at create; cannot change.",
    ).nullish(),
    "openAIProfile": OpenAIProfileInput.describe("Profile of OpenAI Resource.")
      .nullish(),
    "cmkProfile": CmkProfileInput.describe(
      "Profile of CMK Settings. Set at create; cannot change.",
    ).nullish(),
    "fabricProfile": z.object({
      "keyUri": z.string().describe("Azure Key Vault Uri").nullish(),
      "oneLakeUri": z.string().describe("URI of One Lake").nullish(),
      "oneLakePath": z.string().describe("One Lake Path").nullish(),
    }).describe("Profile of Fabric resources.").nullish(),
    "userManagedOpenAIProfile": z.object({
      "id": z.string().describe("Resource Id of OpenAI Resource").nullish(),
      "gptModelDeploymentName": z.string().describe("GPT Model Deployment Name")
        .nullish(),
      "embeddingModelDeploymentName": z.string().describe(
        "Embedding Model Deployment Name",
      ).nullish(),
    }).describe("Profile of User Managed OpenAI Resource.").nullish(),
    "denyAssignmentExclusions": z.array(DenyAssignmentExclusionInput).describe(
      "Deny Assignments exclusion list.",
    ).nullish(),
    "resourceState": z.string().describe(
      "State of the resource Known values: Active, Inactive.",
    ).nullish(),
    "redundancyState": z.string().describe(
      "Zone redundancy state for resources Known values: Zonal, None. Set at create; cannot change.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": z.object({
    "type": z.string().describe(
      "Type of managed service identity (where both SystemAssigned and UserAssigned types are allowed). Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned.",
    ).nullish(),
    "userAssignedIdentities": z.record(
      z.string(),
      UserAssignedIdentityInput.nullable(),
    ).describe(
      "The set of user assigned identities associated with the resource. The userAssignedIdentities dictionary keys will be ARM resource ids in the form: '/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ManagedIdentity/userAssignedIdentities/{identityName}. The dictionary values can be empty objects ({}) in requests.",
    ).nullish(),
  }).describe("The managed service identities assigned to this resource.")
    .nullish(),
  "sku": z.object({
    "name": z.string().describe(
      "The name of the SKU. E.g. P3. It is typically a letter+number code",
    ).nullish(),
    "tier": z.enum(["Free", "Basic", "Standard", "Premium"]).describe(
      "This field is required to be implemented by the Resource Provider if the service has more than one tier, but is not required on a PUT.",
    ).nullish(),
    "size": z.string().describe(
      "The SKU size. When the name field is the combination of tier and some other value, this would be the standalone code. ",
    ).nullish(),
    "family": z.string().describe(
      "If the service has different generations of hardware, for the same SKU, then that can be captured here.",
    ).nullish(),
    "capacity": z.number().int().describe(
      "If the SKU supports scale out/in then the capacity integer should be included. If scale out/in is not possible for the resource this may be omitted.",
    ).nullish(),
  }).describe("The SKU (Stock Keeping Unit) assigned to this resource.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ManufacturingPlatform/manufacturingDataServices. Registered at `@swamp/azure/manufacturingplatform/manufacturing-data-service`. */
export const model = {
  type: "@swamp/azure/manufacturingplatform/manufacturing-data-service",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Microsoft.ManufacturingPlatform/manufacturingDataServices as last read from Azure",
      schema: MdsResource,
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
        "A manufacturing-data-service found by list, named from its ARM ID",
      schema: MdsResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the manufacturing-data-service, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a MdsResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the manufacturing-data-service is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a MdsResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a MdsResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List manufacturing-data-service resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
    "listAvailableVersions": {
      description: "Returns the list of available versions",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listAvailableVersions"],
          "listAvailableVersions",
          args,
          false,
        ),
    },
  },
};
