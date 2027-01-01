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

// Auto-generated extension model for @swamp/azure/iotoperationsmq/mq-kafka-connector
// Do not edit manually. Re-generate with: deno task generate:azure

/**
 * Swamp extension model for Microsoft.IoTOperationsMQ/mq/kafkaConnector.
 *
 * MQ kafkaConnector resource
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
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector/{kafkaConnectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "get": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector/{kafkaConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "update": {
    "verb": "PATCH",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector/{kafkaConnectorName}",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "delete": {
    "verb": "DELETE",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector/{kafkaConnectorName}",
    "lro": true,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": false,
    "versions": [
      "2023-10-04-preview",
    ],
  },
  "list:listByMqResource": {
    "verb": "GET",
    "path":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector",
    "lro": false,
    "query": [],
    "bodyFields": null,
    "bodyArg": null,
    "returnsBody": true,
    "versions": [
      "2023-10-04-preview",
    ],
  },
};

const RESOURCE: ResourceDescriptor = {
  ...{
    "provider": "Microsoft.IoTOperationsMQ",
    "resourceType": "mq/kafkaConnector",
    "instancePath":
      "/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/Microsoft.IoTOperationsMQ/mq/{mqName}/kafkaConnector/{kafkaConnectorName}",
    "pathParams": {
      "subscriptionId": "subscriptionId",
      "resourceGroupName": "resourceGroupName",
      "mqName": "mqName",
      "kafkaConnectorName": "name",
    },
    "knownApiVersions": [
      "2023-10-04-preview",
    ],
    "fieldVersions": [],
  },
  read: OPS.get,
};

const ContainerImageInput = z.object({
  "pullPolicy": z.string().describe("Image pull policy.").nullish(),
  "pullSecrets": z.string().meta({ sensitive: true }).describe(
    "Image pull secrets.",
  ).nullish(),
  "repository": z.string().describe("The Docker image name."),
  "tag": z.string().describe("The Docker  image tag."),
});

const KeyVaultCredentialsPropertiesInput = z.object({
  "servicePrincipalLocalSecretName": z.string().describe(
    "KeyVault service principal local secret name.",
  ),
});

const KeyVaultConnectionPropertiesInput = z.object({
  "credentials": KeyVaultCredentialsPropertiesInput.describe(
    "KeyVault credentials.",
  ),
  "directoryId": z.string().describe("KeyVault directoryId."),
  "name": z.string().describe("KeyVault name."),
});

const KeyVaultSecretObjectInput = z.object({
  "name": z.string().describe("KeyVault secret name."),
  "version": z.string().describe("KeyVault secret version.").nullish(),
});

const KafkaTokenKeyVaultPropertiesInput = z.object({
  "username": z.string().describe("Username to connect with.").nullish(),
  "vault": KeyVaultConnectionPropertiesInput.describe("KeyVault properties."),
  "vaultSecret": KeyVaultSecretObjectInput.describe("KeyVault secret details."),
});

const SaslRemoteBrokerBasicAuthenticationTokenInput = z.object({
  "keyVault": KafkaTokenKeyVaultPropertiesInput.describe(
    "Keyvault token keyvault secret properties.",
  ).nullish(),
  "secretName": z.string().describe("Secret where cert details are stored.")
    .nullish(),
});

const SaslRemoteBrokerBasicAuthenticationInput = z.object({
  "saslType": z.string().describe(
    "Sasl Mechanism for remote broker authentication. Known values: plain, scramSha256, scramSha512.",
  ),
  "token": SaslRemoteBrokerBasicAuthenticationTokenInput.describe(
    "Sasl token for remote broker authentication.",
  ),
});

const ManagedIdentityAuthenticationInput = z.object({
  "audience": z.string().describe("Token audience."),
  "extensionName": z.string().describe("Arc Extension name.").nullish(),
});

const KeyVaultCertificatePropertiesInput = z.object({
  "vault": KeyVaultConnectionPropertiesInput.describe("KeyVault properties."),
  "vaultCaChainSecret": KeyVaultSecretObjectInput.describe(
    "KeyVault CA chain secret details.",
  ).nullish(),
  "vaultCert": KeyVaultSecretObjectInput.describe(
    "KeyVault Cert secret details.",
  ),
});

const KafkaX509AuthenticationInput = z.object({
  "keyVault": KeyVaultCertificatePropertiesInput.describe(
    "Keyvault X509 secret properties.",
  ).nullish(),
  "secretName": z.string().describe("Secret where cert details are stored.")
    .nullish(),
});

const KafkaRemoteBrokerAuthenticationTypesInput = z.object({
  "sasl": SaslRemoteBrokerBasicAuthenticationInput.describe(
    "Sasl remote broker authentication method.",
  ).nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationInput.describe(
    "Managed identity remote broker authentication method.",
  ).nullish(),
  "x509": KafkaX509AuthenticationInput.describe(
    "X509 remote broker authentication method.",
  ).nullish(),
});

const KafkaRemoteBrokerAuthenticationPropertiesInput = z.object({
  "authType": KafkaRemoteBrokerAuthenticationTypesInput.describe(
    "The type of authentication to use for Kafka remote broker.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "If authentication is enabled for Kafka remote broker.",
  ),
});

const KafkaRemoteBrokerConnectionTlsInput = z.object({
  "tlsEnabled": z.boolean().describe(
    "Tls Enabled on Remote Broker Connection.",
  ),
  "trustedCaCertificateConfigMap": z.string().describe(
    "Trusted CA certificate name for Remote Broker.",
  ).nullish(),
});

const KafkaRemoteBrokerConnectionSpecInput = z.object({
  "authentication": KafkaRemoteBrokerAuthenticationPropertiesInput.describe(
    "The remote broker authentication methods.",
  ),
  "endpoint": z.string().describe(
    "The endpoint of remote broker to connect to.",
  ),
  "tls": KafkaRemoteBrokerConnectionTlsInput.describe(
    "TLS details for Remote broker Connection.",
  ),
});

const LocalBrokerKubernetesAuthenticationInput = z.object({
  "secretPath": z.string().describe("Secret Path where SAT is mounted.")
    .nullish(),
  "serviceAccountTokenName": z.string().describe(
    "Token name where SAT is mounted on secret path.",
  ).nullish(),
});

const LocalBrokerAuthenticationMethodsInput = z.object({
  "kubernetes": LocalBrokerKubernetesAuthenticationInput.describe(
    "Kubernetes local broker authentication method.",
  ),
});

const LocalBrokerConnectionTlsInput = z.object({
  "tlsEnabled": z.boolean().describe("Tls Enabled on Local Broker Connection.")
    .nullish(),
  "trustedCaCertificateConfigMap": z.string().describe(
    "Trusted CA certificate config map name for Local Broker.",
  ).nullish(),
});

const LocalBrokerConnectionSpecInput = z.object({
  "authentication": LocalBrokerAuthenticationMethodsInput.describe(
    "The authentication methods for LocalBroker connection. NOTE - Enum only one method at a time is supported.",
  ).nullish(),
  "endpoint": z.string().describe("The endpoint of local broker to connect to.")
    .nullish(),
  "tls": LocalBrokerConnectionTlsInput.describe(
    "TLS details for Local broker Connection.",
  ).nullish(),
});

const NodeTolerationsInput = z.object({
  "effect": z.string().describe("Toleration effect."),
  "key": z.string().describe("Toleration key."),
  "operator": z.string().describe(
    "Toleration operator like 'Exists', 'Equal' etc.",
  ),
  "value": z.string().describe("Toleration Value."),
});

const ExtendedLocationPropertyInput = z.object({
  "name": z.string().describe("The name of the extended location."),
  "type": z.string().describe(
    "Type of ExtendedLocation. Known values: CustomLocation.",
  ),
});

const ContainerImageCreate: z.ZodType = z.object({
  "pullPolicy": z.string().nullish(),
  "pullSecrets": z.string().nullish(),
  "repository": z.string().nullish(),
  "tag": z.string().nullish(),
});

const KeyVaultCredentialsPropertiesCreate: z.ZodType = z.object({
  "servicePrincipalLocalSecretName": z.string().nullish(),
});

const KeyVaultConnectionPropertiesCreate: z.ZodType = z.object({
  "credentials": KeyVaultCredentialsPropertiesCreate.nullish(),
  "directoryId": z.string().nullish(),
  "name": z.string().nullish(),
});

const KeyVaultSecretObjectCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const KafkaTokenKeyVaultPropertiesCreate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "vault": KeyVaultConnectionPropertiesCreate.nullish(),
  "vaultSecret": KeyVaultSecretObjectCreate.nullish(),
});

const SaslRemoteBrokerBasicAuthenticationTokenCreate: z.ZodType = z.object({
  "keyVault": KafkaTokenKeyVaultPropertiesCreate.nullish(),
  "secretName": z.string().nullish(),
});

const SaslRemoteBrokerBasicAuthenticationCreate: z.ZodType = z.object({
  "saslType": z.string().nullish(),
  "token": SaslRemoteBrokerBasicAuthenticationTokenCreate.nullish(),
});

const ManagedIdentityAuthenticationCreate: z.ZodType = z.object({
  "audience": z.string().nullish(),
  "extensionName": z.string().nullish(),
});

const KeyVaultCertificatePropertiesCreate: z.ZodType = z.object({
  "vault": KeyVaultConnectionPropertiesCreate.nullish(),
  "vaultCaChainSecret": KeyVaultSecretObjectCreate.nullish(),
  "vaultCert": KeyVaultSecretObjectCreate.nullish(),
});

const KafkaX509AuthenticationCreate: z.ZodType = z.object({
  "keyVault": KeyVaultCertificatePropertiesCreate.nullish(),
  "secretName": z.string().nullish(),
});

const KafkaRemoteBrokerAuthenticationTypesCreate: z.ZodType = z.object({
  "sasl": SaslRemoteBrokerBasicAuthenticationCreate.nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationCreate
    .nullish(),
  "x509": KafkaX509AuthenticationCreate.nullish(),
});

const KafkaRemoteBrokerAuthenticationPropertiesCreate: z.ZodType = z.object({
  "authType": KafkaRemoteBrokerAuthenticationTypesCreate.nullish(),
  "enabled": z.boolean().nullish(),
});

const KafkaRemoteBrokerConnectionTlsCreate: z.ZodType = z.object({
  "tlsEnabled": z.boolean().nullish(),
  "trustedCaCertificateConfigMap": z.string().nullish(),
});

const KafkaRemoteBrokerConnectionSpecCreate: z.ZodType = z.object({
  "authentication": KafkaRemoteBrokerAuthenticationPropertiesCreate.nullish(),
  "endpoint": z.string().nullish(),
  "tls": KafkaRemoteBrokerConnectionTlsCreate.nullish(),
});

const LocalBrokerKubernetesAuthenticationCreate: z.ZodType = z.object({
  "secretPath": z.string().nullish(),
  "serviceAccountTokenName": z.string().nullish(),
});

const LocalBrokerAuthenticationMethodsCreate: z.ZodType = z.object({
  "kubernetes": LocalBrokerKubernetesAuthenticationCreate.nullish(),
});

const LocalBrokerConnectionTlsCreate: z.ZodType = z.object({
  "tlsEnabled": z.boolean().nullish(),
  "trustedCaCertificateConfigMap": z.string().nullish(),
});

const LocalBrokerConnectionSpecCreate: z.ZodType = z.object({
  "authentication": LocalBrokerAuthenticationMethodsCreate.nullish(),
  "endpoint": z.string().nullish(),
  "tls": LocalBrokerConnectionTlsCreate.nullish(),
});

const NodeTolerationsCreate: z.ZodType = z.object({
  "effect": z.string().nullish(),
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
});

const KafkaConnectorPropertiesCreate: z.ZodType = z.object({
  "clientIdPrefix": z.string().nullish(),
  "image": ContainerImageCreate.nullish(),
  "instances": z.number().int().nullish(),
  "kafkaConnection": KafkaRemoteBrokerConnectionSpecCreate.nullish(),
  "localBrokerConnection": LocalBrokerConnectionSpecCreate.nullish(),
  "logLevel": z.string().nullish(),
  "nodeTolerations": NodeTolerationsCreate.nullish(),
});

const ExtendedLocationPropertyCreate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "type": z.string().nullish(),
});

const ContainerImageUpdate: z.ZodType = z.object({
  "pullPolicy": z.string().nullish(),
  "pullSecrets": z.string().nullish(),
  "repository": z.string().nullish(),
  "tag": z.string().nullish(),
});

const KeyVaultCredentialsPropertiesUpdate: z.ZodType = z.object({
  "servicePrincipalLocalSecretName": z.string().nullish(),
});

const KeyVaultConnectionPropertiesUpdate: z.ZodType = z.object({
  "credentials": KeyVaultCredentialsPropertiesUpdate.nullish(),
  "directoryId": z.string().nullish(),
  "name": z.string().nullish(),
});

const KeyVaultSecretObjectUpdate: z.ZodType = z.object({
  "name": z.string().nullish(),
  "version": z.string().nullish(),
});

const KafkaTokenKeyVaultPropertiesUpdate: z.ZodType = z.object({
  "username": z.string().nullish(),
  "vault": KeyVaultConnectionPropertiesUpdate.nullish(),
  "vaultSecret": KeyVaultSecretObjectUpdate.nullish(),
});

const SaslRemoteBrokerBasicAuthenticationTokenUpdate: z.ZodType = z.object({
  "keyVault": KafkaTokenKeyVaultPropertiesUpdate.nullish(),
  "secretName": z.string().nullish(),
});

const SaslRemoteBrokerBasicAuthenticationUpdate: z.ZodType = z.object({
  "saslType": z.string().nullish(),
  "token": SaslRemoteBrokerBasicAuthenticationTokenUpdate.nullish(),
});

const ManagedIdentityAuthenticationUpdate: z.ZodType = z.object({
  "audience": z.string().nullish(),
  "extensionName": z.string().nullish(),
});

const KeyVaultCertificatePropertiesUpdate: z.ZodType = z.object({
  "vault": KeyVaultConnectionPropertiesUpdate.nullish(),
  "vaultCaChainSecret": KeyVaultSecretObjectUpdate.nullish(),
  "vaultCert": KeyVaultSecretObjectUpdate.nullish(),
});

const KafkaX509AuthenticationUpdate: z.ZodType = z.object({
  "keyVault": KeyVaultCertificatePropertiesUpdate.nullish(),
  "secretName": z.string().nullish(),
});

const KafkaRemoteBrokerAuthenticationTypesUpdate: z.ZodType = z.object({
  "sasl": SaslRemoteBrokerBasicAuthenticationUpdate.nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthenticationUpdate
    .nullish(),
  "x509": KafkaX509AuthenticationUpdate.nullish(),
});

const KafkaRemoteBrokerAuthenticationPropertiesUpdate: z.ZodType = z.object({
  "authType": KafkaRemoteBrokerAuthenticationTypesUpdate.nullish(),
  "enabled": z.boolean().nullish(),
});

const KafkaRemoteBrokerConnectionTlsUpdate: z.ZodType = z.object({
  "tlsEnabled": z.boolean().nullish(),
  "trustedCaCertificateConfigMap": z.string().nullish(),
});

const KafkaRemoteBrokerConnectionSpecUpdate: z.ZodType = z.object({
  "authentication": KafkaRemoteBrokerAuthenticationPropertiesUpdate.nullish(),
  "endpoint": z.string().nullish(),
  "tls": KafkaRemoteBrokerConnectionTlsUpdate.nullish(),
});

const LocalBrokerKubernetesAuthenticationUpdate: z.ZodType = z.object({
  "secretPath": z.string().nullish(),
  "serviceAccountTokenName": z.string().nullish(),
});

const LocalBrokerAuthenticationMethodsUpdate: z.ZodType = z.object({
  "kubernetes": LocalBrokerKubernetesAuthenticationUpdate.nullish(),
});

const LocalBrokerConnectionTlsUpdate: z.ZodType = z.object({
  "tlsEnabled": z.boolean().nullish(),
  "trustedCaCertificateConfigMap": z.string().nullish(),
});

const LocalBrokerConnectionSpecUpdate: z.ZodType = z.object({
  "authentication": LocalBrokerAuthenticationMethodsUpdate.nullish(),
  "endpoint": z.string().nullish(),
  "tls": LocalBrokerConnectionTlsUpdate.nullish(),
});

const NodeTolerationsUpdate: z.ZodType = z.object({
  "effect": z.string().nullish(),
  "key": z.string().nullish(),
  "operator": z.string().nullish(),
  "value": z.string().nullish(),
});

const ResourceUpdateModelPropertiesUpdate: z.ZodType = z.object({
  "clientIdPrefix": z.string().nullish(),
  "image": ContainerImageUpdate.nullish(),
  "instances": z.number().int().nullish(),
  "kafkaConnection": KafkaRemoteBrokerConnectionSpecUpdate.nullish(),
  "localBrokerConnection": LocalBrokerConnectionSpecUpdate.nullish(),
  "logLevel": z.string().nullish(),
  "nodeTolerations": NodeTolerationsUpdate.nullish(),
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

const ContainerImage = z.looseObject({
  "pullPolicy": z.string().describe("Image pull policy.").nullish(),
  "pullSecrets": z.string().meta({ sensitive: true }).describe(
    "Image pull secrets.",
  ).nullish(),
  "repository": z.string().describe("The Docker image name.").nullish(),
  "tag": z.string().describe("The Docker  image tag.").nullish(),
});

const KeyVaultCredentialsProperties = z.looseObject({
  "servicePrincipalLocalSecretName": z.string().describe(
    "KeyVault service principal local secret name.",
  ).nullish(),
});

const KeyVaultConnectionProperties = z.looseObject({
  "credentials": KeyVaultCredentialsProperties.describe("KeyVault credentials.")
    .nullish(),
  "directoryId": z.string().describe("KeyVault directoryId.").nullish(),
  "name": z.string().describe("KeyVault name.").nullish(),
});

const KeyVaultSecretObject = z.looseObject({
  "name": z.string().describe("KeyVault secret name.").nullish(),
  "version": z.string().describe("KeyVault secret version.").nullish(),
});

const KafkaTokenKeyVaultProperties = z.looseObject({
  "username": z.string().describe("Username to connect with.").nullish(),
  "vault": KeyVaultConnectionProperties.describe("KeyVault properties.")
    .nullish(),
  "vaultSecret": KeyVaultSecretObject.describe("KeyVault secret details.")
    .nullish(),
});

const SaslRemoteBrokerBasicAuthenticationToken = z.looseObject({
  "keyVault": KafkaTokenKeyVaultProperties.describe(
    "Keyvault token keyvault secret properties.",
  ).nullish(),
  "secretName": z.string().describe("Secret where cert details are stored.")
    .nullish(),
});

const SaslRemoteBrokerBasicAuthentication = z.looseObject({
  "saslType": z.string().describe(
    "Sasl Mechanism for remote broker authentication.",
  ).nullish(),
  "token": SaslRemoteBrokerBasicAuthenticationToken.describe(
    "Sasl token for remote broker authentication.",
  ).nullish(),
});

const ManagedIdentityAuthentication = z.looseObject({
  "audience": z.string().describe("Token audience.").nullish(),
  "extensionName": z.string().describe("Arc Extension name.").nullish(),
});

const KeyVaultCertificateProperties = z.looseObject({
  "vault": KeyVaultConnectionProperties.describe("KeyVault properties.")
    .nullish(),
  "vaultCaChainSecret": KeyVaultSecretObject.describe(
    "KeyVault CA chain secret details.",
  ).nullish(),
  "vaultCert": KeyVaultSecretObject.describe("KeyVault Cert secret details.")
    .nullish(),
});

const KafkaX509Authentication = z.looseObject({
  "keyVault": KeyVaultCertificateProperties.describe(
    "Keyvault X509 secret properties.",
  ).nullish(),
  "secretName": z.string().describe("Secret where cert details are stored.")
    .nullish(),
});

const KafkaRemoteBrokerAuthenticationTypes = z.looseObject({
  "sasl": SaslRemoteBrokerBasicAuthentication.describe(
    "Sasl remote broker authentication method.",
  ).nullish(),
  "systemAssignedManagedIdentity": ManagedIdentityAuthentication.describe(
    "Managed identity remote broker authentication method.",
  ).nullish(),
  "x509": KafkaX509Authentication.describe(
    "X509 remote broker authentication method.",
  ).nullish(),
});

const KafkaRemoteBrokerAuthenticationProperties = z.looseObject({
  "authType": KafkaRemoteBrokerAuthenticationTypes.describe(
    "The type of authentication to use for Kafka remote broker.",
  ).nullish(),
  "enabled": z.boolean().describe(
    "If authentication is enabled for Kafka remote broker.",
  ).nullish(),
});

const KafkaRemoteBrokerConnectionTls = z.looseObject({
  "tlsEnabled": z.boolean().describe("Tls Enabled on Remote Broker Connection.")
    .nullish(),
  "trustedCaCertificateConfigMap": z.string().describe(
    "Trusted CA certificate name for Remote Broker.",
  ).nullish(),
});

const KafkaRemoteBrokerConnectionSpec = z.looseObject({
  "authentication": KafkaRemoteBrokerAuthenticationProperties.describe(
    "The remote broker authentication methods.",
  ).nullish(),
  "endpoint": z.string().describe(
    "The endpoint of remote broker to connect to.",
  ).nullish(),
  "tls": KafkaRemoteBrokerConnectionTls.describe(
    "TLS details for Remote broker Connection.",
  ).nullish(),
});

const LocalBrokerKubernetesAuthentication = z.looseObject({
  "secretPath": z.string().describe("Secret Path where SAT is mounted.")
    .nullish(),
  "serviceAccountTokenName": z.string().describe(
    "Token name where SAT is mounted on secret path.",
  ).nullish(),
});

const LocalBrokerAuthenticationMethods = z.looseObject({
  "kubernetes": LocalBrokerKubernetesAuthentication.describe(
    "Kubernetes local broker authentication method.",
  ).nullish(),
});

const LocalBrokerConnectionTls = z.looseObject({
  "tlsEnabled": z.boolean().describe("Tls Enabled on Local Broker Connection.")
    .nullish(),
  "trustedCaCertificateConfigMap": z.string().describe(
    "Trusted CA certificate config map name for Local Broker.",
  ).nullish(),
});

const LocalBrokerConnectionSpec = z.looseObject({
  "authentication": LocalBrokerAuthenticationMethods.describe(
    "The authentication methods for LocalBroker connection. NOTE - Enum only one method at a time is supported.",
  ).nullish(),
  "endpoint": z.string().describe("The endpoint of local broker to connect to.")
    .nullish(),
  "tls": LocalBrokerConnectionTls.describe(
    "TLS details for Local broker Connection.",
  ).nullish(),
});

const NodeTolerations = z.looseObject({
  "effect": z.string().describe("Toleration effect.").nullish(),
  "key": z.string().describe("Toleration key.").nullish(),
  "operator": z.string().describe(
    "Toleration operator like 'Exists', 'Equal' etc.",
  ).nullish(),
  "value": z.string().describe("Toleration Value.").nullish(),
});

const KafkaConnectorProperties = z.looseObject({
  "clientIdPrefix": z.string().describe(
    "The client id prefix of the dynamically generated client ids.",
  ).nullish(),
  "image": ContainerImage.describe(
    "The details of KafkaConnector Docker Image.",
  ).nullish(),
  "instances": z.number().int().describe(
    "The number of KafkaConnector pods to spin up.",
  ).nullish(),
  "kafkaConnection": KafkaRemoteBrokerConnectionSpec.describe(
    "The details for connecting with Remote Kafka Broker.",
  ).nullish(),
  "localBrokerConnection": LocalBrokerConnectionSpec.describe(
    "The details for connecting with Local Broker.",
  ).nullish(),
  "logLevel": z.string().describe(
    "The log level of the Bridge Connector instances.",
  ).nullish(),
  "nodeTolerations": NodeTolerations.describe(
    "The Node Tolerations for the Bridge Connector pods.",
  ).nullish(),
  "provisioningState": z.union([
    z.string(),
    z.string(),
    z.literal("Provisioning"),
    z.literal("Updating"),
    z.literal("Deleting"),
    z.literal("Accepted"),
  ]).describe("The status of the last operation.").nullish(),
});

const ExtendedLocationProperty = z.looseObject({
  "name": z.string().describe("The name of the extended location.").nullish(),
  "type": z.string().describe("Type of ExtendedLocation.").nullish(),
});

const KafkaConnectorResource = z.looseObject({
  "id": z.string().describe(
    "Fully qualified resource ID for the resource. Ex - /subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}",
  ).nullish(),
  "name": z.string().describe("Name of MQ kafkaConnector resource").nullish(),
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
  "properties": KafkaConnectorProperties.describe(
    "The resource-specific properties for this resource.",
  ).nullish(),
  "extendedLocation": ExtendedLocationProperty.describe("Extended Location")
    .nullish(),
});

const CreateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "location": z.string().nullish(),
  "properties": KafkaConnectorPropertiesCreate.nullish(),
  "extendedLocation": ExtendedLocationPropertyCreate.nullish(),
});

const UpdateBodySchema: z.ZodType = z.object({
  "tags": z.record(z.string(), z.string().nullable()).nullish(),
  "properties": ResourceUpdateModelPropertiesUpdate.nullish(),
});

const REQUIRED: string[] = ["location", "extendedLocation"];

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
  "mqName": z.string().describe("Path parameter mqName.").optional(),
  "name": z.string().describe(
    "Name of the mq-kafka-connector (path parameter kafkaConnectorName).",
  ).optional(),
  "tags": z.record(z.string(), z.string().nullable()).describe("Resource tags.")
    .nullish(),
  "location": z.string().describe(
    "The geo-location where the resource lives Set at create; cannot change.",
  ).nullish(),
  "properties": z.object({
    "clientIdPrefix": z.string().describe(
      "The client id prefix of the dynamically generated client ids.",
    ).nullish(),
    "image": ContainerImageInput.describe(
      "The details of KafkaConnector Docker Image.",
    ).nullish(),
    "instances": z.number().int().describe(
      "The number of KafkaConnector pods to spin up.",
    ).nullish(),
    "kafkaConnection": KafkaRemoteBrokerConnectionSpecInput.describe(
      "The details for connecting with Remote Kafka Broker.",
    ).nullish(),
    "localBrokerConnection": LocalBrokerConnectionSpecInput.describe(
      "The details for connecting with Local Broker.",
    ).nullish(),
    "logLevel": z.string().describe(
      "The log level of the Bridge Connector instances.",
    ).nullish(),
    "nodeTolerations": NodeTolerationsInput.describe(
      "The Node Tolerations for the Bridge Connector pods.",
    ).nullish(),
  }).describe("The resource-specific properties for this resource.").nullish(),
  "extendedLocation": ExtendedLocationPropertyInput.describe(
    "Extended Location Set at create; cannot change.",
  ).nullish(),
});

/** Swamp extension model for Microsoft.IoTOperationsMQ/mq/kafkaConnector. Registered at `@swamp/azure/iotoperationsmq/mq-kafka-connector`. */
export const model = {
  type: "@swamp/azure/iotoperationsmq/mq-kafka-connector",
  version: "2027.01.01.1",
  upgrades: [
    {
      toVersion: "2026.12.18.1",
      description:
        "Added: subscriptionId, resourceGroupName, mqName, name, tags, location, properties, extendedLocation",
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
        "Microsoft.IoTOperationsMQ/mq/kafkaConnector as last read from Azure",
      schema: KafkaConnectorResource,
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
      description: "A mq-kafka-connector found by list, named from its ARM ID",
      schema: KafkaConnectorResource,
      lifetime: "infinite" as const,
      garbageCollection: 10,
    },
  },
  methods: {
    create: {
      description:
        "Create the mq-kafka-connector, or converge it to the definition (PUT is idempotent).",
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
      description: "Get a KafkaConnectorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, false, args),
    },
    sync: {
      description:
        "Refresh stored state from Azure; records notFound when the mq-kafka-connector is gone.",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        readState(context, RESOURCE, OPS.get, true, args),
    },
    update: {
      description: "Update a KafkaConnectorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        patchResource(context, RESOURCE, OPS.update, UPDATE_BODY, args),
    },
    delete: {
      description: "Delete a KafkaConnectorResource",
      arguments: z.object({}),
      execute: (args: Record<string, unknown>, context: ModelContext) =>
        deleteResource(context, RESOURCE, OPS.delete, args),
    },
    list: {
      description:
        "List mq-kafka-connector resources; each is stored as an item named from its ARM ID. Operations: listByMqResource.",
      arguments: z.object({
        listOperation: z.enum(["listByMqResource"]).default("listByMqResource")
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
