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

// Auto-generated extension model for @swamp/azure/servicelinker/location-dryrun
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceLinker/locations/dryruns.
 *
 * a dryrun job resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceLinker/locations/{location}/dryruns/{dryrunName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceLinker/locations/{location}/dryruns/{dryrunName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceLinker/locations/{location}/dryruns/{dryrunName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceLinker/locations/{location}/dryruns/{dryrunName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
    ],
  },
  "list:listDryrun": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceLinker/locations/{location}/dryruns",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.ServiceLinker",
    "resourceType": "locations/dryruns",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.ServiceLinker/locations/{location}/dryruns/{dryrunName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "location": "location",
      "dryrunName": "name",
    },
    "knownApiVersions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties",
        "2024-04-01",
        null,
      ],
      [
        "properties.parameters",
        "2024-04-01",
        null,
      ],
      [
        "properties.parameters.actionName",
        "2024-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const DryrunParametersInput = z.looseObject({
  "actionName": z.string().describe(
    "The name of action for you dryrun job. Known values: createOrUpdate.",
  ),
});

const DryrunPropertiesInput = z.object({
  "parameters": DryrunParametersInput.describe("The parameters of the dryrun")
    .nullish(),
});

const AzureKeyVaultPropertiesCreate: z.ZodType = z.object({
  "type": z.literal("KeyVault"),
  "connectAsKubernetesCsiDriver": z.boolean().nullable().nullish(),
});

const AzureAppConfigPropertiesCreate: z.ZodType = z.object({
  "type": z.literal("AppConfig"),
  "connectWithKubernetesExtension": z.boolean().nullable().nullish(),
});

const AzureResourcePropertiesBaseCreate: z.ZodType = z.union([
  AzureKeyVaultPropertiesCreate,
  AzureAppConfigPropertiesCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const AzureResourceCreate: z.ZodType = z.object({
  "type": z.literal("AzureResource"),
  "id": z.string().nullish(),
  "resourceProperties": AzureResourcePropertiesBaseCreate.nullable().nullish(),
});

const ConfluentBootstrapServerCreate: z.ZodType = z.object({
  "type": z.literal("ConfluentBootstrapServer"),
  "endpoint": z.string().nullish(),
});

const FabricPlatformCreate: z.ZodType = z.object({
  "type": z.literal("FabricPlatform"),
  "endpoint": z.string().nullish(),
});

const SelfHostedServerCreate: z.ZodType = z.object({
  "type": z.literal("SelfHostedServer"),
  "endpoint": z.string().nullish(),
});

const ConfluentSchemaRegistryCreate: z.ZodType = z.object({
  "type": z.literal("ConfluentSchemaRegistry"),
  "endpoint": z.string().nullish(),
});

const TargetServiceBaseCreate: z.ZodType = z.union([
  AzureResourceCreate,
  ConfluentBootstrapServerCreate,
  FabricPlatformCreate,
  SelfHostedServerCreate,
  ConfluentSchemaRegistryCreate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const AccessKeyInfoBaseCreate: z.ZodType = z.object({
  "authType": z.literal("accessKey"),
  "authMode": z.string().nullish(),
  "permissions": z.array(z.string()).nullish(),
});

const ValueSecretInfoCreate: z.ZodType = z.object({
  "secretType": z.literal("rawValue"),
  "value": z.string().nullable().nullish(),
});

const KeyVaultSecretReferenceSecretInfoCreate: z.ZodType = z.object({
  "secretType": z.literal("keyVaultSecretReference"),
  "name": z.string().nullish(),
  "version": z.string().nullable().nullish(),
});

const KeyVaultSecretUriSecretInfoCreate: z.ZodType = z.object({
  "secretType": z.literal("keyVaultSecretUri"),
  "value": z.string().nullish(),
});

const SecretInfoBaseCreate: z.ZodType = z.union([
  ValueSecretInfoCreate,
  KeyVaultSecretReferenceSecretInfoCreate,
  KeyVaultSecretUriSecretInfoCreate,
  z.object({
    "secretType": z.string().nullish(),
  }),
]);

const SecretAuthInfoCreate: z.ZodType = z.object({
  "authType": z.literal("secret"),
  "authMode": z.string().nullish(),
  "name": z.string().nullable().nullish(),
  "secretInfo": SecretInfoBaseCreate.nullable().nullish(),
});

const UserAssignedIdentityAuthInfoCreate: z.ZodType = z.object({
  "authType": z.literal("userAssignedIdentity"),
  "authMode": z.string().nullish(),
  "userName": z.string().nullable().nullish(),
  "clientId": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const SystemAssignedIdentityAuthInfoCreate: z.ZodType = z.object({
  "authType": z.literal("systemAssignedIdentity"),
  "authMode": z.string().nullish(),
  "userName": z.string().nullable().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const ServicePrincipalSecretAuthInfoCreate: z.ZodType = z.object({
  "authType": z.literal("servicePrincipalSecret"),
  "authMode": z.string().nullish(),
  "userName": z.string().nullable().nullish(),
  "clientId": z.string().nullish(),
  "principalId": z.string().nullish(),
  "secret": z.string().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const ServicePrincipalCertificateAuthInfoCreate: z.ZodType = z.object({
  "authType": z.literal("servicePrincipalCertificate"),
  "authMode": z.string().nullish(),
  "clientId": z.string().nullish(),
  "principalId": z.string().nullish(),
  "certificate": z.string().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const UserAccountAuthInfoCreate: z.ZodType = z.object({
  "authType": z.literal("userAccount"),
  "authMode": z.string().nullish(),
  "userName": z.string().nullable().nullish(),
  "principalId": z.string().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const EasyAuthMicrosoftEntraIDAuthInfoCreate: z.ZodType = z.object({
  "authType": z.literal("easyAuthMicrosoftEntraID"),
  "authMode": z.string().nullish(),
  "clientId": z.string().nullish(),
  "secret": z.string().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
});

const AuthInfoBaseCreate: z.ZodType = z.union([
  AccessKeyInfoBaseCreate,
  SecretAuthInfoCreate,
  UserAssignedIdentityAuthInfoCreate,
  SystemAssignedIdentityAuthInfoCreate,
  ServicePrincipalSecretAuthInfoCreate,
  ServicePrincipalCertificateAuthInfoCreate,
  UserAccountAuthInfoCreate,
  EasyAuthMicrosoftEntraIDAuthInfoCreate,
  z.object({
    "authType": z.string().nullish(),
    "authMode": z.string().nullish(),
  }),
]);

const VNetSolutionCreate: z.ZodType = z.object({
  "type": z.string().nullable().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
});

const SecretStoreCreate: z.ZodType = z.object({
  "keyVaultId": z.string().nullable().nullish(),
  "keyVaultSecretName": z.string().nullable().nullish(),
});

const FirewallRulesCreate: z.ZodType = z.object({
  "ipRanges": z.array(z.string()).nullish(),
  "azureServices": z.string().nullish(),
  "callerClientIP": z.string().nullish(),
});

const PublicNetworkSolutionCreate: z.ZodType = z.object({
  "deleteOrUpdateBehavior": z.string().nullish(),
  "action": z.string().nullish(),
  "firewallRules": FirewallRulesCreate.nullish(),
});

const DaprMetadataCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secretRef": z.string().nullish(),
  "description": z.string().nullish(),
  "required": z.string().nullish(),
});

const DaprPropertiesCreate: z.ZodType = z.object({
  "version": z.string().nullable().nullish(),
  "componentType": z.string().nullable().nullish(),
  "secretStoreComponent": z.string().nullable().nullish(),
  "metadata": z.array(DaprMetadataCreate).nullish(),
  "scopes": z.array(z.string()).nullish(),
});

const ConfigurationStoreCreate: z.ZodType = z.object({
  "appConfigurationId": z.string().nullable().nullish(),
});

const ConfigurationInfoCreate: z.ZodType = z.object({
  "deleteOrUpdateBehavior": z.string().nullish(),
  "action": z.string().nullish(),
  "customizedKeys": z.record(z.string(), z.string().nullable()).nullish(),
  "daprProperties": DaprPropertiesCreate.nullish(),
  "additionalConfigurations": z.record(z.string(), z.string().nullable())
    .nullish(),
  "additionalConnectionStringProperties": z.record(
    z.string(),
    z.string().nullable(),
  ).nullish(),
  "configurationStore": ConfigurationStoreCreate.nullable().nullish(),
});

const CreateOrUpdateDryrunParametersCreate: z.ZodType = z.object({
  "actionName": z.literal("createOrUpdate"),
  "targetService": TargetServiceBaseCreate.nullish(),
  "authInfo": AuthInfoBaseCreate.nullish(),
  "clientType": z.string().nullish(),
  "vNetSolution": VNetSolutionCreate.nullable().nullish(),
  "secretStore": SecretStoreCreate.nullable().nullish(),
  "scope": z.string().nullable().nullish(),
  "publicNetworkSolution": PublicNetworkSolutionCreate.nullable().nullish(),
  "configurationInfo": ConfigurationInfoCreate.nullable().nullish(),
});

const DryrunParametersCreate: z.ZodType = z.union([
  CreateOrUpdateDryrunParametersCreate,
  z.object({
    "actionName": z.string().nullish(),
  }),
]);

const DryrunPropertiesCreate: z.ZodType = z.object({
  "parameters": DryrunParametersCreate.nullish(),
});

const AzureKeyVaultPropertiesUpdate: z.ZodType = z.object({
  "type": z.literal("KeyVault"),
  "connectAsKubernetesCsiDriver": z.boolean().nullable().nullish(),
});

const AzureAppConfigPropertiesUpdate: z.ZodType = z.object({
  "type": z.literal("AppConfig"),
  "connectWithKubernetesExtension": z.boolean().nullable().nullish(),
});

const AzureResourcePropertiesBaseUpdate: z.ZodType = z.union([
  AzureKeyVaultPropertiesUpdate,
  AzureAppConfigPropertiesUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const AzureResourceUpdate: z.ZodType = z.object({
  "type": z.literal("AzureResource"),
  "id": z.string().nullish(),
  "resourceProperties": AzureResourcePropertiesBaseUpdate.nullable().nullish(),
});

const ConfluentBootstrapServerUpdate: z.ZodType = z.object({
  "type": z.literal("ConfluentBootstrapServer"),
  "endpoint": z.string().nullish(),
});

const FabricPlatformUpdate: z.ZodType = z.object({
  "type": z.literal("FabricPlatform"),
  "endpoint": z.string().nullish(),
});

const SelfHostedServerUpdate: z.ZodType = z.object({
  "type": z.literal("SelfHostedServer"),
  "endpoint": z.string().nullish(),
});

const ConfluentSchemaRegistryUpdate: z.ZodType = z.object({
  "type": z.literal("ConfluentSchemaRegistry"),
  "endpoint": z.string().nullish(),
});

const TargetServiceBaseUpdate: z.ZodType = z.union([
  AzureResourceUpdate,
  ConfluentBootstrapServerUpdate,
  FabricPlatformUpdate,
  SelfHostedServerUpdate,
  ConfluentSchemaRegistryUpdate,
  z.object({
    "type": z.string().nullish(),
  }),
]);

const AccessKeyInfoBaseUpdate: z.ZodType = z.object({
  "authType": z.literal("accessKey"),
  "authMode": z.string().nullish(),
  "permissions": z.array(z.string()).nullish(),
});

const ValueSecretInfoUpdate: z.ZodType = z.object({
  "secretType": z.literal("rawValue"),
  "value": z.string().nullable().nullish(),
});

const KeyVaultSecretReferenceSecretInfoUpdate: z.ZodType = z.object({
  "secretType": z.literal("keyVaultSecretReference"),
  "name": z.string().nullish(),
  "version": z.string().nullable().nullish(),
});

const KeyVaultSecretUriSecretInfoUpdate: z.ZodType = z.object({
  "secretType": z.literal("keyVaultSecretUri"),
  "value": z.string().nullish(),
});

const SecretInfoBaseUpdate: z.ZodType = z.union([
  ValueSecretInfoUpdate,
  KeyVaultSecretReferenceSecretInfoUpdate,
  KeyVaultSecretUriSecretInfoUpdate,
  z.object({
    "secretType": z.string().nullish(),
  }),
]);

const SecretAuthInfoUpdate: z.ZodType = z.object({
  "authType": z.literal("secret"),
  "authMode": z.string().nullish(),
  "name": z.string().nullable().nullish(),
  "secretInfo": SecretInfoBaseUpdate.nullable().nullish(),
});

const UserAssignedIdentityAuthInfoUpdate: z.ZodType = z.object({
  "authType": z.literal("userAssignedIdentity"),
  "authMode": z.string().nullish(),
  "userName": z.string().nullable().nullish(),
  "clientId": z.string().nullish(),
  "subscriptionId": z.string().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const SystemAssignedIdentityAuthInfoUpdate: z.ZodType = z.object({
  "authType": z.literal("systemAssignedIdentity"),
  "authMode": z.string().nullish(),
  "userName": z.string().nullable().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const ServicePrincipalSecretAuthInfoUpdate: z.ZodType = z.object({
  "authType": z.literal("servicePrincipalSecret"),
  "authMode": z.string().nullish(),
  "userName": z.string().nullable().nullish(),
  "clientId": z.string().nullish(),
  "principalId": z.string().nullish(),
  "secret": z.string().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const ServicePrincipalCertificateAuthInfoUpdate: z.ZodType = z.object({
  "authType": z.literal("servicePrincipalCertificate"),
  "authMode": z.string().nullish(),
  "clientId": z.string().nullish(),
  "principalId": z.string().nullish(),
  "certificate": z.string().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const UserAccountAuthInfoUpdate: z.ZodType = z.object({
  "authType": z.literal("userAccount"),
  "authMode": z.string().nullish(),
  "userName": z.string().nullable().nullish(),
  "principalId": z.string().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
  "roles": z.array(z.string()).nullish(),
});

const EasyAuthMicrosoftEntraIDAuthInfoUpdate: z.ZodType = z.object({
  "authType": z.literal("easyAuthMicrosoftEntraID"),
  "authMode": z.string().nullish(),
  "clientId": z.string().nullish(),
  "secret": z.string().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
});

const AuthInfoBaseUpdate: z.ZodType = z.union([
  AccessKeyInfoBaseUpdate,
  SecretAuthInfoUpdate,
  UserAssignedIdentityAuthInfoUpdate,
  SystemAssignedIdentityAuthInfoUpdate,
  ServicePrincipalSecretAuthInfoUpdate,
  ServicePrincipalCertificateAuthInfoUpdate,
  UserAccountAuthInfoUpdate,
  EasyAuthMicrosoftEntraIDAuthInfoUpdate,
  z.object({
    "authType": z.string().nullish(),
    "authMode": z.string().nullish(),
  }),
]);

const VNetSolutionUpdate: z.ZodType = z.object({
  "type": z.string().nullable().nullish(),
  "deleteOrUpdateBehavior": z.string().nullish(),
});

const SecretStoreUpdate: z.ZodType = z.object({
  "keyVaultId": z.string().nullable().nullish(),
  "keyVaultSecretName": z.string().nullable().nullish(),
});

const FirewallRulesUpdate: z.ZodType = z.object({
  "ipRanges": z.array(z.string()).nullish(),
  "azureServices": z.string().nullish(),
  "callerClientIP": z.string().nullish(),
});

const PublicNetworkSolutionUpdate: z.ZodType = z.object({
  "deleteOrUpdateBehavior": z.string().nullish(),
  "action": z.string().nullish(),
  "firewallRules": FirewallRulesUpdate.nullish(),
});

const DaprMetadataUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "value": z.string().nullish(),
  "secretRef": z.string().nullish(),
  "description": z.string().nullish(),
  "required": z.string().nullish(),
});

const DaprPropertiesUpdate: z.ZodType = z.object({
  "version": z.string().nullable().nullish(),
  "componentType": z.string().nullable().nullish(),
  "secretStoreComponent": z.string().nullable().nullish(),
  "metadata": z.array(DaprMetadataUpdate).nullish(),
  "scopes": z.array(z.string()).nullish(),
});

const ConfigurationStoreUpdate: z.ZodType = z.object({
  "appConfigurationId": z.string().nullable().nullish(),
});

const ConfigurationInfoUpdate: z.ZodType = z.object({
  "deleteOrUpdateBehavior": z.string().nullish(),
  "action": z.string().nullish(),
  "customizedKeys": z.record(z.string(), z.string().nullable()).nullish(),
  "daprProperties": DaprPropertiesUpdate.nullish(),
  "additionalConfigurations": z.record(z.string(), z.string().nullable())
    .nullish(),
  "additionalConnectionStringProperties": z.record(
    z.string(),
    z.string().nullable(),
  ).nullish(),
  "configurationStore": ConfigurationStoreUpdate.nullable().nullish(),
});

const CreateOrUpdateDryrunParametersUpdate: z.ZodType = z.object({
  "actionName": z.literal("createOrUpdate"),
  "targetService": TargetServiceBaseUpdate.nullish(),
  "authInfo": AuthInfoBaseUpdate.nullish(),
  "clientType": z.string().nullish(),
  "vNetSolution": VNetSolutionUpdate.nullable().nullish(),
  "secretStore": SecretStoreUpdate.nullable().nullish(),
  "scope": z.string().nullable().nullish(),
  "publicNetworkSolution": PublicNetworkSolutionUpdate.nullable().nullish(),
  "configurationInfo": ConfigurationInfoUpdate.nullable().nullish(),
});

const DryrunParametersUpdate: z.ZodType = z.union([
  CreateOrUpdateDryrunParametersUpdate,
  z.object({
    "actionName": z.string().nullish(),
  }),
]);

const DryrunPropertiesUpdate: z.ZodType = z.object({
  "parameters": DryrunParametersUpdate.nullish(),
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

const DryrunParameters = z.looseObject({
  "actionName": z.string().describe("The name of action for you dryrun job.")
    .nullish(),
});

const DryrunPrerequisiteResult = z.looseObject({
  "type": z.string().describe("The type of dryrun result.").nullish(),
});

const DryrunOperationPreview = z.looseObject({
  "name": z.string().describe("The operation name").nullish(),
  "operationType": z.string().describe("The operation type").nullish(),
  "description": z.string().describe("The description of the operation")
    .nullish(),
  "action": z.string().describe(
    "The action defined by RBAC, refer https://docs.microsoft.com/azure/role-based-access-control/role-definitions#actions-format",
  ).nullish(),
  "scope": z.string().describe(
    "The scope of the operation, refer https://docs.microsoft.com/azure/role-based-access-control/scope-overview",
  ).nullish(),
});

const DryrunProperties = z.looseObject({
  "parameters": DryrunParameters.describe("The parameters of the dryrun")
    .nullish(),
  "prerequisiteResults": z.array(DryrunPrerequisiteResult).describe(
    "the result of the dryrun",
  ).nullish(),
  "operationPreviews": z.array(DryrunOperationPreview).describe(
    "the preview of the operations for creation",
  ).nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
});

const DryrunResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name of dryrun.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": DryrunProperties.describe("The properties of the dryrun job.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": DryrunPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": DryrunPropertiesUpdate.nullish(),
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
  "location": z.string().describe("Path parameter location.").optional(),
  "name": z.string().describe(
    "Name of the location-dryrun (path parameter dryrunName).",
  ).optional(),
  "properties": DryrunPropertiesInput.describe(
    "The properties of the dryrun job.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.ServiceLinker/locations/dryruns. Registered at `@swamp/azure/servicelinker/location-dryrun`. */
export const model = {
  type: "@swamp/azure/servicelinker/location-dryrun",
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
        "Microsoft.ServiceLinker/locations/dryruns as last read from Azure",
      schema: DryrunResource,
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
      description: "A location-dryrun found by list, named from its ARM ID",
      schema: DryrunResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the location-dryrun, or converge it to the definition (PUT is idempotent).",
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
      description: "get a dryrun job",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the location-dryrun is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description:
        "update a dryrun job to do necessary check before actual creation",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "delete a dryrun job",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List location-dryrun resources; each is stored as an item named from its ARM ID. Operations: listDryrun.",
      arguments: z.object({
        listOperation: z.enum(["listDryrun"]).default("listDryrun")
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
