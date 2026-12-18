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

// Auto-generated extension model for @swamp/azure/informatica-datamanagement/organization-serverless-runtime
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Informatica.DataManagement/organizations/serverlessRuntimes.
 *
 * A Serverless Runtime environment  resource by Informatica.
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}/serverlessRuntimes/{serverlessRuntimeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}/serverlessRuntimes/{serverlessRuntimeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}/serverlessRuntimes/{serverlessRuntimeName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}/serverlessRuntimes/{serverlessRuntimeName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "list:listByInformaticaOrganizationResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}/serverlessRuntimes",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "checkDependencies": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}/serverlessRuntimes/{serverlessRuntimeName}/checkDependencies",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "startFailedServerlessRuntime": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}/serverlessRuntimes/{serverlessRuntimeName}/startFailedServerlessRuntime",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
  "serverlessResourceById": {
    "verb": "POST",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}/serverlessRuntimes/{serverlessRuntimeName}/serverlessResourceById",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Informatica.DataManagement",
    "resourceType": "organizations/serverlessRuntimes",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Informatica.DataManagement/organizations/{organizationName}/serverlessRuntimes/{serverlessRuntimeName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "organizationName": "organizationName",
      "serverlessRuntimeName": "name",
    },
    "knownApiVersions": [
      "2025-11-27",
      "2024-11-29-preview",
      "2024-07-22-preview",
      "2024-05-08",
      "2023-08-20-preview",
      "2023-03-01-preview",
    ],
    "fieldVersions": [
      [
        "properties.serverlessRuntimeDataDisks",
        "2025-11-27",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const NetworkInterfaceConfigurationInput = z.object({
  "vnetId": z.string().describe("Virtual network resource id"),
  "subnetId": z.string().describe("Virtual network subnet resource id"),
  "vnetResourceGuid": z.string().describe("Virtual network resource guid")
    .nullish(),
});

const ServerlessRuntimeNetworkProfileInput = z.object({
  "networkInterfaceConfiguration": NetworkInterfaceConfigurationInput.describe(
    "Network Interface Configuration Profile",
  ),
});

const AdvancedCustomPropertiesInput = z.object({
  "key": z.string().describe("advanced custom properties key").nullish(),
  "value": z.string().describe("advanced custom properties value").nullish(),
});

const ServerlessRuntimeDataDiskInput = z.object({
  "type": z.string().describe("Type of the data disk").nullish(),
  "serverHostOrIpAddress": z.string().describe("Server Host or IP Address")
    .nullish(),
  "sourceMount": z.string().describe("Source mount point").nullish(),
  "targetMount": z.string().describe("Target mount point").nullish(),
  "mountOptions": z.string().describe("Mount options").nullish(),
});

const ApplicationConfigsInput = z.object({
  "type": z.string().describe("Type of the application config."),
  "name": z.string().describe("Name of the application config."),
  "value": z.string().describe("Value of the application config."),
  "platform": z.string().describe("Platform type of the application config."),
  "customized": z.string().describe(
    "Customized value of the application config.",
  ),
  "defaultValue": z.string().describe(
    "Default value of the application config.",
  ),
});

const CdiConfigPropsInput = z.object({
  "engineName": z.string().describe("EngineName of the application config."),
  "engineVersion": z.string().describe(
    "EngineVersion of the application config.",
  ),
  "applicationConfigs": z.array(ApplicationConfigsInput).describe(
    "ApplicationConfigs of the CDI or CDIE.",
  ),
});

const ServerlessRuntimeConfigPropertiesInput = z.object({
  "cdiConfigProps": z.array(CdiConfigPropsInput).describe(
    "The List of Informatica Serverless Runtime CDI Config Properties.",
  ).nullish(),
  "cdieConfigProps": z.array(CdiConfigPropsInput).describe(
    "The List of Informatica Serverless Runtime CDIE Config Properties.",
  ).nullish(),
});

const ServerlessRuntimeTagInput = z.object({
  "name": z.string().describe("The name (also known as the key) of the tag.")
    .nullish(),
  "value": z.string().describe("The value of the tag.").nullish(),
});

const ServerlessRuntimeUserContextPropertiesInput = z.object({
  "userContextToken": z.string().describe("User context token for OBO flow."),
});

const InformaticaServerlessRuntimePropertiesInput = z.object({
  "description": z.string().describe("description of the serverless runtime.")
    .nullish(),
  "platform": z.string().describe(
    "Platform type of the Serverless Runtime. Known values: AZURE.",
  ).nullish(),
  "applicationType": z.string().describe(
    "Application type of the Serverless Runtime environment. Known values: CDI, CDIE.",
  ).nullish(),
  "computeUnits": z.string().describe(
    "Compute units of the serverless runtime.",
  ).nullish(),
  "executionTimeout": z.string().describe("Serverless Execution timeout")
    .nullish(),
  "serverlessAccountLocation": z.string().describe(
    "Serverless account creation location",
  ),
  "serverlessRuntimeNetworkProfile": ServerlessRuntimeNetworkProfileInput
    .describe("Informatica Serverless Network profile properties.").nullish(),
  "advancedCustomProperties": z.array(AdvancedCustomPropertiesInput).describe(
    "String KV pairs indicating Advanced custom properties.",
  ).nullish(),
  "supplementaryFileLocation": z.string().describe(
    "Supplementary file location.",
  ).nullish(),
  "serverlessRuntimeDataDisks": z.array(ServerlessRuntimeDataDiskInput)
    .describe("Serverless runtime data disks").nullish(),
  "serverlessRuntimeConfig": ServerlessRuntimeConfigPropertiesInput.describe(
    "Serverless config properties",
  ).nullish(),
  "serverlessRuntimeTags": z.array(ServerlessRuntimeTagInput).describe(
    "Serverless Runtime Tags",
  ).nullish(),
  "serverlessRuntimeUserContextProperties":
    ServerlessRuntimeUserContextPropertiesInput.describe(
      "Serverless runtime user context properties",
    ).nullish(),
});

const UserAssignedIdentityInput = z.object({});

const ManagedServiceIdentityInput = z.object({
  "type": z.string().describe(
    "The type of managed identity assigned to this resource. Known values: None, SystemAssigned, UserAssigned, SystemAssigned,UserAssigned, SystemAssigned, UserAssigned.",
  ),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityInput.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const NetworkInterfaceConfigurationCreate: z.ZodType = z.object({
  "vnetId": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "vnetResourceGuid": z.string().nullish(),
});

const ServerlessRuntimeNetworkProfileCreate: z.ZodType = z.object({
  "networkInterfaceConfiguration": NetworkInterfaceConfigurationCreate
    .nullish(),
});

const AdvancedCustomPropertiesCreate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const ServerlessRuntimeDataDiskCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "serverHostOrIpAddress": z.string().nullish(),
  "sourceMount": z.string().nullish(),
  "targetMount": z.string().nullish(),
  "mountOptions": z.string().nullish(),
});

const ApplicationConfigsCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "platform": z.string().nullish(),
  "customized": z.string().nullish(),
  "defaultValue": z.string().nullish(),
});

const CdiConfigPropsCreate: z.ZodType = z.object({
  "engineName": z.string().nullish(),
  "engineVersion": z.string().nullish(),
  "applicationConfigs": z.array(ApplicationConfigsCreate).nullish(),
});

const ServerlessRuntimeConfigPropertiesCreate: z.ZodType = z.object({
  "cdiConfigProps": z.array(CdiConfigPropsCreate).nullish(),
  "cdieConfigProps": z.array(CdiConfigPropsCreate).nullish(),
});

const ServerlessRuntimeTagCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ServerlessRuntimeUserContextPropertiesCreate: z.ZodType = z.object({
  "userContextToken": z.string().nullish(),
});

const InformaticaServerlessRuntimePropertiesCreate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "platform": z.string().nullish(),
  "applicationType": z.string().nullish(),
  "computeUnits": z.string().nullish(),
  "executionTimeout": z.string().nullish(),
  "serverlessAccountLocation": z.string().nullish(),
  "serverlessRuntimeNetworkProfile": ServerlessRuntimeNetworkProfileCreate
    .nullish(),
  "advancedCustomProperties": z.array(AdvancedCustomPropertiesCreate).nullish(),
  "supplementaryFileLocation": z.string().nullish(),
  "serverlessRuntimeDataDisks": z.array(ServerlessRuntimeDataDiskCreate)
    .nullish(),
  "serverlessRuntimeConfig": ServerlessRuntimeConfigPropertiesCreate.nullish(),
  "serverlessRuntimeTags": z.array(ServerlessRuntimeTagCreate).nullish(),
  "serverlessRuntimeUserContextProperties":
    ServerlessRuntimeUserContextPropertiesCreate.nullish(),
});

const UserAssignedIdentityCreate: z.ZodType = z.object({});

const ManagedServiceIdentityCreate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityCreate.nullable().nullable(),
  ).nullish(),
});

const UserAssignedIdentityUpdate: z.ZodType = z.object({});

const ManagedServiceIdentityUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentityUpdate.nullable().nullable(),
  ).nullish(),
});

const NetworkInterfaceConfigurationUpdateUpdate: z.ZodType = z.object({
  "vnetId": z.string().nullish(),
  "subnetId": z.string().nullish(),
  "vnetResourceGuid": z.string().nullish(),
});

const ServerlessRuntimeNetworkProfileUpdateUpdate: z.ZodType = z.object({
  "networkInterfaceConfiguration": NetworkInterfaceConfigurationUpdateUpdate
    .nullish(),
});

const AdvancedCustomPropertiesUpdate: z.ZodType = z.object({
  "key": z.string().nullish(),
  "value": z.string().nullish(),
});

const ServerlessRuntimeDataDiskUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "serverHostOrIpAddress": z.string().nullish(),
  "sourceMount": z.string().nullish(),
  "targetMount": z.string().nullish(),
  "mountOptions": z.string().nullish(),
});

const ApplicationConfigsUpdate: z.ZodType = z.object({
  "type": z.string().nullish(),
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "platform": z.string().nullish(),
  "customized": z.string().nullish(),
  "defaultValue": z.string().nullish(),
});

const CdiConfigPropsUpdate: z.ZodType = z.object({
  "engineName": z.string().nullish(),
  "engineVersion": z.string().nullish(),
  "applicationConfigs": z.array(ApplicationConfigsUpdate).nullish(),
});

const ServerlessRuntimeConfigPropertiesUpdateUpdate: z.ZodType = z.object({
  "cdiConfigProps": z.array(CdiConfigPropsUpdate).nullish(),
  "cdieConfigProps": z.array(CdiConfigPropsUpdate).nullish(),
});

const ServerlessRuntimeTagUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
});

const ServerlessRuntimeUserContextPropertiesUpdateUpdate: z.ZodType = z.object({
  "userContextToken": z.string().nullish(),
});

const ServerlessRuntimePropertiesCustomUpdateUpdate: z.ZodType = z.object({
  "description": z.string().nullish(),
  "platform": z.string().nullish(),
  "applicationType": z.string().nullish(),
  "computeUnits": z.string().nullish(),
  "executionTimeout": z.string().nullish(),
  "serverlessAccountLocation": z.string().nullish(),
  "serverlessRuntimeNetworkProfile": ServerlessRuntimeNetworkProfileUpdateUpdate
    .nullish(),
  "advancedCustomProperties": z.array(AdvancedCustomPropertiesUpdate).nullish(),
  "supplementaryFileLocation": z.string().nullish(),
  "serverlessRuntimeDataDisks": z.array(ServerlessRuntimeDataDiskUpdate)
    .nullish(),
  "serverlessRuntimeConfig": ServerlessRuntimeConfigPropertiesUpdateUpdate
    .nullish(),
  "serverlessRuntimeTags": z.array(ServerlessRuntimeTagUpdate).nullish(),
  "serverlessRuntimeUserContextProperties":
    ServerlessRuntimeUserContextPropertiesUpdateUpdate.nullish(),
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

const NetworkInterfaceConfiguration = z.looseObject({
  "vnetId": z.string().describe("Virtual network resource id").nullish(),
  "subnetId": z.string().describe("Virtual network subnet resource id")
    .nullish(),
  "vnetResourceGuid": z.string().describe("Virtual network resource guid")
    .nullish(),
});

const ServerlessRuntimeNetworkProfile = z.looseObject({
  "networkInterfaceConfiguration": NetworkInterfaceConfiguration.describe(
    "Network Interface Configuration Profile",
  ).nullish(),
});

const AdvancedCustomProperties = z.looseObject({
  "key": z.string().describe("advanced custom properties key").nullish(),
  "value": z.string().describe("advanced custom properties value").nullish(),
});

const ServerlessRuntimeDataDisk = z.looseObject({
  "type": z.string().describe("Type of the data disk").nullish(),
  "serverHostOrIpAddress": z.string().describe("Server Host or IP Address")
    .nullish(),
  "sourceMount": z.string().describe("Source mount point").nullish(),
  "targetMount": z.string().describe("Target mount point").nullish(),
  "mountOptions": z.string().describe("Mount options").nullish(),
});

const ApplicationConfigs = z.looseObject({
  "type": z.string().describe("Type of the application config.").nullish(),
  "name": z.string().describe("Name of the application config.").nullish(),
  "value": z.string().describe("Value of the application config.").nullish(),
  "platform": z.string().describe("Platform type of the application config.")
    .nullish(),
  "customized": z.string().describe(
    "Customized value of the application config.",
  ).nullish(),
  "defaultValue": z.string().describe(
    "Default value of the application config.",
  ).nullish(),
});

const CdiConfigProps = z.looseObject({
  "engineName": z.string().describe("EngineName of the application config.")
    .nullish(),
  "engineVersion": z.string().describe(
    "EngineVersion of the application config.",
  ).nullish(),
  "applicationConfigs": z.array(ApplicationConfigs).describe(
    "ApplicationConfigs of the CDI or CDIE.",
  ).nullish(),
});

const ServerlessRuntimeConfigProperties = z.looseObject({
  "cdiConfigProps": z.array(CdiConfigProps).describe(
    "The List of Informatica Serverless Runtime CDI Config Properties.",
  ).nullish(),
  "cdieConfigProps": z.array(CdiConfigProps).describe(
    "The List of Informatica Serverless Runtime CDIE Config Properties.",
  ).nullish(),
});

const ServerlessRuntimeTag = z.looseObject({
  "name": z.string().describe("The name (also known as the key) of the tag.")
    .nullish(),
  "value": z.string().describe("The value of the tag.").nullish(),
});

const ServerlessRuntimeUserContextProperties = z.looseObject({
  "userContextToken": z.string().describe("User context token for OBO flow.")
    .nullish(),
});

const InformaticaServerlessRuntimeProperties = z.looseObject({
  "provisioningState": z.string().describe(
    "Provisioning State of the resource.",
  ).nullish(),
  "description": z.string().describe("description of the serverless runtime.")
    .nullish(),
  "platform": z.string().describe("Platform type of the Serverless Runtime.")
    .nullish(),
  "applicationType": z.string().describe(
    "Application type of the Serverless Runtime environment.",
  ).nullish(),
  "computeUnits": z.string().describe(
    "Compute units of the serverless runtime.",
  ).nullish(),
  "executionTimeout": z.string().describe("Serverless Execution timeout")
    .nullish(),
  "serverlessAccountLocation": z.string().describe(
    "Serverless account creation location",
  ).nullish(),
  "serverlessRuntimeNetworkProfile": ServerlessRuntimeNetworkProfile.describe(
    "Informatica Serverless Network profile properties.",
  ).nullish(),
  "advancedCustomProperties": z.array(AdvancedCustomProperties).describe(
    "String KV pairs indicating Advanced custom properties.",
  ).nullish(),
  "supplementaryFileLocation": z.string().describe(
    "Supplementary file location.",
  ).nullish(),
  "serverlessRuntimeDataDisks": z.array(ServerlessRuntimeDataDisk).describe(
    "Serverless runtime data disks",
  ).nullish(),
  "serverlessRuntimeConfig": ServerlessRuntimeConfigProperties.describe(
    "Serverless config properties",
  ).nullish(),
  "serverlessRuntimeTags": z.array(ServerlessRuntimeTag).describe(
    "Serverless Runtime Tags",
  ).nullish(),
  "serverlessRuntimeUserContextProperties":
    ServerlessRuntimeUserContextProperties.describe(
      "Serverless runtime user context properties",
    ).nullish(),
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
    "The type of managed identity assigned to this resource.",
  ).nullish(),
  "userAssignedIdentities": z.record(
    z.string(),
    UserAssignedIdentity.nullable().nullable(),
  ).describe("The identities assigned to this resource by the user.").nullish(),
});

const InformaticaServerlessRuntimeResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of the Serverless Runtime resource")
    .nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": InformaticaServerlessRuntimeProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "identity": ManagedServiceIdentity.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": InformaticaServerlessRuntimePropertiesCreate.nullish(),
  "identity": ManagedServiceIdentityCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "identity": ManagedServiceIdentityUpdate.nullish(),
  "properties": ServerlessRuntimePropertiesCustomUpdateUpdate.nullish(),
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
  "organizationName": z.string().describe("Path parameter organizationName.")
    .optional(),
  "name": z.string().describe(
    "Name of the organization-serverless-runtime (path parameter serverlessRuntimeName).",
  ).optional(),
  "properties": z.object({
    "description": z.string().describe("description of the serverless runtime.")
      .nullish(),
    "platform": z.string().describe(
      "Platform type of the Serverless Runtime. Known values: AZURE.",
    ).nullish(),
    "applicationType": z.string().describe(
      "Application type of the Serverless Runtime environment. Known values: CDI, CDIE.",
    ).nullish(),
    "computeUnits": z.string().describe(
      "Compute units of the serverless runtime.",
    ).nullish(),
    "executionTimeout": z.string().describe("Serverless Execution timeout")
      .nullish(),
    "serverlessAccountLocation": z.string().describe(
      "Serverless account creation location",
    ).nullish(),
    "serverlessRuntimeNetworkProfile": z.object({
      "networkInterfaceConfiguration": z.object({
        "vnetId": z.string().describe("Virtual network resource id").nullish(),
        "subnetId": z.string().describe("Virtual network subnet resource id")
          .nullish(),
        "vnetResourceGuid": z.string().describe("Virtual network resource guid")
          .nullish(),
      }).describe("Network Interface Configuration Profile").nullish(),
    }).describe("Informatica Serverless Network profile properties.").nullish(),
    "advancedCustomProperties": z.array(AdvancedCustomPropertiesInput).describe(
      "String KV pairs indicating Advanced custom properties.",
    ).nullish(),
    "supplementaryFileLocation": z.string().describe(
      "Supplementary file location.",
    ).nullish(),
    "serverlessRuntimeDataDisks": z.array(ServerlessRuntimeDataDiskInput)
      .describe("Serverless runtime data disks").nullish(),
    "serverlessRuntimeConfig": z.object({
      "cdiConfigProps": z.array(CdiConfigPropsInput).describe(
        "The List of Informatica Serverless Runtime CDI Config Properties.",
      ).nullish(),
      "cdieConfigProps": z.array(CdiConfigPropsInput).describe(
        "The List of Informatica Serverless Runtime CDIE Config Properties.",
      ).nullish(),
    }).describe("Serverless config properties").nullish(),
    "serverlessRuntimeTags": z.array(ServerlessRuntimeTagInput).describe(
      "Serverless Runtime Tags",
    ).nullish(),
    "serverlessRuntimeUserContextProperties": z.object({
      "userContextToken": z.string().describe(
        "User context token for OBO flow.",
      ).nullish(),
    }).describe("Serverless runtime user context properties").nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "identity": ManagedServiceIdentityInput.describe(
    "The managed service identities assigned to this resource.",
  ).nullish(),
});

/** Swamp extension model for Informatica.DataManagement/organizations/serverlessRuntimes. Registered at `@swamp/azure/informatica-datamanagement/organization-serverless-runtime`. */
export const model = {
  type:
    "@swamp/azure/informatica-datamanagement/organization-serverless-runtime",
  version: "2026.12.17.1",
  globalArguments: GlobalArgsSchema,
  resources: {
    state: {
      description:
        "Informatica.DataManagement/organizations/serverlessRuntimes as last read from Azure",
      schema: InformaticaServerlessRuntimeResource,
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
        "A organization-serverless-runtime found by list, named from its ARM ID",
      schema: InformaticaServerlessRuntimeResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the organization-serverless-runtime, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a InformaticaServerlessRuntimeResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the organization-serverless-runtime is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a InformaticaServerlessRuntimeResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a InformaticaServerlessRuntimeResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List organization-serverless-runtime resources; each is stored as an item named from its ARM ID. Operations: listByInformaticaOrganizationResource.",
      arguments: z.object({
        listOperation: z.enum(["listByInformaticaOrganizationResource"])
          .default("listByInformaticaOrganizationResource")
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
    "checkDependencies": {
      description: "Checks all dependencies for a serverless runtime resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["checkDependencies"],
          "checkDependencies",
          args,
          true,
        ),
    },
    "startFailedServerlessRuntime": {
      description: "Starts a failed runtime resource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["startFailedServerlessRuntime"],
          "startFailedServerlessRuntime",
          args,
          true,
        ),
    },
    "serverlessResourceById": {
      description: "Returns a serverless runtime resource by ID",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["serverlessResourceById"],
          "serverlessResourceById",
          args,
          true,
        ),
    },
  },
};
