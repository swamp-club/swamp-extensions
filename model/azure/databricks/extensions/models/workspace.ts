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

// Auto-generated extension model for @swamp/azure/databricks/workspace
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.Databricks/workspaces.
 *
 * Information about workspace.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Databricks/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Databricks/workspaces/{workspaceName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Databricks/workspaces/{workspaceName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Databricks/workspaces/{workspaceName}",
    "lro": true,
    "query": [
      {
        "arg": "forceDeletion",
        "wire": "forceDeletion",
      },
    ],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
  },
  "list:listByResourceGroup": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Databricks/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
  },
  "list:listBySubscription": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/providers/Microsoft.Databricks/workspaces",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.Databricks",
    "resourceType": "workspaces",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.Databricks/workspaces/{workspaceName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "workspaceName": "name",
    },
    "knownApiVersions": [
      "2026-01-01",
      "2025-10-01-preview",
      "2025-08-01-preview",
      "2025-03-01-preview",
      "2024-09-01-preview",
      "2024-05-01",
      "2023-09-15-preview",
      "2023-02-01",
      "2022-04-01-preview",
      "2021-04-01-preview",
      "2018-04-01",
    ],
    "fieldVersions": [
      [
        "name",
        "2026-01-01",
        null,
      ],
      [
        "properties.computeMode",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.amlWorkspaceId.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.customVirtualNetworkId.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.customPublicSubnetName.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.customPrivateSubnetName.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.enableNoPublicIp.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.loadBalancerBackendPoolName.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.loadBalancerId.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.natGatewayName.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.publicIpName.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.prepareEncryption.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.encryption.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.requireInfrastructureEncryption.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.storageAccountName.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.storageAccountSkuName.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.parameters.vnetAddressPrefix.type",
        "2026-01-01",
        null,
      ],
      [
        "properties.managedDiskIdentity",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedServices",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedServices.keySource",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedServices.keyVaultProperties",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedServices.keyVaultProperties.keyVaultUri",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedServices.keyVaultProperties.keyName",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedServices.keyVaultProperties.keyVersion",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedDisk",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedDisk.keySource",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedDisk.keyVaultProperties",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedDisk.keyVaultProperties.keyVaultUri",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedDisk.keyVaultProperties.keyName",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedDisk.keyVaultProperties.keyVersion",
        "2023-02-01",
        null,
      ],
      [
        "properties.encryption.entities.managedDisk.rotationToLatestKeyVersionEnabled",
        "2023-02-01",
        null,
      ],
      [
        "properties.enhancedSecurityCompliance",
        "2024-05-01",
        null,
      ],
      [
        "properties.enhancedSecurityCompliance.automaticClusterUpdate",
        "2024-05-01",
        null,
      ],
      [
        "properties.enhancedSecurityCompliance.automaticClusterUpdate.value",
        "2024-05-01",
        null,
      ],
      [
        "properties.enhancedSecurityCompliance.complianceSecurityProfile",
        "2024-05-01",
        null,
      ],
      [
        "properties.enhancedSecurityCompliance.complianceSecurityProfile.complianceStandards",
        "2024-05-01",
        null,
      ],
      [
        "properties.enhancedSecurityCompliance.complianceSecurityProfile.value",
        "2024-05-01",
        null,
      ],
      [
        "properties.enhancedSecurityCompliance.enhancedSecurityMonitoring",
        "2024-05-01",
        null,
      ],
      [
        "properties.enhancedSecurityCompliance.enhancedSecurityMonitoring.value",
        "2024-05-01",
        null,
      ],
      [
        "properties.publicNetworkAccess",
        "2023-02-01",
        null,
      ],
      [
        "properties.requiredNsgRules",
        "2023-02-01",
        null,
      ],
      [
        "properties.defaultCatalog",
        "2024-05-01",
        null,
      ],
      [
        "properties.defaultCatalog.initialType",
        "2024-05-01",
        null,
      ],
      [
        "properties.defaultCatalog.initialName",
        "2024-05-01",
        null,
      ],
      [
        "properties.accessConnector",
        "2024-05-01",
        null,
      ],
      [
        "properties.accessConnector.id",
        "2024-05-01",
        null,
      ],
      [
        "properties.accessConnector.identityType",
        "2024-05-01",
        null,
      ],
      [
        "properties.accessConnector.userAssignedIdentityId",
        "2024-05-01",
        null,
      ],
      [
        "properties.defaultStorageFirewall",
        "2024-05-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const WorkspaceCustomStringParameterInput = z.object({
  "type": z.string().describe(
    "The type of variable that this is Known values: Bool, Object, String.",
  ).nullish(),
  "value": z.string().describe(
    "The value which should be used for this field.",
  ),
});

const WorkspaceNoPublicIPBooleanParameterInput = z.object({
  "type": z.string().describe(
    "The type of variable that this is Known values: Bool, Object, String.",
  ).nullish(),
  "value": z.boolean().describe(
    "The value which should be used for this field.",
  ),
});

const WorkspaceCustomBooleanParameterInput = z.object({
  "type": z.string().describe(
    "The type of variable that this is Known values: Bool, Object, String.",
  ).nullish(),
  "value": z.boolean().describe(
    "The value which should be used for this field.",
  ),
});

const EncryptionInput = z.object({
  "keySource": z.string().describe(
    "The encryption keySource (provider). Possible values (case-insensitive):  Default, Microsoft.Keyvault Known values: Default, Microsoft.Keyvault.",
  ).nullish(),
  "KeyName": z.string().describe("The name of KeyVault key.").nullish(),
  "keyversion": z.string().describe("The version of KeyVault key.").nullish(),
  "keyvaulturi": z.string().describe("The Uri of KeyVault.").nullish(),
});

const WorkspaceEncryptionParameterInput = z.object({
  "type": z.string().describe(
    "The type of variable that this is Known values: Bool, Object, String.",
  ).nullish(),
  "value": EncryptionInput.describe(
    "The value which should be used for this field.",
  ).nullish(),
});

const WorkspaceCustomParametersInput = z.object({
  "amlWorkspaceId": WorkspaceCustomStringParameterInput.describe(
    "The ID of a Azure Machine Learning workspace to link with Databricks workspace. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "customVirtualNetworkId": WorkspaceCustomStringParameterInput.describe(
    "The ID of a Virtual Network where this Databricks Cluster should be created. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "customPublicSubnetName": WorkspaceCustomStringParameterInput.describe(
    "The name of a Public Subnet within the Virtual Network. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "customPrivateSubnetName": WorkspaceCustomStringParameterInput.describe(
    "The name of the Private Subnet within the Virtual Network. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "enableNoPublicIp": WorkspaceNoPublicIPBooleanParameterInput.describe(
    "Boolean indicating whether the public IP should be disabled. Default value is true. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "loadBalancerBackendPoolName": WorkspaceCustomStringParameterInput.describe(
    "Name of the outbound Load Balancer Backend Pool for Secure Cluster Connectivity (No Public IP). Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "loadBalancerId": WorkspaceCustomStringParameterInput.describe(
    "Resource URI of Outbound Load balancer for Secure Cluster Connectivity (No Public IP) workspace. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "natGatewayName": WorkspaceCustomStringParameterInput.describe(
    "Name of the NAT gateway for Secure Cluster Connectivity (No Public IP) workspace subnets. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "publicIpName": WorkspaceCustomStringParameterInput.describe(
    "Name of the Public IP for No Public IP workspace with managed vNet. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "prepareEncryption": WorkspaceCustomBooleanParameterInput.describe(
    "Prepare the workspace for encryption. Enables the Managed Identity for managed storage account. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "encryption": WorkspaceEncryptionParameterInput.describe(
    "Contains the encryption details for Customer-Managed Key (CMK) enabled workspace.Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "requireInfrastructureEncryption": WorkspaceCustomBooleanParameterInput
    .describe(
      "A boolean indicating whether or not the DBFS root file system will be enabled with secondary layer of encryption with platform managed keys for data at rest. Not allowed in Serverless ComputeMode workspace.",
    ).nullish(),
  "storageAccountName": WorkspaceCustomStringParameterInput.describe(
    "Default DBFS storage account name. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "storageAccountSkuName": WorkspaceCustomStringParameterInput.describe(
    "Storage account SKU name, ex: Standard_GRS, Standard_LRS. Refer https://aka.ms/storageskus for valid inputs. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "vnetAddressPrefix": WorkspaceCustomStringParameterInput.describe(
    "Address prefix for Managed virtual network. Default value for this input is 10.139. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
});

const WorkspaceProviderAuthorizationInput = z.object({
  "principalId": z.string().describe(
    "The provider's principal identifier. This is the identity that the provider will use to call ARM to manage the workspace resources.",
  ),
  "roleDefinitionId": z.string().describe(
    "The provider's role definition identifier. This role will define all the permissions that the provider must have on the workspace's container resource group. This role definition cannot have permission to delete the resource group.",
  ),
});

const CreatedByInput = z.object({});

const ManagedIdentityConfigurationInput = z.object({});

const EncryptionV2KeyVaultPropertiesInput = z.object({
  "keyVaultUri": z.string().describe("The Uri of KeyVault."),
  "keyName": z.string().describe("The name of KeyVault key."),
  "keyVersion": z.string().describe("The version of KeyVault key."),
});

const EncryptionV2Input = z.object({
  "keySource": z.string().describe(
    "The encryption keySource (provider). Possible values (case-insensitive):  Microsoft.Keyvault Known values: Microsoft.Keyvault.",
  ),
  "keyVaultProperties": EncryptionV2KeyVaultPropertiesInput.describe(
    "Key Vault input properties for encryption.",
  ).nullish(),
});

const ManagedDiskEncryptionKeyVaultPropertiesInput = z.object({
  "keyVaultUri": z.string().describe("The URI of KeyVault."),
  "keyName": z.string().describe("The name of KeyVault key."),
  "keyVersion": z.string().describe("The version of KeyVault key."),
});

const ManagedDiskEncryptionInput = z.object({
  "keySource": z.string().describe(
    "The encryption keySource (provider). Possible values (case-insensitive):  Microsoft.Keyvault. Not allowed in Serverless ComputeMode workspace. Known values: Microsoft.Keyvault.",
  ),
  "keyVaultProperties": ManagedDiskEncryptionKeyVaultPropertiesInput.describe(
    "Key Vault input properties for encryption.",
  ),
  "rotationToLatestKeyVersionEnabled": z.boolean().describe(
    "Indicate whether the latest key version should be automatically used for Managed Disk Encryption.",
  ).nullish(),
});

const EncryptionEntitiesDefinitionInput = z.object({
  "managedServices": EncryptionV2Input.describe(
    "Encryption properties for the databricks managed services. Supported in both Serverless and Hybrid ComputeMode.",
  ).nullish(),
  "managedDisk": ManagedDiskEncryptionInput.describe(
    "Encryption properties for the databricks managed disks. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
});

const WorkspacePropertiesEncryptionInput = z.object({
  "entities": EncryptionEntitiesDefinitionInput.describe(
    "Encryption entities definition for the workspace.",
  ),
});

const AutomaticClusterUpdateDefinitionInput = z.object({
  "value": z.string().describe("Known values: Enabled, Disabled.").nullish(),
});

const ComplianceSecurityProfileDefinitionInput = z.object({
  "complianceStandards": z.array(z.string()).describe(
    "Compliance standards associated with the workspace.",
  ).nullish(),
  "value": z.string().describe("Known values: Enabled, Disabled.").nullish(),
});

const EnhancedSecurityMonitoringDefinitionInput = z.object({
  "value": z.string().describe("Known values: Enabled, Disabled.").nullish(),
});

const EnhancedSecurityComplianceDefinitionInput = z.object({
  "automaticClusterUpdate": AutomaticClusterUpdateDefinitionInput.describe(
    "Status of automated cluster updates feature.",
  ).nullish(),
  "complianceSecurityProfile": ComplianceSecurityProfileDefinitionInput
    .describe("Status of Compliance Security Profile feature.").nullish(),
  "enhancedSecurityMonitoring": EnhancedSecurityMonitoringDefinitionInput
    .describe("Status of Enhanced Security Monitoring feature.").nullish(),
});

const DefaultCatalogPropertiesInput = z.object({
  "initialType": z.string().describe(
    "Defines the initial type of the default catalog. Possible values (case-insensitive):  HiveMetastore, UnityCatalog Known values: HiveMetastore, UnityCatalog.",
  ).nullish(),
  "initialName": z.string().describe(
    "Specifies the initial Name of default catalog. If not specified, the name of the workspace will be used.",
  ).nullish(),
});

const WorkspacePropertiesAccessConnectorInput = z.object({
  "id": z.string().describe(
    "The resource ID of Azure Databricks Access Connector Resource.",
  ),
  "identityType": z.string().describe(
    "The identity type of the Access Connector Resource. Known values: SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentityId": z.string().describe(
    "The resource ID of the User Assigned Identity associated with the Access Connector Resource. This is required for type 'UserAssigned' and not valid for type 'SystemAssigned'.",
  ).nullish(),
});

const WorkspacePropertiesInput = z.object({
  "computeMode": z.string().describe(
    "The workspace compute mode. Required on create, cannot be changed. Possible values include: 'Serverless', 'Hybrid' Known values: Serverless, Hybrid.",
  ),
  "managedResourceGroupId": z.string().describe(
    "The managed resource group Id. Required in Hybrid ComputeMode workspace. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "parameters": WorkspaceCustomParametersInput.describe(
    "The workspace's custom parameters.",
  ).nullish(),
  "uiDefinitionUri": z.string().describe(
    "The blob URI where the UI definition file is located.",
  ).nullish(),
  "authorizations": z.array(WorkspaceProviderAuthorizationInput).describe(
    "The workspace provider authorizations.",
  ).nullish(),
  "createdBy": CreatedByInput.describe(
    "Indicates the Object ID, PUID and Application ID of entity that created the workspace.",
  ).nullish(),
  "updatedBy": CreatedByInput.describe(
    "Indicates the Object ID, PUID and Application ID of entity that last updated the workspace.",
  ).nullish(),
  "storageAccountIdentity": ManagedIdentityConfigurationInput.describe(
    "The details of Managed Identity of Storage Account. Only returned in Hybrid ComputeMode workspace.",
  ).nullish(),
  "managedDiskIdentity": ManagedIdentityConfigurationInput.describe(
    "The details of Managed Identity of Disk Encryption Set used for Managed Disk Encryption. Only returned in Hybrid ComputeMode workspace.",
  ).nullish(),
  "encryption": WorkspacePropertiesEncryptionInput.describe(
    "Encryption properties for databricks workspace. Supported in both Serverless and Hybrid ComputeMode workspace.",
  ).nullish(),
  "enhancedSecurityCompliance": EnhancedSecurityComplianceDefinitionInput
    .describe(
      "Contains settings related to the Enhanced Security and Compliance Add-On. Supported in both Serverless and Hybrid ComputeMode workspace.",
    ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "The network access type for accessing workspace. Set value to disabled to access workspace only via private link. Used to configure front-end only private link for Serverless ComputeMode workspace. Known values: Enabled, Disabled.",
  ).nullish(),
  "requiredNsgRules": z.string().describe(
    "Gets or sets a value indicating whether data plane (clusters) to control plane communication happen over private endpoint. Supported values are 'AllRules' and 'NoAzureDatabricksRules'. 'NoAzureServiceRules' value is for internal use only. Not allowed in Serverless ComputeMode workspace. Known values: AllRules, NoAzureDatabricksRules, NoAzureServiceRules.",
  ).nullish(),
  "defaultCatalog": DefaultCatalogPropertiesInput.describe(
    "Properties for Default Catalog configuration during workspace creation. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "accessConnector": WorkspacePropertiesAccessConnectorInput.describe(
    "Access Connector Resource that is going to be associated with Databricks Workspace. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "defaultStorageFirewall": z.string().describe(
    "Gets or Sets Default Storage Firewall configuration information. Not allowed in Serverless ComputeMode workspace. Known values: Disabled, Enabled.",
  ).nullish(),
});

const SkuInput = z.object({
  "name": z.string().describe("The SKU name."),
  "tier": z.string().describe("The SKU tier.").nullish(),
});

const WorkspaceCustomStringParameterCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.string().nullish(),
});

const WorkspaceNoPublicIPBooleanParameterCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.boolean().nullish(),
});

const WorkspaceCustomBooleanParameterCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": z.boolean().nullish(),
});

const EncryptionCreate: z.ZodType = z.object({
  "keySource": z.string().nullish(),
  "KeyName": z.string().nullish(),
  "keyversion": z.string().nullish(),
  "keyvaulturi": z.string().nullish(),
});

const WorkspaceEncryptionParameterCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "value": EncryptionCreate.nullish(),
});

const WorkspaceCustomParametersCreate: z.ZodType = z.object({
  "amlWorkspaceId": WorkspaceCustomStringParameterCreate.nullish(),
  "customVirtualNetworkId": WorkspaceCustomStringParameterCreate.nullish(),
  "customPublicSubnetName": WorkspaceCustomStringParameterCreate.nullish(),
  "customPrivateSubnetName": WorkspaceCustomStringParameterCreate.nullish(),
  "enableNoPublicIp": WorkspaceNoPublicIPBooleanParameterCreate.nullish(),
  "loadBalancerBackendPoolName": WorkspaceCustomStringParameterCreate.nullish(),
  "loadBalancerId": WorkspaceCustomStringParameterCreate.nullish(),
  "natGatewayName": WorkspaceCustomStringParameterCreate.nullish(),
  "publicIpName": WorkspaceCustomStringParameterCreate.nullish(),
  "prepareEncryption": WorkspaceCustomBooleanParameterCreate.nullish(),
  "encryption": WorkspaceEncryptionParameterCreate.nullish(),
  "requireInfrastructureEncryption": WorkspaceCustomBooleanParameterCreate
    .nullish(),
  "storageAccountName": WorkspaceCustomStringParameterCreate.nullish(),
  "storageAccountSkuName": WorkspaceCustomStringParameterCreate.nullish(),
  "vnetAddressPrefix": WorkspaceCustomStringParameterCreate.nullish(),
});

const WorkspaceProviderAuthorizationCreate: z.ZodType = z.object({
  "principalId": z.string().nullish(),
  "roleDefinitionId": z.string().nullish(),
});

const CreatedByCreate: z.ZodType = z.object({});

const ManagedIdentityConfigurationCreate: z.ZodType = z.object({});

const EncryptionV2KeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
});

const EncryptionV2Create: z.ZodType = z.object({
  "keySource": z.string().nullish(),
  "keyVaultProperties": EncryptionV2KeyVaultPropertiesCreate.nullish(),
});

const ManagedDiskEncryptionKeyVaultPropertiesCreate: z.ZodType = z.object({
  "keyVaultUri": z.string().nullish(),
  "keyName": z.string().nullish(),
  "keyVersion": z.string().nullish(),
});

const ManagedDiskEncryptionCreate: z.ZodType = z.object({
  "keySource": z.string().nullish(),
  "keyVaultProperties": ManagedDiskEncryptionKeyVaultPropertiesCreate.nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().nullish(),
});

const EncryptionEntitiesDefinitionCreate: z.ZodType = z.object({
  "managedServices": EncryptionV2Create.nullish(),
  "managedDisk": ManagedDiskEncryptionCreate.nullish(),
});

const WorkspacePropertiesEncryptionCreate: z.ZodType = z.object({
  "entities": EncryptionEntitiesDefinitionCreate.nullish(),
});

const AutomaticClusterUpdateDefinitionCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const ComplianceSecurityProfileDefinitionCreate: z.ZodType = z.object({
  "complianceStandards": z.array(z.string()).nullish(),
  "value": z.string().nullish(),
});

const EnhancedSecurityMonitoringDefinitionCreate: z.ZodType = z.object({
  "value": z.string().nullish(),
});

const EnhancedSecurityComplianceDefinitionCreate: z.ZodType = z.object({
  "automaticClusterUpdate": AutomaticClusterUpdateDefinitionCreate.nullish(),
  "complianceSecurityProfile": ComplianceSecurityProfileDefinitionCreate
    .nullish(),
  "enhancedSecurityMonitoring": EnhancedSecurityMonitoringDefinitionCreate
    .nullish(),
});

const DefaultCatalogPropertiesCreate: z.ZodType = z.object({
  "initialType": z.string().nullish(),
  "initialName": z.string().nullish(),
});

const WorkspacePropertiesAccessConnectorCreate: z.ZodType = z.object({
  "id": z.string().nullish(),
  "identityType": z.string().nullish(),
  "userAssignedIdentityId": z.string().nullish(),
});

const WorkspacePropertiesCreate: z.ZodType = z.object({
  "computeMode": z.string().nullish(),
  "managedResourceGroupId": z.string().nullish(),
  "parameters": WorkspaceCustomParametersCreate.nullish(),
  "uiDefinitionUri": z.string().nullish(),
  "authorizations": z.array(WorkspaceProviderAuthorizationCreate).nullish(),
  "createdBy": CreatedByCreate.nullish(),
  "updatedBy": CreatedByCreate.nullish(),
  "storageAccountIdentity": ManagedIdentityConfigurationCreate.nullish(),
  "managedDiskIdentity": ManagedIdentityConfigurationCreate.nullish(),
  "encryption": WorkspacePropertiesEncryptionCreate.nullish(),
  "enhancedSecurityCompliance": EnhancedSecurityComplianceDefinitionCreate
    .nullish(),
  "publicNetworkAccess": z.string().nullish(),
  "requiredNsgRules": z.string().nullish(),
  "defaultCatalog": DefaultCatalogPropertiesCreate.nullish(),
  "accessConnector": WorkspacePropertiesAccessConnectorCreate.nullish(),
  "defaultStorageFirewall": z.string().nullish(),
});

const SkuCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "tier": z.string().nullish(),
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

const WorkspaceCustomStringParameter = z.looseObject({
  "type": z.string().describe("The type of variable that this is").nullish(),
  "value": z.string().describe("The value which should be used for this field.")
    .nullish(),
});

const WorkspaceNoPublicIPBooleanParameter = z.looseObject({
  "type": z.string().describe("The type of variable that this is").nullish(),
  "value": z.boolean().describe(
    "The value which should be used for this field.",
  ).nullish(),
});

const WorkspaceCustomBooleanParameter = z.looseObject({
  "type": z.string().describe("The type of variable that this is").nullish(),
  "value": z.boolean().describe(
    "The value which should be used for this field.",
  ).nullish(),
});

const Encryption = z.looseObject({
  "keySource": z.string().describe(
    "The encryption keySource (provider). Possible values (case-insensitive):  Default, Microsoft.Keyvault",
  ).nullish(),
  "KeyName": z.string().describe("The name of KeyVault key.").nullish(),
  "keyversion": z.string().describe("The version of KeyVault key.").nullish(),
  "keyvaulturi": z.string().describe("The Uri of KeyVault.").nullish(),
});

const WorkspaceEncryptionParameter = z.looseObject({
  "type": z.string().describe("The type of variable that this is").nullish(),
  "value": Encryption.describe("The value which should be used for this field.")
    .nullish(),
});

const WorkspaceCustomObjectParameter = z.looseObject({
  "type": z.string().describe("The type of variable that this is").nullish(),
  "value": z.unknown().describe(
    "The value which should be used for this field.",
  ).nullish(),
});

const WorkspaceCustomParameters = z.looseObject({
  "amlWorkspaceId": WorkspaceCustomStringParameter.describe(
    "The ID of a Azure Machine Learning workspace to link with Databricks workspace. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "customVirtualNetworkId": WorkspaceCustomStringParameter.describe(
    "The ID of a Virtual Network where this Databricks Cluster should be created. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "customPublicSubnetName": WorkspaceCustomStringParameter.describe(
    "The name of a Public Subnet within the Virtual Network. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "customPrivateSubnetName": WorkspaceCustomStringParameter.describe(
    "The name of the Private Subnet within the Virtual Network. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "enableNoPublicIp": WorkspaceNoPublicIPBooleanParameter.describe(
    "Boolean indicating whether the public IP should be disabled. Default value is true. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "loadBalancerBackendPoolName": WorkspaceCustomStringParameter.describe(
    "Name of the outbound Load Balancer Backend Pool for Secure Cluster Connectivity (No Public IP). Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "loadBalancerId": WorkspaceCustomStringParameter.describe(
    "Resource URI of Outbound Load balancer for Secure Cluster Connectivity (No Public IP) workspace. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "natGatewayName": WorkspaceCustomStringParameter.describe(
    "Name of the NAT gateway for Secure Cluster Connectivity (No Public IP) workspace subnets. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "publicIpName": WorkspaceCustomStringParameter.describe(
    "Name of the Public IP for No Public IP workspace with managed vNet. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "prepareEncryption": WorkspaceCustomBooleanParameter.describe(
    "Prepare the workspace for encryption. Enables the Managed Identity for managed storage account. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "encryption": WorkspaceEncryptionParameter.describe(
    "Contains the encryption details for Customer-Managed Key (CMK) enabled workspace.Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "requireInfrastructureEncryption": WorkspaceCustomBooleanParameter.describe(
    "A boolean indicating whether or not the DBFS root file system will be enabled with secondary layer of encryption with platform managed keys for data at rest. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "storageAccountName": WorkspaceCustomStringParameter.describe(
    "Default DBFS storage account name. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "storageAccountSkuName": WorkspaceCustomStringParameter.describe(
    "Storage account SKU name, ex: Standard_GRS, Standard_LRS. Refer https://aka.ms/storageskus for valid inputs. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "vnetAddressPrefix": WorkspaceCustomStringParameter.describe(
    "Address prefix for Managed virtual network. Default value for this input is 10.139. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "resourceTags": WorkspaceCustomObjectParameter.describe(
    "Tags applied to resources under Managed resource group. These can be updated by updating tags at workspace level. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
});

const WorkspaceProviderAuthorization = z.looseObject({
  "principalId": z.string().describe(
    "The provider's principal identifier. This is the identity that the provider will use to call ARM to manage the workspace resources.",
  ).nullish(),
  "roleDefinitionId": z.string().describe(
    "The provider's role definition identifier. This role will define all the permissions that the provider must have on the workspace's container resource group. This role definition cannot have permission to delete the resource group.",
  ).nullish(),
});

const CreatedBy = z.looseObject({
  "oid": z.string().describe("The Object ID that created the workspace.")
    .nullish(),
  "puid": z.string().describe(
    "The Personal Object ID corresponding to the object ID above",
  ).nullish(),
  "applicationId": z.string().describe(
    "The application ID of the application that initiated the creation of the workspace. For example, Azure Portal.",
  ).nullish(),
});

const ManagedIdentityConfiguration = z.looseObject({
  "principalId": z.string().describe(
    "The objectId of the Managed Identity that is linked to the Managed Storage account.",
  ).nullish(),
  "tenantId": z.string().describe(
    "The tenant Id where the Managed Identity is created.",
  ).nullish(),
  "type": z.string().describe(
    "The type of Identity created. It can be either SystemAssigned or UserAssigned.",
  ).nullish(),
});

const EncryptionV2KeyVaultProperties = z.looseObject({
  "keyVaultUri": z.string().describe("The Uri of KeyVault.").nullish(),
  "keyName": z.string().describe("The name of KeyVault key.").nullish(),
  "keyVersion": z.string().describe("The version of KeyVault key.").nullish(),
});

const EncryptionV2 = z.looseObject({
  "keySource": z.string().describe(
    "The encryption keySource (provider). Possible values (case-insensitive):  Microsoft.Keyvault",
  ).nullish(),
  "keyVaultProperties": EncryptionV2KeyVaultProperties.describe(
    "Key Vault input properties for encryption.",
  ).nullish(),
});

const ManagedDiskEncryptionKeyVaultProperties = z.looseObject({
  "keyVaultUri": z.string().describe("The URI of KeyVault.").nullish(),
  "keyName": z.string().describe("The name of KeyVault key.").nullish(),
  "keyVersion": z.string().describe("The version of KeyVault key.").nullish(),
});

const ManagedDiskEncryption = z.looseObject({
  "keySource": z.string().describe(
    "The encryption keySource (provider). Possible values (case-insensitive):  Microsoft.Keyvault. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "keyVaultProperties": ManagedDiskEncryptionKeyVaultProperties.describe(
    "Key Vault input properties for encryption.",
  ).nullish(),
  "rotationToLatestKeyVersionEnabled": z.boolean().describe(
    "Indicate whether the latest key version should be automatically used for Managed Disk Encryption.",
  ).nullish(),
});

const EncryptionEntitiesDefinition = z.looseObject({
  "managedServices": EncryptionV2.describe(
    "Encryption properties for the databricks managed services. Supported in both Serverless and Hybrid ComputeMode.",
  ).nullish(),
  "managedDisk": ManagedDiskEncryption.describe(
    "Encryption properties for the databricks managed disks. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
});

const WorkspacePropertiesEncryption = z.looseObject({
  "entities": EncryptionEntitiesDefinition.describe(
    "Encryption entities definition for the workspace.",
  ).nullish(),
});

const AutomaticClusterUpdateDefinition = z.looseObject({
  "value": z.string().nullish(),
});

const ComplianceSecurityProfileDefinition = z.looseObject({
  "complianceStandards": z.array(z.string()).describe(
    "Compliance standards associated with the workspace.",
  ).nullish(),
  "value": z.string().nullish(),
});

const EnhancedSecurityMonitoringDefinition = z.looseObject({
  "value": z.string().nullish(),
});

const EnhancedSecurityComplianceDefinition = z.looseObject({
  "automaticClusterUpdate": AutomaticClusterUpdateDefinition.describe(
    "Status of automated cluster updates feature.",
  ).nullish(),
  "complianceSecurityProfile": ComplianceSecurityProfileDefinition.describe(
    "Status of Compliance Security Profile feature.",
  ).nullish(),
  "enhancedSecurityMonitoring": EnhancedSecurityMonitoringDefinition.describe(
    "Status of Enhanced Security Monitoring feature.",
  ).nullish(),
});

const PrivateEndpoint = z.looseObject({
  "id": z.string().describe("The resource identifier.").nullish(),
});

const PrivateLinkServiceConnectionState = z.looseObject({
  "status": z.string().describe("The status of a private endpoint connection")
    .nullish(),
  "description": z.string().describe(
    "The description for the current state of a private endpoint connection",
  ).nullish(),
  "actionsRequired": z.string().describe(
    "Actions required for a private endpoint connection",
  ).nullish(),
});

const PrivateEndpointConnectionProperties = z.looseObject({
  "privateEndpoint": PrivateEndpoint.describe("Private endpoint").nullish(),
  "groupIds": z.array(z.string()).describe(
    "GroupIds from the private link service resource.",
  ).nullish(),
  "privateLinkServiceConnectionState": PrivateLinkServiceConnectionState
    .describe("Private endpoint connection state").nullish(),
  "provisioningState": z.string().describe(
    "Provisioning state of the private endpoint connection.",
  ).nullish(),
});

const PrivateEndpointConnection = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the private endpoint connection")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": PrivateEndpointConnectionProperties.describe(
    "The private endpoint connection properties.",
  ).nullish(),
});

const DefaultCatalogProperties = z.looseObject({
  "initialType": z.string().describe(
    "Defines the initial type of the default catalog. Possible values (case-insensitive):  HiveMetastore, UnityCatalog",
  ).nullish(),
  "initialName": z.string().describe(
    "Specifies the initial Name of default catalog. If not specified, the name of the workspace will be used.",
  ).nullish(),
});

const WorkspacePropertiesAccessConnector = z.looseObject({
  "id": z.string().describe(
    "The resource ID of Azure Databricks Access Connector Resource.",
  ).nullish(),
  "identityType": z.string().describe(
    "The identity type of the Access Connector Resource.",
  ).nullish(),
  "userAssignedIdentityId": z.string().describe(
    "The resource ID of the User Assigned Identity associated with the Access Connector Resource. This is required for type 'UserAssigned' and not valid for type 'SystemAssigned'.",
  ).nullish(),
});

const WorkspaceProperties = z.looseObject({
  "computeMode": z.string().describe(
    "The workspace compute mode. Required on create, cannot be changed. Possible values include: 'Serverless', 'Hybrid'",
  ).nullish(),
  "managedResourceGroupId": z.string().describe(
    "The managed resource group Id. Required in Hybrid ComputeMode workspace. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "parameters": WorkspaceCustomParameters.describe(
    "The workspace's custom parameters.",
  ).nullish(),
  "provisioningState": z.string().describe("The workspace provisioning state.")
    .nullish(),
  "uiDefinitionUri": z.string().describe(
    "The blob URI where the UI definition file is located.",
  ).nullish(),
  "authorizations": z.array(WorkspaceProviderAuthorization).describe(
    "The workspace provider authorizations.",
  ).nullish(),
  "createdBy": CreatedBy.describe(
    "Indicates the Object ID, PUID and Application ID of entity that created the workspace.",
  ).nullish(),
  "updatedBy": CreatedBy.describe(
    "Indicates the Object ID, PUID and Application ID of entity that last updated the workspace.",
  ).nullish(),
  "createdDateTime": z.string().describe(
    "Specifies the date and time when the workspace is created.",
  ).nullish(),
  "workspaceId": z.string().describe(
    "The unique identifier of the databricks workspace in databricks control plane.",
  ).nullish(),
  "workspaceUrl": z.string().describe(
    "The workspace URL which is of the format 'adb-{workspaceId}.{random}.azuredatabricks.net'",
  ).nullish(),
  "storageAccountIdentity": ManagedIdentityConfiguration.describe(
    "The details of Managed Identity of Storage Account. Only returned in Hybrid ComputeMode workspace.",
  ).nullish(),
  "managedDiskIdentity": ManagedIdentityConfiguration.describe(
    "The details of Managed Identity of Disk Encryption Set used for Managed Disk Encryption. Only returned in Hybrid ComputeMode workspace.",
  ).nullish(),
  "diskEncryptionSetId": z.string().describe(
    "The resource Id of the managed disk encryption set. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "encryption": WorkspacePropertiesEncryption.describe(
    "Encryption properties for databricks workspace. Supported in both Serverless and Hybrid ComputeMode workspace.",
  ).nullish(),
  "enhancedSecurityCompliance": EnhancedSecurityComplianceDefinition.describe(
    "Contains settings related to the Enhanced Security and Compliance Add-On. Supported in both Serverless and Hybrid ComputeMode workspace.",
  ).nullish(),
  "privateEndpointConnections": z.array(PrivateEndpointConnection).describe(
    "Private endpoint connections created on the workspace. Supported in both Serverless and Hybrid ComputeMode workspace.",
  ).nullish(),
  "publicNetworkAccess": z.string().describe(
    "The network access type for accessing workspace. Set value to disabled to access workspace only via private link. Used to configure front-end only private link for Serverless ComputeMode workspace.",
  ).nullish(),
  "requiredNsgRules": z.string().describe(
    "Gets or sets a value indicating whether data plane (clusters) to control plane communication happen over private endpoint. Supported values are 'AllRules' and 'NoAzureDatabricksRules'. 'NoAzureServiceRules' value is for internal use only. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "defaultCatalog": DefaultCatalogProperties.describe(
    "Properties for Default Catalog configuration during workspace creation. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "isUcEnabled": z.boolean().describe(
    "Indicates whether unity catalog enabled for the workspace or not. Set as true in Serverless ComputeMode workspace.",
  ).nullish(),
  "accessConnector": WorkspacePropertiesAccessConnector.describe(
    "Access Connector Resource that is going to be associated with Databricks Workspace. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
  "defaultStorageFirewall": z.string().describe(
    "Gets or Sets Default Storage Firewall configuration information. Not allowed in Serverless ComputeMode workspace.",
  ).nullish(),
});

const Sku = z.looseObject({
  "name": z.string().describe("The SKU name.").nullish(),
  "tier": z.string().describe("The SKU tier.").nullish(),
});

const Workspace = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of the workspace.").nullish(),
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
  "properties": WorkspaceProperties.describe("The workspace properties.")
    .nullish(),
  "sku": Sku.describe("The SKU of the resource.").nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": WorkspacePropertiesCreate.nullish(),
  "sku": SkuCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
});

const REQUIRED: string[] = ["location", "properties"];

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
    "Name of the workspace (path parameter workspaceName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": WorkspacePropertiesInput.describe("The workspace properties.")
    .nullish(),
  "sku": SkuInput.describe("The SKU of the resource.").nullish(),
});

/** Swamp extension model for Microsoft.Databricks/workspaces. Registered at `@swamp/azure/databricks/workspace`. */
export const model = {
  type: "@swamp/azure/databricks/workspace",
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
      description: "Microsoft.Databricks/workspaces as last read from Azure",
      schema: Workspace,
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
      description: "A workspace found by list, named from its ARM ID",
      schema: Workspace,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the workspace, or converge it to the definition (PUT is idempotent).",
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
      description: "Gets the workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the workspace is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Updates a workspace.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Deletes the workspace.",
      arguments: z.object({
        "forceDeletion": z.boolean().describe(
          "Optional parameter to retain default unity catalog data. By default the data will retained if Uc is enabled on the workspace.",
        ).optional(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List workspace resources; each is stored as an item named from its ARM ID. Operations: listByResourceGroup, listBySubscription.",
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
