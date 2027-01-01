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

// Auto-generated extension model for @swamp/azure/servicelinker/linker
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.ServiceLinker/linkers.
 *
 * Linker of source and target resource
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
      "/{resourceUri}/providers/Microsoft.ServiceLinker/linkers/{linkerName}",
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
      "2022-05-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/{resourceUri}/providers/Microsoft.ServiceLinker/linkers/{linkerName}",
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
      "2022-05-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/{resourceUri}/providers/Microsoft.ServiceLinker/linkers/{linkerName}",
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
      "2022-05-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/{resourceUri}/providers/Microsoft.ServiceLinker/linkers/{linkerName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-05-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "list:list": {
    "verb": "GET",
    "path": "/{resourceUri}/providers/Microsoft.ServiceLinker/linkers",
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
      "2022-05-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "validate": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ServiceLinker/linkers/{linkerName}/validateLinker",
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
      "2022-05-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "listConfigurations": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ServiceLinker/linkers/{linkerName}/listConfigurations",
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
      "2022-05-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
  },
  "generateConfigurations": {
    "verb": "POST",
    "path":
      "/{resourceUri}/providers/Microsoft.ServiceLinker/linkers/{linkerName}/generateConfigurations",
    "lro": false,
    "query": [],
    "bodyFields": [
      {
        "arg": "deleteOrUpdateBehavior",
        "wire": "deleteOrUpdateBehavior",
      },
      {
        "arg": "action",
        "wire": "action",
      },
      {
        "arg": "customizedKeys",
        "wire": "customizedKeys",
      },
      {
        "arg": "daprProperties",
        "wire": "daprProperties",
      },
      {
        "arg": "additionalConfigurations",
        "wire": "additionalConfigurations",
      },
      {
        "arg": "additionalConnectionStringProperties",
        "wire": "additionalConnectionStringProperties",
      },
      {
        "arg": "configurationStore",
        "wire": "configurationStore",
      },
    ],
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
    "resourceType": "linkers",
    "instancePath":
      "/{resourceUri}/providers/Microsoft.ServiceLinker/linkers/{linkerName}",
    "pathParams": {
      "resourceUri": "resourceUri",
      "linkerName": "name",
    },
    "knownApiVersions": [
      "2024-07-01-preview",
      "2024-04-01",
      "2023-04-01-preview",
      "2022-11-01-preview",
      "2022-05-01",
      "2022-01-01-preview",
      "2021-11-01-preview",
    ],
    "fieldVersions": [
      [
        "name",
        "2024-07-01-preview",
        null,
      ],
      [
        "properties",
        "2022-05-01",
        null,
      ],
      [
        "properties.targetService",
        "2022-05-01",
        null,
      ],
      [
        "properties.targetService.type",
        "2022-05-01",
        null,
      ],
      [
        "properties.authInfo",
        "2022-05-01",
        null,
      ],
      [
        "properties.authInfo.authType",
        "2022-05-01",
        null,
      ],
      [
        "properties.authInfo.authMode",
        "2024-04-01",
        null,
      ],
      [
        "properties.clientType",
        "2022-05-01",
        null,
      ],
      [
        "properties.vNetSolution",
        "2022-05-01",
        null,
      ],
      [
        "properties.secretStore",
        "2022-05-01",
        null,
      ],
      [
        "properties.scope",
        "2022-05-01",
        null,
      ],
      [
        "properties.publicNetworkSolution",
        "2024-04-01",
        null,
      ],
      [
        "properties.configurationInfo",
        "2024-04-01",
        null,
      ],
    ],
  },
  read: OPS.get,
};

const TargetServiceBaseInput = z.looseObject({
  "type": z.string().describe(
    "The target service type. Known values: AzureResource, ConfluentBootstrapServer, ConfluentSchemaRegistry, SelfHostedServer, FabricPlatform.",
  ),
});

const AuthInfoBaseInput = z.looseObject({
  "authType": z.string().describe(
    "The authentication type. Known values: systemAssignedIdentity, userAssignedIdentity, servicePrincipalSecret, servicePrincipalCertificate, secret, accessKey, userAccount, easyAuthMicrosoftEntraID.",
  ),
  "authMode": z.string().describe(
    "Optional. Indicates how to configure authentication. If optInAllAuth, service linker configures authentication such as enabling identity on source resource and granting RBAC roles. If optOutAllAuth, opt out authentication setup. Default is optInAllAuth. Known values: optInAllAuth, optOutAllAuth.",
  ).nullish(),
});

const VNetSolutionInput = z.object({
  "type": z.string().nullable().describe("Type of VNet solution.").nullish(),
  "deleteOrUpdateBehavior": z.string().describe(
    "Indicates whether to clean up previous operation when Linker is updating or deleting Known values: Default, ForcedCleanup.",
  ).nullish(),
});

const SecretStoreInput = z.object({
  "keyVaultId": z.string().nullable().describe(
    "The key vault id to store secret",
  ).nullish(),
  "keyVaultSecretName": z.string().nullable().describe(
    "The key vault secret name to store secret, only valid when storing one secret",
  ).nullish(),
});

const FirewallRulesInput = z.object({
  "ipRanges": z.array(z.string()).describe(
    "This value specifies the set of IP addresses or IP address ranges in CIDR form to be included as the allowed list of client IPs for a given database account.",
  ).nullish(),
  "azureServices": z.string().describe(
    "Allow Azure services to access the target service if true. Known values: true, false.",
  ).nullish(),
  "callerClientIP": z.string().describe(
    "Allow caller client IP to access the target service if true. the property is used when connecting local application to target service. Known values: true, false.",
  ).nullish(),
});

const PublicNetworkSolutionInput = z.object({
  "deleteOrUpdateBehavior": z.string().describe(
    "Indicates whether to clean up previous operation(such as firewall rules) when Linker is updating or deleting Known values: Default, ForcedCleanup.",
  ).nullish(),
  "action": z.string().describe(
    "Indicates how to apply the connector operations, such as opt out network configuration, opt in configuration. Known values: enable, optOut.",
  ).nullish(),
  "firewallRules": FirewallRulesInput.describe(
    "Describe firewall rules of target service to make sure source application could connect to the target.",
  ).nullish(),
});

const DaprMetadataInput = z.object({
  "name": z.string().describe("Metadata property name.").nullish(),
  "value": z.string().describe("Metadata property value.").nullish(),
  "secretRef": z.string().describe("The secret name where dapr could get value")
    .nullish(),
  "description": z.string().describe(
    "The description of the metadata, returned from configuration api",
  ).nullish(),
  "required": z.string().describe(
    "The value indicating whether the metadata is required or not Known values: true, false.",
  ).nullish(),
});

const DaprPropertiesInput = z.object({
  "version": z.string().nullable().describe("The dapr component version")
    .nullish(),
  "componentType": z.string().nullable().describe("The dapr component type")
    .nullish(),
  "secretStoreComponent": z.string().nullable().describe(
    "The name of a secret store dapr to retrieve secret",
  ).nullish(),
  "metadata": z.array(DaprMetadataInput).describe("Additional dapr metadata")
    .nullish(),
  "scopes": z.array(z.string()).describe("The dapr component scopes").nullish(),
});

const ConfigurationStoreInput = z.object({
  "appConfigurationId": z.string().nullable().describe(
    "The app configuration id to store configuration",
  ).nullish(),
});

const ConfigurationInfoInput = z.object({
  "deleteOrUpdateBehavior": z.string().describe(
    "Indicates whether to clean up previous operation when Linker is updating or deleting Known values: Default, ForcedCleanup.",
  ).nullish(),
  "action": z.string().describe(
    "Indicates how to apply the connector operations, such as opt out network configuration, opt in configuration. Known values: enable, optOut.",
  ).nullish(),
  "customizedKeys": z.record(z.string(), z.string().nullable()).describe(
    "Optional. A dictionary of default key name and customized key name mapping. If not specified, default key name will be used for generate configurations",
  ).nullish(),
  "daprProperties": DaprPropertiesInput.describe(
    "Indicates some additional properties for dapr client type",
  ).nullish(),
  "additionalConfigurations": z.record(z.string(), z.string().nullable())
    .describe(
      "A dictionary of additional configurations to be added. Service will auto generate a set of basic configurations and this property is to full fill more customized configurations",
    ).nullish(),
  "additionalConnectionStringProperties": z.record(
    z.string(),
    z.string().nullable(),
  ).describe(
    "A dictionary of additional properties to be added in the end of connection string.",
  ).nullish(),
  "configurationStore": ConfigurationStoreInput.nullable().describe(
    "An option to store configuration into different place",
  ).nullish(),
});

const LinkerPropertiesInput = z.object({
  "targetService": TargetServiceBaseInput.describe(
    "The target service properties",
  ).nullish(),
  "authInfo": AuthInfoBaseInput.describe("The authentication type.").nullish(),
  "clientType": z.string().describe(
    "The application client type Known values: none, dotnet, java, python, go, php, ruby, django, nodejs, springBoot, kafka-springBoot, jms-springBoot, dapr.",
  ).nullish(),
  "vNetSolution": VNetSolutionInput.nullable().describe("The VNet solution.")
    .nullish(),
  "secretStore": SecretStoreInput.nullable().describe(
    "An option to store secret value in secure place",
  ).nullish(),
  "scope": z.string().nullable().describe("connection scope in source service.")
    .nullish(),
  "publicNetworkSolution": PublicNetworkSolutionInput.nullable().describe(
    "The network solution.",
  ).nullish(),
  "configurationInfo": ConfigurationInfoInput.nullable().describe(
    "The connection information consumed by applications, including secrets, connection strings.",
  ).nullish(),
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

const LinkerPropertiesCreate: z.ZodType = z.object({
  "targetService": TargetServiceBaseCreate.nullish(),
  "authInfo": AuthInfoBaseCreate.nullish(),
  "clientType": z.string().nullish(),
  "vNetSolution": VNetSolutionCreate.nullable().nullish(),
  "secretStore": SecretStoreCreate.nullable().nullish(),
  "scope": z.string().nullable().nullish(),
  "publicNetworkSolution": PublicNetworkSolutionCreate.nullable().nullish(),
  "configurationInfo": ConfigurationInfoCreate.nullable().nullish(),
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

const LinkerPropertiesUpdate: z.ZodType = z.object({
  "targetService": TargetServiceBaseUpdate.nullish(),
  "authInfo": AuthInfoBaseUpdate.nullish(),
  "clientType": z.string().nullish(),
  "vNetSolution": VNetSolutionUpdate.nullable().nullish(),
  "secretStore": SecretStoreUpdate.nullable().nullish(),
  "scope": z.string().nullable().nullish(),
  "publicNetworkSolution": PublicNetworkSolutionUpdate.nullable().nullish(),
  "configurationInfo": ConfigurationInfoUpdate.nullable().nullish(),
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

const TargetServiceBase = z.looseObject({
  "type": z.string().describe("The target service type.").nullish(),
});

const AuthInfoBase = z.looseObject({
  "authType": z.string().describe("The authentication type.").nullish(),
  "authMode": z.string().describe(
    "Optional. Indicates how to configure authentication. If optInAllAuth, service linker configures authentication such as enabling identity on source resource and granting RBAC roles. If optOutAllAuth, opt out authentication setup. Default is optInAllAuth.",
  ).nullish(),
});

const VNetSolution = z.looseObject({
  "type": z.string().nullable().describe("Type of VNet solution.").nullish(),
  "deleteOrUpdateBehavior": z.string().describe(
    "Indicates whether to clean up previous operation when Linker is updating or deleting",
  ).nullish(),
});

const SecretStore = z.looseObject({
  "keyVaultId": z.string().nullable().describe(
    "The key vault id to store secret",
  ).nullish(),
  "keyVaultSecretName": z.string().nullable().describe(
    "The key vault secret name to store secret, only valid when storing one secret",
  ).nullish(),
});

const FirewallRules = z.looseObject({
  "ipRanges": z.array(z.string()).describe(
    "This value specifies the set of IP addresses or IP address ranges in CIDR form to be included as the allowed list of client IPs for a given database account.",
  ).nullish(),
  "azureServices": z.string().describe(
    "Allow Azure services to access the target service if true.",
  ).nullish(),
  "callerClientIP": z.string().describe(
    "Allow caller client IP to access the target service if true. the property is used when connecting local application to target service.",
  ).nullish(),
});

const PublicNetworkSolution = z.looseObject({
  "deleteOrUpdateBehavior": z.string().describe(
    "Indicates whether to clean up previous operation(such as firewall rules) when Linker is updating or deleting",
  ).nullish(),
  "action": z.string().describe(
    "Indicates how to apply the connector operations, such as opt out network configuration, opt in configuration.",
  ).nullish(),
  "firewallRules": FirewallRules.describe(
    "Describe firewall rules of target service to make sure source application could connect to the target.",
  ).nullish(),
});

const DaprMetadata = z.looseObject({
  "name": z.string().describe("Metadata property name.").nullish(),
  "value": z.string().describe("Metadata property value.").nullish(),
  "secretRef": z.string().describe("The secret name where dapr could get value")
    .nullish(),
  "description": z.string().describe(
    "The description of the metadata, returned from configuration api",
  ).nullish(),
  "required": z.string().describe(
    "The value indicating whether the metadata is required or not",
  ).nullish(),
});

const DaprProperties = z.looseObject({
  "version": z.string().nullable().describe("The dapr component version")
    .nullish(),
  "componentType": z.string().nullable().describe("The dapr component type")
    .nullish(),
  "secretStoreComponent": z.string().nullable().describe(
    "The name of a secret store dapr to retrieve secret",
  ).nullish(),
  "metadata": z.array(DaprMetadata).describe("Additional dapr metadata")
    .nullish(),
  "scopes": z.array(z.string()).describe("The dapr component scopes").nullish(),
  "runtimeVersion": z.string().nullable().describe(
    "The runtime version supported by the properties",
  ).nullish(),
  "bindingComponentDirection": z.string().nullable().describe(
    "The direction supported by the dapr binding component",
  ).nullish(),
});

const ConfigurationStore = z.looseObject({
  "appConfigurationId": z.string().nullable().describe(
    "The app configuration id to store configuration",
  ).nullish(),
});

const ConfigurationInfo = z.looseObject({
  "deleteOrUpdateBehavior": z.string().describe(
    "Indicates whether to clean up previous operation when Linker is updating or deleting",
  ).nullish(),
  "action": z.string().describe(
    "Indicates how to apply the connector operations, such as opt out network configuration, opt in configuration.",
  ).nullish(),
  "customizedKeys": z.record(z.string(), z.string().nullable()).describe(
    "Optional. A dictionary of default key name and customized key name mapping. If not specified, default key name will be used for generate configurations",
  ).nullish(),
  "daprProperties": DaprProperties.describe(
    "Indicates some additional properties for dapr client type",
  ).nullish(),
  "additionalConfigurations": z.record(z.string(), z.string().nullable())
    .describe(
      "A dictionary of additional configurations to be added. Service will auto generate a set of basic configurations and this property is to full fill more customized configurations",
    ).nullish(),
  "additionalConnectionStringProperties": z.record(
    z.string(),
    z.string().nullable(),
  ).describe(
    "A dictionary of additional properties to be added in the end of connection string.",
  ).nullish(),
  "configurationStore": ConfigurationStore.nullable().describe(
    "An option to store configuration into different place",
  ).nullish(),
});

const LinkerProperties = z.looseObject({
  "targetService": TargetServiceBase.describe("The target service properties")
    .nullish(),
  "authInfo": AuthInfoBase.describe("The authentication type.").nullish(),
  "clientType": z.string().describe("The application client type").nullish(),
  "provisioningState": z.string().describe("The provisioning state.").nullish(),
  "vNetSolution": VNetSolution.nullable().describe("The VNet solution.")
    .nullish(),
  "secretStore": SecretStore.nullable().describe(
    "An option to store secret value in secure place",
  ).nullish(),
  "scope": z.string().nullable().describe("connection scope in source service.")
    .nullish(),
  "publicNetworkSolution": PublicNetworkSolution.nullable().describe(
    "The network solution.",
  ).nullish(),
  "configurationInfo": ConfigurationInfo.nullable().describe(
    "The connection information consumed by applications, including secrets, connection strings.",
  ).nullish(),
});

const LinkerResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("The name Linker resource.").nullish(),
  "type": z.string().describe(
    'The type of the resource. E.g. "Microsoft.Compute/virtualMachines" or "Microsoft.Storage/storageAccounts"',
  ).nullish(),
  "systemData": SystemData.describe(
    "Azure Resource Manager metadata containing createdBy and modifiedBy information.",
  ).nullish(),
  "properties": LinkerProperties.describe("The properties of the Linker.")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "properties": LinkerPropertiesCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "properties": LinkerPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["properties"];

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
  "resourceUri": z.string().describe(
    "Resource ID this linker applies to (path parameter resourceUri).",
  ).optional(),
  "name": z.string().describe("Name of the linker (path parameter linkerName).")
    .optional(),
  "properties": LinkerPropertiesInput.describe("The properties of the Linker.")
    .nullish(),
});

/** Swamp extension model for Microsoft.ServiceLinker/linkers. Registered at `@swamp/azure/servicelinker/linker`. */
export const model = {
  type: "@swamp/azure/servicelinker/linker",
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
      description: "Microsoft.ServiceLinker/linkers as last read from Azure",
      schema: LinkerResource,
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
      description: "A linker found by list, named from its ARM ID",
      schema: LinkerResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the linker, or converge it to the definition (PUT is idempotent).",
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
      description: "Returns Linker resource for a given name.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the linker is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Operation to update an existing Linker.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a Linker.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List linker resources; each is stored as an item named from its ARM ID. Operations: list.",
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
    "validate": {
      description: "Validate a Linker.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(context, RESOURCE, OPS["validate"], "validate", args, true),
    },
    "listConfigurations": {
      description: "list source configurations for a Linker.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["listConfigurations"],
          "listConfigurations",
          args,
          false,
        ),
    },
    "generateConfigurations": {
      description: "Generate configurations for a Linker.",
      arguments: z.object({
        "deleteOrUpdateBehavior": z.string().describe(
          "Indicates whether to clean up previous operation when Linker is updating or deleting Known values: Default, ForcedCleanup.",
        ).nullish(),
        "action": z.string().describe(
          "Indicates how to apply the connector operations, such as opt out network configuration, opt in configuration. Known values: enable, optOut.",
        ).nullish(),
        "customizedKeys": z.record(z.string(), z.string().nullable()).describe(
          "Optional. A dictionary of default key name and customized key name mapping. If not specified, default key name will be used for generate configurations",
        ).nullish(),
        "daprProperties": DaprPropertiesInput.describe(
          "Indicates some additional properties for dapr client type",
        ).nullish(),
        "additionalConfigurations": z.record(z.string(), z.string().nullable())
          .describe(
            "A dictionary of additional configurations to be added. Service will auto generate a set of basic configurations and this property is to full fill more customized configurations",
          ).nullish(),
        "additionalConnectionStringProperties": z.record(
          z.string(),
          z.string().nullable(),
        ).describe(
          "A dictionary of additional properties to be added in the end of connection string.",
        ).nullish(),
        "configurationStore": ConfigurationStoreInput.nullable().describe(
          "An option to store configuration into different place",
        ).nullish(),
      }),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        runAction(
          context,
          RESOURCE,
          OPS["generateConfigurations"],
          "generateConfigurations",
          args,
          true,
        ),
    },
  },
};
